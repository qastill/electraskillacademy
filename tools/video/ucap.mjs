// Mengubah kalimat naskah (angka, satuan, singkatan) menjadi kata yang dibaca
// mesin suara. Aturan satuan dan simbolnya sama dengan narasi PPT (ppt-suara.js).
import { inggris } from './inggris.mjs';
import fs from 'node:fs';
import vm from 'node:vm';
const g = {}; g.window = g; vm.createContext(g); vm.runInContext(fs.readFileSync(new URL('../../ppt-suara.js', import.meta.url), 'utf8'), g);
const SATU = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
export function terbilang(n) {
  if (n < 12) return SATU[n]; if (n < 20) return SATU[n - 10] + ' belas'; const sisa = (b, x) => x ? ' ' + terbilang(x) : '';
  if (n < 100) return SATU[Math.floor(n / 10)] + ' puluh' + sisa(0, n % 10); if (n < 200) return 'seratus' + sisa(0, n - 100); if (n < 1000) return SATU[Math.floor(n / 100)] + ' ratus' + sisa(0, n % 100);
  if (n < 2000) return 'seribu' + sisa(0, n - 1000); for (const [b, nm] of [[1e12, 'triliun'], [1e9, 'miliar'], [1e6, 'juta'], [1e3, 'ribu']]) if (n >= b) return terbilang(Math.floor(n / b)) + ' ' + nm + sisa(0, n % b);
}
const digit = s => [...s].map(c => SATU[+c]).join(' ');
const ANGKA = { 1: 'wan', 2: 'tu', 3: 'tri' }; // susunan voting: 2oo3 = two out of three
const bil = s => { let m; if ((m = s.match(/^(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?$/))) return terbilang(+m[1].replace(/\./g, '')) + (m[2] ? ' koma ' + (m[2].length === 2 && m[2][0] !== '0' ? terbilang(+m[2]) : digit(m[2])) : ''); if ((m = s.match(/^(\d{1,2})\.(\d{2})$/))) return terbilang(+m[1]) + (m[2] === '00' ? '' : ' lewat ' + terbilang(+m[2])); return s.split(/([.,])/).map(x => x === '.' ? 'titik' : x === ',' ? 'koma' : x ? terbilang(+x) : '').join(' '); };
const HURUF = { A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'ef', G: 'ge', H: 'ha', I: 'i', J: 'je', K: 'ka', L: 'el', M: 'em', N: 'en', O: 'o', P: 'pe', Q: 'ki', R: 'er', S: 'es', T: 'te', U: 'u', V: 've', W: 'we', X: 'eks', Y: 'ye', Z: 'zet' };
// Singkatan yang lazim dibaca sebagai kata, bukan dieja.
export const KATA = { SCADA: 'skada', MAPE: 'mape', CUSUM: 'kusum', ROCOF: 'rokof', ASHRAE: 'asrei', ERCOT: 'erkot', MACC: 'mek', ANDAL: 'andal', FEED: 'fid', SIM: 'sim', PSCAD: 'pi es ked', IEEE: 'ai tripel i', IT: 'ai ti', MVAR: 'megavar', KVAR: 'kilovar', PUIL: 'puil', BESS: 'bes', AMDAL: 'amdal', IPAL: 'ipal', LOTO: 'loto', RUPTL: 'er u pe te el', STATCOM: 'statkom', FACTS: 'fakts', IRENA: 'irena', ASEAN: 'asean', OPEC: 'opek', PROPER: 'proper', SMART: 'smart', HAZOP: 'hazop', HIRADC: 'hiradek', JSA: 'je es a', SOLAS: 'solas', CAPEX: 'kepeks', OPEX: 'opeks', BUMN: 'be u em en', UMKM: 'u em ka em', MODBUS: 'modbus', RACI: 'rasi', SWOT: 'swot', SIMOPS: 'simops', HVAC: 'ha ve a ce', LEAP: 'lip', TIMES: 'taims', NOCT: 'nokt', STAR: 'star', DELTA: 'delta', SNI: 'es en i', RIO: 'rio', LED: 'led', LAN: 'lan', RAM: 'ram', POE: 'pi o i', IRR: 'i er er', CUF: 'ce u ef', WIB: 'we i be', RI: 'er i', DC: 'de ce', AC: 'a ce', TIDAK: 'tidak', BUKAN: 'bukan', DAN: 'dan', ATAU: 'atau', JANGAN: 'jangan' };
const GABUNG = { kVAR: 'kilovar', kVAr: 'kilovar', kvar: 'kilovar', MVAr: 'megavar', Mvar: 'megavar', kVARh: 'kilovar jam', kVArh: 'kilovar jam', kvarh: 'kilovar jam', DoD: 'de o de', SoC: 'es o ce', SoH: 'es o ha', CfD: 'ce ef de', PdM: 'pe de em', BACnet: 'beknet', CODnya: 'ce o de nya', PowerFactory: 'pawer faktori', EnPI: 'e en pe i', EnB: 'e en be', mbar: 'milibar', barg: 'bar gauge', Cos: 'kosinus', cos: 'kosinus', ln: 'logaritma natural', vs: 'lawan', dll: 'dan lain-lain', dsb: 'dan sebagainya', Permen: 'Peraturan Menteri', Kepmen: 'Keputusan Menteri', PP: 'pe pe' };
export function ucapkan(t) {
  let x = g.ESA_SUARA.lafal(t.replace(/(^|[.?!:,"“] ?)Ah(?=[,!.])/g, '$1Aah').replace(/\b([123])oo([123])\b/g, (_, a, b) => `${ANGKA[a]} aut of ${ANGKA[b]}`).replace(/\b(UL|NFPA|FSS|ISO|IEC|EN) (\d+)([A-Z])\b/g, (_, l, n, h) => `${l} ${n} ${h.toLowerCase()}`).replace(/\b([A-Z]+\d+)\.(\d+)\b/g, '$1 titik $2').replace(/(\d) bara\b/g, '$1 bar absolut').replace(/\b([2-4])N\b/g, (_, n) => ['dua', 'tiga', 'empat'][n - 2] + ' en').replace(/\bCO2e\b/g, 'CO2 ekuivalen').replace(/\b(Tier|Scope|Kelas|Tipe|Tahap|Golongan|Zona|Kategori) (IV|V|I{1,3})\b/g, (_, k, r) => k + ' ' + ({ I: 1, II: 2, III: 3, IV: 4, V: 5 })[r]).replace(/\bR-?(\d{2,4})([A-Za-z]?)\b/g, (_, n, h) => 'er ' + n + (h ? ' ' + h.toLowerCase() + ' ' : ''))).replace(/\bke-(\d)/g, 'ke $1').replace(/\d+(?:[.,]\d+)*/g, s => ' ' + bil(s) + ' ');
  x = x.replace(/[A-Za-z]+/g, s => GABUNG[s] || (KATA[s] ?? (/^[A-Z]{1,6}$/.test(s) ? [...s].map(c => HURUF[c]).join(' ') : /^[A-Z]{2,}[a-z]$/.test(s) || /^[a-z][A-Z]+$/.test(s) ? [...s.toUpperCase()].map(c => HURUF[c]).join(' ') : inggris(s) ?? s)));
  return x.replace(/(watt|volt|ampere|jam|var|hertz|ohm) -nya\b/gi, '$1nya').replace(/\s+([,.;:?!])/g, '$1').replace(/\s+/g, ' ').trim().replace(/^./, c => c.toUpperCase());
}
if (process.argv[1]?.endsWith('ucap.mjs')) for (const x of process.argv.slice(2)) console.log(ucapkan(x));
