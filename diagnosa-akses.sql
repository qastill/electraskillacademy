-- =============================================================
-- DIAGNOSA AKSES — hanya MEMBACA, tidak mengubah apa pun
-- Jalankan di Supabase Dashboard → SQL Editor → New Query → Run
-- =============================================================
-- Dipakai saat peserta mengeluh "sudah bayar tetapi diminta bayar lagi".
-- Setiap bagian menjawab satu pertanyaan. Jalankan satu per satu.
-- =============================================================

-- 1. Akun yang punya pembayaran LUNAS tetapi aksesnya TIDAK aktif.
--    Seharusnya kosong. Kalau ada isinya, akun itulah yang diminta bayar lagi.
select p.email, p.name, p.is_active, p.activation_method, p.is_banned,
       pay.status, pay.verified, pay.paid_at, pay.description
from public.payments pay
join public.participants p on lower(p.email) = lower(pay.participant_email)
where pay.status = 'paid'
  and coalesce(p.is_active, false) = false
order by pay.paid_at desc nulls last;

-- 2. Akun AKTIF yang cara aktivasinya bukan 'payment'.
--    Sebelum perbaikan, akun seperti ini aktif di server tetapi tetap terkunci
--    di setiap perangkat baru.
select coalesce(activation_method, '(kosong)') as activation_method, count(*) as jumlah
from public.participants
where is_active = true
group by 1 order by 2 desc;

-- 3. Satu orang dengan lebih dari satu baris karena beda huruf besar/kecil.
select lower(email) as email, count(*) as jumlah_baris,
       bool_or(is_active) as ada_yang_aktif,
       array_agg(email order by created_at) as tertulis_sebagai
from public.participants
group by 1 having count(*) > 1
order by 2 desc;

-- 4. Aturan (policy) yang berlaku pada tabel peserta dan pembayaran.
--    Kalau ada policy SELECT untuk peran `anon` pada `participants`, browser
--    lama bisa menimpa status akses — kirim hasil bagian ini bila ragu.
select tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public' and tablename in ('participants', 'payments')
order by tablename, cmd, policyname;
