// ZIP store format, UTF-8 filenames, no compression or dependencies.
const encoder=new TextEncoder();
const table=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
export function crc32(bytes){let c=0xffffffff;for(const b of bytes)c=table[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
export function zipFiles(files){
 const entries=Object.entries(files);if(!entries.length||entries.length>64)throw new RangeError('ZIP entry limit');
 const chunks=[],central=[];let offset=0,centralSize=0;
 const header=n=>{const a=new Uint8Array(n),v=new DataView(a.buffer);return {a,u16:(o,x)=>v.setUint16(o,x,true),u32:(o,x)=>v.setUint32(o,x,true)};};
 for(const [name,value] of entries){
  if(!/^[a-z0-9-]+\.(html|css|json|svg)$/.test(name)||typeof value!=='string')throw new TypeError('Invalid ZIP entry');
  const n=encoder.encode(name),data=encoder.encode(value),crc=crc32(data);if(data.length>2000000||offset+data.length>16000000)throw new RangeError('ZIP size limit');
  const l=header(30);l.u32(0,0x04034b50);l.u16(4,20);l.u16(6,0x800);l.u16(12,33);l.u32(14,crc);l.u32(18,data.length);l.u32(22,data.length);l.u16(26,n.length);
  const c=header(46);c.u32(0,0x02014b50);c.u16(4,20);c.u16(6,20);c.u16(8,0x800);c.u16(14,33);c.u32(16,crc);c.u32(20,data.length);c.u32(24,data.length);c.u16(28,n.length);c.u32(42,offset);
  chunks.push(l.a,n,data);central.push(c.a,n);offset+=30+n.length+data.length;centralSize+=46+n.length;
 }
 const e=header(22);e.u32(0,0x06054b50);e.u16(8,entries.length);e.u16(10,entries.length);e.u32(12,centralSize);e.u32(16,offset);
 const result=new Uint8Array(offset+centralSize+22);let p=0;for(const c of [...chunks,...central,e.a]){result.set(c,p);p+=c.length;}return result;
}
