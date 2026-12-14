const integer=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)throw new RangeError('Invalid layout value');return v;};
export function layoutOptions(o={columns:3,gap:16,minWidth:160}){
 return {columns:integer(o.columns,1,6),gap:integer(o.gap,0,48),minWidth:integer(o.minWidth,80,320)};
}
export function gridCSS(o){const {columns,gap,minWidth}=layoutOptions(o);return '.cryo-layout { display: grid; gap: '+gap+'px; grid-template-columns: repeat(auto-fit, minmax(min(100%, max('+minWidth+'px, calc((100% - '+((columns-1)*gap)+'px) / '+columns+'))), 1fr)); }';}
export function gridStyle(o){const {columns,gap,minWidth}=layoutOptions(o);return {display:'grid',gap:gap+'px',gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, max('+minWidth+'px, calc((100% - '+((columns-1)*gap)+'px) / '+columns+'))), 1fr))'};}
