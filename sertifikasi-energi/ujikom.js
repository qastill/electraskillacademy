// Simulasi ujikom LSP Energi: asesmen mandiri, tes tulis, esai, lisan, tugas
// praktik DIT (FR.IA.04A, skema Manajer Energi), portofolio.
// Data: window.UJIKOM (ujikom-data.js), window.MATERI dan window.DIT
// (materi-data.js). Progres disimpan di localStorage per skema.
(function(){
 const U=window.UJIKOM;if(!U)return;
 const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const KEYS=Object.keys(U.skema);
 // Bank soal tingkat ujikom (bank-soal.js → window.BANK_S6): 50 soal sulit per unit
 // beserta materi pendalaman, digabung ke tiap skema. Soal latihan lama tetap ikut.
 const B=window.BANK_S6||{};
 KEYS.forEach(k=>{const s=U.skema[k],bk=B[k]||{};s.pgDasar=s.pgDasar||s.pg.length;
  Object.keys(bk).forEach(u=>{(bk[u].pg||[]).forEach(q=>s.pg.push({u,q:q.q,o:q.o,a:q.a,x:q.x,t:q.t,lv:'ujikom'}));
   const M=(window.MATERI||{})[k];if(M&&M[u]&&bk[u].pendalaman&&!M[u].pendalaman)M[u].pendalaman=bk[u].pendalaman})});
 const N_TULIS=50,MENIT_TULIS=60;
 const st={skema:'manajer',tab:'ringkas'};
 const LS='esa-ujikom-v1';
 let save={};try{save=JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){}
 const persist=()=>{try{localStorage.setItem(LS,JSON.stringify(save))}catch(e){}};
 const S=()=>U.skema[st.skema];
 const mem=()=>{const m=save[st.skema]=save[st.skema]||{apl:{},tulis:[],esai:{},lisan:{},porto:{}};m.materi=m.materi||{};m.dit=m.dit||{};return m};
 const TABS=[['ringkas','Ringkasan skema'],['materi','Materi belajar'],['apl','APL-02 Asesmen mandiri'],['tulis','Tes tulis PG'],['esai','Tes esai'],['lisan','Tes lisan'],['dit','Simulasi DIT'],['porto','Portofolio & kesiapan']];

 // ---------- alur umum ----------
 $('#alur').innerHTML=U.alur.map(a=>`<div class="step"><i>${a.k}</i><div><h3>${esc(a.t)}</h3><p>${esc(a.d)}</p></div></div>`).join('');
 $('#vatm').innerHTML=U.vatm.map(([a,b])=>`<div class="card"><h3>${a}</h3><p>${esc(b)}</p></div>`).join('');

 // ---------- render ----------
 function render(){const s=S(),m=mem();
  $('#skema-tabs').innerHTML=KEYS.map(k=>`<button role="tab" aria-selected="${k===st.skema}" data-skema="${k}">${esc(U.skema[k].nama)}</button>`).join('');
  const tabs=TABS.filter(([k])=>k!=='dit'||ditOf());if(!tabs.some(([k])=>k===st.tab))st.tab='ringkas';
  $('#sub-tabs').innerHTML=tabs.map(([k,l])=>`<button role="tab" aria-selected="${k===st.tab}" data-tab="${k}">${l}${k==='dit'&&D&&!D.done?' · berjalan':''}</button>`).join('');
  $('#sim').innerHTML=({ringkas:vRingkas,materi:vMateri,apl:vApl,tulis:vTulis,esai:vEsai,lisan:vLisan,dit:vDit,porto:vPorto})[st.tab](s,m);
  if(st.tab==='tulis')tulisInit(s,m);
  ditTop();if(st.tab==='dit')ditPace();
  const title=`Simulasi ujikom ${s.nama}`;$('#sim-title').textContent=title}

 function vRingkas(s){const dash=Math.round(s.pg.length);
  return `<div class="grid2"><div class="card"><span class="eyebrow">${esc(s.skkni)}</span><h3>${esc(s.nama)} · ${esc(s.kode)}</h3><p>${esc(s.siapa)}</p><p class="muted">${esc(s.acuan)}</p>
   <h4>Persyaratan dasar pendaftaran</h4><ul>${s.syarat.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
  <div class="card"><h3>Metode uji yang lazim dipakai</h3><ul>${s.metode.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <p class="muted">Kombinasi dan bobot metode ditetapkan asesor berdasarkan APL-02 Anda. Peserta dengan portofolio kuat cenderung lebih banyak diwawancara; peserta dengan portofolio tipis lebih banyak dites tulis dan praktik.</p>
   <div class="stats"><div class="stat"><b>${s.unit.length}</b><span>unit kompetensi</span></div><div class="stat"><b>${dash}</b><span>soal PG latihan</span></div><div class="stat"><b>${s.esai.length}</b><span>kasus esai</span></div><div class="stat"><b>${s.lisan.length}</b><span>pertanyaan lisan</span></div></div></div></div>
  <h3 style="margin-top:22px">Unit kompetensi dan bukti yang dicari asesor</h3>
  <div class="table-scroll"><table><thead><tr><th>Kode</th><th>Unit kompetensi</th><th>Bukti portofolio yang meyakinkan</th></tr></thead><tbody>${s.unit.map(u=>`<tr><td class="mono">${esc(s.kode.split('.').slice(0,2).join('.'))}.${u.k}.${esc(s.kode.split('.').pop())}</td><td>${esc(u.n)}${u.v?' <span class="pill">cocokkan dengan daftar resmi</span>':''}</td><td>${esc(u.b)}</td></tr>`).join('')}</tbody></table></div>
  ${s.unit.some(u=>u.v)?'<p class="muted">Unit bertanda <em>cocokkan dengan daftar resmi</em> diambil dari struktur SKKNI 53/2018 (halaman kedua daftar LSP tidak tersalin). Judul resminya bisa sedikit berbeda.</p>':''}`}


 // ---------- materi belajar ----------
 const MC=['#c9a96e','#5fcf98','#6fb3ff','#f07d6a','#d8a7ff','#ffd166'];
 function mindmap(m){const B=m.b,right=B.filter((_,i)=>i%2===0),left=B.filter((_,i)=>i%2===1);
  const LH=21,BH=34,GAP=16,W=1260,cx=W/2,cw=230,blockH=b=>BH+b.l.length*LH+GAP,colH=a=>a.reduce((x,b)=>x+blockH(b),0);
  const H=Math.max(colH(right),colH(left),140)+24,out=[];
  const place=(arr,dir)=>{let y=(H-colH(arr))/2+12;arr.forEach((b,i)=>{const col=MC[(dir>0?i*2:i*2+1)%MC.length],nx=cx+dir*(cw/2+40),ny=y+BH/2,tw=Math.min(170,Math.max(96,b.t.length*6.6+22)),rx=dir>0?nx:nx-tw;
   out.push(`<path d="M${cx+dir*cw/2},${H/2} C${cx+dir*(cw/2+24)},${H/2} ${nx-dir*24},${ny} ${nx},${ny}" stroke="${col}" fill="none" stroke-width="2.5"/>`);
   out.push(`<rect x="${rx}" y="${ny-14}" width="${tw}" height="28" rx="14" fill="${col}"/><text x="${rx+tw/2}" y="${ny+4}" text-anchor="middle" font-weight="600" font-size="12.5" fill="#0d0f1c">${esc(b.t.length>26?b.t.slice(0,25)+'…':b.t)}</text>`);
   b.l.forEach((l,j)=>{const ly=y+BH+j*LH+8,lx=dir>0?rx+tw+26:rx-26,ex=dir>0?rx+tw:rx;
    out.push(`<path d="M${ex},${ny} C${ex+dir*12},${ny} ${lx-dir*12},${ly} ${lx},${ly}" stroke="${col}" fill="none" stroke-width="1.5" opacity=".8"/><circle cx="${lx}" cy="${ly}" r="3" fill="${col}"/><text x="${lx+dir*8}" y="${ly+4}" text-anchor="${dir>0?'start':'end'}" font-size="12.5" fill="currentColor">${esc(l)}</text>`)});
   y+=blockH(b)})};
  place(right,1);place(left,-1);
  const c=m.c,sp=c.length>24?c.lastIndexOf(' ',Math.floor(c.length/2)+6):-1,l1=sp>0?c.slice(0,sp):c,l2=sp>0?c.slice(sp+1):'';
  out.push(`<rect x="${cx-cw/2}" y="${H/2-28}" width="${cw}" height="56" rx="14" fill="#161a2b" stroke="#c9a96e" stroke-width="2"/><text x="${cx}" y="${H/2+(l2?-2:5)}" text-anchor="middle" font-weight="700" font-size="14" fill="#f3efe6">${esc(l1)}</text>${l2?`<text x="${cx}" y="${H/2+15}" text-anchor="middle" font-weight="700" font-size="14" fill="#f3efe6">${esc(l2)}</text>`:''}`);
  return `<div class="mindwrap"><svg viewBox="0 0 ${W} ${H}" class="mind" role="img" aria-label="Mind map ${esc(m.c)}">${out.join('')}</svg></div>`}
 function vid(v){return `<div class="yt"><div class="ytbox" data-yt="${esc(v.id)}" role="button" tabindex="0" aria-label="Putar video ${esc(v.t)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy"><span class="play">▶</span></div><p><b>${esc(v.t)}</b><br><span class="muted">${esc(v.ch)} · <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">buka di YouTube</a></span></p></div>`}
 function vMateri(s,m){const M=(window.MATERI||{})[st.skema]||{};const units=s.unit.filter(u=>M[u.k]);const done=units.filter(u=>m.materi[u.k]).length;
  if(!units.length)return '<p class="muted">Materi untuk skema ini belum tersedia.</p>';
  return `<p>Satu pelajaran untuk tiap unit kompetensi: tujuan, konsep inti, <b>mind map</b>, angka dan rumus kunci, langkah praktik, <b>materi pendalaman</b> (standar, rumus, contoh perhitungan, jebakan ujian), kesalahan umum, dan video rujukan.${ditOf()?' Tiap unit skema ini juga memuat panduan <b>tugas DIT ('+esc(ditOf().form)+')</b>: isi slide, alokasi waktu, contoh hitungan, dan pertanyaan asesor.':''} Pelajari berurutan, lalu kerjakan asesmen mandiri dan tes tulis 50 soal.</p>
  <div class="progress"><s style="width:${units.length?done/units.length*100:0}%"></s><span>${done}/${units.length} pelajaran selesai</span></div>
  ${units.map((u,i)=>{const L=M[u.k];return `<details class="unit lesson" id="materi-${u.k}"><summary><b>${u.k}</b> ${esc(u.n)} <em>${m.materi[u.k]?'✓ selesai':L.video.length+' video'}</em></summary><div class="elems">
   <div class="grid2"><div><h4>Tujuan belajar</h4><ul>${L.tujuan.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h4>Bukti yang dicari asesor</h4><p class="muted">${esc(u.b)}</p><h4>Elemen kompetensi</h4><ol>${u.e.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div></div>
   <h4>Konsep inti</h4>${L.konsep.map(x=>`<p>${esc(x)}</p>`).join('')}
   <h4>Mind map</h4>${mindmap(L.map)}
   <div class="grid2"><div><h4>Angka dan rumus kunci</h4><ul class="kunci">${L.kunci.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h4>Kesalahan umum</h4><ul class="salah">${L.salah.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
   <h4>Langkah praktik</h4><div class="steps">${L.praktik.map((x,j)=>`<div><i>${j+1}</i><span>${esc(x)}</span></div>`).join('')}</div>
   ${ditBlok(L.dit)}
   ${Array.isArray(L.pendalaman)&&L.pendalaman.length?`<h4>Materi pendalaman</h4><p class="muted">Bahan belajar lengkap unit ini: landasan standar, rumus dan nilai acuan, prosedur, contoh perhitungan, jebakan ujian. Buka tiap bab.</p>${L.pendalaman.map(b=>`<details class="pd"><summary>${esc(b.h)}</summary><div class="pd-body">${b.intinya?`<div class="pd-intinya"><b>Intinya</b><p>${esc(b.intinya)}</p></div>`:''}${Array.isArray(b.istilah)&&b.istilah.length?`<div class="pd-istilah"><b>Istilah penting</b><dl>${b.istilah.map(x=>`<dt>${esc(x.t)}</dt><dd>${esc(x.d)}</dd>`).join('')}</dl></div>`:''}${(b.p||[]).map((x,i)=>x&&typeof x==='object'?`<h5 class="pd-k"><span>${i+1}</span>${esc(x.k)}</h5><p>${esc(x.t)}</p>`:`<p>${esc(x)}</p>`).join('')}${b.tabel&&Array.isArray(b.tabel.head)?`<div class="table-scroll"><table><thead><tr>${b.tabel.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(b.tabel.rows||[]).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}${b.contoh?`<div class="pd-contoh"><b>Contoh hitung:</b> ${esc(b.contoh.soal)}<ol>${(b.contoh.langkah||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><b>Hasil:</b> ${esc(b.contoh.hasil)}</div>`:''}${Array.isArray(b.tips)&&b.tips.length?`<div class="pd-tips"><b>Tips lapangan Indonesia</b><ul>${b.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}${Array.isArray(b.cek)&&b.cek.length?`<div class="pd-cek"><b>Cek pemahaman</b>${b.cek.map((c,i)=>`<details><summary>${i+1}. ${esc(c.q)}</summary><p>${esc(c.a)}</p></details>`).join('')}</div>`:''}</div></details>`).join('')}`:''}
   <h4>Video rujukan</h4><div class="vids">${L.video.map(vid).join('')}</div>
   <label class="chk done-chk"><input type="checkbox" data-materi="${u.k}" ${m.materi[u.k]?'checked':''}> Sudah saya pelajari unit ini</label>
   ${i<units.length-1?`<p class="muted">Lanjut: <a href="#materi-${units[i+1].k}" data-next="${units[i+1].k}">${units[i+1].k} ${esc(units[i+1].n)}</a></p>`:'<p class="muted">Selesai semua materi? Lanjut ke tab APL-02 Asesmen mandiri.</p>'}
  </div></details>`}).join('')}`}

 function vApl(s,m){const a=m.apl;const tot=s.unit.reduce((n,u)=>n+u.e.length,0),k=Object.values(a).filter(v=>v==='K').length;
  return `<p>Nilai diri Anda per elemen seperti pada formulir FR.APL.02. Pilih <b>K</b> hanya jika Anda punya bukti yang bisa ditunjukkan. Tulis nama buktinya di kotak; ini yang akan Anda bawa ke asesor.</p>
  <div class="progress"><s style="width:${tot?k/tot*100:0}%"></s><span>${k}/${tot} elemen dinilai K</span></div>
  ${s.unit.map(u=>`<details class="unit" ${Object.keys(a).some(x=>x.startsWith(u.k+'|'))?'':''}><summary><b>${u.k}</b> ${esc(u.n)} <em>${u.e.filter((_,i)=>a[u.k+'|'+i]==='K').length}/${u.e.length} K</em></summary>
   <div class="elems">${u.e.map((e,i)=>{const id=u.k+'|'+i,v=a[id]||'';return `<div class="elem"><p>${i+1}. ${esc(e)}</p><div class="kbk"><button data-apl="${id}" data-v="K" aria-pressed="${v==='K'}">K</button><button data-apl="${id}" data-v="BK" aria-pressed="${v==='BK'}">BK</button><input data-bukti="${id}" placeholder="Bukti: mis. Laporan tinjauan energi 2025, hal. 12" value="${esc(a[id+'#b']||'')}"></div></div>`}).join('')}
   <p class="muted">Bukti yang biasanya diterima: ${esc(u.b)}</p></div></details>`).join('')}
  <div class="cta-row"><button class="btn btn-ghost" data-apl-reset>Kosongkan asesmen mandiri</button><button class="btn btn-primary" data-apl-print>Cetak ringkasan APL-02</button></div>`}

 // ---------- tes tulis ----------
 let T=null,timer=null;
 function vTulis(s,m){const hist=m.tulis.slice(-5).reverse();
  return `<div class="grid2"><div class="card"><h3>Aturan simulasi</h3><ul><li>${Math.min(N_TULIS,s.pg.length)} soal diambil acak dari bank ${s.pg.length} soal (${s.pg.length-(s.pgDasar||0)} soal tingkat ujikom: kasus lapangan, perhitungan, regulasi, prosedur), minimal dua soal tiap unit.</li><li>Waktu ${MENIT_TULIS} menit, berjalan otomatis dan dikumpulkan sendiri saat habis, seperti ujikom nyata (lazim 60–90 menit untuk 40–60 soal).</li><li>Lulus latihan: skor ≥ 70% <b>dan</b> tidak ada unit yang 0 benar, karena asesor memutuskan K/BK per unit.</li><li><b>Hint langsung:</b> begitu Anda memilih jawaban, soal itu terkunci dan pembahasan muncul: kunci, mengapa itu jawabannya, dan unit kompetensi yang diuji. Matikan untuk meniru suasana ujian nyata.</li></ul>
   <label class="chk"><input type="checkbox" id="hint-mode" ${m.hint===false?'':'checked'}> Tampilkan pembahasan langsung setelah menjawab</label>
   <div class="cta-row"><button class="btn btn-primary" data-tulis-start>Mulai tes tulis</button></div></div>
  <div class="card"><h3>Riwayat 5 percobaan terakhir</h3>${hist.length?`<table><thead><tr><th>Tanggal</th><th>Skor</th><th>Unit lemah</th></tr></thead><tbody>${hist.map(h=>`<tr><td>${new Date(h.t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</td><td><b>${h.p}%</b> ${h.lulus?'<span class="pill ok">lulus</span>':'<span class="pill no">belum</span>'}</td><td>${h.lemah.length?h.lemah.map(esc).join(', '):'—'}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">Belum ada percobaan.</p>'}</div></div>
  <div id="tulis-area"></div>`}
 function tulisInit(){}
 function startTulis(){const s=S();const by={};s.pg.forEach((q,i)=>(by[q.u]=by[q.u]||[]).push(i));
  // dua soal per unit dulu (utamakan soal tingkat ujikom), lalu isi acak sampai N_TULIS
  let pick=[];Object.values(by).forEach(a=>{const acak=a.slice().sort(()=>Math.random()-.5);const sulit=acak.filter(i=>s.pg[i].lv==='ujikom');pick.push(...(sulit.length?sulit:acak).slice(0,2))});
  const rest=s.pg.map((_,i)=>i).filter(i=>!pick.includes(i)).sort(()=>Math.random()-.5);
  while(pick.length<Math.min(N_TULIS,s.pg.length)&&rest.length)pick.push(rest.pop());pick.sort(()=>Math.random()-.5);
  T={q:pick,ans:{},end:Date.now()+MENIT_TULIS*60*1000,done:false};renderTulis();clearInterval(timer);timer=setInterval(()=>{if(!T){clearInterval(timer);return}const left=T.end-Date.now();const el=$('#timer');if(el)el.textContent=left>0?fmt(left):'00:00';if(left<=0)finishTulis()},1000)}
 const fmt=ms=>{const s=Math.max(0,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
 function renderTulis(){const s=S();const n=Object.keys(T.ans).length;
  $('#tulis-area').innerHTML=`<div class="exam"><div class="exam-head"><span>Terjawab ${n}/${T.q.length}</span><b id="timer">${fmt(T.end-Date.now())}</b><button class="btn btn-primary" data-tulis-finish>Kumpulkan</button></div>
  ${T.q.map((qi,k)=>{const q=s.pg[qi];return `<div class="q" id="q${k}"><p><b>${k+1}.</b> ${esc(q.q)}</p><div class="opts">${q.o.map((o,j)=>`<label><input type="radio" name="q${k}" value="${j}" ${T.ans[k]===j?'checked':''}><span>${String.fromCharCode(65+j)}. ${esc(o)}</span></label>`).join('')}</div></div>`}).join('')}
  <div class="cta-row"><button class="btn btn-primary" data-tulis-finish>Kumpulkan jawaban</button></div></div>`;
  $('#tulis-area').scrollIntoView({behavior:'smooth',block:'start'})}
 function showHint(k){const s=S(),q=s.pg[T.q[k]],box=$('#q'+k);if(!box||box.querySelector('.fb'))return;const ok=T.ans[k]===q.a,u=s.unit.find(x=>x.k===q.u)||{};
  box.querySelectorAll('input').forEach(i=>i.disabled=true);box.classList.add(ok?'ok':'no');
  box.insertAdjacentHTML('beforeend',`<div class="fb ${ok?'ok':'no'}"><b>${ok?'Benar.':'Belum tepat.'}</b> Kunci: <b>${String.fromCharCode(65+q.a)}. ${esc(q.o[q.a])}</b>
   <p><b>Mengapa jawabannya itu:</b> ${esc(q.x)}</p>
   ${ok?'':`<p><b>Jawaban Anda</b> (${String.fromCharCode(65+T.ans[k])}. ${esc(q.o[T.ans[k]])}) tidak memenuhi kriteria di atas; bandingkan dengan kunci dan cari kata kunci standarnya.</p>`}
   <p class="muted">Unit yang diuji: ${esc(q.u)} · ${esc(u.n||'')}. Bukti yang diminta asesor untuk unit ini: ${esc(u.b||'')}</p></div>`)}
 function finishTulis(){if(!T||T.done)return;T.done=true;clearInterval(timer);const s=S(),m=mem();
  const per={};let benar=0;T.q.forEach((qi,k)=>{const q=s.pg[qi];per[q.u]=per[q.u]||{b:0,n:0};per[q.u].n++;if(T.ans[k]===q.a){benar++;per[q.u].b++}});
  const p=Math.round(benar/T.q.length*100),lemah=Object.entries(per).filter(([,v])=>v.b===0).map(([u])=>u),lulus=p>=70&&!lemah.length;
  m.tulis.push({t:Date.now(),p,lulus,lemah});persist();
  $('#tulis-area').innerHTML=`<div class="exam"><div class="result ${lulus?'ok':'no'}"><b>${p}%</b><div><h3>${lulus?'Lulus simulasi tes tulis':'Belum lulus simulasi'}</h3><p>${benar} dari ${T.q.length} benar. ${lemah.length?'Unit tanpa jawaban benar: '+lemah.map(esc).join(', ')+'. Pada ujikom nyata unit itu berisiko BK.':'Semua unit terwakili jawaban benar.'}</p></div></div>
  <h3>Pembahasan</h3>${T.q.map((qi,k)=>{const q=s.pg[qi],ok=T.ans[k]===q.a;return `<div class="q ${ok?'ok':'no'}"><p><b>${k+1}.</b> ${esc(q.q)} <span class="pill">unit ${q.u} · ${esc((s.unit.find(u=>u.k===q.u)||{}).n||'')}</span></p><p>Jawaban Anda: <b>${T.ans[k]==null?'kosong':String.fromCharCode(65+T.ans[k])+'. '+esc(q.o[T.ans[k]])}</b>${ok?' ✓':' ✗'}</p>${ok?'':`<p>Kunci: <b>${String.fromCharCode(65+q.a)}. ${esc(q.o[q.a])}</b></p>`}<p class="x">${esc(q.x)}</p></div>`}).join('')}
  <div class="cta-row"><button class="btn btn-primary" data-tulis-start>Ulangi dengan soal acak baru</button></div></div>`;T=null;
  $('#tulis-area').scrollIntoView({behavior:'smooth',block:'start'})}

 // ---------- tugas praktik DIT (FR.IA.04A) ----------
 // Data: window.DIT[skema] (kelompok pekerjaan/KP) dan MATERI[skema][unit].dit
 // (materi-data.js). Hanya skema yang punya data DIT yang menampilkan tab ini.
 const ditOf=()=>(window.DIT||{})[st.skema];
 const ditUnit=k=>(((window.MATERI||{})[st.skema]||{})[k]||{}).dit;
 const FASE=[['kerja','Waktu kerja'],['saji','Presentasi'],['tanya','Tanya-jawab']];
 let D=null,dtimer=null;
 const faseMenit=(G,kp)=>[kp.menit,G.presentasi,G.tanya];
 const ditItems=kp=>kp.keluaran.map((t,i)=>({n:i+1,t,items:kp.unit.flatMap(u=>((ditUnit(u)||{}).slide||[]).map((x,j)=>({id:u+'|'+j,u,k:x.k,t:x.t})).filter(x=>x.k===i+1))}));
 const ditPool=kp=>kp.unit.flatMap(u=>((ditUnit(u)||{}).tanya||[]).map((x,j)=>({id:u+'|'+j,u,q:x.q,kl:x.kl,a:x.a})));
 const tabel=t=>t&&Array.isArray(t.head)?`<div class="table-scroll"><table><thead><tr>${t.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(t.rows||[]).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
 // Blok panduan DIT di dalam pelajaran tiap unit (tab Materi belajar).
 function ditBlok(d){const G=ditOf();if(!d||!G)return '';const kp=G.kp.find(x=>x.k===d.kp);if(!kp)return '';const mine=new Set(d.keluaran||[]),c=d.contoh;
  return `<div class="ditbox"><div class="dit-h"><span class="dit-tag">${esc(G.form)} · tugas praktik</span><b>Tugas DIT: KP${kp.k} · ${esc(kp.judul)}</b></div>
   <div class="dit-meta"><span>Waktu kerja KP${kp.k}: <b>${kp.menit} menit</b></span><span>Porsi unit ini: <b>± ${d.porsi} menit</b></span><span>Presentasi <b>${G.presentasi} menit</b></span><span>Tanya-jawab <b>${G.tanya} menit</b></span></div>
   <p>${esc(d.inti)}</p>
   <h4>Informasi yang wajib ada di presentasi KP${kp.k}</h4><ol class="dit-out">${kp.keluaran.map((t,i)=>`<li${mine.has(i+1)?' class="on"':''}>${esc(t)}${mine.has(i+1)?' <span class="dit-pill">dijawab unit ini</span>':''}</li>`).join('')}</ol>
   <h4>Yang harus ada di slide Anda</h4><ul class="dit-slide">${d.slide.map(x=>`<li><span class="dit-pill">butir ${x.k}</span> ${esc(x.t)}</li>`).join('')}</ul>
   <h4>Langkah menyusun dalam waktu ujian (± ${d.porsi} menit)</h4><div class="dit-langkah">${d.langkah.map(x=>`<div><b>${x.m} mnt</b><span>${esc(x.t)}</span></div>`).join('')}</div>
   <h4>Contoh isi singkat</h4><div class="pd-contoh"><b>${esc(c.judul)}.</b> ${esc(c.soal)}${tabel(c.tabel)}<ol>${c.langkah.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><b>Hasil:</b> ${esc(c.hasil)}</div>
   <h4>Kesalahan yang sering menjatuhkan nilai</h4><ul class="salah">${d.salah.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <h4>Pertanyaan asesor yang sering muncul</h4>${d.tanya.map(x=>`<details class="pd dit-tq"><summary>${esc(x.q)}</summary><div class="pd-body"><p><span class="dit-pill">ISO 50001:2018 klausul ${esc(x.kl)}</span> ${esc(x.a)}</p></div></details>`).join('')}
   <div class="cta-row"><button class="btn btn-primary" data-dit-open="${kp.k}">Latihan Simulasi DIT KP${kp.k}</button></div></div>`}

 function vDit(s,m){const G=ditOf();if(!G)return '<p class="muted">Simulasi DIT belum tersedia untuk skema ini.</p>';
  if(D&&D.done)return ditHasil(s,m,G);
  if(D)return ditJalan(s,m,G);
  const kp=G.kp.find(x=>x.k===st.kp)||G.kp[0],grp=ditItems(kp),hist=((m.dit[kp.k]||{}).r||[]).slice(-5).reverse();
  const best=k=>{const r=(m.dit[k]||{}).r||[];return r.length?Math.max(...r.map(x=>x.p)):null};
  return `<p><b>${esc(G.nama)}, ${esc(G.form)}</b>, adalah tugas praktik skema ${esc(s.nama)}: asesor memberi satu studi kasus per kelompok pekerjaan (KP), Anda menyusun jawabannya menjadi <b>dokumen presentasi</b> dalam waktu terbatas, lalu <b>mempresentasikannya ${G.presentasi} menit</b> dan menjawab pertanyaan asesor <b>${G.tanya} menit</b>. Simulasi ini meniru ketiga tahap itu dengan penghitung waktu, ceklis isi presentasi, dan pertanyaan asesor acak. Siapkan aplikasi presentasi di laptop Anda, lalu pilih KP.</p>
  <div class="dit-kps" role="tablist" aria-label="Kelompok pekerjaan">${G.kp.map(x=>{const b=best(x.k);return `<button role="tab" aria-selected="${x.k===kp.k}" data-dit-kp="${x.k}"><b>KP${x.k} · ${esc(x.judul)}</b><small>Unit ${x.unit.join(', ')} · kerja ${x.menit} menit${b==null?'':' · terbaik '+b+'%'}</small></button>`}).join('')}</div>
  <div class="grid2"><div class="card"><span class="eyebrow">KP${kp.k} · ringkasan kasus</span><h3>${esc(kp.judul)}</h3><p>${esc(kp.kasus)}</p><p><b>Tugas:</b> ${esc(kp.tugas)}</p><p class="muted">Ringkasan ini parafrase untuk latihan. Naskah kasus resmi dibagikan asesor saat asesmen; konteks organisasinya boleh Anda isi dengan asumsi yang Anda nyatakan di slide pembuka.</p></div>
  <div class="card"><h3>Informasi yang wajib ada di presentasi</h3><ol>${grp.map(g=>`<li>${esc(g.t)} <span class="muted">(unit ${[...new Set(g.items.map(x=>x.u))].join(', ')})</span></li>`).join('')}</ol>
   <h4>Jalannya simulasi</h4><div class="dit-stepper">${FASE.map(([,l],i)=>`<div><b>${i+1}. ${l}</b><span>${faseMenit(G,kp)[i]} menit</span></div>`).join('')}</div>
   <p class="muted">Di tempat uji disediakan: ${G.alat.map(x=>esc(x.charAt(0).toLowerCase()+x.slice(1))).join('; ')}.</p></div></div>
  <h3 style="margin-top:20px">Unit kompetensi yang dicakup KP${kp.k}</h3>
  <div class="dit-units">${kp.unit.map(u=>{const d=ditUnit(u)||{},un=s.unit.find(x=>x.k===u)||{};return `<div><p><b>${u}</b> ${esc(un.n||'')}</p><p class="muted">Menjawab butir ${(d.keluaran||[]).join(', ')} · porsi waktu kerja ± ${d.porsi||0} menit</p><button class="dit-link" data-dit-materi="${u}">Buka panduan DIT unit ${u}</button></div>`}).join('')}</div>
  <div class="cta-row" style="margin-top:16px"><button class="btn btn-primary" data-dit-start="${kp.k}">Mulai simulasi KP${kp.k} (${kp.menit} menit kerja)</button></div>
  ${hist.length?`<h3 style="margin-top:22px">Riwayat KP${kp.k}</h3><div class="table-scroll"><table><thead><tr><th>Tanggal</th><th>Ceklis keluaran</th><th>Pertanyaan asesor</th></tr></thead><tbody>${hist.map(h=>`<tr><td>${new Date(h.t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</td><td><b>${h.p}%</b> (${h.c}/${h.n} butir)</td><td>${h.qa?h.qo+' dari '+h.qa+' dijawab lancar':'belum dicoba'}</td></tr>`).join('')}</tbody></table></div>`:''}`}

 const ditLeft=()=>D.pause!=null?D.pause:D.end-Date.now();
 function ditStart(k){const G=ditOf(),kp=G&&G.kp.find(x=>x.k===k);if(!kp)return;st.kp=k;
  D={kp:k,fase:0,end:Date.now()+kp.menit*60000,pause:null,c:{},asked:[],cur:null,ok:{},used:[0,0,0],done:false};
  clearInterval(dtimer);dtimer=setInterval(ditTick,1000);render();ditScroll()}
 function ditNext(auto){if(!D||D.done)return;const G=ditOf(),kp=G.kp.find(x=>x.k===D.kp),dur=faseMenit(G,kp);
  D.used[D.fase]=Math.min(dur[D.fase]*60000,Math.max(0,dur[D.fase]*60000-ditLeft()));D.habis=auto?D.fase:null;
  if(D.fase<FASE.length-1){D.fase++;D.end=Date.now()+dur[D.fase]*60000;D.pause=null}else{ditSelesai();return}
  if(st.tab==='dit'){render();if(!auto)ditScroll()}}
 function ditSelesai(){const G=ditOf(),kp=G.kp.find(x=>x.k===D.kp),dur=faseMenit(G,kp),m=mem();
  if(!D.used[D.fase])D.used[D.fase]=Math.min(dur[D.fase]*60000,Math.max(0,dur[D.fase]*60000-ditLeft()));
  clearInterval(dtimer);D.done=true;const all=ditItems(kp).flatMap(g=>g.items),c=all.filter(x=>D.c[x.id]).length,p=all.length?Math.round(c/all.length*100):0;
  const r=(m.dit[kp.k]=m.dit[kp.k]||{r:[]}).r;r.push({t:Date.now(),p,c,n:all.length,qa:D.asked.length,qo:D.asked.filter(id=>D.ok[id]).length});if(r.length>10)r.splice(0,r.length-10);persist();
  if(st.tab==='dit'){render();ditScroll()}}
 function ditTick(){if(!D||D.done){clearInterval(dtimer);return}const left=ditLeft();
  if(left<=0&&D.pause==null){ditNext(true);return}
  const el=$('#dit-timer');if(el){el.textContent=fmt(left);el.classList.toggle('low',left<5*60000)}ditPace()}
 // Petunjuk laju: pada menit ke-n waktu kerja, unit mana yang idealnya sedang dikerjakan.
 function ditPace(){const el=$('#dit-pace');if(!el||!D||D.fase!==0)return;const G=ditOf(),kp=G.kp.find(x=>x.k===D.kp),s=S();
  const menit=Math.min(kp.menit,Math.floor((kp.menit*60000-ditLeft())/60000)+1);let acc=0,cur=kp.unit[kp.unit.length-1];
  for(const u of kp.unit){acc+=(ditUnit(u)||{}).porsi||0;if(menit<=acc){cur=u;break}}
  el.textContent=`Menit ke-${menit} dari ${kp.menit}: sesuai rencana waktu, Anda idealnya sedang mengerjakan unit ${cur} (${(s.unit.find(x=>x.k===cur)||{}).n||''}).`}
 function ditScroll(){const el=$('#sub-tabs');if(el)el.scrollIntoView({block:'start'})}
 function ditTop(){const h=$('.site-head'),el=$('#sim')&&$('#sim').parentNode;if(h&&el)el.style.setProperty('--dit-top',(getComputedStyle(h).position==='sticky'?h.offsetHeight:0)+6+'px')}
 function ditQHtml(kp){const pool=ditPool(kp),q=pool.find(x=>x.id===D.cur),s=S(),un=q?(s.unit.find(x=>x.k===q.u)||{}):{};
  return `<h3>Pertanyaan asesor</h3>${q?`<p class="dit-qtext">${esc(q.q)}</p><p class="muted">Jawab lisan 60–90 detik: mulai dari isi slide Anda, sebut klausul atau peraturannya, tutup dengan contoh dari kasus.</p>
   <details class="pd"><summary>Buka poin jawaban</summary><div class="pd-body"><p><span class="dit-pill">ISO 50001:2018 klausul ${esc(q.kl)}</span> <span class="dit-pill">unit ${q.u} · ${esc(un.n||'')}</span></p><p>${esc(q.a)}</p></div></details>
   <label class="chk"><input type="checkbox" data-dit-qok="${q.id}" ${D.ok[q.id]?'checked':''}> Bisa saya jawab lancar tanpa membuka kunci</label>`:`<p class="muted">Asesor bertanya untuk menguji apakah Anda menguasai isi slide sendiri. Tekan tombol di bawah untuk menerima satu pertanyaan acak dari bank pertanyaan unit ${kp.unit.join(', ')} (${pool.length} pertanyaan).</p>`}
   <div class="cta-row"><button class="btn ${D.fase===2?'btn-primary':'btn-ghost'}" data-dit-ask>${q?'Pertanyaan berikutnya':'Minta pertanyaan asesor'}</button></div>
   <p class="muted" id="dit-qn">${D.asked.length?`Sudah muncul ${D.asked.length} dari ${pool.length} pertanyaan · ${D.asked.filter(id=>D.ok[id]).length} dijawab lancar`:''}</p>`}
 function ditAsk(){if(!D||D.done)return;const kp=ditOf().kp.find(x=>x.k===D.kp),pool=ditPool(kp);if(!pool.length)return;
  let sisa=pool.filter(x=>!D.asked.includes(x.id));if(!sisa.length)sisa=pool.filter(x=>x.id!==D.cur);
  D.cur=sisa[Math.floor(Math.random()*sisa.length)].id;if(!D.asked.includes(D.cur))D.asked.push(D.cur);const box=$('#dit-q');if(box)box.innerHTML=ditQHtml(kp)}
 function ditJalan(s,m,G){const kp=G.kp.find(x=>x.k===D.kp),dur=faseMenit(G,kp),grp=ditItems(kp),all=grp.flatMap(g=>g.items),nc=all.filter(x=>D.c[x.id]).length,f=D.fase;
  const tip=['Baca kasus, tulis asumsi, lalu susun slide butir demi butir. Centang sebuah butir hanya bila isinya sudah benar-benar ada di slide Anda.','Presentasikan dengan suara keras seolah di depan asesor. Ikuti alokasi waktu di bawah dan jangan membaca slide.','Minta pertanyaan asesor satu per satu, jawab lisan, baru buka poin jawabannya.'][f];
  const qcard=`<div class="card dit-qcard" id="dit-q">${ditQHtml(kp)}</div>`;
  const cek=`<div class="card"><h3>Ceklis isi presentasi <em id="dit-cn">${nc}/${all.length}</em></h3><p class="muted">Dikelompokkan menurut informasi yang wajib ada. Ini penilaian mandiri: jujurlah, karena ringkasan akhir menampilkan butir yang belum dicentang.</p>
   ${grp.map(g=>`<div class="dit-grp"><h4>${g.n}. ${esc(g.t)}</h4>${g.items.map(x=>`<label class="chk"><input type="checkbox" data-dit-c="${x.id}" ${D.c[x.id]?'checked':''}><span>${esc(x.t)} <small class="muted">unit ${x.u}</small></span></label>`).join('')}</div>`).join('')}</div>`;
  const kasus=`<details class="unit" ${f===0?'open':''}><summary><b>Kasus</b> KP${kp.k} · ${esc(kp.judul)}</summary><div class="elems"><p>${esc(kp.kasus)}</p><p><b>Tugas:</b> ${esc(kp.tugas)}</p></div></details>`;
  const rencana=`<details class="unit" ${f===0?'open':''}><summary><b>Rencana waktu</b> ${kp.menit} menit <em>${kp.unit.map(u=>(ditUnit(u)||{}).porsi||0).join(' + ')}</em></summary><div class="elems">${kp.unit.map(u=>{const d=ditUnit(u)||{},un=s.unit.find(x=>x.k===u)||{};return `<h4>Unit ${u} · ${esc(un.n||'')} · ± ${d.porsi||0} menit</h4><div class="dit-langkah">${(d.langkah||[]).map(x=>`<div><b>${x.m} mnt</b><span>${esc(x.t)}</span></div>`).join('')}</div>`}).join('')}</div></details>`;
  const saji=`<div class="card"><h3>Alokasi presentasi ${G.presentasi} menit</h3><div class="dit-langkah">${kp.saji.map(x=>`<div><b>${x.m} mnt</b><span>${esc(x.t)}</span></div>`).join('')}</div></div>`;
  return `<div class="dit-run"><div class="dit-head"><div class="dit-fase"><small>KP${kp.k} · tahap ${f+1} dari ${FASE.length}</small><b>${FASE[f][1]} · ${dur[f]} menit</b></div><b id="dit-timer"${ditLeft()<5*60000?' class="low"':''}>${fmt(ditLeft())}</b>
   <div class="dit-btns"><button class="btn btn-ghost" data-dit-pause>${D.pause!=null?'Lanjutkan':'Jeda'}</button><button class="btn btn-primary" data-dit-next>${f<2?'Lanjut ke '+FASE[f+1][1].toLowerCase():'Selesai'}</button></div></div>
  <div class="dit-stepper">${FASE.map(([,l],i)=>`<div class="${i<f?'done':i===f?'cur':''}"><b>${i+1}. ${l}</b><span>${dur[i]} menit</span></div>`).join('')}</div>
  ${D.habis!=null&&D.habis===f-1?`<p class="dit-note">Jatah ${FASE[f-1][1].toLowerCase()} habis. Simulasi berpindah otomatis ke tahap ${FASE[f][1].toLowerCase()}, seperti saat asesor menghentikan pekerjaan Anda.</p>`:''}
  <p>${tip}</p>${f===0?'<p class="muted" id="dit-pace"></p>':''}
  ${f===2?qcard:''}${f===1?saji:''}${kasus}${f===0?rencana:''}${cek}${f===2?'':qcard}
  <div class="cta-row" style="margin-top:14px"><button class="btn btn-ghost" data-dit-end>Akhiri dan lihat ringkasan</button><button class="btn btn-ghost" data-dit-cancel>Batalkan simulasi</button></div></div>`}
 function ditHasil(s,m,G){const kp=G.kp.find(x=>x.k===D.kp),dur=faseMenit(G,kp),grp=ditItems(kp),all=grp.flatMap(g=>g.items),nc=all.filter(x=>D.c[x.id]).length,p=all.length?Math.round(nc/all.length*100):0,pool=ditPool(kp);
  const kosong=grp.map(g=>({...g,items:g.items.filter(x=>!D.c[x.id])})).filter(g=>g.items.length),qo=D.asked.filter(id=>D.ok[id]).length,ragu=D.asked.filter(id=>!D.ok[id]).map(id=>pool.find(x=>x.id===id)).filter(Boolean);
  const next=G.kp.find(x=>x.k===kp.k+1),bolong=grp.some(g=>g.items.length&&g.items.every(x=>!D.c[x.id])),ok=p>=80&&!bolong;
  return `<div class="exam"><div class="result ${ok?'ok':'no'}"><b>${p}%</b><div><h3>Ringkasan Simulasi DIT KP${kp.k}: ${ok?'isi presentasi hampir lengkap':'masih ada butir yang kosong'}</h3><p>${nc} dari ${all.length} butir ceklis ada di slide Anda. ${bolong?'Ada informasi wajib yang sama sekali belum terisi; pada asesmen nyata bagian itu berisiko dinilai belum kompeten.':'Semua informasi wajib sudah tersentuh.'}</p></div></div>
  <div class="grid2"><div class="card"><h3>Waktu terpakai</h3><div class="table-scroll" style="margin-top:8px"><table class="dit-waktu"><thead><tr><th>Tahap</th><th>Jatah</th><th>Terpakai</th></tr></thead><tbody>${FASE.map(([,l],i)=>`<tr><td>${l}</td><td>${dur[i]} menit</td><td>${D.used[i]>=1000?fmt(D.used[i]):'dilewati'}</td></tr>`).join('')}</tbody></table></div></div>
  <div class="card"><h3>Pertanyaan asesor</h3><p>${D.asked.length?`${D.asked.length} dari ${pool.length} pertanyaan dicoba, ${qo} dijawab lancar.`:'Anda belum mencoba pertanyaan asesor. Tahap tanya-jawab ikut menentukan keputusan asesor.'}</p>${ragu.length?`<p class="muted">Ulangi yang belum lancar:</p>${ragu.map(q=>`<details class="pd"><summary>${esc(q.q)}</summary><div class="pd-body"><p><span class="dit-pill">ISO 50001:2018 klausul ${esc(q.kl)}</span> <span class="dit-pill">unit ${q.u}</span></p><p>${esc(q.a)}</p></div></details>`).join('')}`:''}</div></div>
  <h3 style="margin-top:22px">Butir yang belum ada di slide Anda</h3>${kosong.length?kosong.map(g=>`<div class="dit-grp"><h4>${g.n}. ${esc(g.t)}</h4><ul class="salah">${g.items.map(x=>`<li>${esc(x.t)} <button class="dit-link" data-dit-materi="${x.u}">panduan unit ${x.u}</button></li>`).join('')}</ul></div>`).join(''):'<p class="muted">Tidak ada. Semua butir ceklis sudah Anda centang; pastikan itu benar-benar tertulis di slide, bukan hanya diucapkan.</p>'}
  <h3 style="margin-top:22px">Empat hal yang dinilai asesor saat presentasi dan tanya-jawab</h3><div class="grid2">${G.kriteria.map((k,i)=>`<div class="card"><h3>${i+1}. ${esc(k.t)}</h3><p>${esc(k.d)}</p></div>`).join('')}</div>
  <p class="muted" style="margin-top:12px">Keputusan K atau BK tetap ditetapkan asesor per unit. Skor di atas hanya penilaian mandiri atas kelengkapan isi, bukan nilai resmi.</p>
  <div class="cta-row" style="margin-top:14px"><button class="btn btn-primary" data-dit-start="${kp.k}">Ulangi KP${kp.k}</button>${next?`<button class="btn btn-ghost" data-dit-start="${next.k}">Lanjut ke KP${next.k} · ${esc(next.judul)}</button>`:''}<button class="btn btn-ghost" data-dit-back>Kembali ke pilihan KP</button></div></div>`}
 function ditRoute(){const h=/^#dit(?:-kp(\d))?$/.exec(location.hash||'');if(!h)return false;const k=Object.keys(window.DIT||{})[0];if(!k)return false;
  if(D&&st.skema!==k){clearInterval(dtimer);D=null}st.skema=k;st.tab='dit';if(h[1]&&!(D&&!D.done))st.kp=+h[1];if(D&&D.done&&h[1])D=null;return true}

 // ---------- esai & lisan ----------
 function vEsai(s,m){return `<p>Di ujikom, esai dinilai dari <b>kelengkapan poin kunci</b> dan urutan logika, bukan panjang tulisan. Tulis jawaban Anda, buka kunci, lalu centang poin yang sudah Anda sebut. Skor Anda adalah porsi poin yang tercakup.</p>
  ${s.esai.map((e,i)=>{const r=m.esai[i]||{txt:'',c:[]};const sc=Math.round(r.c.length/e.k.length*100);return `<details class="unit"><summary><b>Kasus ${i+1}</b> ${esc(e.q.slice(0,90))}… <em>${sc}%</em></summary><div class="elems"><p>${esc(e.q)}</p>
   <textarea data-esai="${i}" placeholder="Tulis jawaban Anda di sini (poin-poin boleh)">${esc(r.txt)}</textarea>
   <details><summary>Buka kunci penilaian (${e.k.length} poin)</summary><ul class="keys">${e.k.map((k,j)=>`<li><label><input type="checkbox" data-esai-k="${i}|${j}" ${r.c.includes(j)?'checked':''}> ${esc(k)}</label></li>`).join('')}</ul>${e.t?`<p class="muted">${esc(e.t)}</p>`:''}</details></div></details>`}).join('')}`}
 function vLisan(s,m){return `<p>Pertanyaan lisan diajukan asesor untuk menggali pemahaman di balik bukti Anda. Latih menjawab <b>dalam 60–90 detik</b>, dengan struktur: definisi, langkah, contoh dari pengalaman sendiri. Tandai yang sudah Anda kuasai.</p>
  <div class="lisan">${s.lisan.map((l,i)=>`<div class="card lq ${m.lisan[i]?'done':''}"><p><b>${i+1}.</b> ${esc(l.q)}</p><details><summary>Poin yang dicari asesor</summary><p>${esc(l.k)}</p></details><label class="chk"><input type="checkbox" data-lisan="${i}" ${m.lisan[i]?'checked':''}> Sudah bisa saya jawab lancar</label></div>`).join('')}</div>`}

 // ---------- portofolio & kesiapan ----------
 function vPorto(s,m){const tot=s.unit.reduce((n,u)=>n+u.e.length,0),k=Object.values(m.apl).filter(v=>v==='K').length;
  const last=m.tulis.slice(-3),avg=last.length?Math.round(last.reduce((a,h)=>a+h.p,0)/last.length):0;
  const es=s.esai.length?Math.round(s.esai.reduce((a,e,i)=>a+((m.esai[i]||{c:[]}).c.length/e.k.length),0)/s.esai.length*100):0;
  const li=Math.round(Object.values(m.lisan).filter(Boolean).length/s.lisan.length*100);
  const po=Math.round(Object.values(m.porto).filter(Boolean).length/s.portofolio.length*100);
  const apl=Math.round(k/tot*100);const MU=Object.keys((window.MATERI||{})[st.skema]||{}).length,ma=MU?Math.round(Object.values(m.materi).filter(Boolean).length/MU*100):0;
  // Skema yang punya tugas DIT: nilai terbaik ceklis tiap KP ikut dihitung.
  const G=ditOf(),di=G?Math.round(G.kp.reduce((a,x)=>{const r=(m.dit[x.k]||{}).r||[];return a+(r.length?Math.max(...r.map(y=>y.p)):0)},0)/G.kp.length):null;
  const bagian=[ma,apl,avg,es,li,po].concat(di==null?[]:[di]),total=Math.round(bagian.reduce((a,b)=>a+b,0)/bagian.length);
  const bar=(l,v,note)=>`<div class="kes"><span>${l}</span><div class="progress"><s style="width:${v}%"></s><span>${v}%</span></div><small>${note}</small></div>`;
  return `<div class="grid2"><div class="card"><h3>Ceklis portofolio</h3><p class="muted">Centang yang sudah Anda miliki dalam bentuk yang bisa diperlihatkan.</p>${s.portofolio.map((p,i)=>`<label class="chk"><input type="checkbox" data-porto="${i}" ${m.porto[i]?'checked':''}> ${esc(p)}</label>`).join('')}</div>
  <div class="card"><h3>Indeks kesiapan ujikom</h3><div class="big ${total>=75?'ok':total>=50?'mid':'no'}">${total}%</div>
   ${bar('Materi dipelajari',ma,'Target: semua unit')}${bar('Asesmen mandiri (elemen K)',apl,'Target: semua elemen K dengan bukti')}${bar('Tes tulis (rata-rata 3 terakhir)',avg,'Target: ≥ 80% konsisten, tanpa unit kosong')}${bar('Esai (poin kunci tercakup)',es,'Target: ≥ 80% tiap kasus')}${bar('Lisan (dikuasai)',li,'Target: 100%')}${di==null?'':bar('Simulasi DIT (ceklis terbaik tiap KP)',di,'Target: ≥ 80% di ketiga KP')}${bar('Portofolio',po,'Target: ≥ 80% berkas tersedia')}
   <p class="muted">${total>=75?'Anda siap mendaftar. Rapikan bukti ke dalam map per unit, urut sesuai kode unit.':total>=50?'Tutup dulu bagian yang di bawah 60%. Portofolio dan asesmen mandiri paling sering jadi penyebab BK.':'Mulai dari asesmen mandiri: ia memberi tahu bukti apa yang belum Anda punya.'}</p></div></div>
  <div class="card" style="margin-top:16px"><h3>Cara lolos: yang membedakan K dan BK</h3><ol>
   <li><b>Bukti mengalahkan hafalan.</b> Asesor memutuskan per unit berdasarkan bukti VATM. Satu laporan nyata yang Anda kerjakan sendiri lebih kuat dari skor tes tulis tinggi.</li>
   <li><b>Isi APL-02 jujur dan spesifik.</b> Tulis nama dokumen dan halaman, bukan "ada". Asesor akan memintanya.</li>
   <li><b>Kuasai istilah standar.</b> Ujian ditulis dengan bahasa SKKNI dan standar acuan (ISO 50001, IPMVP, SNI). Jawab dengan istilah yang sama.</li>
   <li><b>Setiap unit harus tersentuh.</b> Keputusan BK pada satu unit berarti sertifikat belum terbit. Jangan mengabaikan unit "ringan" seperti rapat pembukaan atau dokumentasi.</li>
   <li><b>Siapkan satu kasus andalan dengan angka.</b> Hampir semua pertanyaan lisan bisa dijawab lewat satu proyek nyata yang Anda hafal detailnya: data sebelum, tindakan, hasil, pelajaran.</li>
   <li><b>Keselamatan dan etika selalu ditanya.</b> Prosedur APD saat mengukur, kerahasiaan data klien, dan integritas data (tidak mengubah baseline) adalah KUK yang sering jadi penentu.</li>
   <li><b>Minta umpan balik.</b> Jika BK, tanyakan unit dan elemen mana; Anda bisa mengulang bagian itu saja pada jadwal berikutnya.</li></ol></div>`}

 // ---------- events ----------
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const m=mem();
  if(b.dataset.skema){st.skema=b.dataset.skema;st.tab='ringkas';T=null;clearInterval(dtimer);D=null;render();return}
  if(b.dataset.ditKp){st.kp=+b.dataset.ditKp;render();return}
  if(b.dataset.ditStart){ditStart(+b.dataset.ditStart);return}
  if(b.dataset.ditOpen){st.tab='dit';T=null;if(!(D&&!D.done)){D=null;st.kp=+b.dataset.ditOpen}render();ditScroll();return}
  if(b.dataset.ditMateri){st.tab='materi';render();const d=document.getElementById('materi-'+b.dataset.ditMateri);if(d){d.open=true;d.scrollIntoView({block:'start'})}return}
  if(b.hasAttribute('data-dit-pause')){if(!D||D.done)return;if(D.pause==null)D.pause=Math.max(0,D.end-Date.now());else{D.end=Date.now()+D.pause;D.pause=null}b.textContent=D.pause!=null?'Lanjutkan':'Jeda';ditTick();return}
  if(b.hasAttribute('data-dit-next')){ditNext(false);return}
  if(b.hasAttribute('data-dit-end')){if(D&&!D.done)ditSelesai();return}
  if(b.hasAttribute('data-dit-cancel')){if(confirm('Batalkan simulasi ini? Ceklis dan catatan waktu tidak disimpan.')){clearInterval(dtimer);D=null;render();ditScroll()}return}
  if(b.hasAttribute('data-dit-back')){D=null;render();ditScroll();return}
  if(b.hasAttribute('data-dit-ask')){ditAsk();return}
  if(b.dataset.tab){st.tab=b.dataset.tab;T=null;render();return}
  if(b.dataset.apl){m.apl[b.dataset.apl]=b.dataset.v;persist();render();return}
  if(b.hasAttribute('data-apl-reset')){if(confirm('Kosongkan seluruh asesmen mandiri skema ini?')){m.apl={};persist();render()}return}
  if(b.hasAttribute('data-apl-print')){printApl();return}
  if(b.hasAttribute('data-tulis-start')){startTulis();return}
  if(b.hasAttribute('data-tulis-finish')){if(T&&Object.keys(T.ans).length<T.q.length&&!confirm('Masih ada soal kosong. Kumpulkan sekarang?'))return;finishTulis();return}});
 document.addEventListener('change',e=>{const t=e.target,m=mem();
  if(t.name&&/^q\d+$/.test(t.name)&&T){const k=+t.name.slice(1);T.ans[k]=+t.value;const n=Object.keys(T.ans).length;const h=$('.exam-head span');if(h)h.textContent=`Terjawab ${n}/${T.q.length}`;if(m.hint!==false)showHint(k);return}
  if(t.id==='hint-mode'){m.hint=t.checked;persist();return}
  if(t.dataset.ditC&&D){D.c[t.dataset.ditC]=t.checked;const all=ditItems(ditOf().kp.find(x=>x.k===D.kp)).flatMap(g=>g.items),el=$('#dit-cn');if(el)el.textContent=all.filter(x=>D.c[x.id]).length+'/'+all.length;return}
  if(t.dataset.ditQok&&D){D.ok[t.dataset.ditQok]=t.checked;const el=$('#dit-qn'),n=ditPool(ditOf().kp.find(x=>x.k===D.kp)).length;if(el)el.textContent=`Sudah muncul ${D.asked.length} dari ${n} pertanyaan · ${D.asked.filter(id=>D.ok[id]).length} dijawab lancar`;return}
  if(t.dataset.esaiK){const [i,j]=t.dataset.esaiK.split('|').map(Number);const r=m.esai[i]=m.esai[i]||{txt:'',c:[]};r.c=t.checked?[...new Set([...r.c,j])]:r.c.filter(x=>x!==j);persist();const d=t.closest('details.unit');if(d){const em=d.querySelector('summary em');if(em)em.textContent=Math.round(r.c.length/S().esai[i].k.length*100)+'%'}return}
  if(t.dataset.lisan!==undefined){m.lisan[t.dataset.lisan]=t.checked;persist();t.closest('.lq').classList.toggle('done',t.checked);return}
  if(t.dataset.porto!==undefined){m.porto[t.dataset.porto]=t.checked;persist();return}
  if(t.dataset.materi!==undefined){m.materi[t.dataset.materi]=t.checked;persist();const d=t.closest('details.lesson');if(d){const em=d.querySelector('summary em');if(em)em.textContent=t.checked?'✓ selesai':''}return}});
 document.addEventListener('click',e=>{const y=e.target.closest('.ytbox');if(y){const id=y.dataset.yt;y.outerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="Video YouTube" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;return}
  const nx=e.target.closest('a[data-next]');if(nx){e.preventDefault();const cur=nx.closest('details');if(cur)cur.open=false;const d=document.getElementById('materi-'+nx.dataset.next);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}}});
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('ytbox'))e.target.click()});
 document.addEventListener('input',e=>{const t=e.target,m=mem();
  if(t.dataset.esai!==undefined){const r=m.esai[t.dataset.esai]=m.esai[t.dataset.esai]||{txt:'',c:[]};r.txt=t.value;persist()}
  if(t.dataset.bukti){m.apl[t.dataset.bukti+'#b']=t.value;persist()}});
 function printApl(){const s=S(),m=mem();const w=window.open('','_blank');if(!w)return;
  w.document.write(`<!doctype html><title>APL-02 ${esc(s.nama)}</title><style>body{font:13px/1.5 Arial,sans-serif;padding:24px;color:#111}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:6px;vertical-align:top}th{background:#eee}h1{font-size:18px}</style>
  <h1>FR.APL.02 Asesmen Mandiri (latihan) · ${esc(s.nama)} · ${esc(s.skkni)}</h1><p>Dicetak ${new Date().toLocaleDateString('id-ID')} dari Electra Skill Academy. Bukan formulir resmi LSP.</p>
  <table><tr><th>Unit</th><th>Elemen</th><th>K/BK</th><th>Bukti</th></tr>${s.unit.map(u=>u.e.map((e,i)=>`<tr><td>${u.k} ${esc(u.n)}</td><td>${esc(e)}</td><td>${esc(m.apl[u.k+'|'+i]||'')}</td><td>${esc(m.apl[u.k+'|'+i+'#b']||'')}</td></tr>`).join('')).join('')}</table>`);w.document.close();w.print()}

 // Tautan langsung dari modul: /sertifikasi-energi/#dit atau #dit-kp1..3.
 window.addEventListener('hashchange',()=>{if(ditRoute()){render();ditScroll()}});
 window.addEventListener('resize',ditTop);
 const awal=ditRoute();render();if(awal){ditScroll();window.addEventListener('load',()=>{ditTop();ditScroll()})}
})();
