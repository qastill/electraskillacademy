// Praktik dan /video.html hanya terbuka untuk peserta yang sudah masuk dan akses
// penuhnya aktif (kunci-akses.js, esaContentUnlocked). Tes yang memeriksa isi lab
// memakai peserta itu; kuncinya sendiri diuji di kunci-praktik.test.mjs.
const pasang = () => {
  try {
    if (localStorage.getItem('esa_logged_in_user')) return;
    const p = { name: 'Uji Praktik', email: 'uji@contoh.id', phone: '081234567890', isPaid: true, authMethod: 'manual' };
    const d = JSON.parse(localStorage.getItem('esa_data_v1') || '{}');
    localStorage.setItem('esa_data_v1', JSON.stringify({ levels: {}, modules: {}, ...d, profile: { ...p, ...(d.profile || {}) } }));
    localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: p.name, email: p.email, loggedAt: Date.now(), provider: 'manual' }));
  } catch (e) { /* iframe pihak ketiga menolak localStorage */ }
};
// Pakai: const p = await sebagaiMember(await b.newPage(...)) atau newContext(...).
export async function sebagaiMember(x) { await x.addInitScript(pasang); return x; }
