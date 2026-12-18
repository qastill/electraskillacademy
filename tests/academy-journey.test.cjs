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
test('all Academies with curriculum have real art, curriculum-derived counts and the next incomplete stage',()=>{
 const c=setup();for(const id of [...Array.from({length:16},(_,i)=>'S'+(i+1)),'S18','S19','S20','S21','S22','S23']){
  assert(fs.existsSync(path.join(root,'track-art',id.toLowerCase()+'.webp')));
  const data=c.LEVELS.map((lvl,index)=>{const modules=index<2?c.CURRICULUM[lvl.id]:c.CURRICULUM[id].filter(m=>m.level===lvl.id);return {lvl,total:modules.length,passed:index===0?modules.length:0,complete:index===0};});
  const html=c.esaJourneyHero(id,data);assert(html.includes(c.ACADEMY_NAMES[id].replace(/&/g,'&amp;')));
  assert(html.includes(`startLevel('L2','${id}')`));
  // Pemilih dua arah Teori/Praktik: Teori lebih dulu dan aktif secara bawaan,
  // karena lab baru ditampilkan saat tombol Praktik diklik.
  assert(html.includes(`esaJourneyGo('teori'`) && html.includes(`esaJourneyGo('praktik'`));
  assert(html.indexOf(`esaJourneyGo('teori'`) < html.indexOf(`esaJourneyGo('praktik'`),
   'tombol Teori harus mendahului Praktik');
  assert(/class="jswitch-btn is-active" data-bagian="teori"/.test(html), 'Teori harus aktif secara bawaan');
  // Academy tanpa lab tidak menampilkan tombol Praktik sama sekali.
  assert(!c.esaJourneyHero(id,data,{adaPraktik:false}).includes('journey-switch'));
  // Blok "TUJUAN BELAJARMU" dengan tiga langkah 01-02-03 sudah dihapus:
  // isinya mengulang apa yang sudah dikatakan halaman, dan ia menunda
  // peserta sampai ke lab. Jangan dikembalikan tanpa alasan baru.
  assert(!/TUJUAN BELAJARMU|journey-missions|journey-brief/.test(html),
   'blok tujuan belajar lama muncul lagi di sambutan Academy');
 }
});
test('practice section stays hidden until the Praktik button is clicked',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const baris=html.match(/list\.innerHTML = hero \+ teori \+ lab;/);
 assert(baris,'perakitan halaman Academy tidak ditemukan');
 // Teori (peta tingkat/skema + daftar modul) dirakit dalam #journey-teori,
 // lab dalam #journey-praktik yang tersembunyi kecuali bagian praktik dipilih.
 assert(/const teori = `<div class="journey-bagian" id="journey-teori"[^`]*\$\{flow\}\$\{panel\}(\$\{katalog\})?<\/div>`/.test(html),'teori harus memuat peta tingkat lalu daftar modul (lalu katalog pelatihan bila jalurnya paket)');
 assert(/id="journey-praktik" data-bagian="praktik"\$\{bagian === 'praktik' \? '' : ' hidden'\}/.test(html),'lab harus tersembunyi secara bawaan');
 assert(/window\._esaBagianJalur !== trackId\) \{ window\._esaBagian = 'teori'/.test(html),'pindah Academy harus kembali ke Teori');
 // Bagian praktik tidak boleh ikut dirakit dua kali di dalam panel tingkat.
 const mulai=html.indexOf('const panel = `');
 const panel=html.slice(mulai,html.indexOf('const praktik =',mulai));
 assert(!panel.includes('esaAcademyPracticeHtml'),'praktik masih ikut dirender di dalam panel tingkat');
 // esaJourneyGo menukar hidden kedua bagian.
 const js=fs.readFileSync(path.join(root,'academy-journey.js'),'utf8');
 assert(js.includes("praktik.hidden = bagian !== 'praktik'") && js.includes("teori.hidden = bagian === 'praktik'"));
});

test('certification tracks show equal schemes, not numbered stages',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const a=html.indexOf('const skemaHtml = () => {');
 const fn=html.slice(a,html.indexOf('\n  };\n',a));
 assert(a>0,'pemilih skema tidak ditemukan');
 assert(!/TAHAP|berikutnya|lvlflow-arrow|Sebelumnya/.test(fn),'pemilih skema masih memakai bahasa tahapan');
 assert(fn.includes('aria-pressed') && fn.includes('skema-untuk'));
 const c=setup();
 // S6: tepat tiga skema, tanpa tahap ke-4 "Simulasi Ujikom".
 const skema=Object.keys(c.LEVEL_OVERRIDES).filter(k=>k.startsWith('S6_'));
 assert.deepEqual(skema.sort(),['S6_L3','S6_L4','S6_L5']);
 for(const k of skema) assert(c.LEVEL_OVERRIDES[k].untuk && c.LEVEL_OVERRIDES[k].untuk.length>40, k+' tanpa keterangan untuk siapa');
 assert(!c.CURRICULUM.S6.some(m=>m.level==='L6'));
 const hero=c.esaJourneyHero('S6',[{lvl:{id:'L3',name:'Manajer Energi'},total:9,passed:0}],{skema:true,aktif:'L3'});
 assert(hero.includes('1 SKEMA BNSP') && hero.includes('Mulai Manajer Energi') && !/TAHAP/.test(hero));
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
