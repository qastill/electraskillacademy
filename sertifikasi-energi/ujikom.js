// Simulasi ujikom LSP Energi: asesmen mandiri, tes tulis, esai, lisan, portofolio.
// Data: window.UJIKOM (ujikom-data.js). Progres disimpan di localStorage per skema.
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
 const mem=()=>{const m=save[st.skema]=save[st.skema]||{apl:{},tulis:[],esai:{},lisan:{},porto:{}};m.materi=m.materi||{};return m};
 const TABS=[['ringkas','Ringkasan skema'],['materi','Materi belajar'],['apl','APL-02 Asesmen mandiri'],['tulis','Tes tulis PG'],['esai','Tes esai'],['lisan','Tes lisan'],['porto','Portofolio & kesiapan']];

 // ---------- alur umum ----------
 $('#alur').innerHTML=U.alur.map(a=>`<div class="step"><i>${a.k}</i><div><h3>${esc(a.t)}</h3><p>${esc(a.d)}</p></div></div>`).join('');
 $('#vatm').innerHTML=U.vatm.map(([a,b])=>`<div class="card"><h3>${a}</h3><p>${esc(b)}</p></div>`).join('');

 // ---------- render ----------
 function render(){const s=S(),m=mem();
  $('#skema-tabs').innerHTML=KEYS.map(k=>`<button role="tab" aria-selected="${k===st.skema}" data-skema="${k}">${esc(U.skema[k].nama)}</button>`).join('');
  $('#sub-tabs').innerHTML=TABS.map(([k,l])=>`<button role="tab" aria-selected="${k===st.tab}" data-tab="${k}">${l}</button>`).join('');
  $('#sim').innerHTML=({ringkas:vRingkas,materi:vMateri,apl:vApl,tulis:vTulis,esai:vEsai,lisan:vLisan,porto:vPorto})[st.tab](s,m);
  if(st.tab==='tulis')tulisInit(s,m);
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
  return `<p>Satu pelajaran untuk tiap unit kompetensi: tujuan, konsep inti, <b>mind map</b>, angka dan rumus kunci, langkah praktik, <b>materi pendalaman</b> (standar, rumus, contoh perhitungan, jebakan ujian), kesalahan umum, dan video rujukan. Pelajari berurutan, lalu kerjakan asesmen mandiri dan tes tulis 50 soal.</p>
  <div class="progress"><s style="width:${units.length?done/units.length*100:0}%"></s><span>${done}/${units.length} pelajaran selesai</span></div>
  ${units.map((u,i)=>{const L=M[u.k];return `<details class="unit lesson" id="materi-${u.k}"><summary><b>${u.k}</b> ${esc(u.n)} <em>${m.materi[u.k]?'✓ selesai':L.video.length+' video'}</em></summary><div class="elems">
   <div class="grid2"><div><h4>Tujuan belajar</h4><ul>${L.tujuan.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h4>Bukti yang dicari asesor</h4><p class="muted">${esc(u.b)}</p><h4>Elemen kompetensi</h4><ol>${u.e.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div></div>
   <h4>Konsep inti</h4>${L.konsep.map(x=>`<p>${esc(x)}</p>`).join('')}
   <h4>Mind map</h4>${mindmap(L.map)}
   <div class="grid2"><div><h4>Angka dan rumus kunci</h4><ul class="kunci">${L.kunci.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h4>Kesalahan umum</h4><ul class="salah">${L.salah.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
   <h4>Langkah praktik</h4><div class="steps">${L.praktik.map((x,j)=>`<div><i>${j+1}</i><span>${esc(x)}</span></div>`).join('')}</div>
   ${Array.isArray(L.pendalaman)&&L.pendalaman.length?`<h4>Materi pendalaman</h4><p class="muted">Bahan belajar lengkap unit ini: landasan standar, rumus dan nilai acuan, prosedur, contoh perhitungan, jebakan ujian. Buka tiap bab.</p>${L.pendalaman.map(b=>`<details class="pd"><summary>${esc(b.h)}</summary><div class="pd-body">${(b.p||[]).map(x=>`<p>${esc(x)}</p>`).join('')}${b.tabel&&Array.isArray(b.tabel.head)?`<div class="table-scroll"><table><thead><tr>${b.tabel.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(b.tabel.rows||[]).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}${b.contoh?`<div class="pd-contoh"><b>Contoh kerja:</b> ${esc(b.contoh.soal)}<ol>${(b.contoh.langkah||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><b>Hasil:</b> ${esc(b.contoh.hasil)}</div>`:''}</div></details>`).join('')}`:''}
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
  const apl=Math.round(k/tot*100);const MU=Object.keys((window.MATERI||{})[st.skema]||{}).length,ma=MU?Math.round(Object.values(m.materi).filter(Boolean).length/MU*100):0;const total=Math.round((ma+apl+avg+es+li+po)/6);
  const bar=(l,v,note)=>`<div class="kes"><span>${l}</span><div class="progress"><s style="width:${v}%"></s><span>${v}%</span></div><small>${note}</small></div>`;
  return `<div class="grid2"><div class="card"><h3>Ceklis portofolio</h3><p class="muted">Centang yang sudah Anda miliki dalam bentuk yang bisa diperlihatkan.</p>${s.portofolio.map((p,i)=>`<label class="chk"><input type="checkbox" data-porto="${i}" ${m.porto[i]?'checked':''}> ${esc(p)}</label>`).join('')}</div>
  <div class="card"><h3>Indeks kesiapan ujikom</h3><div class="big ${total>=75?'ok':total>=50?'mid':'no'}">${total}%</div>
   ${bar('Materi dipelajari',ma,'Target: semua unit')}${bar('Asesmen mandiri (elemen K)',apl,'Target: semua elemen K dengan bukti')}${bar('Tes tulis (rata-rata 3 terakhir)',avg,'Target: ≥ 80% konsisten, tanpa unit kosong')}${bar('Esai (poin kunci tercakup)',es,'Target: ≥ 80% tiap kasus')}${bar('Lisan (dikuasai)',li,'Target: 100%')}${bar('Portofolio',po,'Target: ≥ 80% berkas tersedia')}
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
  if(b.dataset.skema){st.skema=b.dataset.skema;st.tab='ringkas';T=null;render();return}
  if(b.dataset.tab){st.tab=b.dataset.tab;T=null;render();return}
  if(b.dataset.apl){m.apl[b.dataset.apl]=b.dataset.v;persist();render();return}
  if(b.hasAttribute('data-apl-reset')){if(confirm('Kosongkan seluruh asesmen mandiri skema ini?')){m.apl={};persist();render()}return}
  if(b.hasAttribute('data-apl-print')){printApl();return}
  if(b.hasAttribute('data-tulis-start')){startTulis();return}
  if(b.hasAttribute('data-tulis-finish')){if(T&&Object.keys(T.ans).length<T.q.length&&!confirm('Masih ada soal kosong. Kumpulkan sekarang?'))return;finishTulis();return}});
 document.addEventListener('change',e=>{const t=e.target,m=mem();
  if(t.name&&/^q\d+$/.test(t.name)&&T){const k=+t.name.slice(1);T.ans[k]=+t.value;const n=Object.keys(T.ans).length;const h=$('.exam-head span');if(h)h.textContent=`Terjawab ${n}/${T.q.length}`;if(m.hint!==false)showHint(k);return}
  if(t.id==='hint-mode'){m.hint=t.checked;persist();return}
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

 render();
})();
