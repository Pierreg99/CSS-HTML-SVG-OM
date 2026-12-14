import {hex,clamp} from '../cryo-design-tokens/index.mjs';
export function escapeXML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));}
export function iconSVG({shape='circle',color='#48dcff',size=80,label='Cryo icon'}={}) {
 const s=clamp(size,16,256),c=hex(color);
 const shapes={circle:'<circle cx="50" cy="50" r="35"/>',diamond:'<path d="M50 8 92 50 50 92 8 50Z"/>',wave:'<path d="M8 50H25L40 18 60 82 75 50H92"/>'};
 if(!Object.hasOwn(shapes,shape))throw new RangeError('Unknown shape');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+s+'" height="'+s+'" viewBox="0 0 100 100" role="img"><title>'+escapeXML(label)+'</title><g fill="none" stroke="'+c+'" stroke-width="5" stroke-linejoin="round">'+shapes[shape]+'</g></svg>';
}
export function svgImageURL(options){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(iconSVG(options));}
export function badgeSVG(label,color) {return '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="40" viewBox="0 0 200 40"><title>'+escapeXML(label)+'</title><rect width="200" height="40" rx="8" fill="'+hex(color)+'"/><text x="100" y="25" fill="#fff" font-family="sans-serif" font-size="13" text-anchor="middle">'+escapeXML(label.slice(0,24))+'</text></svg>';}

