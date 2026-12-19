-- =============================================================
-- MIGRATION 015 — Status akses hanya boleh ditulis admin / server
-- Jalankan di Supabase Dashboard → SQL Editor → New Query → Run
-- =============================================================
-- Masalah yang ditutup:
--   1. Browser (peran `anon`) boleh mendaftarkan akun baru yang LANGSUNG
--      aktif (is_active = true) karena policy insert-nya `with check (true)`.
--   2. Browser boleh mencatat pembayaran yang langsung berstatus 'paid'.
--   3. Bila tabel `participants` punya policy SELECT untuk `anon`, browser
--      versi lama yang login di perangkat baru menimpa status akses akun
--      yang sudah dibayar menjadi "belum aktif" (peserta diminta bayar lagi).
--
-- Caranya: trigger yang MENGABAIKAN kolom status kiriman browser.
--   - INSERT dari browser  → status selalu "belum aktif".
--   - UPDATE dari browser  → kolom status tetap seperti nilai lama.
-- Yang TIDAK dibatasi: admin yang login di admin.html (lolos is_admin()),
-- service role (fungsi /api), SQL Editor, dan fungsi SECURITY DEFINER.
-- Tidak ada permintaan yang ditolak, jadi aplikasi versi lama tetap jalan.
--
-- Idempotent: aman dijalankan berulang. Butuh migration-003 dan 010.
-- =============================================================

create or replace function public.esa_jaga_status_peserta()
returns trigger
language plpgsql
as $$
begin
  -- Hanya permintaan dari browser yang dibatasi.
  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;
  if current_user = 'authenticated' and public.is_admin() then
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.is_active               := false;
    new.activated_at            := null;
    new.activation_method       := null;
    new.subscription_expires_at := null;
    new.is_banned               := false;
    new.banned_at               := null;
    new.banned_reason           := null;
    new.is_paid                 := false;
  else
    new.email                   := old.email;
    new.is_active               := old.is_active;
    new.activated_at            := old.activated_at;
    new.activation_method       := old.activation_method;
    new.subscription_expires_at := old.subscription_expires_at;
    new.is_banned               := old.is_banned;
    new.banned_at               := old.banned_at;
    new.banned_reason           := old.banned_reason;
    new.is_paid                 := old.is_paid;
  end if;
  return new;
end;
$$;

drop trigger if exists esa_jaga_status_peserta on public.participants;
create trigger esa_jaga_status_peserta
  before insert or update on public.participants
  for each row execute function public.esa_jaga_status_peserta();

-- Klaim pembayaran dari browser selalu masuk sebagai 'pending' dan belum
-- terverifikasi. Hanya admin (admin.html) yang menandainya lunas.
create or replace function public.esa_jaga_klaim_pembayaran()
returns trigger
language plpgsql
as $$
begin
  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;
  if current_user = 'authenticated' and public.is_admin() then
    return new;
  end if;
  new.status   := 'pending';
  new.verified := false;
  new.paid_at  := null;
  return new;
end;
$$;

drop trigger if exists esa_jaga_klaim_pembayaran on public.payments;
create trigger esa_jaga_klaim_pembayaran
  before insert on public.payments
  for each row execute function public.esa_jaga_klaim_pembayaran();

-- =============================================================
-- PEMULIHAN (dijalankan terpisah, setelah diperiksa):
--   Akun yang pembayarannya sudah lunas tetapi aksesnya tidak aktif muncul
--   di bagian 1 berkas diagnosa-akses.sql. Periksa daftarnya dulu, lalu
--   aktifkan lewat admin.html (tombol Aktifkan), atau jalankan:
--
--   update public.participants p
--      set is_active = true, activation_method = 'payment',
--          activated_at = coalesce(p.activated_at, now())
--    where coalesce(p.is_active, false) = false
--      and coalesce(p.is_banned, false) = false
--      and lower(p.email) in ('email-peserta-1@contoh.com', 'email-peserta-2@contoh.com');
-- =============================================================
