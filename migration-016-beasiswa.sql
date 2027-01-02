-- =============================================================
-- MIGRATION 016 — Poster Engineer + 100 Beasiswa Electra
-- Jalankan di Supabase Dashboard → SQL Editor → New Query → Run
-- =============================================================
-- Aturan program:
--   1. Peserta mengisi form di /beasiswa/ dan mendapat poster ("kartu") + kode ajak.
--   2. Syarat klaim: (a) kartunya sudah di-post di Instagram dan LinkedIn dengan
--      menandai akun Electra, tautan kedua post ditempel di form, dan (b) SATU
--      teman membuat kartu dengan kode itu (akun dan perangkat lain).
--   3. Begitu keduanya terpenuhi, akses penuh terbuka SELAMANYA. Urutannya bebas.
--   4. Kuota beasiswa 100 (ubah di tabel beasiswa_atur). Siapa cepat dia dapat.
--   5. Satu orang satu beasiswa. Peserta yang sudah membayar tidak disentuh dan
--      tidak memakan kuota.
-- Tabel hanya ditulis lewat fungsi di bawah (service role dari /api/beasiswa).
-- Browser tidak punya izin apa pun; admin boleh membaca dan mencabut.
-- Isi post tidak bisa diperiksa mesin (Instagram dan LinkedIn menutupnya), jadi
-- admin melihat tautannya di tab Beasiswa dan bisa mencabut bila tidak benar.
-- Foto peserta TIDAK disimpan di sini maupun di tempat lain.
--
-- Idempotent: aman dijalankan berulang. Butuh migration-002, 003 dan 010.
-- =============================================================

create table if not exists public.beasiswa_atur (
  id         smallint primary key default 1 check (id = 1),
  kuota      integer not null default 100 check (kuota >= 0),
  dibuka     boolean not null default true
);
insert into public.beasiswa_atur (id) values (1) on conflict (id) do nothing;

create table if not exists public.beasiswa_kartu (
  id             uuid primary key default gen_random_uuid(),
  email          text not null unique,
  email_kunci    text not null unique,         -- titik dan +label Gmail dibuang
  nama           text not null,
  academy        text not null,
  kerja          text,
  dewasa         boolean not null default false,
  kode           text not null unique,
  diajak_oleh    uuid references public.beasiswa_kartu(id) on delete set null,
  perangkat      text,
  ip_sidik       text,                         -- sidik satu arah, bukan alamat IP
  perlu_cek      boolean not null default false,
  post_ig        text unique,
  post_li        text unique,
  mulai          timestamptz,
  dicabut_pada   timestamptz,
  alasan_cabut   text,
  dibuat         timestamptz not null default now()
);
create index if not exists idx_beasiswa_diajak on public.beasiswa_kartu(diajak_oleh);

alter table public.beasiswa_atur  enable row level security;
alter table public.beasiswa_kartu enable row level security;
revoke all on public.beasiswa_atur, public.beasiswa_kartu from public, anon, authenticated;
grant select on public.beasiswa_kartu, public.beasiswa_atur to authenticated;
grant all on public.beasiswa_kartu, public.beasiswa_atur to service_role;
drop policy if exists "admin_baca_beasiswa" on public.beasiswa_kartu;
create policy "admin_baca_beasiswa" on public.beasiswa_kartu
  for select to authenticated using (public.is_admin());
drop policy if exists "admin_baca_atur" on public.beasiswa_atur;
create policy "admin_baca_atur" on public.beasiswa_atur
  for select to authenticated using (public.is_admin());

-- Sisa kuota untuk ditampilkan di halaman.
create or replace function public.beasiswa_info()
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'dibuka', a.dibuka, 'kuota', a.kuota,
    'sisa', greatest(0, a.kuota - (select count(*) from beasiswa_kartu where mulai is not null and dicabut_pada is null)),
    'kartu', (select count(*) from beasiswa_kartu))
  from beasiswa_atur a where a.id = 1;
$$;

