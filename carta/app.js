import {proteger,importar,abrir,firmar} from './seguridad.js';
import {decode,comprobar} from './firma.js';
const $=id=>document.getElementById(id);
let activation=new URLSearchParams(location.hash.slice(1)).get('activar');
history.replaceState(null,'',location.pathname);
let key=null,model=null,db,ref,fs,busy=false,vault='',pending=null;
if(activation){
 $('tip').textContent='Elige una frase privada de al menos 12 caracteres para los dos teléfonos. Esta acción también permite cambiar la contraseña.';
 $('again').hidden=false;$('repeat').required=true;$('pass').autocomplete='new-password';$('pass').minLength=12;$('enter').textContent='Guardar contraseña';
}
function status(text,error=false){$('status').textContent=text;$('status').dataset.error=error}
function controls(on){
 busy=on;
 for(const id of ['list','refresh','apply','enter'])$(id).disabled=on;
 $('apply').disabled=on||!model||!$('list').value;
}
async function connect(){
 if(ref)return;
 const [app,store,cfg]=await Promise.all([import('https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js'),fetch('../configuracion.json',{cache:'no-store'}).then(r=>r.json())]);
 fs=store;db=fs.initializeFirestore(app.initializeApp(cfg.firebase),{experimentalAutoDetectLongPolling:true,useFetchStreams:false});
 ref=fs.doc(db,'config','estado');
}
function publicPage(){
 return new Promise((resolve,reject)=>{
  const frame=document.createElement('iframe'),nonce=crypto.randomUUID();
  const clean=()=>{window.removeEventListener('message',receive);clearTimeout(timer);frame.remove()};
  function receive(e){
   if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data?.nonce!==nonce)return;
   clean();resolve(e.data);
  }
  const timer=setTimeout(()=>{clean();reject(Error('No hay respuesta de Música a la Carta. Pulsa Verificar.'))},22000);
  window.addEventListener('message',receive);
  frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');
  frame.src='../musica/?verCarta='+nonce;
  document.body.append(frame);
 });
}
function option(){
 const item=model?.items.find(x=>x.id===$('list').value);
 $('count').textContent=item?item.ids.length+' canciones':'';
 $('preview').hidden=!item;$('preview').open=false;
 $('songs').replaceChildren(...(item?.titles||[]).map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
 controls(busy);return item;
}
const matches=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
async function read(){
 model=null;controls(true);
 $('active').textContent='Comprobando…';$('size').textContent='';$('caption').textContent='PÁGINA PÚBLICA';
 $('preview').hidden=true;$('count').textContent='';$('list').replaceChildren();
 status('Leyendo Música a la Carta por internet…');
 try{
  const page=await publicPage();
  const snap=await fs.getDocFromServer(ref);
  const remote=await comprobar(snap.data()?.egpCartaV2);
  if((remote?.version||'')!==page.version || page.active!==(remote?.id||'principal-diario'))throw Error('La web y Firebase no coinciden. Vuelve a verificar.');
  model=page;
  $('active').textContent=model.name;
  $('size').textContent=model.ids.length+' canciones · '+new Date().toLocaleTimeString('es-EC');
  $('list').add(new Option('Elegir repertorio',''));
  for(const x of model.items.sort((a,b)=>a.name.localeCompare(b.name,'es'))) $('list').add(new Option(x.name+(x.id==='principal-diario'?' · predeterminado':''),x.id));
  if((remote?.id&&!matches(remote.ids,page.ids)) || (pending && (pending.version!==page.version||pending.id!==page.active||!matches(pending.ids,page.ids)))){
   status('No se confirmó la selección completa. Revisa la lista recibida antes de publicar otra vez.',true);
  }else{
   status(pending?'Publicación confirmada en la página de clientes.':'Lista comprobada en la página de clientes.');
  }
  pending=null;
 }catch(e){$('active').textContent='Sin confirmar';status(e.code?'No se pudo verificar en internet.':e.message,true)}
 finally{controls(false)}
}
$('login').onsubmit=async e=>{
 e.preventDefault();if(busy)return;
 const pass=$('pass').value;
 if(activation && (pass.length<12||pass!==$('repeat').value))return status('Revisa la longitud y confirma la misma contraseña.',true);
 controls(true);status('Conectando por internet…');
 try{
  await connect();
  const snap=await fs.getDocFromServer(ref);
  if(!snap.exists())throw Error('No se encontró la configuración pública.');
  let box=snap.data().egpAccesoV2;
  if(activation){
   const raw=decode(activation);
   key=await importar(raw);
   const encrypted=await proteger(pass,raw);
   if(box&&!confirm('¿Reemplazar la contraseña de Carta en ambos teléfonos?')){key=null;return}
   await fs.runTransaction(db,async tx=>{
    const current=await tx.get(ref);
    if(current.data()?.egpAccesoV2?.box!==box?.box)throw Error('El acceso cambió. Intenta de nuevo.');
    tx.update(ref,{egpAccesoV2:encrypted});
   });
   box=(await fs.getDocFromServer(ref)).data()?.egpAccesoV2;
   activation=null;
  }
  if(!box)throw Error('Activa primero EGP Carta con tu archivo privado.');
  try{key=await abrir(pass,box)}catch{throw Error('Contraseña incorrecta o acceso modificado.')}
  vault=box.box;
  $('login').reset();$('login').hidden=true;$('picker').hidden=$('refresh').hidden=$('exit').hidden=false;
  await read();
 }catch(e){key=null;status(e.code?'No se pudo conectar a Firebase. Comprueba internet y los permisos.':e.message,true)}
 finally{controls(false)}
};
$('list').onchange=option;
$('refresh').onclick=read;
$('exit').onclick=()=>location.replace(location.pathname);
$('apply').onclick=async()=>{
 const item=option();
 if(busy||!key||!item||!confirm('¿Publicar «'+item.name+'» con '+item.ids.length+' canciones?'))return;
 controls(true);status('Publicando…');
 try{
  const signed=await firmar(key,item.id,item.ids);
  await fs.runTransaction(db,async tx=>{
   const current=(await tx.get(ref)).data();
   if(current.egpAccesoV2?.box!==vault)throw Error('Cambió la contraseña. Cierra la sesión y vuelve a entrar.');
   const active=await comprobar(current.egpCartaV2);
   if((active?.version||'')!==model.version)throw Error('Otra persona cambió la lista. Pulsa Verificar.');
   tx.update(ref,{egpCartaV2:signed});
  });
  pending=JSON.parse(signed.text);
  await read();
 }catch(e){status(e.code?'Publicación sin confirmar. Pulsa Verificar.':e.message,true)}
 finally{controls(false)}
};
window.addEventListener('offline',()=>{model=null;$('active').textContent='Sin conexión';$('size').textContent='';controls(busy);status('Necesitas internet para consultar y publicar.',true)});
window.addEventListener('online',()=>{if(key&&!busy)read()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
