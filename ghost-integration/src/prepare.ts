import { writeFileSync } from 'node:fs';
import { fetchAndBuildBust } from './lib/modelLoader';
const originalFetch=globalThis.fetch;
globalThis.fetch=(input,init)=>originalFetch(new URL(String(input),'http://127.0.0.1:3109'),init);
(async()=>{
const data=await fetchAndBuildBust(()=>{});
const arrays=[data.positions,data.normals,data.parts,data.shades,data.rands];
const bytes=new Uint8Array(12+arrays.reduce((n,a)=>n+a.byteLength,0));
const header=new DataView(bytes.buffer);header.setUint32(0,data.count,true);header.setFloat32(4,data.glintMinX,true);header.setFloat32(8,data.glintMaxX,true);
let offset=12;for(const a of arrays){bytes.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),offset);offset+=a.byteLength}
writeFileSync('../ghost/particles.bin',bytes);console.log('Prepared',data.count,'particles;',bytes.length,'bytes');
})();