-- Keadaan satu peserta.
create or replace function public.beasiswa_status(p_email text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare k beasiswa_kartu; v_teman jsonb; v_keadaan text; v_info jsonb := beasiswa_info();
begin
  select * into k from beasiswa_kartu where email = lower(trim(p_email));
  if not found then return jsonb_build_object('ada', false) || v_info; end if;
  select coalesce(jsonb_agg(split_part(t.nama, ' ', 1) order by t.dibuat), '[]'::jsonb) into v_teman
    from beasiswa_kartu t where t.diajak_oleh = k.id and t.dicabut_pada is null;
  v_keadaan := case
    when k.dicabut_pada is not null then 'dicabut'
    when k.mulai is not null then 'aktif'
    when exists (select 1 from participants p where lower(p.email) = k.email and p.is_active
                 and (p.subscription_expires_at is null or p.activation_method = 'payment')) then 'sudah_punya_akses'
    when (v_info->>'sisa')::int = 0 then 'kuota_habis'
    when not (v_info->>'dibuka')::boolean then 'ditutup'
    else 'berjalan' end;
  return jsonb_build_object('ada', true, 'nama', k.nama, 'academy', k.academy, 'kerja', k.kerja,
    'kode', k.kode, 'keadaan', v_keadaan, 'teman', v_teman, 'post_ig', k.post_ig, 'post_li', k.post_li,
    'dewasa', k.dewasa) || v_info;
end; $$;

-- Aktifkan beasiswa satu kartu bila SEMUA syarat terpenuhi. Dipanggil dari
-- beasiswa_daftar (teman masuk) dan beasiswa_klaim (tautan post masuk), yang sudah memegang kunci supaya kuota tidak pernah terlewati.
create or replace function public.beasiswa_berikan(p_id uuid)
returns text language plpgsql security definer set search_path = public as $$
declare k beasiswa_kartu; a beasiswa_atur; p participants;
begin
  select * into k from beasiswa_kartu where id = p_id for update;
  select * into a from beasiswa_atur where id = 1;
  if not found or not a.dibuka then return 'ditutup'; end if;
  if k.mulai is not null or k.dicabut_pada is not null then return 'sudah_pernah'; end if;
  if k.post_ig is null or k.post_li is null then return 'belum_post'; end if;
  if not exists (select 1 from beasiswa_kartu t where t.diajak_oleh = k.id and t.dicabut_pada is null) then
    return 'belum_ada_teman';
  end if;
  if (select count(*) from beasiswa_kartu where mulai is not null and dicabut_pada is null) >= a.kuota then
    return 'kuota_habis';
  end if;
  select * into p from participants where lower(email) = k.email
    order by coalesce(is_banned, false) desc, coalesce(is_active, false) desc limit 1 for update;
  if found then
    if coalesce(p.is_banned, false) then return 'ditangguhkan'; end if;
    -- Sudah membayar atau aktif tanpa batas waktu: tidak memakan kuota.
    if coalesce(p.is_active, false) and (p.activation_method = 'payment' or p.subscription_expires_at is null) then
      return 'sudah_punya_akses';
    end if;
    update participants set is_active = true, activated_at = now(),
      activation_method = 'beasiswa', subscription_expires_at = null where id = p.id;
  else
    insert into participants (email, name, phone, auth_method, is_active, activated_at, activation_method)
      values (k.email, k.nama, '-', 'beasiswa', true, now(), 'beasiswa');
  end if;
  update beasiswa_kartu set mulai = now() where id = k.id;
  return 'aktif';
end; $$;

-- Simpan kartu. p_ajak = kode teman yang mengajak (boleh kosong).
create or replace function public.beasiswa_daftar(
  p_email text, p_kunci text, p_nama text, p_academy text, p_kerja text, p_dewasa boolean,
  p_ajak text, p_perangkat text, p_ip text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare k beasiswa_kartu; g beasiswa_kartu; v_kode text; v_ajak text := ''; v_i int;
  v_huruf constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
begin
  p_email := lower(trim(p_email));
  perform pg_advisory_xact_lock(hashtext('beasiswa_electra'));
  select * into k from beasiswa_kartu where email = p_email or email_kunci = p_kunci limit 1;
  if found and k.email <> p_email then
    return jsonb_build_object('ok', false, 'error', 'email_sama');
  end if;
  if not found then
    if not coalesce((select dibuka from beasiswa_atur where id = 1), false) then
      return jsonb_build_object('ok', false, 'error', 'ditutup');
    end if;
    loop
      v_kode := '';
      for v_i in 1..6 loop v_kode := v_kode || substr(v_huruf, 1 + floor(random() * length(v_huruf))::int, 1); end loop;
      exit when not exists (select 1 from beasiswa_kartu where kode = v_kode);
    end loop;
    insert into beasiswa_kartu (email, email_kunci, nama, academy, kerja, dewasa, kode, perangkat, ip_sidik)
      values (p_email, p_kunci, p_nama, p_academy, p_kerja, coalesce(p_dewasa, false), v_kode, p_perangkat, p_ip) returning * into k;
  else
    update beasiswa_kartu set nama = p_nama, academy = p_academy, kerja = p_kerja, dewasa = coalesce(p_dewasa, false)
      where id = k.id returning * into k;
  end if;

  if coalesce(p_ajak, '') <> '' and k.diajak_oleh is null and k.dicabut_pada is null then
    select * into g from beasiswa_kartu where kode = upper(trim(p_ajak));
    if not found then v_ajak := 'kode_tidak_ada';
    elsif g.id = k.id then v_ajak := 'kode_sendiri';
    elsif g.dicabut_pada is not null then v_ajak := 'kode_tidak_ada';
    -- Pengajak harus lebih dulu punya kartu, supaya dua orang tidak saling bertukar kode.
    elsif g.dibuat >= k.dibuat then v_ajak := 'kode_lebih_baru';
    elsif g.perangkat is not null and g.perangkat = p_perangkat then v_ajak := 'perangkat_sama';
    else
      update beasiswa_kartu set diajak_oleh = g.id,
        perlu_cek = (g.ip_sidik is not null and g.ip_sidik = p_ip) where id = k.id;
      perform beasiswa_berikan(g.id);
      v_ajak := 'tercatat';
    end if;
  end if;
  return jsonb_build_object('ok', true, 'ajak', v_ajak) || beasiswa_status(p_email);
end; $$;

-- Simpan tautan post lalu coba aktifkan. Satu post hanya berlaku untuk satu orang.
create or replace function public.beasiswa_klaim(p_email text, p_ig text, p_li text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare k beasiswa_kartu; v_hasil text;
begin
  perform pg_advisory_xact_lock(hashtext('beasiswa_electra'));
  select * into k from beasiswa_kartu where email = lower(trim(p_email)) and dicabut_pada is null;
  if not found then return jsonb_build_object('ok', false, 'error', 'belum_punya_kartu'); end if;
  if k.mulai is null then
    if exists (select 1 from beasiswa_kartu x where x.id <> k.id and (x.post_ig = p_ig or x.post_li = p_li)) then
      return jsonb_build_object('ok', false, 'error', 'post_sudah_dipakai');
    end if;
    update beasiswa_kartu set post_ig = p_ig, post_li = p_li where id = k.id;
  end if;
  v_hasil := beasiswa_berikan(k.id);
  return jsonb_build_object('ok', true, 'hasil', v_hasil) || beasiswa_status(k.email);
end; $$;

-- Admin: cabut beasiswa yang terbukti curang. Akses hasil bayar tidak tersentuh.
create or replace function public.beasiswa_cabut(p_id uuid, p_alasan text)
returns boolean language plpgsql security definer set search_path = public as $$
declare v_email text;
begin
  if not public.is_admin() then raise exception 'khusus admin'; end if;
  update beasiswa_kartu set dicabut_pada = now(), alasan_cabut = p_alasan where id = p_id returning email into v_email;
  if v_email is null then return false; end if;
  update participants set is_active = false where lower(email) = v_email and activation_method = 'beasiswa';
  return true;
end; $$;

revoke execute on function public.beasiswa_info(), public.beasiswa_status(text), public.beasiswa_berikan(uuid),
  public.beasiswa_daftar(text, text, text, text, text, boolean, text, text, text),
  public.beasiswa_klaim(text, text, text),
  public.beasiswa_cabut(uuid, text) from public, anon, authenticated;
grant execute on function public.beasiswa_info(), public.beasiswa_status(text),
  public.beasiswa_daftar(text, text, text, text, text, boolean, text, text, text),
  public.beasiswa_klaim(text, text, text) to service_role;
grant execute on function public.beasiswa_cabut(uuid, text) to authenticated;

-- Cek hasil: harus menampilkan kuota 100 dan sisa 100.
select public.beasiswa_info();
