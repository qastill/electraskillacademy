const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
function setup(){
 const c={document:{getElementById:()=>({style:{setProperty(){}},classList:{add(){}}})}};c.window=c;vm.createContext(c);
 for(const f of ['data/app-data.js','academy-names.js','academy-journey.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c);
 return c;
}
test('every Academy opens on a one-screen stage with its own art and a single decision',()=>{
 const c=setup();for(const id of [...Array.from({length:16},(_,i)=>'S'+(i+1)),'S18','S19','S20','S21','S22','S23','S24']){
  assert(fs.existsSync(path.join(root,'track-art',id.toLowerCase()+'.webp')));
  const pilihan=c.esaJalurKartuBagian({bagian:'teori',judul:'Teori',desc:'d',meta:'10 modul',aksi:"esaJalurKe('tahap')"})
   +c.esaJalurKartuBagian({bagian:'praktik',judul:'Praktik',desc:'d',meta:'3 lab',aksi:"esaJalurKe('materi')"});
  const html=c.esaJalurPanggung({trackId:id,langkah:'pilih',lencana:'6 TAHAP',progres:{passed:1,total:10},pilihan,n:2});
  assert(html.includes(c.ACADEMY_NAMES[id].replace(' Academy','').replace(/&/g,'&amp;')),id+' tanpa nama Academy');
  assert(html.includes(`/track-art/${id.toLowerCase()}.webp`),id+' tanpa seni jalur');
  assert(html.includes('id="jl-judul"') && html.includes('data-n="2"'));
  assert(html.indexOf('data-bagian="teori"')<html.indexOf('data-bagian="praktik"'),'Teori harus mendahului Praktik');
  // Blok "TUJUAN BELAJARMU" dengan tiga langkah 01-02-03 sudah dihapus:
  // isinya mengulang apa yang sudah dikatakan halaman. Jangan dikembalikan
  // tanpa alasan baru.
  assert(!/TUJUAN BELAJARMU|journey-missions|journey-brief/.test(html),'blok tujuan belajar lama muncul lagi');
 }
 // Pilihan yang belum punya isi tampil nonaktif, bukan tombol mati.
 const mati=c.esaJalurKartuBagian({bagian:'praktik',judul:'Praktik',desc:'d',meta:'-',aksi:'x()',nonaktif:true});
 assert(mati.includes(' disabled') && !mati.includes('onclick'));
});
test('Academy page shows one step at a time and lab appears only after Praktik is chosen',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const a=html.indexOf('function renderLevels(trackId) {');
 const fn=html.slice(a,html.indexOf('\n}\n',a));
 assert(/list\.innerHTML = isi;/.test(fn),'perakitan halaman Academy tidak ditemukan');
 // Lab hanya dirakit di cabang Praktik pada langkah materi, tidak di layar
 // pilihan dan tidak di dalam panel daftar modul.
 const panel=fn.slice(fn.indexOf('const panel = `'),fn.indexOf('// ---- Halaman Academy: satu layar per langkah'));
 assert(!panel.includes('esaAcademyPracticeHtml'),'praktik ikut dirender di dalam panel tingkat');
 assert.equal((fn.match(/esaAcademyPracticeHtml\(/g)||[]).length,1,'lab dirakit di lebih dari satu tempat');
 assert(fn.indexOf("} else if (bagian === 'praktik') {")<fn.indexOf('esaAcademyPracticeHtml('),'lab harus berada di cabang Praktik');
 // Jalur skema mulai dari kartu skema; jalur tahap mulai dari Teori/Praktik.
 assert(fn.includes("if (langkah === 'pilih' && skema)") && fn.includes('esaJalurKartuSkema(') && fn.includes('esaJalurKartuTahap('));
 // Membuka Academy selalu kembali ke layar pertama, kecuali kembali dari modul.
 const oj=html.slice(html.indexOf('function openJalur(trackId, opsi = {}) {'));
 assert(/if \(!opsi\.pertahankan \|\| currentTrackId !== trackId\) \{ window\._esaJl = \{ track: trackId, langkah: 'pilih' \}/.test(oj),'openJalur harus mereset langkah');
 assert(html.includes("_backBtn.onclick = () => openJalur(trackId, { pertahankan: true });"),'kembali dari modul harus melanjutkan langkah terakhir');
 // Sambutan lama dan sakelar Teori/Praktik di dalamnya sudah diganti.
 const js=fs.readFileSync(path.join(root,'academy-journey.js'),'utf8');
 assert(!/esaJourneyHero|esaJourneyGo|journey-switch/.test(js),'sambutan lama masih ada');
});

test('certification tracks show equal schemes, not numbered stages',()=>{
 const c=setup();
 const kartu=c.esaJalurKartuSkema({trackId:'S6',levelId:'L3',kode:'SKKNI 33/2023',nama:'Manajer Energi',untuk:'Penanggung jawab energi',meta:'9 modul',aksi:"esaJalurKe('bagian')"});
 assert(!/TAHAP|berikutnya|lvlflow-arrow|Sebelumnya/.test(kartu),'kartu skema memakai bahasa tahapan');
 // Kartu cukup gambar + nama; keterangannya ada di penjelasan yang dibuka lewat klik.
 assert(!kartu.includes('Penanggung jawab energi') && kartu.includes('Manajer Energi') && kartu.includes('/img/journey/l3.webp'));
 const beda=c.esaInfo({label:'Bedanya tiap skema',isi:c.esaJalurDaftarPeran([{nama:'Manajer Energi',untuk:'Penanggung jawab energi'}])});
 assert(/^<details class="esa-info"><summary>/.test(beda) && beda.includes('Penanggung jawab energi'));
 // S6: tepat tiga skema, tanpa tahap ke-4 "Simulasi Ujikom".
 const skema=Object.keys(c.LEVEL_OVERRIDES).filter(k=>k.startsWith('S6_'));
 assert.deepEqual(skema.sort(),['S6_L3','S6_L4','S6_L5']);
 for(const k of skema) assert(c.LEVEL_OVERRIDES[k].untuk && c.LEVEL_OVERRIDES[k].untuk.length>40, k+' tanpa keterangan untuk siapa');
 assert(!c.CURRICULUM.S6.some(m=>m.level==='L6'));
 const html=c.esaJalurPanggung({trackId:'S6',langkah:'pilih',lencana:'3 SKEMA BNSP',pilihan:kartu,n:3});
 assert(html.includes('3 SKEMA BNSP') && !/TAHAP/.test(html));
});

test('resume opens the first unpassed module and completed levels remain replayable',()=>{
 const c=setup();const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const fn=html.slice(html.indexOf('function startLevel(levelId, trackId) {')).split('\n}\n')[0]+'\n}';
 let opened;c.openModul=(...args)=>opened=args;
 vm.runInContext(fn,c);
 const mods=c.CURRICULUM.S14.filter(m=>m.level==='L3');
 c.esaIsModulePassed=code=>code===mods[0].code;c.startLevel('L3','S14');assert.equal(opened[0],mods[1].code);
 c.esaIsModulePassed=()=>true;c.startLevel('L3','S14');assert.equal(opened[0],mods[0].code);
});
test('each Academy pairs its own world with six distinct career portraits',()=>{
 const c=setup();for(let i=1;i<=16;i++){
  const covers=[];for(let j=1;j<=6;j++){
   const html=c.esaJourneyCover('S'+i,'L'+j);
   assert(html.includes(`/track-art/s${i}.webp`));
   assert(html.includes(`/img/journey/l${j}.webp`));
   assert(fs.existsSync(path.join(root,`img/journey/l${j}.webp`)));
   covers.push(html);
  }
  assert.equal(new Set(covers).size,6);
 }
});
