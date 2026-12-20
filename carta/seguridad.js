import {utf,decode,encode,alg,comprobar} from './firma.js';
async function llave(pass,salt){
 const k=await crypto.subtle.importKey('raw',utf(pass.normalize('NFC')),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
export async function proteger(pass,raw){
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const box=await crypto.subtle.encrypt({name:'AES-GCM',iv},await llave(pass,salt),raw);
 return {salt:encode(salt),iv:encode(iv),box:encode(box)};
}
export async function abrir(pass,data){
 const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(data.iv)},await llave(pass,decode(data.salt)),decode(data.box));
 return importar(raw);
}
export async function importar(raw){
 const key=await crypto.subtle.importKey('pkcs8',raw,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
 await firmar(key,'',[]);
 return key;
}
export async function firmar(key,id,ids){
 const text=JSON.stringify({app:'EGP-Carta-2',version:crypto.randomUUID(),id,ids});
 const signed={text,signature:encode(await crypto.subtle.sign(alg,key,utf(text)))};
 if(!await comprobar(signed))throw Error('La activación no corresponde a esta Carta.');
 return signed;
}
