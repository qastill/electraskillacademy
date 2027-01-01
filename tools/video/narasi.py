# Pekerja mesin suara: membaca daftar modul, menyimpan tiap kalimat (agar revisi
# hanya membuat ulang kalimat yang berubah), lalu merangkai rekaman dan waktunya.
# Dipanggil oleh tools/video/suara.mjs.
import sys, json, os, hashlib, numpy as np, soundfile as sf, sherpa_onnx as s
M, TUGAS, SIMPAN, LANGKAH = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
t = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=M+'/duration_predictor.onnx', text_encoder=M+'/text_encoder.onnx', vector_estimator=M+'/vector_estimator.onnx', vocoder=M+'/vocoder.onnx', tts_json=M+'/tts.json', unicode_indexer=M+'/unicode_indexer.bin', voice_style=M+'/voice.bin'), num_threads=2)))
sr = t.sample_rate
def ucap(x, sid, v):
    f = os.path.join(SIMPAN, hashlib.sha1(f'{x}|{sid}|{v}|{LANGKAH}'.encode()).hexdigest() + '.wav')
    if os.path.exists(f): return sf.read(f, dtype='float32')[0]
    g = s.GenerationConfig(); g.sid = sid; g.num_steps = LANGKAH; g.speed = v; g.extra = {'lang': 'id'}
    a = np.array(t.generate(x, g).samples, 'float32'); k = np.where(np.abs(a) > .01)[0]; a = a[max(0, k[0]-800):k[-1]+2500]
    sf.write(f + '.tmp.wav', a, sr); os.replace(f + '.tmp.wav', f); return a
def alas(d):  # akor sinus lembut buatan sendiri
    R = 24000; x = np.arange(int(d*R))/R; o = np.zeros(len(x)); L = 6.0; A = [[220,277.18,329.63,415.3],[185,220,277.18,329.63],[146.83,220,293.66,369.99],[164.81,207.65,246.94,329.63]]
    for k in range(int(d/L)+1):
        a, b = max(0, int((k*L-1.2)*R)), min(len(x), int(((k+1)*L+1.2)*R)); q = x[a:b]-k*L; e = np.sin(np.clip((q+1.2)/2.4,0,1)*np.clip((L+1.2-q)/2.4,0,1)*np.pi/2)**2
        for j, f in enumerate(A[k%4]): o[a:b] += e*np.sin(2*np.pi*f*x[a:b]+j)/(j+1.6)
        for n in range(8):
            a = int((k*L+n*L/8)*R); u = x[a:a+int(1.6*R)]-k*L-n*L/8; f = A[k%4][[0,2,1,3,2,1,3,2][n]]*2; o[a:a+len(u)] += .5*np.sin(2*np.pi*f*u)*np.exp(-u*4)*np.minimum(np.maximum(u,0)*200,1)
    o *= np.minimum(1, np.minimum(x/1.5, (d-x)/2.5)); return o/np.abs(o).max()
for m in json.load(open(TUGAS)):
    pos = 2.6; bagian = [np.zeros(int(pos*sr), 'float32')]; w = []
    for x, jeda in m['kalimat']:
        a = ucap(x, m['sid'], m['laju']); d = len(a)/sr; w.append([round(pos, 2), round(d, 2)]); n = np.zeros(int(jeda*sr), 'float32'); bagian += [a, n]; pos += (len(a)+len(n))/sr
    bagian.append(np.zeros(int(3.2*sr), 'float32')); y = np.concatenate(bagian); d = len(y)/sr
    sf.write(m['keluar'] + '.suara.wav', y/np.abs(y).max()*.89, sr); sf.write(m['keluar'] + '.alas.wav', (alas(d)*.5).astype('float32'), 24000)
    json.dump({'durasi': round(d, 2), 'waktu': w}, open(m['keluar'] + '.json', 'w')); print(m['kode'], round(d, 1), flush=True)
