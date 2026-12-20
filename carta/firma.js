const pub={"key_ops":["verify"],"ext":true,"kty":"EC","x":"9SxSLft5hB0Vq44DbxhiMyPCmGJI2WZgRa9beRUL3MI","y":"3UB0rkhMi09EJ2Fo1ytzkFgwCNPlguAEelwhEOTfXKc","crv":"P-256"};
export const utf=s=>new TextEncoder().encode(s);
export const decode=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
export const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
export const alg={name:'ECDSA',hash:'SHA-256'};
export async function comprobar(value){
 try{
  if(!value || typeof value.text!=='string'||value.text.length>100000)return null;
  const key=await crypto.subtle.importKey('jwk',pub,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
  if(!await crypto.subtle.verify(alg,key,decode(value.signature),utf(value.text)))return null;
  const result=JSON.parse(value.text);
  if(result.app!=='EGP-Carta-2'||!result.version||typeof result.id!=='string'||!Array.isArray(result.ids))return null;
  if(result.id && (!result.ids.length||!result.ids.every(x=>typeof x==='string')))return null;
  return result;
 }catch{return null}
}
