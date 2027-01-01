// Sidik narasi: dipakai memastikan rekaman berasal dari kalimat yang sekarang.
import { createHash } from 'node:crypto';
export const sidikNaskah = (D) => createHash('sha1').update(JSON.stringify(D.bab.map((b) => b.adegan.map((a) => a.kata)))).digest('hex').slice(0, 10);
