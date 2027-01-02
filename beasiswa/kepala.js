// Memotong kepala dari foto, seluruhnya di perangkat peserta (MediaPipe Tasks
// Vision, Apache-2.0). Foto tidak pernah dikirim. Mesinnya baru dimuat saat
// peserta memilih foto.
const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0';
const L = 512, T = 620, MUKA = 240, DAGU = [256, 480]; // kotak hasil; tinggi muka dan letak dagu selalu sama
let mesin;
async function siapkan() {
  const { FilesetResolver, FaceLandmarker, ImageSegmenter } = await import(CDN + '/vision_bundle.mjs');
  const berkas = await FilesetResolver.forVisionTasks(CDN + '/wasm');
  const [muka, orang] = await Promise.all([
    FaceLandmarker.createFromOptions(berkas, { baseOptions: { modelAssetPath: '/beasiswa/model/face_landmarker.task' }, runningMode: 'IMAGE', numFaces: 3 }),
    ImageSegmenter.createFromOptions(berkas, { baseOptions: { modelAssetPath: '/beasiswa/model/selfie_segmenter.tflite' }, runningMode: 'IMAGE', outputConfidenceMasks: true, outputCategoryMask: false })]);
  return { muka, orang };
}
const kanvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

export async function potongKepala(berkas) {
  const g = await createImageBitmap(berkas, { imageOrientation: 'from-image' });
  const s = Math.min(1, 1280 / Math.max(g.width, g.height)), foto = kanvas(Math.round(g.width * s), Math.round(g.height * s));
  foto.getContext('2d').drawImage(g, 0, 0, foto.width, foto.height);
  const { muka, orang } = await (mesin ||= siapkan().catch((e) => { mesin = null; throw e; }));
  const semua = muka.detect(foto).faceLandmarks;
  if (!semua.length) return null;
  const ttk = (w, i) => [w[i].x * foto.width, w[i].y * foto.height], jarak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const w = semua.sort((a, b) => jarak(ttk(b, 10), ttk(b, 152)) - jarak(ttk(a, 10), ttk(a, 152)))[0];
  const dahi = ttk(w, 10), dagu = ttk(w, 152), m1 = ttk(w, 33), m2 = ttk(w, 263), skala = MUKA / jarak(dahi, dagu);
  if (jarak(dahi, dagu) < 40) return null; // wajah terlalu kecil
  const miring = Math.atan2(m2[1] - m1[1], m2[0] - m1[0]);

  const hasil = kanvas(L, T), x = hasil.getContext('2d', { willReadFrequently: true });
  const pasang = () => { x.translate(DAGU[0], DAGU[1]); x.rotate(-miring); x.scale(skala, skala); x.translate(-dagu[0], -dagu[1]); x.drawImage(foto, 0, 0); x.resetTransform(); };
  // Warna kulit dari pipi, untuk menyamakan warna tangan pada gambar badan.
  const fx = foto.getContext('2d'), contoh = [50, 280, 101, 330].map((i) => { const [a, b] = ttk(w, i); return fx.getImageData(Math.max(0, a - 3), Math.max(0, b - 3), 6, 6).data; });
  const kulit = [0, 1, 2].map((c) => { const v = contoh.flatMap((d) => [...d].filter((_, i) => i % 4 === c)).sort((a, b) => a - b); return v[v.length >> 1]; });

  x.fillStyle = '#fff'; x.fillRect(0, 0, L, T); pasang();
  const r = orang.segment(hasil), pm = r.confidenceMasks[r.confidenceMasks.length - 1], nilai = pm.getAsFloat32Array(), mw = pm.width, mh = pm.height;
  const topeng = kanvas(mw, mh), tx = topeng.getContext('2d'), d = tx.createImageData(mw, mh);
  nilai.forEach((v, i) => { const t = Math.min(1, Math.max(0, (v - .35) / .4)); d.data[i * 4 + 3] = 255 * t * t * (3 - 2 * t); });
  tx.putImageData(d, 0, 0); r.close();
  // Batas kepala: rambut dan hijab ikut, bahu dan baju tidak. u = lebar muka, v = tinggi muka.
  const lebar = jarak(ttk(w, 234), ttk(w, 454)) * skala, batas = kanvas(L, T), bx = batas.getContext('2d');
  const q = (u, v) => [DAGU[0] + u * lebar, DAGU[1] + v * MUKA];
  bx.filter = 'blur(3px)'; bx.beginPath(); bx.moveTo(...q(-1.5, -3)); bx.lineTo(...q(1.5, -3)); bx.lineTo(...q(1.02, -.55));
  bx.bezierCurveTo(...q(.85, -.3), ...q(.5, -.12), ...q(.3, .05)); bx.lineTo(...q(.27, .5)); bx.lineTo(...q(-.27, .5)); bx.lineTo(...q(-.3, .05));
  bx.bezierCurveTo(...q(-.5, -.12), ...q(-.85, -.3), ...q(-1.02, -.55)); bx.closePath(); bx.fill();

  x.clearRect(0, 0, L, T); pasang();
  x.globalCompositeOperation = 'destination-in'; x.drawImage(topeng, 0, 0, L, T); x.drawImage(batas, 0, 0);
  const webp = hasil.toDataURL('image/webp', .9);
  return { src: webp.startsWith('data:image/webp') ? webp : hasil.toDataURL('image/png'), kulit };
}
