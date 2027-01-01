// Cara ucap istilah Inggris dalam kalimat Indonesia, ditulis menurut ejaan Indonesia.
// Hanya yang terbukti salah ucap saat diuji; istilah lain sudah terbaca benar apa adanya.
const T = `bypass baipas|take teik|pay pei|rate reit|rated reited|rating reting|busbar basbar|governor gaverner|seal sil|fuel fyul|curtailment kerteilmen|combustion kombasyen|lean lin|arc ark|tie tai|conveyor konveyor|intercooler interkuler|pressurizer presyuraizer|core kor|phase feis|frame freim|false fols|earth ers|sizing saizing|decline diklain|capture kepcer|microgrid maikrogrid|attack etek|beginning bigining|enclosure enklosyer|protective protektif|electromagnetic elektromagnetik|slack slek|tubing tyubing|tuning tyuning|locked lokt|fanning fening`;
export const INGGRIS = Object.fromEntries(T.split('|').map(q => q.split(' ')).filter(q => q.length === 2 && q[0] !== q[1]));
// Kata yang juga kata Indonesia atau yang ejaannya sudah pas dibiarkan apa adanya.
export function inggris(w) { const k = w.toLowerCase(); return Object.hasOwn(INGGRIS, k) ? INGGRIS[k] : k.length > 5 && k.endsWith('nya') && Object.hasOwn(INGGRIS, k.slice(0, -3)) ? INGGRIS[k.slice(0, -3)] + 'nya' : null; }
