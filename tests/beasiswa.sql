-- Uji aturan beasiswa di Postgres sungguhan (basis data buangan, BUKAN produksi).
-- Urutan: schema.sql, migration-001,002,003,006,009,010,015,016 lalu berkas ini.
\set ON_ERROR_STOP 1
create or replace function pg_temp.d(e text, ajak text default '', alat text default null) returns jsonb language sql as $$
  select beasiswa_daftar(e, e, 'Nama '||e, 'S10', 'Perusahaan surya', true, ajak, coalesce(alat,'alat-'||e), 'ip-'||e) $$;
create or replace function pg_temp.k(e text) returns jsonb language sql as $$ select beasiswa_klaim(e, 'ig-'||e, 'li-'||e) $$;
create or replace function pg_temp.kode(e text) returns text language sql as $$ select kode from beasiswa_kartu where email=e $$;
create or replace function pg_temp.sama(a anyelement, b anyelement, t text) returns void language plpgsql as $$
  begin if a is distinct from b then raise exception 'GAGAL %: dapat %, harusnya %', t, a, b; end if; end $$;

do $$ declare j jsonb; begin
  j := pg_temp.d('a@x.id'); perform pg_temp.sama(j->>'keadaan','berjalan','kartu baru');
end $$;
select pg_sleep(0.01) \g /dev/null
do $$ declare j jsonb; begin
  -- Teman saja belum cukup, post saja belum cukup.
  j := pg_temp.k('a@x.id'); perform pg_temp.sama(j->>'hasil','belum_ada_teman','post tanpa teman');
  perform pg_temp.sama((select count(*) from participants where is_active)::int,0,'belum ada yang aktif');
  perform pg_temp.sama(pg_temp.d('a@x.id', pg_temp.kode('a@x.id'))->>'ajak','kode_sendiri','kode sendiri');
  perform pg_temp.sama(pg_temp.d('c@x.id', pg_temp.kode('a@x.id'),'alat-a@x.id')->>'ajak','perangkat_sama','perangkat sama');
  perform pg_temp.sama(pg_temp.d('c@x.id','-')->>'ajak','kode_tidak_ada','kode asal');
end $$;
select pg_sleep(0.01) \g /dev/null
do $$ declare j jsonb; begin
  j := pg_temp.d('b@x.id', pg_temp.kode('a@x.id')); perform pg_temp.sama(j->>'ajak','tercatat','teman tercatat');
  perform pg_temp.sama(beasiswa_status('a@x.id')->>'keadaan','aktif','a aktif begitu teman masuk');
  perform pg_temp.sama((select activation_method||coalesce(subscription_expires_at::text,' selamanya') from participants where email='a@x.id'),'beasiswa selamanya','akses selamanya');
  perform pg_temp.sama(beasiswa_status('b@x.id')->>'keadaan','berjalan','b belum dapat');
end $$;
do $$ declare j jsonb; begin
  -- Saling tukar kode tidak berlaku: a punya kartu lebih dulu daripada b.
  perform pg_temp.sama(pg_temp.d('a@x.id', pg_temp.kode('b@x.id'))->>'ajak','kode_lebih_baru','tukar kode');
  j := beasiswa_klaim('b@x.id','ig-a@x.id','li-baru'); perform pg_temp.sama(j->>'error','post_sudah_dipakai','post dipakai orang lain');
  perform pg_temp.sama((beasiswa_info()->>'sisa')::int,99,'sisa 99');
end $$;
-- Yang sudah membayar tidak disentuh dan tidak memakan kuota; yang ditangguhkan tidak dapat.
insert into participants(email,name,phone,is_active,activation_method) values ('Bayar@x.id','B','-',true,'payment');
insert into participants(email,name,phone,is_banned) values ('ban@x.id','B','-',true);
insert into participants(email,name,phone,is_active,activation_method,subscription_expires_at) values ('promo@x.id','P','-',true,'promo:X',now()+interval '3 day');
select pg_temp.d(e) from unnest(array['bayar@x.id','ban@x.id','promo@x.id']) e \g /dev/null
select pg_sleep(0.01) \g /dev/null
select pg_temp.d('t-'||e, pg_temp.kode(e)) from unnest(array['bayar@x.id','ban@x.id','promo@x.id']) e \g /dev/null
do $$ begin
  perform pg_temp.sama(pg_temp.k('bayar@x.id')->>'hasil','sudah_punya_akses','sudah bayar');
  perform pg_temp.sama((select activation_method from participants where email='Bayar@x.id'),'payment','tetap payment');
  perform pg_temp.sama(pg_temp.k('ban@x.id')->>'hasil','ditangguhkan','ditangguhkan');
  perform pg_temp.sama(pg_temp.k('promo@x.id')->>'hasil','aktif','voucher jadi beasiswa');
  perform pg_temp.sama((select subscription_expires_at is null from participants where email='promo@x.id'),true,'batas voucher hilang');
end $$;
-- Kuota: orang ke-(kuota+1) tidak mendapat.
update beasiswa_atur set kuota = 2;
select pg_temp.d('z@x.id') \g /dev/null
select pg_sleep(0.01) \g /dev/null
select pg_temp.d('tz@x.id', pg_temp.kode('z@x.id')) \g /dev/null
do $$ begin
  perform pg_temp.sama(pg_temp.k('z@x.id')->>'hasil','kuota_habis','kuota habis');
  perform pg_temp.sama(beasiswa_status('z@x.id')->>'keadaan','kuota_habis','keadaan kuota habis');
end $$;
-- Browser tidak punya jalan masuk.
do $$ declare r text; q text; begin
  foreach r in array array['anon','authenticated'] loop
    foreach q in array array['select beasiswa_daftar(''h@x.id'',''h'',''h'',''S1'','''',true,'''','''','''')','select beasiswa_klaim(''a@x.id'',''q'',''w'')',
      'select beasiswa_berikan(gen_random_uuid())','select beasiswa_status(''a@x.id'')','update beasiswa_atur set kuota=9999','insert into beasiswa_kartu(email) values (''h'')'] loop
      begin execute 'set local role '||r; execute q; execute 'reset role'; raise exception 'BOCOR % %', r, q;
      exception when insufficient_privilege then execute 'reset role'; end;
    end loop;
  end loop;
end $$;
set role authenticated;
do $$ begin perform pg_temp.sama((select count(*) from beasiswa_kartu)::int,0,'bukan admin tidak melihat apa pun'); end $$;
do $$ begin perform beasiswa_cabut(gen_random_uuid(),'x'); raise exception 'BOCOR cabut'; exception when raise_exception then if sqlerrm like 'BOCOR%' then raise; end if; end $$;
set request.jwt.claims = '{"email":"admin@electraacademy.com"}';
do $$ begin perform pg_temp.sama(beasiswa_cabut((select id from beasiswa_kartu where email='a@x.id'),'uji'),true,'admin mencabut'); end $$;
reset role;
do $$ begin
  perform pg_temp.sama((select is_active from participants where email='a@x.id'),false,'akses tercabut');
  perform pg_temp.sama(beasiswa_status('a@x.id')->>'keadaan','dicabut','keadaan dicabut');
end $$;
select 'PASS beasiswa.sql: syarat post + teman, selamanya, kuota, anti-curang, izin browser, cabut';
