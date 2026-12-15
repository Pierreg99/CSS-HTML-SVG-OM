const rect=r=>{if(!r||!['x','y','width','height'].every(k=>typeof r[k]==='number'&&Number.isFinite(r[k]))||r.x<0||r.y<0||r.width<=0||r.height<=0||r.x+r.width>320||r.y+r.height>200)throw new RangeError('Invalid rectangle');return {x:r.x,y:r.y,width:r.width,height:r.height};};
export function rectangleBoolean(first,second,operation='union'){
 const a=rect(first),b=rect(second);if(!['union','intersection','difference','xor'].includes(operation))throw new RangeError('Invalid operation');
 const xs=[...new Set([a.x,a.x+a.width,b.x,b.x+b.width])].sort((a,b)=>a-b),ys=[...new Set([a.y,a.y+a.height,b.y,b.y+b.height])].sort((a,b)=>a-b);
 const inside=(r,x,y)=>x>=r.x&&x<r.x+r.width&&y>=r.y&&y<r.y+r.height;
 const out=[];for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){const x=xs[i],y=ys[j],width=xs[i+1]-x,height=ys[j+1]-y,A=inside(a,x+width/2,y+height/2),B=inside(b,x+width/2,y+height/2);
 if(({union:A||B,intersection:A&&B,difference:A&&!B,xor:A!==B})[operation])out.push({x,y,width,height});}return out;
}
export function rectangleArea(cells){return cells.reduce((sum,r)=>{const v=rect(r);return sum+v.width*v.height;},0);}
export function rectangleSVG(a,b,op){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img"><title>Rectangle boolean result</title>'+rectangleBoolean(a,b,op).map(r=>'<rect x="'+r.x+'" y="'+r.y+'" width="'+r.width+'" height="'+r.height+'" fill="#48dcff"/>').join('')+'</svg>';}
