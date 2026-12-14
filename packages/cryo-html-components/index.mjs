export function element(doc,tag,attrs={},children=[]) {
 const safeTags=['article','section','div','span','p','h2','h3','button','label','input','progress','details','summary','nav','a','form','header','footer','main','ul','li','output'];
 if(!safeTags.includes(tag)) throw new TypeError('Unsupported tag');
 const e=doc.createElement(tag);
 for(const [key,value] of Object.entries(attrs)){
  if(!/^(class|id|type|role|aria-[a-z-]+|for|value|max|name|placeholder|href|disabled)$/.test(key)) throw new TypeError('Unsupported attribute');
  if(key==='href' && !/^#[a-zA-Z0-9_-]+$/.test(value)) throw new TypeError('Only local anchor links allowed');
  e.setAttribute(key,String(value));
 }
 for(const child of children) e.append(typeof child==='string'?doc.createTextNode(child):child);
 return e;
}
export function card(doc,title,body) {return element(doc,'article',{class:'tile'},[element(doc,'h3',{},[title]),element(doc,'p',{},[body])]);}

