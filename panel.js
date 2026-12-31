"use strict";
console.info("Elena Girjoaba Music · 6.36.93 · Cola activa solo pendientes");
document.documentElement.dataset.egmVersion="6.36.92";

// 6.36.30 — El panel no solicita ni utiliza datos del llavero.
// Evita que Safari/gestores de contraseñas clasifiquen los campos internos como formularios de credenciales.
(function disablePanelAutofill(){
  const harden=()=>{
    document.querySelectorAll("form").forEach(form=>form.setAttribute("autocomplete","off"));
    document.querySelectorAll('input:not([type="file"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]), textarea, [contenteditable="true"]').forEach(el=>{
      el.setAttribute("autocomplete","off");
      el.setAttribute("data-form-type","other");
      el.setAttribute("data-lpignore","true");
      el.setAttribute("data-1p-ignore","true");
      el.setAttribute("data-bwignore","");
      if(el.tagName!=="TEXTAREA" && !el.hasAttribute("contenteditable")){
        el.setAttribute("autocorrect","off");
        el.setAttribute("spellcheck","false");
      }
    });
  };
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",harden,{once:true});
  else harden();
})();

/* EGP_PUBLICIDAD_CONFIG_DOM_V2
 * Mueve físicamente los controles para que el orden visual sea:
 * Pedidos / Cola pública
 * Publicidad ▼
 *   Uso de publicidad
 *   Perfil del cliente
 */
(function egpPublicidadConfigDomV2(){
  const build=()=>{
    const pedidos=document.getElementById('pedidosConfigGroup');
    const profile=document.getElementById('profileSelect');
    const advertising=document.getElementById('advertisingToggle');

    if(!pedidos||!profile||!advertising)return false;

    profile.required=false;
    const empty=[...profile.options].find(o=>o.value==='');
    if(empty){
      empty.disabled=false;
      empty.textContent='Perfil del cliente';
    }

    const profileField=profile.closest('label.field') || profile.parentElement;
    const adCard=advertising.closest('.switch-card') || advertising.parentElement;
    if(!profileField||!adCard)return false;

    let group=document.getElementById('publicidadConfigGroup');
    if(!group){
      group=document.createElement('details');
      group.id='publicidadConfigGroup';
      group.className='egp-publicidad-group';
      group.innerHTML=`
        <summary id="publicidadConfigHeader">
          <span>Publicidad</span>
          <span class="egp-publicidad-arrow" aria-hidden="true">⌄</span>
        </summary>
        <div id="publicidadConfigBody"></div>
      `;
      pedidos.insertAdjacentElement('afterend',group);
    }

    const body=group.querySelector('#publicidadConfigBody');
    if(!body)return false;

    body.appendChild(adCard);
    body.appendChild(profileField);
    return true;
  };

  const start=()=>{
    if(build())return;
    const observer=new MutationObserver(()=>{
      if(build())observer.disconnect();
    });
    observer.observe(document.documentElement,{childList:true,subtree:true});
    setTimeout(()=>observer.disconnect(),4000);
  };

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',start,{once:true});
  }else{
    start();
  }
})();

/* EGP_REPERTORIO_PRINCIPAL_DIARIO_DEFAULT_V2 */
(function egpPrincipalDiarioDefaultV2(){
  const apply=()=>{
    const select=document.getElementById('repertoireSelect');
    if(!select)return false;
    if(select.value)return true;

    const principal=[...select.options].find(option=>
      String(option.dataset?.name||option.textContent||'')
        .replace(/ · .*$/,'')
        .trim()
        .toLocaleLowerCase('es')==='principal diario'
    );

    if(!principal)return false;
    select.value=principal.value;
    return true;
  };

  const start=()=>{
    if(apply())return;
    const select=document.getElementById('repertoireSelect');
    if(!select)return;
    const observer=new MutationObserver(()=>{
      if(apply())observer.disconnect();
    });
    observer.observe(select,{childList:true,subtree:true});
    setTimeout(()=>observer.disconnect(),5000);
  };

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',start,{once:true});
  }else{
    start();
  }
})();

(() => {
  'use strict';
  const $ = (s, p=document) => p.querySelector(s);
  const $$ = (s, p=document) => [...p.querySelectorAll(s)];
  /* EGP_SONG_DURATIONS_V1 — catálogo medido, por ID (segundos). Sin red. */
  const EGP_SONG_DURATIONS_V1=Object.freeze({"c001":227.9,"c002":289.6,"c003":202.0,"c004":124.8,"c005":222.3,"c006":211.8,"c007":254.0,"custom-1796665888846":247.8,"c008":184.3,"c009":256.7,"c010":217.8,"custom-1792532971451":289.1,"c011":217.7,"c012":214.9,"c013":313.6,"c014":185.4,"custom-egpm5-c172":184.1,"c015":244.8,"c016":154.8,"c017":260.2,"c018":217.8,"c019":292.7,"c020":217.6,"custom-1793618024516":217.6,"custom-egpm5-c173":149.6,"c021":205.0,"custom-egpm5-c174":247.1,"custom-egpm5-c176":266.8,"c022":342.0,"c023":315.2,"c024":263.9,"c025":183.3,"c026":227,"c027":286.5,"c028":245.5,"c029":182.8,"c030":164.0,"c031":241.3,"c032":212.3,"custom-egpm5-c177":287.8,"custom-1796666061612":230.5,"custom-egpm5-c178":198.2,"c033":289.8,"c034":267.1,"c035":186.0,"c036":210.8,"c037":239.3,"custom-egpm5-c179":179.2,"custom-egpm5-c180":290.5,"custom-1796666136099":194.3,"c038":300.3,"custom-1793618120851":256.5,"c039":256.5,"c040":339.0,"custom-1796666202177":196.1,"c041":242.2,"custom-egpm5-c181":273.4,"custom-egpm5-c182":178.0,"c042":253.1,"c043":249.3,"c044":184.6,"c045":343.7,"c046":207.3,"c047":199.1,"c048":195.6,"custom-egpm5-c183":240.7,"c049":260.9,"c050":294.7,"custom-egpm5-c184":235.5,"custom-egpm5-c185":270.9,"c051":234.3,"c052":182.8,"c053":164.4,"c054":211.8,"c055":214.2,"c056":214.3,"c057":175.6,"c058":119.6,"c059":239.9,"c060":321.6,"c061":228.2,"c062":314.8,"c063":249.1,"custom-1793618208308":249.1,"c064":177.7,"c065":180.8,"c066":215.2,"c067":276.2,"custom-1793618249007":276.2,"custom-1788566217118":216.7,"c068":166.3,"c069":318.8,"c071":250.0,"custom-1796665559558":313.0,"custom-egpm5-c186":292.6,"c073":240.0,"c074":261.4,"c075":226.5,"c070":242.3,"c076":214.5,"c077":163.4,"c078":194.3,"c079":316.1,"custom-1796666275516":257.7,"custom-egpm5-c175":217.0,"custom-1796666391036":207.0,"custom-egpm5-c187":267.7,"custom-1796666463326":206.7,"custom-egpm5-c188":226.7,"c080":233.9,"c081":166.2,"custom-egpm5-c189":207.2,"c082":226.1,"c083":196.8,"c084":249.7,"c085":207.7,"c086":295.9,"c087":260.7,"custom-1796666546025":227.4,"c088":234.9,"c089":270.2,"c090":156.8,"custom-egpm5-c190":196.8,"c091":321.9,"custom-egpm5-c191":252.8,"c092":219.0,"custom-1793616750069":237.4,"c093":237.4,"c094":267.5,"c095":155.8,"custom-egpm5-c192":292.0,"custom-1793616794559":217.8,"c096":198.7,"c097":225.9,"custom-egpm5-c193":270.5,"c098":169.5,"c099":231.1,"c101":298.1,"c100":214.1,"c102":214.4,"custom-egpm5-c194":475.4,"custom-egpm5-c195":285.9,"custom-egpm5-c196":269.9,"c103":429.3,"c104":363.4,"c105":268.8,"c106":218.8,"custom-egpm5-c197":283.9,"c107":171.6,"c108":274.2,"custom-1796666662667":188.3,"c109":193.7,"c110":303.4,"c111":223.7,"custom-egpm5-c198":270.9,"c112":264.1,"c113":129.4,"c114":257.9,"custom-egpm5-c199":253.8,"c115":300.5,"c116":193.7,"c117":215.2,"c118":246.2,"c119":231.1,"c120":201.6,"c121":233.5,"custom-egpm5-c200":221.2,"c122":294.4,"c123":234.2,"c124":207.5,"c125":210.2,"c126":168.8,"c127":287.4,"c128":268.9,"c129":303.4,"c130":145.0,"c131":305.4,"c132":187.5,"c133":243.2,"c134":373.3,"c135":214.5,"c136":167.1,"c137":361.6,"custom-1793616826543":303.2,"c138":303.2,"c139":232.1,"c140":201.2,"custom-egpm5-c203":229.5,"custom-egpm5-c202":205.0,"c141":231.1,"c142":194.6,"c143":313.9,"c144":309.8,"c145":169.5,"c146":356.5,"c147":257.0,"c148":290.4,"custom-egpm5-c204":336.1,"c149":221.0,"c150":248.8,"custom-1796666731543":209.9,"c151":221.7,"c152":295.7,"custom-egpm5-c205":281.8,"c153":224.3,"c154":185.5,"c155":124.8,"c156":299.0,"custom-egpm5-c206":270.0,"custom-1793618372016":270.0,"c157":349.6,"c158":196.0,"c159":290.7,"c160":223.3,"c161":254.7,"c162":189.5,"c163":125.6,"c164":204.7,"c165":247.1,"c166":250.0,"c167":335.6,"c168":216.2,"c169":224.1,"c170":309.5});
  function egpSongDurationSecondsV1(id){
    const value=EGP_SONG_DURATIONS_V1[String(id)];
    return typeof value==='number'&&Number.isFinite(value)&&value>0?value:null;
  }
  function egpFormatDurationV1(seconds){
    const n=Math.max(0,Math.round(seconds));
    const h=Math.floor(n/3600),m=Math.floor(n/60)%60,ss=String(n%60).padStart(2,'0');
    return h?h+':'+String(m).padStart(2,'0')+':'+ss:Math.floor(n/60)+':'+ss;
  }
  function egpSongDurationTextV1(id){
    const sec=egpSongDurationSecondsV1(id);
    return sec===null?'—':egpFormatDurationV1(sec);
  }
  function egpDurationSummaryV1(ids){
    let seconds=0,missing=0;
    for(const id of ids){
      const sec=egpSongDurationSecondsV1(id);
      if(sec===null)missing++;else seconds+=sec;
    }
    const text=missing?(seconds>0?egpFormatDurationV1(seconds)+' +':'—'):egpFormatDurationV1(seconds);
    return {seconds,missing,text};
  }
  function egpUpdateQueueDurationV1(ids){
    const el=document.getElementById('egpQueueDurationTotal');
    if(!el)return;
    const total=egpDurationSummaryV1(ids);
    el.textContent=total.text;
    const description='Duración total de las canciones pendientes'+(total.missing?' ('+total.missing+' sin duración)':'');
    el.title=description;
    el.setAttribute('aria-label',description+': '+total.text);
  }
  /* END EGP_SONG_DURATIONS_V1 */

  const state = {
    songs: [], filtered: [], queue: [], played: new Set(), notes: {}, lyrics: {},
    config: null, pendingConfirm: null, customSongs: [], customRepertoires: [], newSongElenaNotes: null, newSongDanielNotes: null, songEdits: {}, editSongElenaNotes: null, editSongDanielNotes: null
  };
  const queueDragState={
    active:false,saving:false,pointerId:null,item:null,handle:null,ghost:null,timer:0,
    startX:0,startY:0,lastX:0,lastY:0,movedId:'',initialOrder:[],pendingRemoteQueue:null,
    suppressClickUntil:0
  };
  let remoteRunTransaction=null;

  /* EGP_QUEUE_OPTIMISTIC_STABLE_V1 */
  let egpQueueUiMutationSeq=0;
  let egpQueueUiLatestSeq=0;
  let egpInternetQueuePendingCount=0;
  const dialogBaselines = new WeakMap();
  const trackedDialogIds = new Set(['newSongDialog','repertoiresDialog','editSongDialog','songbookEditorDialog','photoManagerDialog','securityDialog','imageEditorDialog']);
  const labels = {alto:'Alto potencial', medio:'Potencial medio', bajo:'Bajo potencial'};
  const PANEL_PREFS_KEY='egm-panel-device-profile-v1';
  const isDesktopMac=/Macintosh|MacIntel/.test(navigator.platform||navigator.userAgent)&&Number(navigator.maxTouchPoints||0)===0;
  const defaultDanielAutoOpen=isDesktopMac?'image':'none';
  let panelDevicePrefs={profile:'elena',autoOpen:'none'};
  let suppressQueueAutoOpenUntil=Date.now()+2500;

  /* EGP_QUEUE_HEAD_VIEWER_LIFECYCLE_V1 */
  let queueAutoOpenGeneration=0;
  let queueAutoViewerSongId='';
  let queueAutoViewerType='';
  function loadPanelDevicePrefs(){
    try{
      const saved=JSON.parse(localStorage.getItem(PANEL_PREFS_KEY)||'{}');
      const profile=saved.profile==='daniel'?'daniel':'elena';
      const autoOpen=profile==='daniel'?(saved.autoOpen==='songbook'?'songbook':saved.autoOpen==='image'?'image':saved.autoOpen==='none'?'none':defaultDanielAutoOpen):(saved.autoOpen==='image'||saved.autoOpen==='lyrics'?saved.autoOpen:'none');
      panelDevicePrefs={profile,autoOpen};
    }catch(_){panelDevicePrefs={profile:'elena',autoOpen:'none'};}
  }
  function savePanelDevicePrefs(){localStorage.setItem(PANEL_PREFS_KEY,JSON.stringify(panelDevicePrefs));}
  function refreshPanelProfileControls(){
    const profile=$('#panelUserSelect');
    const auto=$('#panelAutoOpenSelect');
    if(!profile||!auto)return;
    profile.value=panelDevicePrefs.profile;
    auto.innerHTML=panelDevicePrefs.profile==='daniel'
      ? '<option value="image">Abrir cancionero · Imagen</option><option value="songbook">Abrir cancionero · Cancionero Daniel</option><option value="none">Abrir cancionero · No abrir</option>'
      : '<option value="none">Abrir cancionero · No abrir</option><option value="image">Abrir cancionero · Imagen</option><option value="lyrics">Abrir cancionero · Letra</option>';
    if(![...auto.options].some(o=>o.value===panelDevicePrefs.autoOpen))panelDevicePrefs.autoOpen=panelDevicePrefs.profile==='daniel'?defaultDanielAutoOpen:'none';
    auto.value=panelDevicePrefs.autoOpen;
    const help=$('#panelAutoOpenHelp');
    if(help)help.textContent=panelDevicePrefs.profile==='daniel'?'Daniel: esta preferencia se guarda solo en este dispositivo. Imagen abre únicamente cuando existe contenido real.':'Elena: esta preferencia se guarda solo en este dispositivo.';
    document.body.dataset.panelUser=panelDevicePrefs.profile;
    const profileLabel=$('#panelProfileLabel');if(profileLabel)profileLabel.textContent=panelDevicePrefs.profile==='daniel'?'Daniel':'Elena';
  }
  function imageEditStructuralContent(value){
    if(!value||typeof value!=='object')return {source:'',hasDrawing:false,hasText:false};
    const source=String(value.originalSrc||value.original||value.dataUrl||value.src||'').trim();
    const hasDrawing=Array.isArray(value.operations)&&value.operations.some(op=>
      op&&op.tool==='pencil'&&Array.isArray(op.points)&&op.points.length>1
    );
    const hasText=Array.isArray(value.textBoxes)&&value.textBoxes.some(box=>
      String(box?.text||box?.html||'').replace(/<[^>]*>/g,'').trim().length>0
    );
    return {source,hasDrawing,hasText};
  }
  function imageEditHasVisibleContent(value){
    if(!value)return false;
    if(typeof value==='string')return value.trim().length>0;
    const {source,hasDrawing,hasText}=imageEditStructuralContent(value);
    if(hasDrawing||hasText)return true;
    // Un data URL puede ser un lienzo blanco residual de versiones anteriores.
    // Se valida de forma asíncrona antes de activar bordes o apertura automática.
    return Boolean(source&&!source.startsWith('data:image/'));
  }
  // 6.36.78 · A la la Long y Afuera conservaban residuos de imageEdits de
  // versiones anteriores. Se ignoran únicamente los residuos anteriores a esta
  // migración; cualquier edición nueva vuelve a considerarse contenido real.
  const LEGACY_EMPTY_DANIEL_IMAGE_IDS=new Set(['c001','c002']);
  const LEGACY_EMPTY_DANIEL_IMAGE_CUTOFF=1786124100000;
  function isKnownLegacyEmptyDanielImage(song,value){
    if(!song||!LEGACY_EMPTY_DANIEL_IMAGE_IDS.has(String(song.id)))return false;
    const updated=Number(value?.updatedAt||value?.savedAt||0);
    return !updated||updated<=LEGACY_EMPTY_DANIEL_IMAGE_CUTOFF;
  }
  async function imageSourceHasVisiblePixels(source){
    const src=String(source||'').trim();
    if(!src)return false;
    if(!src.startsWith('data:image/'))return true;
    return new Promise(resolve=>{
      const img=new Image();
      const finish=value=>resolve(Boolean(value));
      const timer=setTimeout(()=>finish(false),2200);
      img.onload=()=>{
        clearTimeout(timer);
        try{
          const canvas=document.createElement('canvas');canvas.width=32;canvas.height=32;
          const ctx=canvas.getContext('2d',{willReadFrequently:true});
          ctx.fillStyle='#fff';ctx.fillRect(0,0,32,32);ctx.drawImage(img,0,0,32,32);
          const px=ctx.getImageData(0,0,32,32).data;
          let meaningful=0;
          for(let i=0;i<px.length;i+=4){
            const a=px[i+3],r=px[i],g=px[i+1],b=px[i+2];
            if(a>18&&(r<242||g<242||b<242||Math.max(r,g,b)-Math.min(r,g,b)>10)){meaningful++;if(meaningful>8)break;}
          }
          finish(meaningful>8);
        }catch(_){finish(true);}
      };
      img.onerror=()=>{clearTimeout(timer);finish(false);};
      img.src=src;
    });
  }
  async function imageEditHasRealVisibleContent(value){
    if(!value)return false;
    if(typeof value==='string')return value.trim().length>0;
    const {source,hasDrawing,hasText}=imageEditStructuralContent(value);
    if(hasDrawing||hasText)return true;
    return imageSourceHasVisiblePixels(source);
  }
  async function hasDanielImageContent(song){
    if(!song?.id)return false;
    // Primero revisar la copia actual en memoria. Después consultar la fuente
    // oficial compartida imageEdits/daniel-<songId>. Esto evita que Mac decida
    // usando el campo antiguo notasDaniel antes de que Firestore/IndexedDB cargue.
    const edit=await loadRemoteImageEdit(song.id,'daniel','image');
    if(isKnownLegacyEmptyDanielImage(song,edit))return false;
    if(await imageEditHasRealVisibleContent(edit)){
      song[visualField('daniel','image')]={
        original:edit.originalSrc||edit.original||'',
        canvasWidth:edit.canvasWidth||1000,
        canvasHeight:edit.canvasHeight||1300,
        operations:Array.isArray(edit.operations)?edit.operations:[],
        textBoxes:Array.isArray(edit.textBoxes)?edit.textBoxes:[],
        updatedAt:edit.updatedAt||Date.now(),
        remote:true
      };
      return true;
    }
    // No usar composite/overlay ni el campo legado para decidir la apertura:
    // la fuente oficial del editor actual es imageEdits/daniel-<songId>.
    return false;
  }
  const visualContentCache=new Map();
  const visualContentLoading=new Set();
  function visualCacheKey(songId,owner,mode){return `${owner}-${songId}-${mode}`;}
  function localVisualContent(song,owner,mode){
    if(!song)return false;
    const memory=song[visualField(owner,mode)];
    if(owner==='daniel'&&mode==='image'&&isKnownLegacyEmptyDanielImage(song,memory))return false;
    if(imageEditHasVisibleContent(memory))return true;
    if(mode==='songbook'){
      const text=owner==='daniel'
        ? (song.cancioneroDaniel||song.danielLyrics||song.letraDaniel)
        : (song.cancioneroElena||song.elenaLyrics||song.letraElena);
      return hasMeaningfulContent(text);
    }
    if(owner==='daniel')return false;
    const noteFile=state.notes?.[slug(song.titulo)];
    return Boolean((Array.isArray(noteFile)?noteFile.length:noteFile)||imageEditHasVisibleContent(song.notasElena));
  }
  function visualContentNow(song,owner,mode){
    const key=visualCacheKey(song.id,owner,mode);
    if(visualContentCache.has(key))return visualContentCache.get(key);
    return localVisualContent(song,owner,mode);
  }
  async function hydrateVisualContentButton(song,owner,mode,button){
    if(!song?.id||!button)return;
    const key=visualCacheKey(song.id,owner,mode);
    if(visualContentLoading.has(key))return;
    visualContentLoading.add(key);
    try{
      const remote=await loadRemoteImageEdit(song.id,owner,mode);
      const remoteHas=(owner==='daniel'&&mode==='image'&&isKnownLegacyEmptyDanielImage(song,remote))?false:await imageEditHasRealVisibleContent(remote);
      // Si existe un documento imageEdits actual, éste manda. No reactivar el borde
      // por restos antiguos guardados dentro del objeto canción.
      const has=remote!==null&&remote!==undefined ? remoteHas : localVisualContent(song,owner,mode);
      visualContentCache.set(key,has);
      if(button.isConnected){
        button.classList.toggle('has-content',has);
        const label=mode==='songbook'?(owner==='daniel'?'Cancionero Daniel':'Letra'):(owner==='daniel'?'Imagen de Daniel':'Imagen');
        button.title=has?`${label} con contenido`:`${label} sin contenido`;
      }
    }catch(err){
      const has=localVisualContent(song,owner,mode);
      visualContentCache.set(key,has);
      if(button.isConnected)button.classList.toggle('has-content',has);
    }finally{visualContentLoading.delete(key);}
  }

  function closeQueueAutoViewerForHeadChange(){
    const tracked=String(queueAutoViewerSongId||'');
    queueAutoViewerSongId='';
    queueAutoViewerType='';

    const viewer=$('#viewerDialog');
    if(!tracked||!viewer?.open||String(activeViewerSongId||'')!==tracked)return;

    viewerRenderGeneration++;
    pendingViewerRefresh=null;
    returnToImageViewer=false;
    closeDialogDirect(viewer);
  }

  function openQueueAutoViewer(song,type,generation){
    if(
      !song ||
      generation!==queueAutoOpenGeneration ||
      firstPendingQueueId(state.queue,state.played)!==String(song.id)
    )return false;

    const viewer=$('#viewerDialog');
    if(viewer?.open)return false;

    openViewer(song,type);

    if($('#viewerDialog')?.open&&String(activeViewerSongId||'')===String(song.id)){
      queueAutoViewerSongId=String(song.id);
      queueAutoViewerType=String(type||'');
      return true;
    }
    return false;
  }

  async function maybeAutoOpenQueuedSong(song,generation=queueAutoOpenGeneration){
    if(
      !song ||
      Date.now()<suppressQueueAutoOpenUntil ||
      !document.body.classList.contains('live-mode') ||
      generation!==queueAutoOpenGeneration ||
      firstPendingQueueId(state.queue,state.played)!==String(song.id)
    )return;

    const pref=panelDevicePrefs.autoOpen;
    if(pref==='none')return;

    if(panelDevicePrefs.profile==='elena'){
      if(pref==='image')openQueueAutoViewer(song,'notes',generation);
      else if(pref==='lyrics')openQueueAutoViewer(song,'lyrics',generation);
    }else{
      if(pref==='image'){
        const hasImage=await hasDanielImageContent(song);
        if(
          hasImage &&
          generation===queueAutoOpenGeneration &&
          firstPendingQueueId(state.queue,state.played)===String(song.id)
        )openQueueAutoViewer(song,'daniel-image',generation);
      }else if(pref==='songbook'){
        openQueueAutoViewer(song,'daniel',generation);
      }
    }
  }
  /*
   * EGP_AUTOOPEN_PRIMERA_COLA_V1
   *
   * Una canción NO abre por el hecho de entrar a la cola.
   * Abre únicamente cuando pasa a ser la primera pendiente.
   */
  function firstPendingQueueId(queue,played){
    const playedSet=played instanceof Set
      ? played
      : new Set(
          Array.isArray(played)
            ? played.map(String)
            : []
        );

    return (Array.isArray(queue)?queue:[])
      .map(String)
      .find(id=>!playedSet.has(id)) || '';
  }

  function processQueueHeadChange(
    previousQueue,
    nextQueue,
    previousPlayed,
    nextPlayed
  ){
    if(Date.now()<suppressQueueAutoOpenUntil)return;

    const beforeHead=firstPendingQueueId(previousQueue,previousPlayed);
    const nextHead=firstPendingQueueId(nextQueue,nextPlayed);

    if(nextHead===beforeHead)return;

    const generation=++queueAutoOpenGeneration;

    /*
     * La ventana automática anterior termina cuando cambia la primera
     * pendiente. Si no hay siguiente contenido, simplemente queda cerrada.
     */
    closeQueueAutoViewerForHeadChange();

    if(!nextHead)return;

    const song=state.songs.find(x=>String(x.id)===nextHead);
    if(!song)return;

    setTimeout(()=>{
      if(
        generation!==queueAutoOpenGeneration ||
        firstPendingQueueId(state.queue,state.played)!==nextHead
      )return;

      maybeAutoOpenQueuedSong(song,generation);
    },120);
  }
  const fallbackRepertoires = [{id:'todas',name:'Todas las canciones'}];
  loadPanelDevicePrefs();
  let remoteStateRef = null;
  let remoteDb = null;
  let remoteGetDoc = null;
  let remoteGetDocFromServer = null;
  let remoteDoc = null;
  let remoteSetDoc = null;
  let remoteReady = false;
  let pendingRemoteLibrary = null;
  let remoteShowWriteTimer = 0;
  let remoteLibraryWriteTimer = 0;
  let remoteShowWriteChain = Promise.resolve();
  let remoteLibraryWriteChain = Promise.resolve();
  let localShowTransitionUntil = 0;
  let localDesiredShowActive = null;
  let showActiveConfirmed=false;
  let lastCoreShowActive=null;
  let remoteInitPromise = null;
  let activeViewerSongId=null, activeViewerType=null, activeImageOwner='elena', activeImageSongId=null, activeImageMode='image', returnToImageViewer=false, viewerRenderGeneration=0, pendingViewerRefresh=null;
  let applyingRemoteShowState=false;
  let latestRemoteState=null;

  /*
   * EGP_FAILOVER_VISUAL_STABILITY_V2
   *
   * latestRemoteState queda reservado para snapshots Firebase
   * CONFIRMADOS por servidor. Un snapshot fromCache nunca puede
   * convertirse en fuente de failover ni volver a entrar a Core.
   */
  let latestRemoteServerState=null;
  let egpHadLocalCoreAuthority=false;

  /*
   * EGP_AUTONOMOUS_CORE_FIREBASE_SYNC_V2
   * El Panel es cliente. Cloud Sync en la Mac es el único mediador
   * Core <-> Firebase.
   */
  const EGP_AUTONOMOUS_CORE_FIREBASE_SYNC_V2=true;

  /*
   * EGP_DEVICE_CORE_FIREBASE_RELAY_V1
   *
   * Cloud Sync sigue siendo el sincronizador principal/bidireccional.
   * Panel NO se convierte en autoridad ni activa el puente antiguo.
   * Esta bandera habilita únicamente un relevo Core -> Firebase:
   * cualquier Panel que vea Core y además tenga Internet puede reflejar
   * el mismo estado completo que Core ya publica.
   */
  const EGP_DEVICE_CORE_FIREBASE_RELAY_V1=true;
  const EGP_DEVICE_RELAY_OWN_HEARTBEAT_MS=9000;
  const EGP_DEVICE_RELAY_STALE_MS=22000;

  let egpPedidosPendientes=[];
  let egpPedidosFirebase=[];
  let egpPedidosLan=[];
  let remoteShowGeneration=0;
  let lastAppliedRemoteRevision=0;
  /*
   * EGP_REMOTE_LIBRARY_REVISION_GATE_V1
   * La biblioteca solo se vuelve a aplicar si cambia
   * biblioteca_updated_at. Un cambio de show/cola no reconstruye
   * repertorios ni reinyecta songEdits.
   */
  let lastAppliedRemoteLibraryRevision=null;
  let lastAppliedCoreRevision=0;

  /*
   * EGP_FIREBASE_TO_CORE_QUEUE_BRIDGE_V1
   *
   * Un Panel que no alcanza Local Core (iPhone/Android fuera de LAN)
   * puede mutar la cola por Firebase.
   *
   * El Panel que SI alcanza Core actúa como puente:
   * Firebase -> Core -> Bridge.
   *
   * Core sigue siendo la autoridad final.
   */
  let egpFirebaseQueueBridgeBaselineRevision=0;
  let egpFirebaseQueueBridgeLastImportedRevision=0;
  let egpFirebaseQueueBridgeChain=Promise.resolve();

  /*
   * EGP_FIREBASE_TO_CORE_FULL_SHOW_BRIDGE_V1
   *
   * Regla constitucional tomada de e017:
   * - Core/LAN sigue siendo la autoridad final cuando está vivo.
   * - Firebase es transporte/failover para Panels fuera del router.
   *
   * Regla que faltaba:
   * una MUTACIÓN NUEVA y válida recibida por Firebase puede entrar a Core.
   * Nunca se aplica Firebase directamente sobre la UI cuando Core está vivo:
   * primero se confirma en Core y luego Core vuelve a repartir el estado.
   */
  let egpFirebaseStateBridgeBaselineRevision=0;
  let egpFirebaseStateBridgeLastImportedRevision=0;
  let egpFirebaseStateBridgeChain=Promise.resolve();
  let egpFirebaseStateBridgeQueued=0;
  let egpFirebaseStateBridgeActive=false;

  /*
   * EGP_SHOW_SEMANTIC_STATE_V3
   * La cola y el show tienen ciclos de cambio distintos.
   */
  let lastAppliedCoreShowSignature='';
  let currentAppliedShowSession='';
  const DEVICE_ID=sessionStorage.getItem('egm-device-id')||(`dev-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  sessionStorage.setItem('egm-device-id',DEVICE_ID);

  const EGP_AUDIT_LOCAL=new URL(location.href).searchParams.get('audit_local')==='1';
  /*
   * EGP_CORE_DEDICATED_ROUTE_ALL_DEVICES_V1
   *
   * Una sola puerta al Local Core para Mac, iPhone y Android.
   * Evita que la Mac use /__egp_core, ruta que puede resolver al GitHub público.
   */
  const LOCAL_CORE_URL=EGP_AUDIT_LOCAL
    ? 'http://10.10.10.2:8796'
    : 'https://core.elenagirjoaba.com';
  const CORE_TEST_MODE=new URL(location.href).searchParams.get('core_test')==='1';

  /*
   * Fotos del sitio:
   * - Core local por HTTPS cuando la red EGP está disponible.
   * - Firebase permanece como copia compartida por Internet.
   */
  const EGP_PHOTOS_CORE_URL=
    'https://core.elenagirjoaba.com';

  let LOCAL_QUEUE_MODE=false;
  let localQueueTimer=0;
  let localQueueBusy=false;
  let localQueueMutationChain=Promise.resolve();
  let localQueueMutationPending=0;

  /*
   * EGP_LAN_PRIORITY_FAILOVER_V1
   * LAN manda durante el show.
   * Firebase recibe copia secundaria para web publica y failover.
   */
  let egpQueueFirebaseMirrorChain=Promise.resolve();

  /*
   * EGP_CORE_SHOW_AUTHORITY_V1
   *
   * Mientras Local Core responde, Core manda TODO el estado del show.
   * Firebase es espejo/failover y nunca puede pisar un Core accesible.
   */
  let egpCoreFirebaseMirrorKey='';
  let egpCoreFirebaseMirrorBusy=false;
  let egpCoreFirebaseMirrorRetryAt=0;


  // 6.36.35 — Persistencia offline-first para imágenes y anotaciones.
  const OFFLINE_DB_NAME='egm-editor-offline-v1';
  const OFFLINE_DB_VERSION=1;
  let offlineDbPromise=null;
  function openOfflineDb(){
    if(offlineDbPromise)return offlineDbPromise;
    offlineDbPromise=new Promise((resolve,reject)=>{
      if(!('indexedDB' in window)){reject(new Error('IndexedDB no disponible'));return;}
      const req=indexedDB.open(OFFLINE_DB_NAME,OFFLINE_DB_VERSION);
      req.onupgradeneeded=()=>{
        const db=req.result;
        if(!db.objectStoreNames.contains('imageEdits'))db.createObjectStore('imageEdits',{keyPath:'editId'});
        if(!db.objectStoreNames.contains('pendingSync'))db.createObjectStore('pendingSync',{keyPath:'editId'});
      };
      req.onsuccess=()=>resolve(req.result);
      req.onerror=()=>reject(req.error||new Error('No se pudo abrir IndexedDB'));
    });
    return offlineDbPromise;
  }
  async function offlineStoreGet(store,key){
    try{const db=await openOfflineDb();return await new Promise((resolve,reject)=>{const tx=db.transaction(store,'readonly');const req=tx.objectStore(store).get(key);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error);});}catch(_){return null;}
  }
  async function offlineStorePut(store,value){
    try{const db=await openOfflineDb();await new Promise((resolve,reject)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).put(value);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});return true;}catch(err){console.warn('No se pudo guardar offline',err);return false;}
  }
  async function offlineStoreDelete(store,key){
    try{const db=await openOfflineDb();await new Promise((resolve,reject)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).delete(key);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});}catch(_){}
  }
  async function offlineStoreAll(store){
    try{const db=await openOfflineDb();return await new Promise((resolve,reject)=>{const tx=db.transaction(store,'readonly');const req=tx.objectStore(store).getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error);});}catch(_){return [];}
  }
  async function cacheEditorImage(src){
    if(!src||src.startsWith('data:')||!('caches' in window))return;
    try{const cache=await caches.open('egm-editor-images-v1');const req=new Request(src,{mode:'cors',credentials:'same-origin'});if(!(await cache.match(req))){const res=await fetch(req);if(res.ok||res.type==='opaque')await cache.put(req,res.clone());}}catch(err){console.warn('No se pudo guardar la foto para uso offline',err);}
  }
  async function flushPendingImageEdits(){
    if(!navigator.onLine)return;
    const pending=await offlineStoreAll('pendingSync');
    for(const edit of pending){
      try{
        await initRemoteSync();
        const ref=remoteImageRef(edit.songId,edit.owner);
        if(!ref||!remoteSetDoc)continue;
        await remoteSetDoc(ref,{...edit,pendingSync:false,syncedAt:Date.now()},{merge:false});
        const synced={...edit,pendingSync:false,syncedAt:Date.now()};
        await offlineStorePut('imageEdits',synced);
        await offlineStoreDelete('pendingSync',edit.editId);
      }catch(err){console.warn('Edición pendiente de sincronización',edit.editId,err);}
    }
  }
  window.addEventListener('online',()=>{flushPendingImageEdits();});
  setTimeout(()=>flushPendingImageEdits(),1500);

  async function initRemoteSync(forceNetwork=false){
    if(EGP_AUDIT_LOCAL){ remoteReady=true; return null; }
    if(remoteStateRef) return remoteStateRef;
    if(remoteInitPromise) return remoteInitPromise;
    remoteInitPromise=(async()=>{
    if(!navigator.onLine && !forceNetwork) throw new Error('Sin conexión a internet');
    try{
      const [{ initializeApp }, { doc, collection, query, where, getDocs, initializeFirestore, onSnapshot, setDoc: firebaseSetDoc, getDoc, getDocFromServer, updateDoc, runTransaction }] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js')
      ]);
      const response=await fetch('configuracion.json');
      const cfg=await response.json();
      if(!cfg?.firebase?.apiKey||!cfg?.firebase?.projectId) return;
      const app=initializeApp(cfg.firebase,'panel-v3');
      const panelDb=initializeFirestore(app,{experimentalAutoDetectLongPolling:true,useFetchStreams:false});
      remoteDb=panelDb;
      remoteStateRef=doc(panelDb,'config','estado');
      window.__egmSetDoc=firebaseSetDoc;
      remoteGetDoc=getDoc;
      remoteGetDocFromServer=getDocFromServer;
      remoteDoc=doc;
      remoteSetDoc=firebaseSetDoc;
      window.__egmUpdateDoc=updateDoc;
      window.__egmPedidosFns={collection,query,where,onSnapshot,getDocs};
      remoteRunTransaction=runTransaction;
      onSnapshot(remoteStateRef,snap=>{
        if(!snap.exists()) return;
        const data=snap.data()||{};
        const egpRemoteDesdeCache=
          snap?.metadata?.fromCache===true;

        const egpFirebaseServerRevision=
          egpFirebaseStateRevision(data);

        const egpHoldInternetQueueSnapshot=
          LOCAL_QUEUE_MODE!==true &&
          egpInternetQueuePendingCount>0 &&
          data.show_activo===true;

        if(!egpRemoteDesdeCache){
          latestRemoteServerState=data;
          latestRemoteState=data;
          try{window.__egpPlaylistCloudV1?.(data);}catch(e){console.warn("Playlist snapshot",e);}
        }

        /*
         * EGP_FAILOVER_VISUAL_STABILITY_V2
         *
         * 1. Si ya tuvimos Core durante ESTE runtime y estamos en vivo,
         *    un snapshot Firebase DE CACHÉ jamás repinta la pantalla.
         *
         * 2. Si Core acaba de caer y Firebase servidor todavía está
         *    detrás de la última revisión Core, tampoco repinta.
         *
         * LOCAL_QUEUE_MODE puede pasar a false inmediatamente:
         * Firebase ya es el failover; solo esperamos un snapshot
         * servidor suficientemente nuevo antes de cambiar la vista.
         */
        const egpHealthyLiveView=
          document.body.classList.contains('live-mode') &&
          Boolean(state.config);

        const egpIgnoreCachedFirebaseDuringLive=
          egpRemoteDesdeCache &&
          egpHadLocalCoreAuthority &&
          egpHealthyLiveView;

        const egpWaitFirebaseCatchup=
          !egpRemoteDesdeCache &&
          egpHadLocalCoreAuthority &&
          LOCAL_QUEUE_MODE!==true &&
          egpHealthyLiveView &&
          Number(lastAppliedCoreRevision)>0 &&
          egpFirebaseServerRevision>0 &&
          egpFirebaseServerRevision<Number(lastAppliedCoreRevision);

        if(
          egpIgnoreCachedFirebaseDuringLive ||
          egpWaitFirebaseCatchup
        ){
          remoteReady=true;

          console.info(
            'EGP failover visual: conservando último estado sano',
            {
              fromCache:egpRemoteDesdeCache,
              firebaseRevision:egpFirebaseServerRevision,
              coreRevision:Number(lastAppliedCoreRevision)||0,
              localQueueMode:LOCAL_QUEUE_MODE===true
            }
          );

          return;
        }

        const queueBeforeSnapshot=[...state.queue];

        /*
         * EGP_FIREBASE_TO_CORE_QUEUE_BRIDGE_V1
         * Si este dispositivo tiene Core, una mutación de cola hecha
         * por otro Panel vía Internet se importa a Core.
         *
         * NO aplicamos Firebase directamente a la UI: esperamos la
         * confirmación del Core, evitando doble autoridad.
         */
        if(
          LOCAL_QUEUE_MODE &&
          snap?.metadata?.fromCache!==true
        ){
          egpBridgeFirebaseStateToCore(data);
        }

        const incomingQueue=
          LOCAL_QUEUE_MODE
            ? [...state.queue]
            : egpHoldInternetQueueSnapshot
              ? [...state.queue]
              : (Array.isArray(data.cola)?data.cola.map(String):[]);

        const incomingPlayedOrder=
          LOCAL_QUEUE_MODE
            ? [...state.played]
            : egpHoldInternetQueueSnapshot
              ? [...state.played]
              : (Array.isArray(data.tocadas)?[...new Set(data.tocadas.map(String))]:[]);
        const oldPlayedOrder=[...state.played].map(String);
        const playedChanged=incomingPlayedOrder.join('|')!==oldPlayedOrder.join('|');

        let queueSnapshotApplied=false;
        if(queueDragState.active&&playedChanged){
          abortQueueDragForRemoteSemanticChange(incomingQueue,incomingPlayedOrder);
          queueSnapshotApplied=true;
        }else{
          state.played=new Set(incomingPlayedOrder);
          queueSnapshotApplied=applyRemoteQueueSnapshot(incomingQueue);
          if(queueSnapshotApplied)state.queue=canonicalQueueOrder(incomingQueue,incomingPlayedOrder);
        }

        /*
         * latestRemoteState NO se asigna aquí:
         * ya se guardó arriba únicamente si el snapshot vino del servidor.
         */
        egpSyncPedidosFromRemote(data);

        applyRemotePanelState(data,{skipQueue:true,skipPlayed:true,preserveLocalRequests:egpRemoteDesdeCache});

        if(
          !LOCAL_QUEUE_MODE &&
          !egpHoldInternetQueueSnapshot &&
          !queueDragState.active &&
          !queueDragState.saving
        ){
          normalizeRemoteQueueIfNeeded(incomingQueue,incomingPlayedOrder);
        }

        const remoteLibraryRevision=
          Number(data.biblioteca_updated_at)||0;

        if(
          data.biblioteca &&
          typeof data.biblioteca==='object' &&
          (
            lastAppliedRemoteLibraryRevision===null ||
            remoteLibraryRevision>lastAppliedRemoteLibraryRevision
          )
        ){
          lastAppliedRemoteLibraryRevision=remoteLibraryRevision;
          const b=data.biblioteca;
          pendingRemoteLibrary=b;
          if(b.songEdits&&typeof b.songEdits==='object') state.songEdits={...state.songEdits,...b.songEdits};
          if(Array.isArray(b.customSongs)) mergeRemoteCustomSongs(b.customSongs);
          if(Array.isArray(b.customRepertoires)){
            state.customRepertoires=b.customRepertoires.filter(r=>r&&r.id&&r.name).map(r=>({id:String(r.id),name:String(r.name)}));
          }
          if(state.songs.length){
            /*
             * EGP_EXPLICIT_REPERTOIRE_LISTS_V1
             * Un snapshot Firebase no puede convertir 76 -> 2 por
             * una copia vieja de `listas` dentro de songEdits.
             */
            state.songs=state.songs.map(
              song=>
                state.songEdits[song.id]
                  ? mergeSongEditSafelyV1(
                      song,
                      state.songEdits[song.id]
                    )
                  : song
            );

            /*
             * EGP_REMOTE_CUSTOM_SONGS_VISIBLE_REFRESH_V1
             *
             * loadData() termina antes de iniciar Firebase.
             * Cuando biblioteca.customSongs llega después:
             * - mergeRemoteCustomSongs() ya la incorpora a state.songs;
             * - ahora también reconstruimos el selector/conteo;
             * - y recalculamos state.filtered para que Control en vivo
             *   muestre inmediatamente la misma cantidad.
             */
            invalidateRepertoireCache();
            buildRepertoires();

            if(state.config){
              filterSongs();
            }else{
              renderSongs();
            }

            renderSongbookList();
            saveStateLocalOnly();
          }
        }
        // Las ediciones de imagen ya no se leen desde config/estado.
        // La única fuente oficial es imageEdits/{owner-songId}.
        // EGP_CORE_SHOW_AUTHORITY_V1: con Core vivo, Firebase no pisa config.
        if(state.config&&!LOCAL_QUEUE_MODE){
          const remoteRequests=egpRemoteDesdeCache?state.config.requests===true:data.pedidos_panel===true;
          const remoteWhatsapp=remoteRequests?false:(data.pedidos_whatsapp===true);
          state.config.requests=remoteRequests;
          state.config.whatsapp=remoteWhatsapp;
          state.config.requestsMode=data.pedidos_modo==='uno_por_turno'?'uno_por_turno':'libre';
          state.config.publicQueue=data.mostrar_cola!==false;
          $('#whatsappToggle').checked=state.config.whatsapp;
          $('#publicQueueToggle').checked=state.config.publicQueue;
          const requestsToggle=document.getElementById('requestsToggle');
          if(requestsToggle) requestsToggle.checked=state.config.requests===true;
          const requestsMode=document.getElementById('requestsModeSelect');
          if(requestsMode) requestsMode.value=state.config.requestsMode==='uno_por_turno'?'uno_por_turno':'libre';
        $('#advertisingToggle').checked=state.config.advertising===true;
        }
        const wasRemoteReady=remoteReady;
        remoteReady=true;
        renderQueue();
        if(document.body.classList.contains('live-mode')) renderSongs();
        if(wasRemoteReady&&queueSnapshotApplied){
          processQueueHeadChange(
            queueBeforeSnapshot,
            state.queue,
            oldPlayedOrder,
            state.played
          );
        }
      },err=>console.warn('Sincronización remota no disponible',err));
    }catch(err){ console.warn('No se pudo iniciar la sincronización remota',err); throw err; }
    return remoteStateRef;
    })();
    try{return await remoteInitPromise;}finally{if(!remoteStateRef)remoteInitPromise=null;}
  }

  function buildRemoteShowPayload(){
    const cfg=state.config||{};
    const activeId=cfg.repertoire||'todas';
    const activeSongIds=(activeId==='todas'
      ? state.songs
      : state.songs.filter(song=>Array.isArray(song.listas)&&song.listas.includes(activeId))
    ).map(song=>song.id);
    const active=Boolean(state.config);
    return {
      lista_activa:activeId,
      listaActiva:activeId,
      repertorio_activo_ids:activeSongIds,
      repertorioActivoIds:activeSongIds,
      pedidos_whatsapp:cfg.requests===true?false:(cfg.whatsapp===true),
      pedidos_panel:cfg.requests===true,
      pedidos_modo:cfg.requestsMode==='uno_por_turno'?'uno_por_turno':'libre',
      mostrar_cola:cfg.publicQueue!==false,
      lugar:cfg.venue||'',
      perfil_clientes:cfg.profile||'',
      repertorio_nombre:cfg.repertoireName||'',
      uso_publicidad:cfg.advertising===true,
      show_activo:active,
      show_id:active&&cfg.startedAt
        ? String(new Date(cfg.startedAt).getTime())
        : String(latestRemoteState?.show_id||''),
      show_session_id:active&&cfg.startedAt
        ? `show-${new Date(cfg.startedAt).getTime()}`
        : String(latestRemoteState?.show_session_id||''),
      inicio_show:active&&cfg.startedAt?new Date(cfg.startedAt).getTime():0,
      cronometro_schema:SHOW_TIMER_SCHEMA,
      cronometro_elapsed_ms:active&&typeof showTimer!=='undefined'?Math.max(0,Number(showTimer.elapsedMs)||0):0,
      cronometro_running:active&&typeof showTimer!=='undefined'&&showTimer.running===true,
      cronometro_started_at:active&&typeof showTimer!=='undefined'&&showTimer.running?showTimer.startedAt:0,
      cola:active?[...state.queue]:[],
      tocadas:active?[...state.played]:[],
      updated_at:Date.now(),
      show_revision:Date.now(),
      show_writer:DEVICE_ID
    };
  }

  async function performRemoteShowWrite(expectedGeneration=remoteShowGeneration){
    // AUDITORÍA: nunca toca Firebase. Publica únicamente en el servicio aislado 8796.
    if(EGP_AUDIT_LOCAL){
      const payload=buildRemoteShowPayload();
      if(expectedGeneration!==remoteShowGeneration)return payload;
      await localQueueRequest('/api/show',{active:payload.show_activo===true,venue:String(payload.lugar||'')});
      await egpPublicarConfigLan({show_activo:payload.show_activo===true,inicio_show:payload.inicio_show,pedidos_panel:payload.pedidos_panel,pedidos_modo:payload.pedidos_modo});
      remoteReady=true;
      return payload;
    }
    if(!remoteStateRef) await initRemoteSync(true);
    if(!remoteStateRef||!window.__egmSetDoc) throw new Error('Firebase todavía no está listo');
    // Siempre construir el payload justo antes de escribir. Así una tarea antigua
    // nunca puede reactivar un show que ya fue finalizado.
    const payload=buildRemoteShowPayload();
    if(expectedGeneration!==remoteShowGeneration) return payload;
    await window.__egmSetDoc(remoteStateRef,payload,{merge:true});
    remoteReady=true;
    return payload;
  }

  async function syncRemoteState(immediate=false){
    clearTimeout(remoteShowWriteTimer);
    const generation=remoteShowGeneration;
    const enqueue=()=>{
      const task=()=>performRemoteShowWrite(generation);
      remoteShowWriteChain=remoteShowWriteChain.then(task,task);
      return remoteShowWriteChain;
    };
    if(immediate)return enqueue();
    return new Promise((resolve,reject)=>{
      remoteShowWriteTimer=setTimeout(()=>enqueue().then(resolve,reject),80);
    });
  }

  async function publishShowPatch(patch){
    const revision=Date.now();

    if(EGP_AUDIT_LOCAL){
      const active=('show_activo' in patch)?patch.show_activo===true:Boolean(state.config);
      const venue=('lugar' in patch)?patch.lugar:(state.config?.venue||'');
      await localQueueRequest('/api/show',{active,venue:String(venue||'')});
      await egpPublicarConfigLan({
        show_activo:active,
        inicio_show:('inicio_show' in patch)?patch.inicio_show:(state.config?.startedAt?new Date(state.config.startedAt).getTime():0),
        pedidos_panel:('pedidos_panel' in patch)?patch.pedidos_panel:(state.config?.requests===true),
        pedidos_modo:('pedidos_modo' in patch)?patch.pedidos_modo:(state.config?.requestsMode||'libre')
      });
      return revision;
    }

    if(LOCAL_QUEUE_MODE){
      const active=('show_activo' in patch)?patch.show_activo:Boolean(state.config);
      const venue=('lugar' in patch)?patch.lugar:(state.config?.venue||'');

      try{
        /*
         * Esta es la escritura que decide si la LAN esta viva.
         */
        await localQueueRequest('/api/show',{
          active:Boolean(active),
          venue:String(venue||'')
        });

        /*
         * Config/pedidos LAN es adicional.
         * Su fallo NO puede declarar caido al Local Core principal.
         */
        egpPublicarConfigLan(patch).catch(err=>{
          console.warn('Config LAN secundaria pendiente:',err);
        });

        /*
         * Firebase sigue en paralelo para web publica/respaldo.
         */
        if(!EGP_AUDIT_LOCAL && !EGP_AUTONOMOUS_CORE_FIREBASE_SYNC_V2){
          (async()=>{
            try{
              if(!remoteStateRef)await initRemoteSync(true);

              if(remoteStateRef&&window.__egmSetDoc){
                await window.__egmSetDoc(
                  remoteStateRef,
                  {...patch,show_revision:revision,show_writer:DEVICE_ID,updated_at:revision},
                  {merge:true}
                );
              }
            }catch(err){
              console.warn('Firebase pendiente; LAN ya sincronizada:',err);
            }
          })();
        }

        return revision;

      }catch(err){
        console.warn(
          'LAN caida durante publicacion; usando Firebase:',
          err
        );
        LOCAL_QUEUE_MODE=false;
      }
    }

    if(!remoteStateRef) await initRemoteSync(true);
    if(!remoteStateRef||!window.__egmSetDoc) throw new Error('Firebase todavía no está listo');
    await window.__egmSetDoc(
      remoteStateRef,
      {...patch,show_revision:revision,show_writer:DEVICE_ID,updated_at:revision},
      {merge:true}
    );
    return revision;
  }

  async function performRemoteLibraryWrite(){
    if(!remoteStateRef) await initRemoteSync();
    if(!remoteStateRef||!window.__egmSetDoc) throw new Error('Firebase todavía no está listo');
    await window.__egmSetDoc(remoteStateRef,{
      biblioteca:{
        songEdits:state.songEdits,
        customSongs:state.customSongs,
        customRepertoires:state.customRepertoires
      },
      biblioteca_updated_at:Date.now()
    },{merge:true});
    return true;
  }

  async function syncRemoteLibrary(immediate=false){
    clearTimeout(remoteLibraryWriteTimer);
    const enqueue=()=>{
      const task=()=>performRemoteLibraryWrite();
      remoteLibraryWriteChain=remoteLibraryWriteChain.then(task,task);
      return remoteLibraryWriteChain;
    };
    if(immediate)return enqueue();
    return new Promise((resolve,reject)=>{
      remoteLibraryWriteTimer=setTimeout(()=>enqueue().then(resolve,reject),160);
    });
  }

  /*
   * EGP_LIBRARY_CUSTOM_LOCAL_WRITE_V1
   *
   * Las customSongs que se editan desde Repertorios / Editar canciones
   * deben guardarse también en la SQLite del Local Core.
   * Firebase sigue siendo la copia remota cuando Internet está disponible.
   */
  /* EGP_REPERTOIRES_FULL_SYNC_V1 */
  async function syncLocalCustomSongs(){
    return localQueueRequest('/api/library',{
      biblioteca:{
        songEdits:state.songEdits,
        customSongs:Array.isArray(state.customSongs)?state.customSongs:[],
        customRepertoires:Array.isArray(state.customRepertoires)?state.customRepertoires:[]
      },
      source:'panel'
    });
  }

  function saveLibraryState(immediate=false){
    saveStateLocalOnly();

    const localTask=syncLocalCustomSongs()
      .catch(err=>{
        console.warn(
          'Biblioteca custom pendiente en Local Core:',
          err
        );
        throw err;
      });

    const remoteTask=syncRemoteLibrary(immediate)
      .catch(err=>{
        console.warn(
          'Biblioteca pendiente en Firebase:',
          err
        );
        throw err;
      });

    return Promise.allSettled([
      localTask,
      remoteTask
    ]).then(results=>{
      if(results.some(r=>r.status==='fulfilled')){
        return true;
      }
      throw new Error(
        'No se pudo guardar la biblioteca ni en Local Core ni en Firebase'
      );
    });
  }


  async function loadData(){
    try{
      const [songsRes, notesRes, lyricsRes] = await Promise.all([fetch('canciones.json'),fetch('assets/anotaciones/index.json'),fetch('data/letras.json')]);
      state.songs = (await songsRes.json()).map((song,index)=>({
        ...song,
        _sourceIndex:index,
        _searchTitle:norm(song.titulo),
        _searchArtist:norm(song.artista)
      }));
      invalidateRepertoireCache();
      if(notesRes.ok) state.notes = await notesRes.json();
      if(lyricsRes.ok) state.lyrics = await lyricsRes.json();
    }catch(err){
      console.warn('No se pudo usar fetch; cargando demostración.',err);
      state.songs = [
        {id:'demo1',titulo:'A la la Long',artista:'Inner Circle',listas:['todas','principal-diario']},
        {id:'demo2',titulo:'Back to Black',artista:'Amy Winehouse',listas:['todas','principal-diario']},
        {id:'demo3',titulo:'Como la flor',artista:'Selena',listas:['todas','principal-diario']}
      ];
    }
    state.songs.forEach((song,index)=>{ if(!Number.isFinite(song._sourceIndex)) song._sourceIndex=index; });
    hydrateSavedState();
    purgeRetiredCustomSongsV1();
    saveStateLocalOnly();

    /*
     * EGP_LOCAL_CORE_CUSTOM_SONGS_V1
     *
     * Con Internet, Firebase entrega biblioteca.customSongs.
     * Con SOLO router, las custom persistentes viven en Local Core.
     * Se cargan antes de construir repertorios.
     */
    try{
      const localLibrary=await localQueueRequest('/api/library');

      if(localLibrary?.songEdits&&typeof localLibrary.songEdits==='object') state.songEdits={...state.songEdits,...localLibrary.songEdits};
      if(Array.isArray(localLibrary?.customSongs)) mergeRemoteCustomSongs(localLibrary.customSongs);
      if(Array.isArray(localLibrary?.customRepertoires)) state.customRepertoires=localLibrary.customRepertoires.filter(r=>r&&r.id&&r.name).map(r=>({id:String(r.id),name:String(r.name)}));
      const localLibraryRevision=Number(localLibrary?.biblioteca_updated_at||0);
      if(localLibraryRevision>0&&(lastAppliedRemoteLibraryRevision===null||localLibraryRevision>lastAppliedRemoteLibraryRevision)) lastAppliedRemoteLibraryRevision=localLibraryRevision;
      if(state.songs.length){
        state.songs=state.songs.map(song=>state.songEdits[song.id]?mergeSongEditSafelyV1(song,state.songEdits[song.id]):song);
      }
      saveStateLocalOnly();
    }catch(err){
      console.warn(
        'Custom songs Local Core no disponibles; Firebase/localStorage continúan:',
        err
      );
    }

    if(pendingRemoteLibrary){
      const b=pendingRemoteLibrary;
      if(b.songEdits&&typeof b.songEdits==='object') state.songEdits={...state.songEdits,...b.songEdits};
      if(Array.isArray(b.customSongs)) mergeRemoteCustomSongs(b.customSongs);

      /*
       * EGP_EXPLICIT_REPERTOIRE_LISTS_V1
       * Firebase puede editar otros campos, pero una `listas` legada
       * no reemplaza la membresía base.
       */
      state.songs=state.songs.map(
        song=>
          state.songEdits[song.id]
            ? mergeSongEditSafelyV1(
                song,
                state.songEdits[song.id]
              )
            : song
      );

      saveStateLocalOnly();
    }
    buildRepertoires();
    if(latestRemoteState)applyRemotePanelState(latestRemoteState);
  }

  /*
   * EGP_REMOTE_CUSTOM_SONGS_MERGE_V1
   *
   * Firebase biblioteca.customSongs debe formar parte REAL de state.songs.
   *
   * Antes:
   *   state.customSongs = remoto
   * pero state.songs seguía dependiendo del localStorage de cada dispositivo.
   *
   * Ahora:
   * - conserva custom locales todavía no sincronizadas;
   * - remoto gana cuando existe el mismo id;
   * - elimina duplicados;
   * - reconstruye state.songs con base + custom.
   */
  /*
   * EGP_RETIRED_CUSTOM_SONG_I_WILL_SURVIVE_V1
   *
   * Eliminación explícita solicitada:
   * custom-1787178395533
   *
   * Evita que una copia vieja de localStorage o un snapshot remoto
   * atrasado vuelva a insertar esta canción.
   */
  const EGP_RETIRED_CUSTOM_SONG_IDS_V1=new Set([
    'custom-1787178395533'
  ]);

  function purgeRetiredCustomSongsV1(){
    state.customSongs=(Array.isArray(state.customSongs)?state.customSongs:[])
      .filter(song=>!EGP_RETIRED_CUSTOM_SONG_IDS_V1.has(String(song?.id||'')));

    state.songs=(Array.isArray(state.songs)?state.songs:[])
      .filter(song=>!EGP_RETIRED_CUSTOM_SONG_IDS_V1.has(String(song?.id||'')));

    state.queue=(Array.isArray(state.queue)?state.queue:[])
      .filter(id=>!EGP_RETIRED_CUSTOM_SONG_IDS_V1.has(String(id)));

    for(const id of EGP_RETIRED_CUSTOM_SONG_IDS_V1){
      state.played?.delete?.(id);
    }
  }

  function mergeRemoteCustomSongs(remoteSongs){
    if(!Array.isArray(remoteSongs))return;

    remoteSongs=remoteSongs.filter(
      song=>!EGP_RETIRED_CUSTOM_SONG_IDS_V1.has(String(song?.id||''))
    );

    const byId=new Map();

    (Array.isArray(state.customSongs)?state.customSongs:[])
      .forEach(song=>{
        const id=String(song?.id||'');
        if(id)byId.set(id,{...song});
      });

    state.songs
      .filter(song=>
        String(song?.id||'').startsWith('custom-')
      )
      .forEach(song=>{
        const id=String(song?.id||'');
        if(id&&!byId.has(id))byId.set(id,{...song});
      });

    remoteSongs.forEach(song=>{
      const id=String(song?.id||'');
      if(id)byId.set(id,{...song});
    });

    state.customSongs=[...byId.values()];

    const baseSongs=state.songs.filter(song=>
      !String(song?.id||'').startsWith('custom-')
    );

    state.songs=[
      ...baseSongs,
      ...state.customSongs
    ];

    const unique=new Map();

    state.songs.forEach(song=>{
      const id=String(song?.id||'');
      if(!id)return;
      unique.set(id,song);
    });

    state.songs=[...unique.values()];

    state.songs.forEach((song,index)=>{
      if(!Number.isFinite(song._sourceIndex)){
        song._sourceIndex=index;
      }
    });

    purgeRetiredCustomSongsV1();
    sortMasterSongs();
  }

  /*
   * EGP_EXPLICIT_REPERTOIRE_LISTS_V1
   *
   * Problema histórico:
   * state.songEdits llegó a guardar {...song} completo al editar letra,
   * imagen, nombre, etc. Eso arrastró `listas` aunque el repertorio NO
   * hubiese sido editado. Firebase podía entonces pisar canciones.json
   * con membresías viejas.
   *
   * Regla nueva:
   * - _listasRevision > 0 = listas editadas EXPLÍCITAMENTE en Repertorios.
   *   Esas listas sí son autoritativas.
   * - sin _listasRevision = songEdit legado.
   *   Conservamos las listas base actuales y únicamente heredamos IDs
   *   personalizados `rep-*`, para no perder repertorios personalizados
   *   creados históricamente.
   */
  function mergeSongEditSafelyV1(song,edit){
    if(!song || !edit || typeof edit!=='object'){
      return song;
    }

    const incoming={...edit};

    if(Array.isArray(incoming.listas)){
      const explicitRevision=
        Number(incoming._listasRevision)||0;

      if(explicitRevision>0){
        incoming.listas=[
          ...new Set([
            'todas',
            ...incoming.listas
              .map(String)
              .filter(id=>id && id!=='todas')
          ])
        ];

      }else{
        const currentLists=
          Array.isArray(song.listas)
            ? song.listas.map(String)
            : [];

        const legacyCustomLists=
          incoming.listas
            .map(String)
            .filter(
              id=>
                id.startsWith('rep-')
            );

        incoming.listas=[
          ...new Set([
            'todas',
            ...currentLists.filter(
              id=>id && id!=='todas'
            ),
            ...legacyCustomLists
          ])
        ];
      }
    }

    return {
      ...song,
      ...incoming
    };
  }

  function hydrateSavedState(){
    const saved = JSON.parse(localStorage.getItem('egm-panel-v3') || '{}');
    state.config = saved.config || null;
    state.customSongs = Array.isArray(saved.customSongs) ? saved.customSongs : [];
    state.songEdits = saved.songEdits && typeof saved.songEdits==='object' ? saved.songEdits : {};

    /*
     * EGP_EXPLICIT_REPERTOIRE_LISTS_V1
     * localStorage antiguo tampoco puede reinyectar listas obsoletas.
     */
    state.songs = state.songs.map(
      song=>
        state.songEdits[song.id]
          ? mergeSongEditSafelyV1(
              song,
              state.songEdits[song.id]
            )
          : song
    );

    state.customRepertoires = Array.isArray(saved.customRepertoires) ? saved.customRepertoires : [];
    state.songs = [...state.songs, ...state.customSongs];
    sortMasterSongs();
    state.queue = Array.isArray(saved.queue) ? saved.queue : [];
    state.played = new Set(Array.isArray(saved.played) ? saved.played : []);
    (saved.venues || []).forEach(v => addVenueOption(v));
    if(state.config){
      $('#venueInput').value = state.config.venue || '';
      $('#profileSelect').value = state.config.profile || '';
      $('#whatsappToggle').checked = false; // EGP_DEFAULT_PEDIDOS_OFF_V1: no restaurar preferencia vieja
      const requestsToggle=document.getElementById('requestsToggle');
      if(requestsToggle)requestsToggle.checked=state.config.requests===true;
      const requestsMode=document.getElementById('requestsModeSelect');
      if(requestsMode)requestsMode.value=state.config.requestsMode==='uno_por_turno'?'uno_por_turno':'libre';
      $('#publicQueueToggle').checked = state.config.publicQueue !== false;
      setStatus(showActiveConfirmed===true);
    }
    refreshPanelProfileControls();
  }

  function saveStateLocalOnly(){
    const venues = $$('#venueHistory option').map(o=>o.value);
    const payload={
      config:state.config,
      queue:state.queue,
      played:[...state.played],
      venues,
      customSongs:state.customSongs,
      customRepertoires:state.customRepertoires,
      songEdits:state.songEdits
    };

    /*
     * EGP_LOCALSTORAGE_QUOTA_SAFE_V1
     * El cache local nunca puede bloquear una operacion real de cola.
     */
    try{
      localStorage.setItem('egm-panel-v3',JSON.stringify(payload));
      return true;
    }catch(err){
      console.warn(
        'Cache local lleno o no disponible; la operacion remota continua.',
        err
      );

      try{
        sessionStorage.setItem(
          'egm-panel-runtime-v1',
          JSON.stringify({
            config:state.config,
            queue:state.queue,
            played:[...state.played]
          })
        );
      }catch(_){}

      return false;
    }
  }

  async function localQueueRequest(path,body){
    const controller=new AbortController();
    const timeoutMs=body===undefined?2500:8000;
    const timer=setTimeout(()=>controller.abort(),timeoutMs);
    try{
      const options={
        method:body===undefined?'GET':'POST',
        cache:'no-store',
        signal:controller.signal
      };

      if(body!==undefined){
        options.body=JSON.stringify(body);
      }

      const response=await fetch(LOCAL_CORE_URL+path,options);
      const data=await response.json();
      if(!response.ok||data?.ok===false)throw new Error(data?.error||'Local Core no respondió');
      return data;
    }finally{
      clearTimeout(timer);
    }
  }

  function egpFirebaseQueueRevision(data={}){
    return Math.max(
      Number(data?.show_revision)||0,
      Number(data?.updated_at)||0
    );
  }

  function egpQueueSemanticSignature(queue=[],played=[]){
    const p=
      played instanceof Set
        ? played
        : new Set(
            Array.isArray(played)
              ? played.map(String)
              : []
          );

    const q=
      Array.isArray(queue)
        ? queue.map(String).filter(Boolean)
        : [];

    return JSON.stringify({
      queue:q,
      played:q.filter(id=>p.has(id))
    });
  }

  function egpCoreQueueFromSnapshot(snapshot={}){
    const rows=
      Array.isArray(snapshot?.queue)
        ? snapshot.queue.slice()
        : [];

    rows.sort(
      (a,b)=>
        (Number(a?.position)||0)-
        (Number(b?.position)||0)
    );

    return {
      queue:rows
        .map(row=>String(row?.id||''))
        .filter(Boolean),

      played:rows
        .filter(row=>row?.played===true)
        .map(row=>String(row?.id||''))
        .filter(Boolean)
    };
  }

  async function egpApplyDesiredFirebaseQueueToCore(data={},options={}){
    if(!LOCAL_QUEUE_MODE)return false;

    const force=options?.force===true;

    const revision=egpFirebaseQueueRevision(data);
    const writer=String(data?.show_writer||'');

    if(!revision)return false;

    if(
      !force &&
      (
        revision<=egpFirebaseQueueBridgeBaselineRevision ||
        revision<=egpFirebaseQueueBridgeLastImportedRevision
      )
    ){
      return false;
    }

    if(!force && writer && writer===DEVICE_ID){
      egpFirebaseQueueBridgeBaselineRevision=
        Math.max(
          egpFirebaseQueueBridgeBaselineRevision,
          revision
        );
      return false;
    }

    const desiredQueue=
      Array.isArray(data?.cola)
        ? [...new Set(
            data.cola.map(String).filter(Boolean)
          )]
        : [];

    const desiredPlayed=
      new Set(
        Array.isArray(data?.tocadas)
          ? data.tocadas.map(String).filter(Boolean)
          : []
      );

    const core=await localQueueRequest('/api/state');

    if(core?.show?.active!==true){
      return false;
    }

    const remoteSession=String(
      data?.show_session_id ||
      data?.show_id ||
      data?.inicio_show ||
      ''
    );

    const corePub=
      core?.publicConfig &&
      typeof core.publicConfig==='object'
        ? core.publicConfig
        : {};

    const coreSession=String(
      corePub?.show_session_id ||
      corePub?.show_id ||
      corePub?.inicio_show ||
      ''
    );

    if(
      remoteSession &&
      coreSession &&
      remoteSession!==coreSession
    ){
      console.warn(
        'Firebase->Core ignorado: pertenece a otro show',
        {remoteSession,coreSession}
      );

      egpFirebaseQueueBridgeBaselineRevision=
        Math.max(
          egpFirebaseQueueBridgeBaselineRevision,
          revision
        );

      return false;
    }

    const current=egpCoreQueueFromSnapshot(core);

    const desiredSignature=
      egpQueueSemanticSignature(
        desiredQueue,
        desiredPlayed
      );

    const currentSignature=
      egpQueueSemanticSignature(
        current.queue,
        current.played
      );

    if(desiredSignature===currentSignature){
      egpFirebaseQueueBridgeLastImportedRevision=
        Math.max(
          egpFirebaseQueueBridgeLastImportedRevision,
          revision
        );
      return true;
    }

    console.info(
      'EGP Firebase -> Core: importando cola remota',
      {
        writer,
        revision,
        desiredQueue,
        desiredPlayed:[...desiredPlayed]
      }
    );

    const desiredSet=new Set(desiredQueue);
    const currentSet=new Set(current.queue);
    const currentPlayed=new Set(current.played);

    for(const id of current.queue){
      if(!desiredSet.has(id)){
        await localQueueRequest(
          '/api/queue/remove',
          {id}
        );
      }
    }

    for(const id of desiredQueue){
      if(
        currentPlayed.has(id) &&
        !desiredPlayed.has(id)
      ){
        await localQueueRequest(
          '/api/queue/remove',
          {id}
        );

        const song=state.songs.find(
          x=>String(x.id)===id
        );

        await localQueueRequest(
          '/api/queue/add',
          {
            id,
            title:song?.titulo||id,
            number:String(
              song?.numero ||
              song?.n ||
              ''
            )
          }
        );
      }
    }

    for(const id of desiredQueue){
      if(
        !currentSet.has(id) &&
        !(
          currentPlayed.has(id) &&
          !desiredPlayed.has(id)
        )
      ){
        const song=state.songs.find(
          x=>String(x.id)===id
        );

        await localQueueRequest(
          '/api/queue/add',
          {
            id,
            title:song?.titulo||id,
            number:String(
              song?.numero ||
              song?.n ||
              ''
            )
          }
        );
      }
    }

    for(const id of desiredQueue){
      if(desiredPlayed.has(id)){
        await localQueueRequest(
          '/api/queue/played',
          {
            id,
            played:true
          }
        );
      }
    }

    await localQueueRequest(
      '/api/queue/reorder',
      {
        order:desiredQueue
      }
    );

    const finalSnapshot=
      await localQueueRequest('/api/state');

    applyLocalQueueSnapshot(
      finalSnapshot,
      {force:true}
    );

    egpFirebaseQueueBridgeLastImportedRevision=
      Math.max(
        egpFirebaseQueueBridgeLastImportedRevision,
        revision
      );

    egpMirrorCoreSnapshotToFirebase(
      finalSnapshot
    );

    return true;
  }

  function egpBridgeFirebaseQueueToCore(data={}){
    if(EGP_AUTONOMOUS_CORE_FIREBASE_SYNC_V2)return;
    if(
      EGP_AUDIT_LOCAL ||
      !LOCAL_QUEUE_MODE
    ){
      return;
    }

    const revision=
      egpFirebaseQueueRevision(data);

    if(
      !revision ||
      revision<=egpFirebaseQueueBridgeBaselineRevision ||
      revision<=egpFirebaseQueueBridgeLastImportedRevision
    ){
      return;
    }

    const task=async()=>{
      try{
        await egpApplyDesiredFirebaseQueueToCore(
          data
        );
      }catch(err){
        console.warn(
          'Firebase -> Core pendiente:',
          err
        );
      }
    };

    egpFirebaseQueueBridgeChain=
      egpFirebaseQueueBridgeChain.then(
        task,
        task
      );
  }


  /*
   * EGP_FIREBASE_TO_CORE_FULL_SHOW_BRIDGE_V1
   *
   * Flujo:
   * Panel fuera de LAN -> Firebase -> Panel con Core -> Core -> Bridge/Músicos
   *                                                   -> Firebase -> demás Panels
   *
   * Core nunca deja de ser la autoridad final.
   */

  function egpFirebaseStateRevision(data={}){
    return (
      Number(data?.show_revision) ||
      Number(data?.updated_at) ||
      0
    );
  }

  function egpCoreSemanticRevision(snapshot={}){
    const pub=
      snapshot?.publicConfig &&
      typeof snapshot.publicConfig==='object'
        ? snapshot.publicConfig
        : {};

    const rows=
      Array.isArray(snapshot?.queue)
        ? snapshot.queue
        : [];

    /*
     * NO usamos show.updatedAt como autoridad:
     * e017 ya documentó que Core puede tocar timestamps técnicos
     * aunque el significado del show no haya cambiado.
     *
     * show_revision es la revisión semántica de configuración/show.
     * updated_at de cada fila sí representa una mutación real de cola.
     */
    const publicRevision=
      Number(pub.show_revision) ||
      Number(pub.updated_at) ||
      0;

    const queueRevision=rows.reduce(
      (max,row)=>Math.max(
        max,
        Number(row?.updated_at)||0
      ),
      0
    );

    /* EGP_QUEUE_REVISION_PANEL_V1
     * Borrar/vaciar también avanzan aunque la fila ya no exista.
     */
    const persistentQueueRevision=
      Number(snapshot?.queueRevision) ||
      Number(snapshot?.queue_revision) ||
      0;

    return Math.max(
      publicRevision,
      persistentQueueRevision,
      queueRevision
    );
  }

  function egpRemoteShowSession(data={}){
    return String(
      data?.show_session_id ||
      data?.show_id ||
      data?.inicio_show ||
      ''
    );
  }

  function egpCoreShowSession(snapshot={}){
    const pub=
      snapshot?.publicConfig &&
      typeof snapshot.publicConfig==='object'
        ? snapshot.publicConfig
        : {};

    return String(
      pub.show_session_id ||
      pub.show_id ||
      pub.inicio_show ||
      ''
    );
  }

  function egpRemoteShowStart(data={}){
    const value=
      Number(data?.inicio_show) ||
      Number(data?.show_id) ||
      0;

    return Number.isFinite(value)
      ? Math.max(0,value)
      : 0;
  }

  function egpCoreShowStart(snapshot={}){
    const pub=
      snapshot?.publicConfig &&
      typeof snapshot.publicConfig==='object'
        ? snapshot.publicConfig
        : {};

    const value=
      Number(pub.inicio_show) ||
      Number(pub.show_id) ||
      0;

    return Number.isFinite(value)
      ? Math.max(0,value)
      : 0;
  }

  function egpMarkFirebaseStateBridgeRevision(revision){
    const value=Number(revision)||0;
    if(!value)return;

    egpFirebaseStateBridgeBaselineRevision=
      Math.max(
        egpFirebaseStateBridgeBaselineRevision,
        value
      );

    egpFirebaseStateBridgeLastImportedRevision=
      Math.max(
        egpFirebaseStateBridgeLastImportedRevision,
        value
      );

    egpFirebaseQueueBridgeBaselineRevision=
      Math.max(
        egpFirebaseQueueBridgeBaselineRevision,
        value
      );

    egpFirebaseQueueBridgeLastImportedRevision=
      Math.max(
        egpFirebaseQueueBridgeLastImportedRevision,
        value
      );
  }

  function egpRemoteStateCanReplaceCore(data,core,revision){
    const remoteRevision=Number(revision)||0;
    const coreRevision=egpCoreSemanticRevision(core);

    if(!remoteRevision || remoteRevision<=coreRevision){
      return false;
    }

    const remoteActive=
      data?.show_activo===true;

    const coreActive=
      core?.show?.active===true;

    const remoteSession=
      egpRemoteShowSession(data);

    const coreSession=
      egpCoreShowSession(core);

    if(!remoteActive){
      if(
        remoteSession &&
        coreSession &&
        remoteSession!==coreSession
      ){
        return false;
      }

      return true;
    }

    if(!coreActive){
      return true;
    }

    if(
      !remoteSession ||
      !coreSession ||
      remoteSession===coreSession
    ){
      return true;
    }

    const remoteStart=egpRemoteShowStart(data);
    const coreStart=egpCoreShowStart(core);

    if(remoteStart && coreStart){
      return remoteStart>coreStart;
    }

    return false;
  }

  async function egpApplyDesiredFirebaseStateToCore(data={}){
    if(!LOCAL_QUEUE_MODE)return false;

    const revision=
      egpFirebaseStateRevision(data);

    const writer=
      String(data?.show_writer||'');

    if(!revision)return false;

    if(
      revision<=egpFirebaseStateBridgeBaselineRevision ||
      revision<=egpFirebaseStateBridgeLastImportedRevision
    ){
      return false;
    }

    if(writer && writer===DEVICE_ID){
      egpMarkFirebaseStateBridgeRevision(revision);
      return false;
    }

    const core=
      await localQueueRequest('/api/state');

    if(
      !egpRemoteStateCanReplaceCore(
        data,
        core,
        revision
      )
    ){
      console.info(
        'EGP Firebase -> Core: snapshot rechazado; Core conserva autoridad',
        {
          revision,
          coreRevision:egpCoreSemanticRevision(core),
          remoteSession:egpRemoteShowSession(data),
          coreSession:egpCoreShowSession(core),
          remoteActive:data?.show_activo===true,
          coreActive:core?.show?.active===true
        }
      );

      egpMarkFirebaseStateBridgeRevision(revision);
      return false;
    }

    const active=
      data?.show_activo===true;

    const coreActive=
      core?.show?.active===true;

    const remoteSession=
      egpRemoteShowSession(data);

    const coreSession=
      egpCoreShowSession(core);

    const changingSession=
      active &&
      (
        !coreActive ||
        (
          remoteSession &&
          coreSession &&
          remoteSession!==coreSession
        )
      );

    console.info(
      'EGP Firebase -> Core: importando estado total',
      {
        writer,
        revision,
        active,
        remoteSession,
        coreSession,
        changingSession
      }
    );

    if(!active || changingSession){
      await localQueueRequest(
        '/api/queue/clear',
        {}
      );
    }

    await localQueueRequest(
      '/api/show',
      {
        active,
        venue:String(
          data?.lugar ||
          core?.show?.venue ||
          ''
        )
      }
    );

    const configPatch={
      ...data,
      show_activo:active,
      show_active:active,
      show_revision:revision,
      updated_at:revision
    };

    if(!active){
      Object.assign(
        configPatch,
        {
          cola:[],
          tocadas:[],
          pedidos_whatsapp:false,
          pedidos_panel:false,
          pedidos_modo:'libre',
          inicio_show:0,
          cronometro_elapsed_ms:0,
          cronometro_running:false,
          cronometro_started_at:0
        }
      );
    }

    await egpPublicarConfigLan(
      configPatch
    );

    if(active){
      await egpApplyDesiredFirebaseQueueToCore(
        data,
        {force:true}
      );

    }else{
      try{
        await egpCerrarPedidosPendientes();
      }catch(err){
        console.warn(
          'Pedidos pendientes al finalizar desde Firebase:',
          err
        );
      }

      const finalSnapshot=
        await localQueueRequest('/api/state');

      applyLocalQueueSnapshot(
        finalSnapshot,
        {force:true}
      );
    }

    egpMarkFirebaseStateBridgeRevision(
      revision
    );

    return true;
  }

  async function egpRepublishCoreAfterFirebaseBridge(){
    if(
      EGP_AUDIT_LOCAL ||
      !LOCAL_QUEUE_MODE ||
      egpFirebaseStateBridgeActive ||
      egpFirebaseStateBridgeQueued>0
    ){
      return;
    }

    try{
      const snapshot=
        await localQueueRequest('/api/state');

      applyLocalQueueSnapshot(
        snapshot,
        {force:true}
      );

      egpCoreFirebaseMirrorKey='';

      egpMirrorCoreSnapshotToFirebase(
        snapshot
      );

    }catch(err){
      console.warn(
        'Confirmación Core -> Firebase pendiente:',
        err
      );
    }
  }

  function egpBridgeFirebaseStateToCore(data={}){
    if(EGP_AUTONOMOUS_CORE_FIREBASE_SYNC_V2)return;
    if(
      EGP_AUDIT_LOCAL ||
      !LOCAL_QUEUE_MODE
    ){
      return;
    }

    const revision=
      egpFirebaseStateRevision(data);

    if(!revision)return;

    const writer=
      String(data?.show_writer||'');

    if(writer && writer===DEVICE_ID){
      egpMarkFirebaseStateBridgeRevision(
        revision
      );
      return;
    }

    if(
      revision<=egpFirebaseStateBridgeBaselineRevision ||
      revision<=egpFirebaseStateBridgeLastImportedRevision
    ){
      return;
    }

    egpFirebaseStateBridgeQueued++;

    const task=async()=>{
      egpFirebaseStateBridgeActive=true;

      try{
        await egpApplyDesiredFirebaseStateToCore(
          data
        );

      }catch(err){
        console.warn(
          'Firebase -> Core total pendiente:',
          err
        );

      }finally{
        egpFirebaseStateBridgeActive=false;

        egpFirebaseStateBridgeQueued=
          Math.max(
            0,
            egpFirebaseStateBridgeQueued-1
          );

        if(egpFirebaseStateBridgeQueued===0){
          setTimeout(
            ()=>egpRepublishCoreAfterFirebaseBridge(),
            0
          );
        }
      }
    };

    egpFirebaseStateBridgeChain=
      egpFirebaseStateBridgeChain.then(
        task,
        task
      );
  }


  function egpMirrorQueueLanToFirebase(){
    if(EGP_AUTONOMOUS_CORE_FIREBASE_SYNC_V2)return Promise.resolve();
    if(
      EGP_AUDIT_LOCAL ||
      egpFirebaseStateBridgeActive ||
      egpFirebaseStateBridgeQueued>0
    ){
      return Promise.resolve();
    }

    const queue=[...state.queue].map(String);
    const played=[...state.played].map(String);
    const revision=Date.now();

    const run=async()=>{
      try{
        /*
         * No confiar en navigator.onLine:
         * Android puede tener LAN por Wi-Fi e Internet por datos moviles.
         */
        if(!remoteStateRef)await initRemoteSync(true);

        if(!remoteStateRef||!window.__egmSetDoc){
          throw new Error('Firebase todavia no esta listo');
        }

        await window.__egmSetDoc(
          remoteStateRef,
          {
            cola:queue,
            tocadas:played,
            show_revision:revision,
            show_writer:DEVICE_ID,
            updated_at:revision
          },
          {merge:true}
        );
      }catch(err){
        /*
         * Nunca romper el show local porque Internet falle.
         */
        console.warn(
          'Firebase cola pendiente; LAN sigue autoritativa:',
          err
        );
      }
    };

    egpQueueFirebaseMirrorChain=
      egpQueueFirebaseMirrorChain.then(run,run);

    return egpQueueFirebaseMirrorChain;
  }


  /*
   * EGP_CORE_TO_FIREBASE_FULL_MIRROR_V1
   *
   * Cualquier Panel que alcance Core y tenga Internet refleja
   * el snapshot completo de Core en Firebase.
   */
  function egpMirrorCoreSnapshotToFirebase(snapshot){
    if(!EGP_DEVICE_CORE_FIREBASE_RELAY_V1)return;
    if(
      EGP_AUDIT_LOCAL ||
      egpFirebaseStateBridgeActive ||
      egpFirebaseStateBridgeQueued>0 ||
      !snapshot ||
      !snapshot.show ||
      !snapshot.publicConfig
    ){
      return;
    }

    const pub=snapshot.publicConfig||{};
    const rows=Array.isArray(snapshot.queue)
      ? snapshot.queue
      : [];

    const queueRevision=rows.reduce(
      (max,row)=>Math.max(
        max,
        Number(row?.updated_at)||0
      ),
      0
    );

    /* EGP_QUEUE_REVISION_PANEL_V1
     * Borrar/vaciar también avanzan aunque la fila ya no exista.
     */
    const persistentQueueRevision=
      Number(snapshot?.queueRevision) ||
      Number(snapshot?.queue_revision) ||
      0;

    const revision=Math.max(
      Number(pub.show_revision)||0,
      Number(pub.updated_at)||0,
      Number(snapshot.show?.updatedAt)||0,
      persistentQueueRevision,
      queueRevision
    );

    if(!revision)return;

    const active=snapshot.show?.active===true;

    /*
     * EGP_CORE_FIREBASE_SEMANTIC_MIRROR_V1
     *
     * No usar revision/updated_at como llave: Local Core puede tocar
     * esos timestamps aunque el show siga exactamente igual.
     * Firebase solo recibe otra escritura cuando cambia el estado
     * semantico que realmente importa.
     */
    const key=JSON.stringify({
      session:String(
        pub.show_session_id ||
        pub.show_id ||
        ''
      ),

      active,

      repertoire:String(
        pub.lista_activa ||
        pub.listaActiva ||
        'todas'
      ),

      repertoireName:String(
        pub.repertorio_nombre||''
      ),

      repertoireIds:Array.isArray(
        pub.repertorio_activo_ids
      )
        ? pub.repertorio_activo_ids.map(String)
        : [],

      requests:
        active &&
        pub.pedidos_panel===true,

      whatsapp:
        active &&
        pub.pedidos_whatsapp===true,

      requestsMode:
        pub.pedidos_modo==='uno_por_turno'
          ? 'uno_por_turno'
          : 'libre',

      publicQueue:
        pub.mostrar_cola!==false,

      venue:String(pub.lugar||''),

      profile:String(
        pub.perfil_clientes||''
      ),

      advertising:
        pub.uso_publicidad===true,

      startedAt:
        active
          ? Number(
              pub.inicio_show ||
              pub.show_id ||
              0
            )
          : 0,

      timer:
        active
          ? [
              Number(pub.cronometro_schema)||0,
              pub.cronometro_running===true,
              pub.cronometro_running===true
                ? Number(pub.cronometro_started_at)||0
                : Math.max(
                    0,
                    Number(pub.cronometro_elapsed_ms)||0
                  )
            ]
          : [0,false,0],

      queue:
        active
          ? rows
              .slice()
              .sort(
                (a,b)=>
                  (Number(a?.position)||0)-
                  (Number(b?.position)||0)
              )
              .map(row=>[
                String(row?.id||''),
                Number(row?.position)||0,
                row?.played===true
              ])
          : []
    });

    /*
     * EGP_DEVICE_RELAY_HEARTBEAT_V1
     *
     * Si Cloud Sync (u otro relevo) mantiene un heartbeat fresco, este
     * dispositivo solo escribe cuando cambia el estado semántico.
     * Si el heartbeat queda viejo, cualquier Panel con Core+Internet puede
     * tomar el relevo y renovar el latido sin quitar autoridad a Core.
     */
    const relayNow=Date.now();
    const relayRemote=
      latestRemoteServerState &&
      typeof latestRemoteServerState==='object'
        ? latestRemoteServerState
        : {};
    const relayHeartbeat=
      Number(relayRemote.core_sync_heartbeat)||0;
    const relayRemoteHost=
      String(relayRemote.core_sync_host||'');
    const relayRemoteRevision=Math.max(
      Number(relayRemote.show_revision)||0,
      Number(relayRemote.updated_at)||0
    );
    /*
     * Un relevo de salida NUNCA pisa una mutación Firebase posterior.
     * Cloud Sync sigue siendo quien puede reconciliar Firebase -> Core.
     */
    if(relayRemoteRevision>revision){
      return;
    }
    const relayHost=`panel-relay:${DEVICE_ID}`;
    const relayHeartbeatAge=relayHeartbeat
      ? Math.max(0,relayNow-relayHeartbeat)
      : Number.POSITIVE_INFINITY;
    const relayHeartbeatDue=
      !relayHeartbeat ||
      (
        relayRemoteHost===relayHost
          ? relayHeartbeatAge>=EGP_DEVICE_RELAY_OWN_HEARTBEAT_MS
          : relayHeartbeatAge>=EGP_DEVICE_RELAY_STALE_MS
      );
    const relaySemanticChanged=
      key!==egpCoreFirebaseMirrorKey &&
      relayRemoteRevision<revision;

    if(
      (!relaySemanticChanged && !relayHeartbeatDue) ||
      egpCoreFirebaseMirrorBusy ||
      Date.now()<egpCoreFirebaseMirrorRetryAt
    ){
      return;
    }

    egpCoreFirebaseMirrorBusy=true;

    const queue=rows
      .slice()
      .sort(
        (a,b)=>
          (Number(a?.position)||0)-
          (Number(b?.position)||0)
      )
      .map(row=>String(row?.id||''))
      .filter(Boolean);

    const played=rows
      .filter(row=>row?.played===true)
      .map(row=>String(row?.id||''))
      .filter(Boolean);

    const payload={
      lista_activa:String(
        pub.lista_activa ||
        pub.listaActiva ||
        'todas'
      ),
      listaActiva:String(
        pub.listaActiva ||
        pub.lista_activa ||
        'todas'
      ),
      repertorio_nombre:String(
        pub.repertorio_nombre||''
      ),
      repertorio_activo_ids:Array.isArray(
        pub.repertorio_activo_ids
      )
        ? pub.repertorio_activo_ids.map(String)
        : [],
      repertorioActivoIds:Array.isArray(
        pub.repertorioActivoIds
      )
        ? pub.repertorioActivoIds.map(String)
        : (
            Array.isArray(pub.repertorio_activo_ids)
              ? pub.repertorio_activo_ids.map(String)
              : []
          ),
      pedidos_whatsapp:
        active && pub.pedidos_whatsapp===true,
      pedidos_panel:
        active && pub.pedidos_panel===true,
      pedidos_modo:
        pub.pedidos_modo==='uno_por_turno'
          ? 'uno_por_turno'
          : 'libre',
      mostrar_cola:
        pub.mostrar_cola!==false,
      lugar:String(pub.lugar||''),
      perfil_clientes:String(
        pub.perfil_clientes||''
      ),
      uso_publicidad:
        pub.uso_publicidad===true,

      show_activo:active,
      show_id:String(pub.show_id||''),
      show_session_id:String(
        pub.show_session_id||''
      ),
      inicio_show:
        active
          ? Number(pub.inicio_show||pub.show_id||0)
          : 0,

      cronometro_schema:
        Number(pub.cronometro_schema)||SHOW_TIMER_SCHEMA,
      cronometro_elapsed_ms:
        active
          ? Math.max(
              0,
              Number(pub.cronometro_elapsed_ms)||0
            )
          : 0,
      cronometro_running:
        active && pub.cronometro_running===true,
      cronometro_started_at:
        active && pub.cronometro_running===true
          ? Number(pub.cronometro_started_at)||0
          : 0,

      cola:active?queue:[],
      tocadas:active?played:[],

      show_revision:revision,
      show_writer:String(
        pub.show_writer||DEVICE_ID
      ),
      updated_at:revision,

      /* El latido de Cloud Sync se conserva mientras esté fresco. */
      core_sync_heartbeat:
        relayHeartbeatDue
          ? relayNow
          : relayHeartbeat,
      core_sync_host:
        relayHeartbeatDue
          ? relayHost
          : relayRemoteHost
    };

    /* Igual que Cloud Sync: al cerrar show, limpiar pedidos públicos vivos. */
    if(!active){
      payload.pedidos_panel_lista=[];
    }

    (async()=>{
      try{
        if(!remoteStateRef){
          await initRemoteSync(true);
        }

        if(
          !remoteStateRef ||
          !window.__egmSetDoc
        ){
          throw new Error(
            'Firebase todavía no está listo'
          );
        }

        await window.__egmSetDoc(
          remoteStateRef,
          payload,
          {merge:true}
        );

        egpCoreFirebaseMirrorKey=key;
        egpCoreFirebaseMirrorRetryAt=0;

      }catch(err){
        egpCoreFirebaseMirrorRetryAt=
          Date.now()+3000;

      }finally{
        egpCoreFirebaseMirrorBusy=false;
      }
    })();
  }


  /*
   * EGP_CORE_USES_REMOTE_RULES_V2
   *
   * Local Core se convierte al MISMO contrato que config/estado de Firebase.
   * Desde aquí no existen dos reglas de interfaz.
   */
  function egpCoreSnapshotToPanelState(snapshot){
    const pub=
      snapshot?.publicConfig &&
      typeof snapshot.publicConfig==='object'
        ? snapshot.publicConfig
        : {};

    const show=
      snapshot?.show &&
      typeof snapshot.show==='object'
        ? snapshot.show
        : {};

    const rows=
      Array.isArray(snapshot?.queue)
        ? snapshot.queue
        : [];

    /*
     * EGP_SHOW_SEMANTIC_STATE_V3
     *
     * MUY IMPORTANTE:
     * la revisión del SHOW no puede incluir updated_at de la COLA.
     * Cola se sincroniza abajo por su propio camino.
     */
    const revision=Math.max(
      Number(pub.show_revision)||0,
      Number(pub.updated_at)||0,
      Number(show.updatedAt)||0
    );

    const active=show.active===true;

    const queue=rows
      .slice()
      .sort(
        (a,b)=>
          (Number(a?.position)||0)-
          (Number(b?.position)||0)
      )
      .map(row=>String(row?.id||''))
      .filter(Boolean);

    const played=rows
      .filter(row=>row?.played===true)
      .map(row=>String(row?.id||''))
      .filter(Boolean);

    return {
      ...pub,

      show_activo:active,
      show_active:active,

      lugar:String(
        pub.lugar ??
        show.venue ??
        ''
      ),

      lista_activa:String(
        pub.lista_activa ||
        pub.listaActiva ||
        'todas'
      ),

      listaActiva:String(
        pub.listaActiva ||
        pub.lista_activa ||
        'todas'
      ),

      inicio_show:Number(
        pub.inicio_show ||
        pub.show_id ||
        0
      )||0,

      cronometro_schema:
        Number(pub.cronometro_schema)||0,

      cronometro_elapsed_ms:
        Math.max(
          0,
          Number(pub.cronometro_elapsed_ms)||0
        ),

      cronometro_running:
        active &&
        pub.cronometro_running===true,

      cronometro_started_at:
        active
          ? Number(pub.cronometro_started_at)||0
          : 0,

      cola:active?queue:[],
      tocadas:active?played:[],

      show_revision:revision,
      updated_at:revision
    };
  }


  function applyLocalQueueSnapshot(snapshot,{force=false}={}){
    if(!snapshot||!Array.isArray(snapshot.queue))return false;

    /*
     * EGP_CORE_USES_REMOTE_RULES_V2
     *
     * Esta es la pieza central:
     * Core NO interpreta show/config/timer por una ruta distinta.
     * Se adapta y se entrega a applyRemotePanelState(), exactamente
     * como el snapshot de Internet.
     */
    const corePanelState=
      egpCoreSnapshotToPanelState(snapshot);

    applyRemotePanelState(
      corePanelState,
      {
        skipQueue:true,
        skipPlayed:true,
        allowWhileLocal:true,
        authority:'core'
      }
    );

    if(!force&&(queueDragState.active||queueDragState.saving))return false;

    const before=[...state.queue];
    const beforePlayed=[...state.played];
    const wasRemoteReady=remoteReady;

    state.currentId=String(snapshot.currentId||'');

    const rows=snapshot.queue.slice().sort(
      (a,b)=>(Number(a.position)||0)-(Number(b.position)||0)
    );

    const ids=rows.map(x=>String(x.id||'')).filter(Boolean);
    const played=rows
      .filter(x=>x.played===true)
      .map(x=>String(x.id||''))
      .filter(Boolean);

    state.queue=ids;
    state.played=new Set(played);

    saveStateLocalOnly();
    remoteReady=true;

    const queueChanged=
      before.join('|')!==ids.join('|');

    const playedChanged=
      beforePlayed.join('|')!==played.join('|');

    /*
     * EGP_QUEUE_DOM_INTEGRITY_V1
     *
     * La cola puede seguir CORRECTA en state/Core pero Android puede
     * perder visualmente los nodos al destapar el Panel desde Ui24R.
     *
     * Antes, si ids/played no cambiaban, NO se llamaba renderQueue().
     * Resultado: DOM vacio hasta que una mutacion real cambiaba la cola.
     *
     * Ahora comprobamos también que el DOM represente exactamente
     * los pendientes que YA existen en memoria.
     */
    const expectedPending=
      ids.filter(id=>!state.played.has(id));

    const queueListEl=
      document.getElementById('queueList');

    const domPending=
      queueListEl
        ? [...queueListEl.querySelectorAll(
            '.queue-item[data-song-id]'
          )].map(
            el=>String(el.dataset.songId||'')
          ).filter(Boolean)
        : [];

    const queueDomOutOfSync=
      Boolean(queueListEl) &&
      document.body.classList.contains('live-mode') &&
      !queueDragState.active &&
      !queueDragState.saving &&
      expectedPending.join('|')!==domPending.join('|');

    if(queueDomOutOfSync){
      const diagnostic={
        at:new Date().toISOString(),
        expectedPending,
        domPending,
        queue:[...ids],
        played:[...played],
        coreUnchanged:
          !queueChanged && !playedChanged,
        ui24rOpen:
          document.getElementById('ui24rOverlay')
            ?.classList.contains('is-open')===true
      };

      console.warn(
        'EGP QUEUE DOM INTEGRITY: repintando cola',
        diagnostic
      );

      try{
        localStorage.setItem(
          'egp-panel-queue-dom-integrity-last-v1',
          JSON.stringify(diagnostic)
        );
      }catch(_){}
    }

    if(
      queueChanged ||
      playedChanged ||
      force ||
      queueDomOutOfSync
    ){
      renderQueue();

      /*
       * Las tarjetas de canciones solo necesitan repintarse si cambió
       * el ESTADO real de cola/tocadas. Un fallo puramente visual de
       * #queueList no debe reconstruir toda la lista de canciones.
       */
      if(queueChanged || playedChanged || force){
        renderSongs();
      }

      /*
       * Si el cambio vino por LAN desde otro Panel o Bridge,
       * reflejarlo tambien en Firebase sin frenar la LAN.
       *
       * Una reparación DOM nunca se publica: no cambió ningún dato.
       */
      if(LOCAL_QUEUE_MODE && (queueChanged || playedChanged)){
        egpMirrorQueueLanToFirebase();
      }
    }

    if(wasRemoteReady && (queueChanged || playedChanged)){
      processQueueHeadChange(
        before,
        ids,
        beforePlayed,
        played
      );
    }

    return true;
  }

  async function refreshLocalQueue(){
    if(localQueueBusy||localQueueMutationPending>0||queueDragState.active||queueDragState.saving)return;

    localQueueBusy=true;

    try{
      let snap=null;

      try{
        snap=await localQueueRequest('/api/state');
      }catch(err){
        const wasLocal=LOCAL_QUEUE_MODE;

        /*
         * Firebase toma el rol de failover INMEDIATAMENTE.
         * La vista, sin embargo, solo cambia si tenemos un snapshot
         * confirmado por servidor y no más viejo que el último Core.
         */
        LOCAL_QUEUE_MODE=false;

        const failoverState=
          latestRemoteServerState;

        const failoverRevision=
          failoverState
            ? egpFirebaseStateRevision(failoverState)
            : 0;

        const coreRevision=
          Number(lastAppliedCoreRevision)||0;

        const failoverReady=
          Boolean(failoverState) &&
          (
            !coreRevision ||
            !failoverRevision ||
            failoverRevision>=coreRevision
          );

        if(wasLocal&&failoverReady){
          const q=Array.isArray(failoverState.cola)?failoverState.cola.map(String):[];
          const p=Array.isArray(failoverState.tocadas)?[...new Set(failoverState.tocadas.map(String))]:[];

          state.played=new Set(p);
          applyRemoteQueueSnapshot(q);
          state.queue=canonicalQueueOrder(q,p);
          saveStateLocalOnly();
          renderQueue();
          renderSongs();

          /*
           * EGP_CORE_SHOW_AUTHORITY_V1
           * Core cayó: Firebase servidor confirmado asume el show.
           */
          applyRemotePanelState(
            failoverState,
            {
              skipQueue:true,
              skipPlayed:true,
              allowWhileLocal:true,
              authority:'firebase'
            }
          );

        }else if(wasLocal){
          /*
           * No hay snapshot servidor listo o todavía está atrasado.
           * No vaciar ni reducir la pantalla: conservar el último
           * estado Core hasta que onSnapshot entregue uno válido.
           */
          console.warn(
            'EGP failover: Firebase toma control; UI conserva último Core hasta sincronizar',
            {
              hasServerSnapshot:Boolean(failoverState),
              firebaseRevision:failoverRevision,
              coreRevision
            }
          );
        }

        return;
      }

      egpHadLocalCoreAuthority=true;

      const enteringLocalQueueMode=
        LOCAL_QUEUE_MODE!==true;

      LOCAL_QUEUE_MODE=true;
      window.__egpPlaylistObserveCoreV1?.(snap,enteringLocalQueueMode);

      if(enteringLocalQueueMode){
        egpFirebaseQueueBridgeBaselineRevision=
          Math.max(
            egpFirebaseQueueBridgeBaselineRevision,
            egpFirebaseQueueRevision(
              latestRemoteState||{}
            )
          );

        egpFirebaseQueueBridgeLastImportedRevision=
          egpFirebaseQueueBridgeBaselineRevision;

        console.info(
          'EGP Firebase->Core bridge armado',
          {
            baseline:
              egpFirebaseQueueBridgeBaselineRevision
          }
        );
      }

      /*
       * EGP_FIREBASE_TO_CORE_FULL_SHOW_BRIDGE_V1
       *
       * Al ENTRAR a modo Core no descartamos a ciegas el último snapshot
       * Firebase. Si es semánticamente posterior, puede contener acciones
       * hechas por iPhone/Android durante el failover.
       */
      if(enteringLocalQueueMode && latestRemoteState){
        const remoteRevision=
          egpFirebaseStateRevision(
            latestRemoteState
          );

        const coreRevision=
          egpCoreSemanticRevision(
            snap
          );

        const remoteWriter=
          String(
            latestRemoteState?.show_writer||''
          );

        if(
          remoteRevision &&
          remoteRevision>coreRevision &&
          (!remoteWriter || remoteWriter!==DEVICE_ID)
        ){
          egpFirebaseStateBridgeBaselineRevision=
            Math.max(
              egpFirebaseStateBridgeBaselineRevision,
              coreRevision
            );

          egpFirebaseStateBridgeLastImportedRevision=
            Math.max(
              egpFirebaseStateBridgeLastImportedRevision,
              coreRevision
            );

          egpBridgeFirebaseStateToCore(
            latestRemoteState
          );

        }else{
          egpMarkFirebaseStateBridgeRevision(
            remoteRevision
          );

          if(
            remoteRevision &&
            remoteWriter &&
            remoteWriter!==DEVICE_ID
          ){
            egpCoreFirebaseMirrorKey='';
          }
        }
      }

      try{
        applyLocalQueueSnapshot(snap);

        /*
         * EGP_CORE_TO_FIREBASE_FULL_MIRROR_V1
         * Este dispositivo hace de puente si también tiene Internet.
         */
        egpMirrorCoreSnapshotToFirebase(snap);

      }catch(err){
        console.warn('Local Core conectado; error aplicando estado local:',err);
      }
    }finally{
      localQueueBusy=false;
    }
  }

  /*
   * EGP_UI24R_BACKGROUND_LIGHT_V1
   * Panel normal: 150 ms.
   * Ui24R abierta: 800 ms para liberar trabajo del hilo principal.
   */
  function localQueueSyncDelay(){
    const overlay=document.getElementById('ui24rOverlay');

    return overlay && overlay.classList.contains('is-open')
      ? 800
      : 150;
  }

  async function localQueueSyncLoop(){
    localQueueTimer=1;

    await refreshLocalQueue();

    localQueueTimer=setTimeout(
      localQueueSyncLoop,
      localQueueSyncDelay()
    );
  }

  function startLocalQueueSync(){
    if(localQueueTimer)return;
    localQueueSyncLoop();
  }

  setTimeout(startLocalQueueSync,50);

  /* EGP_REPERTOIRES_CORE_LIVE_SYNC_V1 */
  let repertoireCorePollTimerV11=0;
  async function syncRepertoireLibraryFromCoreV11(){
    try{
      const data=await localQueueRequest('/api/library');
      const revision=Number(data?.biblioteca_updated_at||0);
      if(!revision||(lastAppliedRemoteLibraryRevision!==null&&revision<=lastAppliedRemoteLibraryRevision)) return false;
      const b=data?.biblioteca||data;
      if(b?.songEdits&&typeof b.songEdits==='object') state.songEdits={...state.songEdits,...b.songEdits};
      if(Array.isArray(b?.customSongs)) mergeRemoteCustomSongs(b.customSongs);
      if(Array.isArray(b?.customRepertoires)) state.customRepertoires=b.customRepertoires.filter(r=>r&&r.id&&r.name).map(r=>({id:String(r.id),name:String(r.name)}));
      lastAppliedRemoteLibraryRevision=revision;
      if(state.songs.length){
        state.songs=state.songs.map(song=>state.songEdits[song.id]?mergeSongEditSafelyV1(song,state.songEdits[song.id]):song);
        sortMasterSongs(); buildRepertoires();
        if($('#repertoiresDialog')?.open) renderRepertoireManager();
      }
      saveStateLocalOnly();
      return true;
    }catch(_){ return false; }
  }
  function startRepertoireCorePollV11(){
    clearTimeout(repertoireCorePollTimerV11);
    const tick=async()=>{ await syncRepertoireLibraryFromCoreV11(); repertoireCorePollTimerV11=setTimeout(tick,2500); };
    repertoireCorePollTimerV11=setTimeout(tick,350);
  }
  setTimeout(startRepertoireCorePollV11,80);

  function saveState(immediate=false){ saveStateLocalOnly(); return syncRemoteState(immediate); }

  function buildRepertoires(){
    const map = new Map(fallbackRepertoires.map(x=>[x.id,x.name]));
    state.customRepertoires.forEach(x=>map.set(x.id,x.name));
    state.songs.forEach(song => (song.listas||[]).forEach(id=>{
      if(!map.has(id)) map.set(id, titleFromId(id));
    }));
    const select=$('#repertoireSelect');
    const savedRepertoire=state.config?.repertoire||'';

    select.innerHTML='';

    /*
     * EGP_CONFIG_CAMPOS_DENTRO_V1
     * Sin show/configuración previa, "Repertorio" vive dentro del select.
     * Al elegir uno, desaparece y queda visible la selección.
     */
    const placeholder=new Option('Repertorio','');
    placeholder.disabled=true;
    placeholder.selected=!savedRepertoire;
    select.add(placeholder);

    [...map].sort((a,b)=>a[1].localeCompare(b[1],'es')).forEach(([id,name])=>{
      const count=state.songs.filter(song=>id==='todas'||(song.listas||[]).includes(id)).length;
      const option=new Option(`${name} · ${count} ${count===1?'canción':'canciones'}`,id);
      option.dataset.name=name;
      select.add(option);
    });

    const savedExists=
      savedRepertoire &&
      [...select.options].some(
        option=>option.value===savedRepertoire
      );

    /* EGP_REPERTORIO_PRINCIPAL_DIARIO_BUILD_V3
     * Fuente única del default: se decide dentro de buildRepertoires(),
     * después de crear todas las opciones.
     * No depende del timing de MutationObserver/Safari.
     */
    const principalDiarioOption=
      [...select.options].find(option=>
        String(option.dataset?.name||'')
          .trim()
          .toLocaleLowerCase('es')==='principal diario'
      ) ||
      [...select.options].find(option=>
        String(option.textContent||'')
          .replace(/ · .*$/,'')
          .trim()
          .toLocaleLowerCase('es')==='principal diario'
      );

    select.value=
      savedExists
        ? savedRepertoire
        : (principalDiarioOption?.value||'');
  }

  function titleFromId(id){ return id.split('-').map(w=>w[0]?.toUpperCase()+w.slice(1)).join(' '); }
  function sortMasterSongs(){
    state.songs.sort((a,b)=>String(a.titulo||'').localeCompare(String(b.titulo||''),'es',{sensitivity:'base'}) || String(a.artista||'').localeCompare(String(b.artista||''),'es',{sensitivity:'base'}));
    state.songs.forEach((song,index)=>{ song.numero=index+1; });
  }
  function addVenueOption(value){
    if(!value || $(`#venueHistory option[value="${CSS.escape(value)}"]`)) return;
    const o=document.createElement('option');o.value=value;$('#venueHistory').append(o);
  }
  $('#venueInput').addEventListener('input',()=>sessionStorage.setItem('egm-venue-draft',$('#venueInput').value));

  /*
   * EGP_ANDROID_REPERTOIRE_STAY_CONFIG_V1
   *
   * En Android, mientras el usuario esta eligiendo repertorio dentro
   * de Configuracion, una confirmacion LAN de show_activo=true no debe
   * interpretar esa interaccion como permiso para volver a Control en vivo.
   *
   * Seleccionar repertorio = quedarse en Configuracion.
   * Solo el boton Continuar vuelve al show.
   */
  const egpRepertoireSelect=$('#repertoireSelect');

  const egpKeepConfigWhileChoosingRepertoire=()=>{
    if(
      state.config &&
      $('#configView')?.classList.contains('is-active')
    ){
      configOpenedFromLive=true;

      const continueBtn=$('#continueShowBtn');
      if(continueBtn) continueBtn.hidden=false;
    }
  };

  egpRepertoireSelect?.addEventListener(
    'pointerdown',
    egpKeepConfigWhileChoosingRepertoire,
    {passive:true}
  );

  egpRepertoireSelect?.addEventListener(
    'touchstart',
    egpKeepConfigWhileChoosingRepertoire,
    {passive:true}
  );

  $('#repertoireSelect').addEventListener('change',()=>{
    egpKeepConfigWhileChoosingRepertoire();
    sessionStorage.setItem('egm-venue-draft',$('#venueInput').value);
    // Si el show ya está activo, el cambio de repertorio se publica sin reiniciar
    // cola, cronómetro ni canciones tocadas.
    if(!state.config||applyingRemoteShowState)return;
    const select=$('#repertoireSelect');
    const repertoire=select.value;
    const repertoireName=select.selectedOptions[0]?.dataset?.name||select.selectedOptions[0]?.textContent?.replace(/ · .*$/,'')||titleFromId(repertoire);
    state.config={...state.config,repertoire,repertoireName};
    invalidateRepertoireCache();
    saveStateLocalOnly();
    $('#liveRepertoireName').textContent=repertoireName;
    filterSongs();
    const ids=(repertoire==='todas'?state.songs:state.songs.filter(song=>(song.listas||[]).includes(repertoire))).map(song=>song.id);

    const patchRepertorio={
      lista_activa:repertoire,
      listaActiva:repertoire,
      repertorio_nombre:repertoireName,
      repertorio_activo_ids:ids,
      repertorioActivoIds:ids,
      show_activo:true
    };

    // El cambio del repertorio siempre se publica directamente en LAN.
    // Firebase continúa como sincronización secundaria.
    egpPublicarConfigLan(patchRepertorio)
      .then(()=>toast('Repertorio sincronizado en la red local.'))
      .catch(err=>console.warn('No se pudo publicar repertorio en LAN:',err));

    publishShowPatch(patchRepertorio)
      .catch(err=>console.warn('Firebase pendiente; repertorio LAN ya intentado:',err));
  });
  $('#profileSelect').addEventListener('change',()=>sessionStorage.setItem('egm-venue-draft',$('#venueInput').value));
  $('#panelUserSelect').addEventListener('change',()=>{
    panelDevicePrefs.profile=$('#panelUserSelect').value==='daniel'?'daniel':'elena';
    panelDevicePrefs.autoOpen=panelDevicePrefs.profile==='daniel'?defaultDanielAutoOpen:'none';
    savePanelDevicePrefs();refreshPanelProfileControls();renderSongs();
  });
  $('#panelAutoOpenSelect').addEventListener('change',()=>{panelDevicePrefs.autoOpen=$('#panelAutoOpenSelect').value;savePanelDevicePrefs();refreshPanelProfileControls();});
  const venueDraft=sessionStorage.getItem('egm-venue-draft'); if(venueDraft&&!$('#venueInput').value) $('#venueInput').value=venueDraft;
  function setStatus(active){
    const chip=$('#statusChip');chip.textContent=active?'Show activo':'Sin show activo';chip.classList.toggle('active',active);
  }

  /* EGP_INSTALLED_PWA_AUTH_BYPASS_V1
   La PWA instalada se considera un dispositivo EGP confiable por contexto
   de lanzamiento. Este bypass NO crea sesión ni escribe almacenamiento.
   El navegador normal sigue dependiendo exclusivamente del login actual. */
function egpInstalledPwaContextV1(){
  try{
    return (
      window.matchMedia?.('(display-mode: standalone)')?.matches===true ||
      navigator.standalone===true ||
      String(document.referrer||'').startsWith('android-app://')
    );
  }catch(_){
    return false;
  }
}
function panelAuthValid(){return egpInstalledPwaContextV1() || $('#panelLogin')?.hidden===true;}

  function closeDialogsForRemoteShowEnd(){
    document.querySelectorAll('dialog[open]').forEach(dialog=>{
      if(dialog.id==='confirmDialog')return;
      try{dialog.close();}catch(_){dialog.removeAttribute('open');}
    });
  }

  function abortQueueDragForRemoteSemanticChange(queue,playedOrder){
    if(!queueDragState.active)return false;
    clearTimeout(queueDragState.timer);queueDragState.timer=0;
    cleanupQueueDragVisuals();
    queueDragState.active=false;
    queueDragState.pointerId=null;
    queueDragState.item=null;
    queueDragState.handle=null;
    queueDragState.movedId='';
    queueDragState.initialOrder=[];
    queueDragState.pendingRemoteQueue=null;
    state.played=new Set(playedOrder);
    state.queue=canonicalQueueOrder(queue,playedOrder);
    saveStateLocalOnly();
    renderQueue();
    renderSongs();
    toast('La cola cambió desde otro dispositivo; se actualizó el orden.');
    return true;
  }

  function applyRemoteQueueSnapshot(queue){
    if(!Array.isArray(queue))return false;
    if(queueDragState.active||queueDragState.saving){
      queueDragState.pendingRemoteQueue=[...queue];
      return false;
    }
    state.queue=[...queue];
    return true;
  }

  /*
   * EGP_SHOW_SEMANTIC_STATE_V3
   *
   * Firma SOLO de lo que cambia el significado/visual del show.
   * No incluye cola/tocadas: ellas ya tienen sincronización propia.
   */
  function egpShowSemanticSignature(data){
    if(!data||typeof data!=='object')return '';

    return JSON.stringify([
      data.show_activo===true,
      String(
        data.show_session_id ||
        data.show_id ||
        data.inicio_show ||
        ''
      ),
      String(
        data.lista_activa ||
        data.listaActiva ||
        'todas'
      ),
      String(data.repertorio_nombre||''),
      String(data.lugar||''),
      String(data.perfil_clientes||''),
      data.pedidos_whatsapp===true,
      data.pedidos_panel===true,
      String(data.pedidos_modo||'libre'),
      data.mostrar_cola!==false,
      data.uso_publicidad===true,
      Number(data.inicio_show)||0,
      Number(data.cronometro_schema)||0,
      Number(data.cronometro_elapsed_ms)||0,
      data.cronometro_running===true,
      Number(data.cronometro_started_at)||0
    ]);
  }

  function applyRemotePanelState(data,options={}){
    if(!data||typeof data!=='object')return;

    const authority=
      options.authority==='core'
        ? 'core'
        : 'firebase';

    /*
     * EGP_CORE_USES_REMOTE_RULES_V2
     *
     * Core vivo bloquea snapshots de Firebase, pero el propio Core
     * entra deliberadamente por esta MISMA función.
     */
    if(
      authority==='firebase' &&
      LOCAL_QUEUE_MODE===true &&
      options.allowWhileLocal!==true
    ){
      return;
    }

    const revision=
      Number(
        data.show_revision ||
        data.updated_at ||
        0
      );

    if(authority==='core'){
      /*
       * EGP_SHOW_SEMANTIC_STATE_V3
       *
       * Para Core manda la FIRMA del show, no una revisión mezclada
       * accidentalmente con cambios de cola.
       */
      const semanticSignature=
        egpShowSemanticSignature(data);

      if(
        semanticSignature &&
        semanticSignature===lastAppliedCoreShowSignature
      ){
        return;
      }

      lastAppliedCoreShowSignature=
        semanticSignature;

      if(revision){
        lastAppliedCoreRevision=revision;
      }

    }else{
      if(
        revision &&
        revision<lastAppliedRemoteRevision
      ){
        return;
      }

      if(revision){
        lastAppliedRemoteRevision=revision;
      }
    }
    applyingRemoteShowState=true;
    try{
      const incomingQueue=Array.isArray(data.cola)?data.cola.map(String):[];
      const localQueueAuthoritative=LOCAL_QUEUE_MODE===true;

      if(!localQueueAuthoritative&&!options.skipQueue){
        applyRemoteQueueSnapshot(incomingQueue);
      }

      if(!localQueueAuthoritative&&!options.skipPlayed&&Array.isArray(data.tocadas)){
        state.played=new Set(data.tocadas.map(String));
      }

      if(!queueDragState.active&&!queueDragState.saving&&!localQueueAuthoritative){
        state.queue=canonicalQueueOrder(state.queue,state.played);
        if(!options.skipQueue)normalizeRemoteQueueIfNeeded(incomingQueue,state.played);
      }
      const remoteActive=data.show_activo===true;

      const incomingShowSession=String(
        data.show_session_id ||
        data.show_id ||
        data.inicio_show ||
        ''
      );

      const isNewShowSession=
        remoteActive &&
        incomingShowSession &&
        incomingShowSession!==currentAppliedShowSession;

      /*
       * EGP_NEW_SHOW_REARMS_UI_V3
       *
       * Un show NUEVO siempre rearma autoentrada.
       * Esto NO afecta Atrás dentro del mismo show.
       */
      if(isNewShowSession){
        currentAppliedShowSession=
          incomingShowSession;

        configOpenedFromLive=false;
        window.__egpAutoEntrarShowActivoLanV1=false;

        /*
         * Una transición local antigua jamás puede bloquear un show
         * nuevo iniciado desde otro dispositivo.
         */
        localDesiredShowActive=null;
        localShowTransitionUntil=0;
      }

      if(
        !isNewShowSession &&
        Date.now()<localShowTransitionUntil &&
        localDesiredShowActive!==null &&
        remoteActive!==localDesiredShowActive
      ){
        return;
      }

      if(remoteActive){
        showActiveConfirmed=true;
        const repertoire=data.lista_activa||data.listaActiva||'todas';
        const select=$('#repertoireSelect');
        const option=select?[...select.options].find(o=>o.value===repertoire):null;
        const remoteRequests=options.preserveLocalRequests&&state.config?state.config.requests===true:data.pedidos_panel===true;
        const remoteWhatsapp=remoteRequests?false:(data.pedidos_whatsapp===true);
        state.config={
          venue:data.lugar||'', repertoire,
          repertoireName:data.repertorio_nombre||option?.dataset?.name||option?.textContent?.replace(/ · .*$/,'')||titleFromId(repertoire),
          profile:data.perfil_clientes||'', whatsapp:remoteWhatsapp,
          requests:remoteRequests,
          requestsMode:data.pedidos_modo==='uno_por_turno'?'uno_por_turno':'libre',
          publicQueue:data.mostrar_cola!==false,
          advertising:data.uso_publicidad===true,
          startedAt:new Date(Number(data.inicio_show)||Date.now()).toISOString()
        };
        $('#venueInput').value=state.config.venue;
        $('#profileSelect').value=state.config.profile;
        $('#whatsappToggle').checked=state.config.whatsapp;
        const requestsToggle=document.getElementById('requestsToggle');
        if(requestsToggle)requestsToggle.checked=state.config.requests===true;
        const requestsMode=document.getElementById('requestsModeSelect');
        if(requestsMode)requestsMode.value=state.config.requestsMode==='uno_por_turno'?'uno_por_turno':'libre';
        $('#publicQueueToggle').checked=state.config.publicQueue;
        if(select&&select.querySelector(`option[value="${CSS.escape(repertoire)}"]`))select.value=repertoire;
        $('#liveRepertoireName').textContent=state.config.repertoireName;
        invalidateRepertoireCache();
        setStatus(true);
        applyRemoteShowTimer({
          schema:Number(data.cronometro_schema)||0,
          elapsedMs:Number(data.cronometro_elapsed_ms)||0,
          running:data.cronometro_running===true,
          runningPresent:Object.prototype.hasOwnProperty.call(data,'cronometro_running'),
          startedAt:Number(data.cronometro_started_at)||0
        });
        saveStateLocalOnly();

        /*
         * EGP_REMOTE_SHOW_IMMEDIATE_LIVE_V2
         *
         * Regla global:
         * cuando otro Panel publica un show_activo=true por Firebase,
         * cualquier Panel YA autenticado y todavía en Configuración
         * entra inmediatamente a Control en vivo.
         *
         * Única excepción:
         * configOpenedFromLive=true significa que el usuario abrió
         * Configuración voluntariamente DESDE este mismo show.
         * En ese caso se respeta su posición y se muestra Continuar show.
         */
        const egpContinueRemoteV2=$('#continueShowBtn');

        if(
          egpContinueRemoteV2 &&
          $('#configView')?.classList.contains('is-active')
        ){
          egpContinueRemoteV2.hidden=false;
        }

        if(
          panelAuthValid() &&
          $('#panelLogin').hidden &&
          !configOpenedFromLive &&
          !document.querySelector(
            '#imageEditorDialog[open],#songbookEditorDialog[open]'
          )
        ){
          showLive();

          refreshLocalQueue().catch(()=>{});
        }

        /*
         * EGP_AUTOENTRAR_SHOW_ACTIVO_LAN_V1
         *
         * Si este dispositivo acaba de conectarse y YA existe un show,
         * no crea ni reinicia nada: toma el show existente, carga la cola
         * real desde Core/LAN y, despues de autenticar, entra directamente
         * a Control en vivo.
         *
         * Solo se hace una vez por carga. Si despues el usuario pulsa
         * Configuracion, las sincronizaciones siguientes no lo devuelven.
         */
        if(!window.__egpAutoEntrarShowActivoLanV1){
          window.__egpAutoEntrarShowActivoLanV1=true;

          refreshLocalQueue().catch(err=>{
            console.warn('Cola LAN inicial pendiente:',err);
          });

          const egpIntentarEntradaShowActivoV1=()=>{
            if(!state.config)return false;
            if(
              panelAuthValid() &&
              $('#panelLogin').hidden &&
              !configOpenedFromLive &&
              !document.querySelector('#imageEditorDialog[open],#songbookEditorDialog[open]')
            ){
              showLive();
              refreshLocalQueue().catch(()=>{});
              return true;
            }
            return false;
          };

          if(!egpIntentarEntradaShowActivoV1()){
            const egpAutoEntradaTimerV1=setInterval(()=>{
              /*
               * No cancelar si la configuración LAN todavía no llegó.
               * El Local Core puede responder unos milisegundos después
               * de que la PWA terminó de abrir.
               */
              if(!state.config){
                return;
              }
              if(egpIntentarEntradaShowActivoV1()){
                clearInterval(egpAutoEntradaTimerV1);
              }
            },250);

            setTimeout(()=>clearInterval(egpAutoEntradaTimerV1),120000);
          }
        }
      }else if(data.show_activo!==true){
        /*
         * EGP_REMOTE_SHOW_REARM_NEXT_V2
         *
         * La antigua autoentrada era de una sola vez por carga.
         * Al terminar un show se rearma para que el SIGUIENTE show,
         * aun sin recargar la PWA, vuelva a poder entrar automáticamente.
         */
        window.__egpAutoEntrarShowActivoLanV1=false;

        /*
         * EGP_CORE_USES_REMOTE_RULES_V2
         * Ese return solo protege contra un Firebase viejo.
         * Si quien habla es Core, se ejecuta la MISMA finalización global
         * que ya funciona por Internet.
         */
        if(
          LOCAL_QUEUE_MODE===true &&
          authority!=='core'
        ){
          saveStateLocalOnly();
          renderQueue();
          renderSongs();
          return;
        }

        /*
         * EGP_FINISH_ONCE_V3
         *
         * Finalizar es una transición, no un evento repetible por polling.
         */
        const wasActuallyInShow=
          showActiveConfirmed===true ||
          Boolean(currentAppliedShowSession) ||
          document.body.classList.contains('live-mode');

        showActiveConfirmed=false;
        currentAppliedShowSession='';
        configOpenedFromLive=false;
        localDesiredShowActive=null;
        localShowTransitionUntil=0;

        try{localStorage.removeItem(PANEL_AUTH_SESSION_KEY);}catch(_){}

        state.config=null;
        state.queue=[];
        state.played.clear();

        setStatus(false);

        applyRemoteShowTimer({
          schema:SHOW_TIMER_SCHEMA,
          elapsedMs:0,
          running:false,
          startedAt:0
        });

        saveStateLocalOnly();

        if(
          panelAuthValid() &&
          $('#panelLogin').hidden &&
          wasActuallyInShow
        ){
          closeDialogsForRemoteShowEnd();
          showConfig(false);
          toast(
            'El show fue finalizado desde otro dispositivo.'
          );
        }
      }
      renderQueue();
      if(document.body.classList.contains('live-mode')){invalidateRepertoireCache();filterSongs();}
    }finally{applyingRemoteShowState=false;}
  }

  refreshPanelProfileControls();

  /*
   * EGP_SINGLE_SHOW_PANEL_GUARD_V2
   */
  async function egpReadCoreAuthorityV2(){
    try{
      return {reachable:true,data:await localQueueRequest('/api/state')};
    }catch(error){
      return {reachable:false,data:null,error};
    }
  }

  /* EGP_SHOW_SYNC_REAL_PROGRESS_V1
   * Barra REAL por hitos del proceso Internet/Firebase.
   * No simula tiempo ni avanza sola.
   */
  let egpShowSyncProgressValueV1=0;
  let egpShowSyncProgressObserverV1=null;

  function egpShowSyncProgressV1(percent,label){
    const next=Math.max(
      egpShowSyncProgressValueV1,
      Math.max(0,Math.min(100,Number(percent)||0))
    );
    egpShowSyncProgressValueV1=next;

    let overlay=document.getElementById('egpShowSyncOverlayV1');
    if(!overlay){
      overlay=document.createElement('div');
      overlay.id='egpShowSyncOverlayV1';
      overlay.setAttribute('role','status');
      overlay.setAttribute('aria-live','polite');
      overlay.innerHTML=`
        <div class="egp-show-sync-box">
          <div class="egp-show-sync-title">Sincronizando show</div>
          <div class="egp-show-sync-stage"></div>
          <div class="egp-show-sync-track" aria-hidden="true">
            <div class="egp-show-sync-fill"></div>
          </div>
          <div class="egp-show-sync-percent">0%</div>
        </div>`;
      document.body.appendChild(overlay);

      if(!egpShowSyncProgressObserverV1){
        egpShowSyncProgressObserverV1=new MutationObserver(()=>{
          if(
            !document.documentElement.classList.contains(
              'egp-show-resolving-v2'
            )
          ){
            egpShowSyncProgressV1(100,'Listo');
            setTimeout(()=>{
              document.getElementById('egpShowSyncOverlayV1')?.remove();
              egpShowSyncProgressObserverV1?.disconnect();
              egpShowSyncProgressObserverV1=null;
              egpShowSyncProgressValueV1=0;
            },180);
          }
        });
        egpShowSyncProgressObserverV1.observe(
          document.documentElement,
          {attributes:true,attributeFilter:['class']}
        );
      }
    }

    overlay.style.setProperty(
      '--egp-sync-progress',
      `${next}%`
    );

    const stage=overlay.querySelector('.egp-show-sync-stage');
    const pct=overlay.querySelector('.egp-show-sync-percent');
    if(stage&&label)stage.textContent=String(label);
    if(pct)pct.textContent=`${Math.round(next)}%`;
  }

  async function egpReadFirebaseAuthorityV2({
    startupProgress=false
  }={}){
    try{
      if(startupProgress){
        egpShowSyncProgressV1(
          30,
          'Conectando con Firebase'
        );
      }

      if(!remoteStateRef)await initRemoteSync(true);
      if(!remoteStateRef)return {reachable:false,data:null};

      const getter=
        remoteGetDocFromServer ||
        remoteGetDoc;

      if(!getter)return {reachable:false,data:null};

      if(startupProgress){
        egpShowSyncProgressV1(
          58,
          'Leyendo estado del show'
        );
      }

      const snap=await getter(remoteStateRef);

      if(startupProgress){
        egpShowSyncProgressV1(
          82,
          'Estado recibido'
        );
      }

      if(!snap.exists())return {reachable:true,data:{}};

      return {
        reachable:true,
        data:snap.data()||{}
      };
    }catch(error){
      return {reachable:false,data:null,error};
    }
  }

  async function egpWaitCoreCatchupV2(session,revision,timeoutMs=3600){
    const deadline=Date.now()+timeoutMs;

    while(Date.now()<deadline){
      try{
        const snap=await localQueueRequest('/api/state');
        const currentSession=egpCoreShowSession(snap);
        const currentRevision=egpCoreSemanticRevision(snap);

        if(
          snap?.show?.active===true &&
          (!session || currentSession===session) &&
          (!revision || currentRevision>=revision)
        ){
          return snap;
        }
      }catch(_){}

      await new Promise(resolve=>setTimeout(resolve,300));
    }

    return null;
  }

  async function egpResolvePanelAuthorityV2({
    startup=false,
    showConfigWhenInactive=false
  }={}){
    /* EGP_CORE_FIRST_STARTUP_V1
     * Arranque:
     *   Core disponible -> manda inmediatamente y Firebase NO bloquea UI.
     *   Core ausente    -> recién entonces Firebase resuelve el show.
     * Las resoluciones no-startup conservan la comparación completa.
     */
    let coreResult,remoteResult;

    if(startup){
      coreResult=await egpReadCoreAuthorityV2();

      if(coreResult.reachable){
        remoteResult={reachable:false,data:null};

        // Firebase queda como sincronización secundaria. No se espera.
        queueMicrotask(()=>{
          egpReadFirebaseAuthorityV2().catch(error=>{
            console.warn('Firebase background después de Core local',error);
          });
        });
      }else{
        egpShowSyncProgressV1(
          15,
          'Buscando conexión por Internet'
        );
        remoteResult=await egpReadFirebaseAuthorityV2({
          startupProgress:true
        });
        egpShowSyncProgressV1(
          92,
          'Aplicando estado del show'
        );
      }
    }else{
      [coreResult,remoteResult]=await Promise.all([
        egpReadCoreAuthorityV2(),
        egpReadFirebaseAuthorityV2()
      ]);
    }

    let core=coreResult.data;
    const remote=remoteResult.data;

    let coreActive=core?.show?.active===true;
    const remoteActive=remote?.show_activo===true;

    const coreSession=egpCoreShowSession(core||{});
    const remoteSession=egpRemoteShowSession(remote||{});

    if(
      startup &&
      coreResult.reachable &&
      remoteResult.reachable &&
      remoteActive &&
      (
        !coreActive ||
        (
          coreSession &&
          remoteSession &&
          coreSession===remoteSession &&
          egpFirebaseStateRevision(remote)>
            egpCoreSemanticRevision(core)
        )
      )
    ){
      const caught=await egpWaitCoreCatchupV2(
        remoteSession,
        egpFirebaseStateRevision(remote)
      );

      if(caught){
        core=caught;
        coreActive=true;
      }
    }

    if(coreActive){
      LOCAL_QUEUE_MODE=true;
      egpHadLocalCoreAuthority=true;
      applyLocalQueueSnapshot(core,{force:true});

      return {
        reachable:true,
        active:true,
        authority:'core',
        coreReachable:true,
        firebaseReachable:remoteResult.reachable,
        session:egpCoreShowSession(core)
      };
    }

    if(remoteActive){
      /*
       * Si Core responde, estamos dentro de la LAN y Core sigue siendo
       * la autoridad visual. Firebase activo solo bloquea crear otro show
       * mientras Cloud Sync termina de llevar esa sesión a Core.
       */
      if(coreResult.reachable){
        return {
          reachable:true,
          active:true,
          syncing:true,
          authority:'core-pending-firebase',
          coreReachable:true,
          firebaseReachable:true,
          session:egpRemoteShowSession(remote)
        };
      }

      LOCAL_QUEUE_MODE=false;
      latestRemoteServerState=remote;
      latestRemoteState=remote;

      applyRemotePanelState(
        remote,
        {authority:'firebase',allowWhileLocal:true}
      );

      return {
        reachable:true,
        active:true,
        authority:'firebase',
        coreReachable:false,
        firebaseReachable:true,
        session:egpRemoteShowSession(remote)
      };
    }

    if(coreResult.reachable || remoteResult.reachable){
      showActiveConfirmed=false;
      currentAppliedShowSession='';
      localDesiredShowActive=null;
      localShowTransitionUntil=0;
      state.config=null;
      state.queue=[];
      state.played.clear();
      setStatus(false);
      saveStateLocalOnly();

      if(
        showConfigWhenInactive &&
        panelAuthValid() &&
        $('#panelLogin').hidden
      ){
        showConfig(false);
      }

      return {
        reachable:true,
        active:false,
        authority:coreResult.reachable?'core':'firebase',
        coreReachable:coreResult.reachable,
        firebaseReachable:remoteResult.reachable,
        session:''
      };
    }

    return {
      reachable:false,
      active:false,
      authority:'',
      coreReachable:false,
      firebaseReachable:false,
      session:''
    };
  }

  async function egpClaimCoreShowV2(payload){
    const response=await fetch(
      `${LOCAL_CORE_URL}/api/public-config`,
      {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        cache:'no-store',
        body:JSON.stringify(payload)
      }
    );

    const data=await response.json();

    if(!response.ok || data?.ok===false){
      const error=new Error(
        data?.error ||
        data?.message ||
        `Local Core HTTP ${response.status}`
      );
      error.code=data?.error||'CORE_CLAIM_FAILED';
      throw error;
    }

    return data;
  }

  const EGP_CORE_SYNC_HEARTBEAT_MAX_AGE_V2=30000;

  function egpFirebaseHeartbeatFreshV2(data){
    const heartbeat=Number(data?.core_sync_heartbeat)||0;
    if(!heartbeat)return false;
    const age=Date.now()-heartbeat;
    return age>=-5000 && age<=EGP_CORE_SYNC_HEARTBEAT_MAX_AGE_V2;
  }

  async function egpClaimFirebaseShowV2(
    payload,
    {requireFreshHeartbeat=false}={}
  ){
    if(!remoteStateRef)await initRemoteSync(true);

    if(
      !remoteStateRef ||
      !remoteRunTransaction ||
      !remoteDb
    ){
      throw new Error(
        'Firebase no está listo para reservar el show'
      );
    }

    await remoteRunTransaction(
      remoteDb,
      async transaction=>{
        const snap=await transaction.get(remoteStateRef);
        const current=snap.exists()?snap.data()||{}:{};

        if(current.show_activo===true){
          const error=new Error('SHOW_ALREADY_ACTIVE');
          error.code='SHOW_ALREADY_ACTIVE';
          error.current=current;
          throw error;
        }

        if(
          requireFreshHeartbeat &&
          !egpFirebaseHeartbeatFreshV2(current)
        ){
          const error=new Error('CORE_SYNC_STALE');
          error.code='CORE_SYNC_STALE';
          error.current=current;
          throw error;
        }

        transaction.set(
          remoteStateRef,
          payload,
          {merge:true}
        );
      }
    );

    latestRemoteServerState=payload;
    latestRemoteState=payload;
    return true;
  }

  /* EGP_INTERNET_SHOW_FALLBACK_V1
   * An expired heartbeat is uncertainty, not proof that Core is off.
   * A stale heartbeat is only bypassed with explicit operator consent.
   * The Firebase reservation always checks the live document transactionally.
   */
  async function egpClaimInternetOnlyShowV1(payload){
    try{
      await egpClaimFirebaseShowV2(payload,{requireFreshHeartbeat:true});
      return true;
    }catch(error){
      if(error?.code!=='CORE_SYNC_STALE')throw error;
    }

    const accepted=window.confirm(
      'La Mac/Core no ha confirmado su estado reciente. '+
      'Continúa solo si la Mac está apagada o no hay otro show activo en el Core. '+
      '¿Iniciar el show por Internet?'
    );
    if(!accepted)return false;

    // Do not bypass Core if it became reachable while the operator decided.
    const core=await egpReadCoreAuthorityV2();
    if(core.reachable){
      await egpResolvePanelAuthorityV2({showConfigWhenInactive:true});
      toast('El Core volvió a estar disponible. Usa el show local o inicia de nuevo.');
      return false;
    }

    // The transaction still rejects EVERY existing active Firebase session.
    await egpClaimFirebaseShowV2(payload);
    return true;
  }

  /* EGP_SHOW_START_VISUAL_IMMEDIATE_V1
   * Tras confirmar Comenzar, entrar visualmente al Control en vivo
   * de inmediato. La autoridad sigue verificándose antes de desbloquear.
   */
  function egpShowStartPreviewConfigV1(){
    const select=$('#repertoireSelect');

    return {
      venue:$('#venueInput').value.trim(),
      repertoire:select?.value||'',
      repertoireName:
        select?.selectedOptions?.[0]?.dataset?.name ||
        select?.selectedOptions?.[0]?.textContent ||
        'Repertorio',
      profile:$('#profileSelect').value,
      whatsapp:$('#whatsappToggle').checked===true,
      requests:$('#requestsToggle')?.checked===true,
      requestsMode:
        $('#requestsModeSelect')?.value==='uno_por_turno'
          ? 'uno_por_turno'
          : 'libre',
      publicQueue:$('#publicQueueToggle').checked,
      advertising:$('#advertisingToggle').checked,
      startedAt:new Date().toISOString(),
      __egpStartPreviewV1:true
    };
  }

  function egpBeginShowStartPreviewV1(preview){
    state.config=preview;
    showLive();

    const live=$('#liveView');
    if(live){
      live.dataset.egpStartPending='1';
      live.style.pointerEvents='none';
    }

    let overlay=document.getElementById(
      'egpShowStartPreviewOverlayV1'
    );

    if(!overlay){
      overlay=document.createElement('div');
      overlay.id='egpShowStartPreviewOverlayV1';

      Object.assign(
        overlay.style,
        {
          position:'fixed',
          inset:'0',
          zIndex:'99990',
          display:'grid',
          placeItems:'center',
          pointerEvents:'all',
          background:'rgba(8,9,11,.36)',
          backdropFilter:'blur(2px)',
          WebkitBackdropFilter:'blur(2px)'
        }
      );

      overlay.innerHTML=`
        <div style="
          padding:13px 18px;
          border-radius:14px;
          background:rgba(18,20,25,.94);
          border:1px solid rgba(255,255,255,.14);
          box-shadow:0 14px 42px rgba(0,0,0,.38);
          font:750 14px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
          color:#fff;
        ">Iniciando show…</div>
      `;

      document.body.appendChild(overlay);
    }
  }

  function egpEndShowStartPreviewV1(
    preview,
    previousConfig
  ){
    document
      .getElementById('egpShowStartPreviewOverlayV1')
      ?.remove();

    const live=$('#liveView');
    if(live){
      delete live.dataset.egpStartPending;
      live.style.pointerEvents='';
    }

    // Authority resolution can clear the preview config before a failed claim.
    // Never leave a phantom live view after cancellation or failed reservation.
    if(showActiveConfirmed!==true){
      if(state.config===preview)state.config=null;
      showConfig(false);
    }
  }

  let egpStartingShowV2=false;

  $('#showForm').addEventListener('submit',async e=>{
    e.preventDefault();

    if(egpStartingShowV2)return;

    const venue=$('#venueInput').value.trim();
    if(!venue)return toast('Escribe el lugar del show');

    /* EGP_START_SHOW_CONFIRM_IMMEDIATE_V1
     * El primer click abre la confirmación inmediatamente.
     * La verificación fuerte se conserva al pulsar Comenzar.
     */
    askConfirm(
      'Comenzar nuevo show',
      'Se verificará que no exista otro show activo.',
      async()=>{
        if(egpStartingShowV2)return;
        egpStartingShowV2=true;

        const startBtn=$('#showForm .start-btn');
        if(startBtn)startBtn.disabled=true;

        const egpPreviousConfigV1=state.config;
        const egpPreviewConfigV1=
          egpShowStartPreviewConfigV1();

        egpBeginShowStartPreviewV1(
          egpPreviewConfigV1
        );

        try{
          const finalCheck=
            await egpResolvePanelAuthorityV2();

          if(finalCheck.active){
            toast('Otro dispositivo ya inició un show. Entrando a ese show.');
            return;
          }

          if(!finalCheck.reachable){
            toast(
              'No se pudo verificar la autoridad. Show NO iniciado.'
            );
            return;
          }

          const config={
            venue,
            repertoire:$('#repertoireSelect').value,
            repertoireName:
              $('#repertoireSelect').selectedOptions[0].dataset.name ||
              $('#repertoireSelect').selectedOptions[0].textContent,
            profile:$('#profileSelect').value,
            whatsapp:$('#whatsappToggle').checked===true,
            requests:$('#requestsToggle')?.checked===true,
            requestsMode:
              $('#requestsModeSelect')?.value==='uno_por_turno'
                ? 'uno_por_turno'
                : 'libre',
            publicQueue:$('#publicQueueToggle').checked,
            advertising:$('#advertisingToggle').checked,
            startedAt:new Date().toISOString()
          };

          if(config.requests===true){
            config.whatsapp=false;
            $('#whatsappToggle').checked=false;
          }

          const startedAt=
            new Date(config.startedAt).getTime();

          const session=`show-${startedAt}`;

          const ids=(
            config.repertoire==='todas'
              ? state.songs
              : state.songs.filter(song=>
                  Array.isArray(song.listas) &&
                  song.listas.includes(config.repertoire)
                )
          ).map(song=>String(song.id));

          const payload={
            show_active:true,
            show_activo:true,
            show_id:String(startedAt),
            show_session_id:session,
            show_revision:startedAt,
            show_writer:DEVICE_ID,
            updated_at:startedAt,

            lista_activa:config.repertoire,
            listaActiva:config.repertoire,
            repertorio_nombre:config.repertoireName,
            repertorio_activo_ids:ids,
            repertorioActivoIds:ids,

            lugar:config.venue,
            perfil_clientes:config.profile,
            pedidos_whatsapp:
              config.requests===true
                ? false
                : config.whatsapp===true,
            pedidos_panel:config.requests===true,
            pedidos_modo:config.requestsMode,
            mostrar_cola:config.publicQueue!==false,
            uso_publicidad:config.advertising===true,

            inicio_show:startedAt,
            cronometro_schema:SHOW_TIMER_SCHEMA,
            cronometro_elapsed_ms:0,
            cronometro_running:true,
            cronometro_started_at:startedAt,

            cola:[],
            tocadas:[]
          };

          let claimed='';

          if(
            finalCheck.coreReachable &&
            finalCheck.firebaseReachable
          ){
            /*
             * Con Internet: Firebase reserva PRIMERO la única sesión.
             * Dos Panels concurrentes compiten en una transacción y solo
             * uno puede ganar. Después esa MISMA sesión entra a Core.
             */
            await egpClaimFirebaseShowV2(payload);

            try{
              await egpClaimCoreShowV2(payload);
              claimed='core+firebase';

              egpPublicarConfigLan(payload).catch(err=>{
                console.warn(
                  'Config secundaria LAN pendiente:',
                  err
                );
              });

            }catch(error){
              const current=
                await egpResolvePanelAuthorityV2();

              if(current.active){
                toast(
                  'Otro dispositivo ya inició el show. Entrando al actual.'
                );
                return;
              }

              throw error;
            }

          }else if(finalCheck.coreReachable){
            /*
             * Sin Internet pero dentro de EGP: Core puede iniciar.
             * Un Panel externo requiere confirmación explícita si no
             * recibe un heartbeat reciente; Core conserva prioridad.
             */
            await egpClaimCoreShowV2(payload);
            claimed='core-offline';

            egpPublicarConfigLan(payload).catch(err=>{
              console.warn(
                'Config secundaria LAN pendiente:',
                err
              );
            });

          }else if(finalCheck.firebaseReachable){
            // Internet-only: fresh heartbeat or explicit operator fallback.
            if(!await egpClaimInternetOnlyShowV1(payload))return;
            claimed='firebase';

          }else{
            throw new Error(
              'No existe autoridad disponible para iniciar el show'
            );
          }

          remoteShowGeneration++;
          localDesiredShowActive=true;
          showActiveConfirmed=true;
          localShowTransitionUntil=Date.now()+10000;
          currentAppliedShowSession=session;
          configOpenedFromLive=false;
          window.__egpAutoEntrarShowActivoLanV1=false;

          state.config=config;
          state.queue=[];
          state.played.clear();
          addVenueOption(venue);

          startNewShowTimer();
          saveStateLocalOnly();
          setStatus(true);
          showLive();

          if(claimed.startsWith('core')){
            LOCAL_QUEUE_MODE=true;
            egpHadLocalCoreAuthority=true;
            toast(
              `Show iniciado. ${config.repertoireName}.`
            );
          }else{
            LOCAL_QUEUE_MODE=false;
            toast(
              `Show iniciado por Internet. ${config.repertoireName}.`
            );
          }

          localDesiredShowActive=null;
          localShowTransitionUntil=0;

        }catch(error){
          console.error(
            'No se pudo reservar una única sesión de show:',
            error
          );

          if(
            error?.code==='SHOW_ALREADY_ACTIVE' ||
            String(error?.message||'').includes('SHOW_ALREADY_ACTIVE')
          ){
            await egpResolvePanelAuthorityV2();
            toast(
              'Ya existe un show activo. No se creó otro.'
            );
          }else if(
            error?.code==='CORE_SYNC_STALE' ||
            String(error?.message||'').includes('CORE_SYNC_STALE')
          ){
            toast(
              'La Mac/Core no ha confirmado estado reciente. Intenta iniciar nuevamente por Internet.'
            );
          }else{
            toast(
              'Show NO iniciado: '+
              (error?.message||'error de sincronización')
            );
          }
        }finally{
          egpEndShowStartPreviewV1(
            egpPreviewConfigV1,
            egpPreviousConfigV1
          );

          egpStartingShowV2=false;
          if(startBtn)startBtn.disabled=false;
        }
      },
      'Comenzar'
    );
  });

  function showLive(){
    if(!state.config) return toast('Primero configura el show');
    const wasAlreadyLive=
      document.body.classList.contains('live-mode') &&
      $('#liveView')?.classList.contains('is-active');
    document.documentElement.classList.add('live-mode');document.body.classList.add('live-mode');
    $('#configView').classList.remove('is-active');$('#liveView').classList.add('is-active');
    const toolbar=document.querySelector('.live-toolbar');
    const toolbarRight=document.querySelector('.live-toolbar-right');
    if(toolbar){toolbar.hidden=false;toolbar.removeAttribute('aria-hidden');}
    if(toolbarRight){toolbarRight.hidden=false;toolbarRight.removeAttribute('aria-hidden');}
    $('#liveRepertoireName').textContent=state.config.repertoireName || 'Repertorio';
    if(!wasAlreadyLive)$('#songSearch').value='';
    filterSongs();
    renderQueue();
  }
  let configOpenedFromLive=false;
  function showConfig(fromLive=false){
    if(
      state.config &&
      fromLive!==true &&
      (showActiveConfirmed===true || localDesiredShowActive===true)
    ){
      showLive();
      return;
    }
    configOpenedFromLive=Boolean(fromLive&&state.config);
    document.documentElement.classList.remove('live-mode');document.body.classList.remove('live-mode');
    $('#liveView').classList.remove('is-active');$('#configView').classList.add('is-active');
    const continueBtn=$('#continueShowBtn');if(continueBtn)continueBtn.hidden=!configOpenedFromLive;
    if(!state.config){
      const w=document.getElementById('whatsappToggle');if(w)w.checked=false;
      const r=document.getElementById('requestsToggle');if(r)r.checked=false;
      try{localStorage.setItem('egp-pedidos-panel-enabled-v1','0');}catch(_){}
    }
    window.scrollTo({left:0,top:0,behavior:'smooth'});
  }

  // Entrega 6.36.65 · pausa/play con doble clic o doble toque compatible.
  const SHOW_TIMER_KEY='egm-show-timer-v1';
  const SHOW_TIMER_SCHEMA=3;
  let showTimer={elapsedMs:0,running:false,startedAt:0};
  let showTimerFrame=0;
  let legacyRemoteTimerResetPublished=false;

  function resetTimerStateOnly(keepRunning=false){
    showTimer={
      elapsedMs:0,
      running:keepRunning===true,
      startedAt:keepRunning===true?Date.now():0
    };
    saveShowTimer();
    showTimerLoop();
  }

  function loadShowTimer(){
    try{
      const saved=JSON.parse(localStorage.getItem(SHOW_TIMER_KEY)||'null');
      if(!saved||Number(saved.schema)!==SHOW_TIMER_SCHEMA){
        // 6.36.89: nunca heredar un reloj local del formato antiguo, porque pudo
        // quedar inflado por el doble conteo. Solo se sanea el cronómetro.
        showTimer={elapsedMs:0,running:false,startedAt:0};
        saveShowTimer();
        return;
      }
      if(Number.isFinite(saved.elapsedMs)){
        showTimer={
          elapsedMs:Math.max(0,Number(saved.elapsedMs)||0),
          running:saved.running===true,
          startedAt:Number(saved.startedAt)||0
        };
        if(showTimer.running&&!showTimer.startedAt)showTimer.startedAt=Date.now();
      }
    }catch(_){
      showTimer={elapsedMs:0,running:false,startedAt:0};
      saveShowTimer();
    }
  }
  function saveShowTimer(){
    try{
      localStorage.setItem(SHOW_TIMER_KEY,JSON.stringify({
        schema:SHOW_TIMER_SCHEMA,
        elapsedMs:Math.max(0,Number(showTimer.elapsedMs)||0),
        running:showTimer.running===true,
        startedAt:showTimer.running?Number(showTimer.startedAt)||Date.now():0
      }));
    }catch(_){}
  }
  function showTimerTotalMs(){
    return showTimer.elapsedMs+(showTimer.running?Math.max(0,Date.now()-showTimer.startedAt):0);
  }
  function formatShowTimer(ms){
    const total=Math.floor(Math.max(0,ms)/1000);
    const hours=Math.floor(total/3600);
    const minutes=Math.floor((total%3600)/60);
    const seconds=total%60;
    return [hours,minutes,seconds].map(value=>String(value).padStart(2,'0')).join(':');
  }
  function renderShowTimer(){
    const display=$('#showTimerDisplay');
    const button=$('#showTimerToggle');
    if(!display||!button)return;
    display.textContent=formatShowTimer(showTimerTotalMs());
    button.textContent=showTimer.running?'Ⅱ':'▶';
    button.classList.toggle('is-running',showTimer.running);
    button.setAttribute('aria-label',showTimer.running?'Pausar cronómetro':'Iniciar cronómetro');
    button.title=showTimer.running?'Doble clic o doble toque para pausar':'Doble clic o doble toque para iniciar';
  }
  function showTimerLoop(){
    cancelAnimationFrame(showTimerFrame);
    const tick=()=>{
      renderShowTimer();
      if(showTimer.running)showTimerFrame=requestAnimationFrame(tick);
    };
    tick();
  }
  function applyRemoteShowTimer(remote){
    if(!remote||applyingRemoteShowState===false&&remote===showTimer)return;

    const remoteSchema=Number(remote.schema)||0;
    const now=Date.now();
    const showStartedAt=state.config?.startedAt
      ? new Date(state.config.startedAt).getTime()
      : 0;
    const physicalMax=showStartedAt>0
      ? Math.max(0,now-showStartedAt)
      : null;

    /*
     * EGP_TIMER_SHOW_EXISTENTE_SYNC_V2
     *
     * Si otro dispositivo entra a un show que YA estaba activo, nunca debe
     * arrancar el cronometro desde cero solo porque el documento remoto viene
     * de un schema anterior.
     *
     * - Si el remoto dice explicitamente "pausado", se respeta la pausa.
     * - Si no existe cronometro_running en un formato antiguo, un show con
     *   inicio_show valido se considera corriendo.
     * - Para un reloj corriendo antiguo, inicio_show es el ancla fisica segura.
     */
    if(remoteSchema!==SHOW_TIMER_SCHEMA){
      const runningWasStored=remote.runningPresent===true;
      const keepRunning=runningWasStored
        ? remote.running===true
        : showStartedAt>0;

      if(showStartedAt>0 && keepRunning){
        showTimer={
          elapsedMs:0,
          running:true,
          startedAt:showStartedAt
        };
      }else{
        const safeElapsed=physicalMax===null
          ? Math.max(0,Number(remote.elapsedMs)||0)
          : Math.min(Math.max(0,Number(remote.elapsedMs)||0),physicalMax);

        showTimer={
          elapsedMs:safeElapsed,
          running:keepRunning,
          startedAt:keepRunning?(Number(remote.startedAt)||now):0
        };
      }

      saveShowTimer();
      showTimerLoop();

      if(state.config&&!legacyRemoteTimerResetPublished){
        legacyRemoteTimerResetPublished=true;
        const patch={
          show_activo:true,
          cronometro_schema:SHOW_TIMER_SCHEMA,
          cronometro_elapsed_ms:Math.max(0,Number(showTimer.elapsedMs)||0),
          cronometro_running:showTimer.running===true,
          cronometro_started_at:showTimer.running?showTimer.startedAt:0
        };

        setTimeout(()=>{
          publishShowPatch(patch)
            .catch(err=>console.warn('No se pudo migrar el cronometro del show existente',err));
        },0);
      }
      return;
    }

    legacyRemoteTimerResetPublished=true;

    let next={
      elapsedMs:Math.max(0,Number(remote.elapsedMs)||0),
      running:remote.running===true,
      startedAt:Number(remote.startedAt)||0
    };

    if(next.running&&!next.startedAt){
      next.startedAt=showStartedAt||now;
    }

    const incomingTotal=
      next.elapsedMs+
      (next.running?Math.max(0,now-next.startedAt):0);

    if(physicalMax!==null && incomingTotal>physicalMax+30000){
      next=next.running
        ? {elapsedMs:0,running:true,startedAt:showStartedAt}
        : {elapsedMs:Math.min(next.elapsedMs,physicalMax),running:false,startedAt:0};

      if(state.config){
        setTimeout(()=>publishShowPatch({
          show_activo:true,
          cronometro_schema:SHOW_TIMER_SCHEMA,
          cronometro_elapsed_ms:Math.max(0,Number(next.elapsedMs)||0),
          cronometro_running:next.running,
          cronometro_started_at:next.running?next.startedAt:0
        }).catch(err=>console.warn('No se pudo sanear el cronometro remoto',err)),0);
      }
    }

    const same=
      showTimer.elapsedMs===next.elapsedMs &&
      showTimer.running===next.running &&
      showTimer.startedAt===next.startedAt;

    if(same)return;

    showTimer=next;
    saveShowTimer();
    showTimerLoop();
  }
  function toggleShowTimer(){
    if(showTimer.running){
      showTimer.elapsedMs=showTimerTotalMs();
      showTimer.running=false;
      showTimer.startedAt=0;
    }else{
      showTimer.running=true;
      showTimer.startedAt=Date.now();
    }
    saveShowTimer();
    showTimerLoop();
    if(state.config&&!applyingRemoteShowState)publishShowPatch({
      show_activo:true,
      cronometro_schema:SHOW_TIMER_SCHEMA,
      cronometro_elapsed_ms:Math.max(0,Number(showTimer.elapsedMs)||0),
      cronometro_running:showTimer.running,
      cronometro_started_at:showTimer.running?showTimer.startedAt:0
    }).catch(err=>console.warn('No se sincronizó el cronómetro',err));
  }
  function resetShowTimer(){
    showTimer={elapsedMs:0,running:false,startedAt:0};
    saveShowTimer();
    showTimerLoop();
    if(state.config&&!applyingRemoteShowState)publishShowPatch({
      show_activo:true,
      cronometro_schema:SHOW_TIMER_SCHEMA,
      cronometro_elapsed_ms:0,
      cronometro_running:false,
      cronometro_started_at:0
    }).catch(err=>console.warn('No se sincronizó el reinicio del cronómetro',err));
  }
  function startNewShowTimer(){
    showTimer={elapsedMs:0,running:true,startedAt:Date.now()};
    saveShowTimer();
    showTimerLoop();
  }
  function bindDoubleActivation(button,handler){
    if(!button)return;
    let lastTouchUp=0;
    let lastActivation=0;
    let touchResetTimer=0;

    const activate=(event)=>{
      const now=Date.now();
      // Safari/Chrome can emit both click(detail=2) and dblclick for the same gesture.
      // This guard guarantees a single pause/play change per double activation.
      if(now-lastActivation<320)return;
      lastActivation=now;
      if(event){event.preventDefault();event.stopPropagation();}
      handler();
    };

    // Mouse and trackpad: click.detail is the most consistent signal across browsers.
    button.addEventListener('click',event=>{
      if(event.detail>=2)activate(event);
    });
    // Fallback for browsers that only emit dblclick.
    button.addEventListener('dblclick',event=>activate(event));

    // iPhone, Android and installed PWA: detect two pointer releases.
    button.addEventListener('pointerup',event=>{
      if(event.pointerType==='mouse')return;
      event.preventDefault();
      event.stopPropagation();
      const now=Date.now();
      if(now-lastTouchUp<=480){
        lastTouchUp=0;
        clearTimeout(touchResetTimer);
        activate(event);
      }else{
        lastTouchUp=now;
        clearTimeout(touchResetTimer);
        touchResetTimer=setTimeout(()=>{lastTouchUp=0;},520);
      }
    });
    button.addEventListener('contextmenu',event=>event.preventDefault());
  }
  loadShowTimer();
  bindDoubleActivation($('#showTimerToggle'),toggleShowTimer);
  showTimerLoop();
  window.addEventListener('pagehide',()=>{
    if(showTimer.running){showTimer.elapsedMs=showTimerTotalMs();showTimer.startedAt=Date.now();}
    saveShowTimer();
  });

  $('#backConfigBtn').addEventListener('click',()=>showConfig(true));

  $('#continueShowBtn')?.addEventListener('click',async()=>{
    if(!state.config)return showConfig(false);
    const venue=$('#venueInput').value.trim();
    if(!venue)return toast('Escribe el lugar del show');
    const select=$('#repertoireSelect');
    const repertoire=select.value;
    const repertoireName=select.selectedOptions[0]?.dataset?.name||select.selectedOptions[0]?.textContent?.replace(/ · .*$/,'')||titleFromId(repertoire);
    state.config={...state.config,venue,repertoire,repertoireName,profile:$('#profileSelect').value,whatsapp:$('#whatsappToggle').checked===true,requests:$('#requestsToggle')?.checked===true,requestsMode:$('#requestsModeSelect')?.value==='uno_por_turno'?'uno_por_turno':'libre',publicQueue:$('#publicQueueToggle').checked,advertising:$('#advertisingToggle').checked};
    if(state.config.requests===true){state.config.whatsapp=false;$('#whatsappToggle').checked=false;}
    addVenueOption(venue);invalidateRepertoireCache();saveStateLocalOnly();
    const ids=(repertoire==='todas'?state.songs:state.songs.filter(song=>(song.listas||[]).includes(repertoire))).map(song=>song.id);
    showLive();toast('Configuración actualizada. El show continúa.');
    await egpPublicarConfigLan({show_activo:true,inicio_show:new Date(state.config.startedAt).getTime(),pedidos_whatsapp:state.config.whatsapp===true,pedidos_panel:state.config.requests===true,pedidos_modo:state.config.requestsMode});
    try{await publishShowPatch({show_activo:true,lugar:venue,lista_activa:repertoire,listaActiva:repertoire,repertorio_nombre:repertoireName,repertorio_activo_ids:ids,repertorioActivoIds:ids,perfil_clientes:state.config.profile,pedidos_whatsapp:state.config.whatsapp,pedidos_panel:state.config.requests===true,pedidos_modo:state.config.requestsMode==='uno_por_turno'?'uno_por_turno':'libre',mostrar_cola:state.config.publicQueue,uso_publicidad:state.config.advertising===true});}
    catch(err){console.warn('Configuración del show pendiente de sincronizar',err);toast('Cambios guardados localmente; sincronización pendiente.');}
  });

  // 6.36.69.4 · cierre global directo, independiente de colas antiguas.
  async function publishFinishedShow(){
    clearTimeout(remoteShowWriteTimer);
    remoteShowGeneration++;
    remoteShowWriteChain=Promise.resolve();
    const finishPayload={show_activo:false,cola:[],tocadas:[],pedidos_whatsapp:false,pedidos_panel:false,pedidos_modo:'libre',pedidos_panel_lista:[],cronometro_elapsed_ms:0,cronometro_running:false,cronometro_started_at:0,inicio_show:0};

    if(LOCAL_QUEUE_MODE){
      try{
        const cleared=await localQueueRequest('/api/queue/clear',{});
        applyLocalQueueSnapshot(cleared,{force:true});
      }catch(err){
        console.warn(
          'LAN caida al finalizar show; usando Firebase:',
          err
        );
        LOCAL_QUEUE_MODE=false;
      }
    }

    await egpCerrarPedidosPendientes();
    await publishShowPatch(finishPayload);
    // Segunda publicación corta para ganar ante una pestaña con una escritura vieja en vuelo.
    await new Promise(resolve=>setTimeout(resolve,180));
    await publishShowPatch(finishPayload);
    return finishPayload;
  }

  $('#finishShowBtn').addEventListener('click',()=>askConfirm('Finalizar show','Se cerrará el show actual y se limpiará la cola en todos los dispositivos.',async()=>{
    localDesiredShowActive=false;showActiveConfirmed=false;localShowTransitionUntil=Date.now()+15000;
    state.config=null;state.queue=[];state.played.clear();
    showTimer={elapsedMs:0,running:false,startedAt:0};saveShowTimer();showTimerLoop();
    saveStateLocalOnly();setStatus(false);showConfig();egpPublicarConfigLan({show_activo:false,inicio_show:0,pedidos_whatsapp:false,pedidos_panel:false,pedidos_modo:'libre'});toast('Finalizando show en todos los dispositivos…');
    try{
      await publishFinishedShow();
      localDesiredShowActive=null;localShowTransitionUntil=0;
      toast('Show finalizado en todos los dispositivos.');
    }catch(err){
      console.error('No se pudo finalizar el show remotamente:',err);
      localDesiredShowActive=null;localShowTransitionUntil=0;
      toast('No se pudo confirmar el cierre remoto. Revisa la conexión.');
    }
  },'Finalizar'));
  $('#closePanelBtn').addEventListener('click',()=>askConfirm('Cerrar el panel','¿Deseas cerrar esta pantalla?',()=>{window.location.href='index.html?panel=1';},'Cerrar'));
  $('#exitPanelBtn').addEventListener('click',()=>askConfirm('Salir del panel','¿Deseas regresar a la página principal?',()=>{window.location.href='index.html?panel=1';},'Salir'));

  let filterFrame=0;
  function scheduleFilterSongs(){
    cancelAnimationFrame(filterFrame);
    filterFrame=requestAnimationFrame(filterSongs);
  }
  /*
   * EGP_PANEL_SONG_LIST_WATCHDOG_V1
   *
   * Muy liviano: solo actua durante show, sin busqueda y con Ui24R cerrada.
   * No modifica datos; re-renderiza o fuerza un nuevo filtrado.
   */
  function egpSongListWatchdog(){
    if(!document.body.classList.contains('live-mode')) return;

    const search=$('#songSearch');
    if(!search || norm(search.value)) return;

    const overlay=document.getElementById('ui24rOverlay');
    if(overlay?.classList.contains('is-open')) return;

    const list=$('#songList');
    if(!list) return;

    if(
      Array.isArray(state.filtered) &&
      state.filtered.length>0 &&
      list.querySelectorAll('.song-card').length===0
    ){
      egpSongGuardDiagnostic(
        'dom_empty_with_filtered_data',
        {expectedCards:state.filtered.length}
      );

      renderSongs();
      return;
    }

    if(
      Array.isArray(state.songs) &&
      state.songs.length>0 &&
      Array.isArray(state.filtered) &&
      state.filtered.length===0
    ){
      egpScheduleSongRecovery(
        'filtered_empty_with_library_alive'
      );
    }
  }

  setInterval(egpSongListWatchdog,1000);

  window.addEventListener(
    'focus',
    ()=>setTimeout(egpSongListWatchdog,60)
  );

  document.addEventListener(
    'visibilitychange',
    ()=>{
      if(!document.hidden){
        setTimeout(egpSongListWatchdog,60);
      }
    }
  );

  $('#songSearch').addEventListener('input',()=>{
    scheduleFilterSongs();

    const resetSearchResultsScroll=()=>{
      const region=document.querySelector('.song-scroll-region');
      if(region)region.scrollTop=0;
    };

    requestAnimationFrame(resetSearchResultsScroll);
    setTimeout(resetSearchResultsScroll,40);
  });
  let repertoireCache={key:'',songs:[],numbers:new Map()};
  function invalidateRepertoireCache(){repertoireCache={key:'',songs:[],numbers:new Map()};}
  function repertoireSongs(){
    const rep=state.config?.repertoire || 'todas';
    const key=`${rep}|${state.songs.length}|${state.songs.map(s=>`${s.id}:${s.titulo}:${(s.listas||[]).join(',')}`).join(';')}`;
    if(repertoireCache.key===key) return repertoireCache.songs;
    const songs=state.songs
      .filter(s=>rep==='todas'||(s.listas||[]).includes(rep))
      .sort((a,b)=>String(a.titulo||'').localeCompare(String(b.titulo||''),'es',{sensitivity:'base'}) || String(a.artista||'').localeCompare(String(b.artista||''),'es',{sensitivity:'base'}));
    repertoireCache={key,songs,numbers:new Map(songs.map((song,index)=>[song.id,index+1]))};
    return songs;
  }
  function activeRepertoireNumber(songId){
    repertoireSongs();
    return repertoireCache.numbers.get(songId)||null;
  }
  /*
   * EGP_PANEL_SONG_LIST_GUARD_V1
   *
   * state.songs = biblioteca real en memoria.
   * state.filtered = lista visible.
   *
   * Un snapshot/config transitorio nunca debe convertir una lista sana
   * en una pantalla vacia durante un show.
   */
  let egpLastHealthySongList={
    repertoire:'',
    songs:[],
    savedAt:0
  };

  let egpSongRecoveryTimer=0;
  let egpSongRecoveryBusy=false;

  function egpSongGuardDiagnostic(reason,extra={}){
    const payload={
      at:new Date().toISOString(),
      reason,
      repertoire:String(state.config?.repertoire||'todas'),
      baseSongs:Array.isArray(state.songs)?state.songs.length:-1,
      filtered:Array.isArray(state.filtered)?state.filtered.length:-1,
      search:String($('#songSearch')?.value||''),
      localQueueMode:LOCAL_QUEUE_MODE===true,
      live:document.body.classList.contains('live-mode'),
      ...extra
    };

    console.warn('EGP SONG LIST GUARD',payload);

    try{
      localStorage.setItem(
        'egp-panel-song-list-guard-last-v1',
        JSON.stringify(payload)
      );
    }catch(_){}
  }

  function egpScheduleSongRecovery(reason){
    if(egpSongRecoveryTimer) return;

    egpSongGuardDiagnostic(reason);

    egpSongRecoveryTimer=setTimeout(()=>{
      egpSongRecoveryTimer=0;

      if(egpSongRecoveryBusy) return;

      egpSongRecoveryBusy=true;

      try{
        invalidateRepertoireCache();
        filterSongs();
      }finally{
        egpSongRecoveryBusy=false;
      }
    },300);
  }

  function filterSongs(){
    const q=norm($('#songSearch').value);
    let songs=repertoireSongs();

    const live=document.body.classList.contains('live-mode');
    const repertoire=String(state.config?.repertoire||'todas');

    if(
      !q &&
      live &&
      Array.isArray(state.songs) &&
      state.songs.length>0
    ){
      if(songs.length>0){
        egpLastHealthySongList={
          repertoire,
          songs:[...songs],
          savedAt:Date.now()
        };
      }else{
        /*
         * Si el mismo repertorio estaba sano hace un momento,
         * NO pintar cero de inmediato.
         *
         * Se conserva solo como proteccion transitoria y se vuelve
         * a calcular desde la biblioteca real cada 300 ms.
         */
        const healthy=
          egpLastHealthySongList.repertoire===repertoire &&
          egpLastHealthySongList.songs.length>0 &&
          Date.now()-egpLastHealthySongList.savedAt<15000;

        if(healthy){
          const liveIds=new Set(state.songs.map(song=>String(song.id)));

          const preserved=
            egpLastHealthySongList.songs.filter(
              song=>liveIds.has(String(song.id))
            );

          if(preserved.length>0){
            songs=preserved;
            egpScheduleSongRecovery(
              'repertoire_temporarily_empty'
            );
          }
        }else if(state.filtered.length>0){
          /*
           * Primer cero inesperado de un repertorio que aun no tiene
           * snapshot sano: mantener la pantalla actual durante el
           * primer reintento en vez de borrarla.
           */
          egpScheduleSongRecovery(
            'first_unexpected_empty'
          );
          return;
        }
      }
    }

    if(!q){
      state.filtered=songs;
    }else{
      const isNumber=/^\d+$/.test(q);
      state.filtered=songs.map((song,index)=>{
        const title=song._searchTitle||(song._searchTitle=norm(song.titulo));
        const artist=song._searchArtist||(song._searchArtist=norm(song.artista));
        const number=String(repertoireCache.numbers.get(song.id)||'');
        let score=Infinity;
        if(isNumber){
          if(number===q) score=0;
          else if(number.startsWith(q)) score=1;
          else if(number.includes(q)) score=2;
        }else{
          const titleWords=title.split(/\s+/);
          const artistWords=artist.split(/\s+/);
          if(title.startsWith(q)) score=0;
          else if(titleWords.some(word=>word.startsWith(q))) score=1;
          else if(artist.startsWith(q)) score=2;
          else if(artistWords.some(word=>word.startsWith(q))) score=3;
          else if(title.includes(q)) score=4;
          else if(artist.includes(q)) score=5;
        }
        return {song,index,score};
      }).filter(item=>Number.isFinite(item.score))
        .sort((a,b)=>a.score-b.score||a.index-b.index)
        .map(item=>item.song);
    }
    renderSongs();
  }
  function hasMeaningfulContent(value){
    if(value===null||value===undefined) return false;
    const text=String(value).replace(/<[^>]*>/g,' ').replace(/&nbsp;/gi,' ').replace(/\s+/g,' ').trim();
    return text.length>0;
  }
  function renderSongs(){
    const list=$('#songList');list.innerHTML='';
    $('#songCount').textContent=`${state.filtered.length} temas`;
    state.filtered.forEach((song,index)=>{
      const queued=state.queue.includes(song.id), played=state.played.has(song.id);
      const hasElenaImage=visualContentNow(song,'elena','image');
      const hasElenaSongbook=visualContentNow(song,'elena','songbook');
      const hasDanielImage=visualContentNow(song,'daniel','image');
      const hasDanielSongbook=visualContentNow(song,'daniel','songbook');
      const card=document.createElement('article');card.dataset.songId=song.id;card.className=`song-card${queued?' is-queued':''}${played?' is-played':''}`;
      const profileActions=panelDevicePrefs.profile==='daniel'
        ? `<button class="song-action notes ${hasDanielImage?'has-content':''}" data-act="daniel-image" data-visual-owner="daniel" data-visual-mode="image" title="${hasDanielImage?'Imagen de Daniel con contenido':'Imagen de Daniel sin contenido'}">Imagen</button><button class="song-action daniel ${hasDanielSongbook?'has-content':''}" data-act="daniel" data-visual-owner="daniel" data-visual-mode="songbook" title="${hasDanielSongbook?'Cancionero Daniel con contenido':'Cancionero Daniel sin contenido'}">Cancionero</button>`
        : `<button class="song-action lyrics ${hasElenaSongbook?'has-content':''}" data-act="lyrics" data-visual-owner="elena" data-visual-mode="songbook" title="${hasElenaSongbook?'Letra con contenido':'Letra sin contenido'}">Letra</button><button class="song-action notes ${hasElenaImage?'has-content':''}" data-act="notes" data-visual-owner="elena" data-visual-mode="image" title="${hasElenaImage?'Imagen con contenido':'Imagen sin contenido'}">Imagen</button>`;
      card.innerHTML=`<div class="song-info"><div class="song-title-row"><span class="song-number">${String(activeRepertoireNumber(song.id)||index+1).padStart(2,'0')}</span><span class="song-title">${esc(song.titulo)}</span><span class="egp-song-meta"><span class="song-artist">${esc(song.artista||'Artista no indicado')}</span><span class="egp-song-duration" title="Duración">${egpSongDurationTextV1(song.id)}</span></span></div></div><div class="song-actions"><button class="song-action queue ${queued?'is-on':''}" data-act="queue">${queued?'En cola':'A la cola'}</button><button class="song-action played ${played?'is-on':''}" data-act="played">Tocada</button>${profileActions}</div>`;
      card.querySelectorAll('[data-visual-owner][data-visual-mode]').forEach(button=>hydrateVisualContentButton(song,button.dataset.visualOwner,button.dataset.visualMode,button));
      const handleCardControl=e=>{
        const button=e.target.closest('[data-act]');
        if(!button) return;
        const act=button.dataset.act;
        if(['queue','played','lyrics','notes','daniel','daniel-image'].includes(act)) requireSecondTap(song,act,button);
      };
      card.addEventListener('pointerup',e=>{
        if(e.pointerType!=='touch'&&e.pointerType!=='pen') return;
        const button=e.target.closest('[data-act]');
        if(!button) return;
        e.preventDefault();
        button._egmTouchHandledUntil=Date.now()+700;
        handleCardControl(e);
      });
      card.addEventListener('click',e=>{
        const button=e.target.closest('[data-act]');
        if(button&&button._egmTouchHandledUntil>Date.now()) return;
        handleCardControl(e);
      });
      list.append(card);
    });
    if(!state.filtered.length) list.innerHTML='<div class="viewer-empty"><h3>No se encontraron canciones</h3><p>Prueba con otro título, artista o número.</p></div>';
  }
  const pendingActionTaps=new Map();
  function requireSecondTap(song,act,button){
    const key=`${song.id}:${act}`;
    const now=Date.now();
    const previous=pendingActionTaps.get(key)||0;

    if(previous && now-previous<=500){
      pendingActionTaps.clear();
      handleSongAction(song,act);
      return;
    }

    pendingActionTaps.clear();
    pendingActionTaps.set(key,now);

    setTimeout(()=>{
      if(pendingActionTaps.get(key)===now){
        pendingActionTaps.delete(key);
      }
    },520);
  }

  function handleSongAction(song,act){
    if(act==='queue'){
      const wasQueued=state.queue.includes(song.id);

      persistQueueStateMutation(
        song.id,
        wasQueued?'remove':'add'
      ).catch(()=>{});
    } else if(act==='played'){
      const wasPlayed=state.played.has(song.id);
      persistQueueStateMutation(song.id,wasPlayed?'unplay':'play').catch(()=>{});
    } else if(act==='lyrics') openViewer(song,'lyrics');
    else if(act==='notes') openViewer(song,'notes');
    else if(act==='daniel') openViewer(song,'daniel');
    else if(act==='daniel-image') openViewer(song,'daniel-image');
  }

  function focusSongFromQueue(songId){
    const safeId=String(songId||'');
    let card=[...document.querySelectorAll('.song-card[data-song-id]')].find(el=>String(el.dataset.songId)===safeId);
    if(!card){
      const search=$('#searchInput');
      if(search&&search.value){search.value='';filterSongs();card=[...document.querySelectorAll('.song-card[data-song-id]')].find(el=>String(el.dataset.songId)===safeId);}
    }
    if(!card){toast('La canción no está en el repertorio visible.');return;}
    card.scrollIntoView({behavior:'smooth',block:'center'});
    card.classList.remove('queue-focus');void card.offsetWidth;card.classList.add('queue-focus');
    setTimeout(()=>card.classList.remove('queue-focus'),1600);
  }

  function canonicalQueueOrder(queue=state.queue,played=state.played){
    const source=[...new Set((Array.isArray(queue)?queue:[]).map(String))];
    const playedOrder=played instanceof Set?[...played].map(String):Array.isArray(played)?[...new Set(played.map(String))]:[];
    const playedSet=new Set(playedOrder);
    const sourceSet=new Set(source);
    const pending=source.filter(id=>!playedSet.has(id));
    const done=playedOrder.filter(id=>sourceSet.has(id));
    return [...pending,...done];
  }

  function protectedQueueId(queue=state.queue,played=state.played){
    const playedSet=played instanceof Set?played:new Set(Array.isArray(played)?played.map(String):[]);
    return (Array.isArray(queue)?queue:[]).map(String).find(id=>!playedSet.has(id))||'';
  }

  function insertAtEndOfPending(queue,id,played){
    const target=String(id);
    const playedOrder=played instanceof Set?[...played].map(String):Array.isArray(played)?[...new Set(played.map(String))]:[];
    const playedSet=new Set(playedOrder);
    const canonical=canonicalQueueOrder(queue,playedOrder).filter(x=>x!==target);
    const pending=canonical.filter(x=>!playedSet.has(x));
    const done=canonical.filter(x=>playedSet.has(x));
    return [...pending,target,...done];
  }

  function egpApplyQueueOptimisticMutationV1(id,kind){
    if(kind==='add'){
      state.played.delete(id);
      state.queue=insertAtEndOfPending(state.queue,id,state.played);
      const searchInput=$('#songSearch');
      if(searchInput && searchInput.value){
        searchInput.value='';
        filterSongs();
      }
    }else if(kind==='remove'){
      state.queue=state.queue.filter(x=>String(x)!==id);
      state.played.delete(id);
    }else if(kind==='play'){
      state.played.add(id);
      state.queue=canonicalQueueOrder(state.queue,state.played);
    }else if(kind==='unplay'){
      state.played.delete(id);
      state.queue=state.queue.filter(x=>String(x)!==id);
    }
    state.queue=canonicalQueueOrder(state.queue,state.played);
    saveStateLocalOnly();
    renderQueue();
    renderSongs();
  }

  function persistQueueStateMutation(songId,kind){
    const id=String(songId||'');
    if(!id)return Promise.resolve();

    const originalQueue=[...state.queue];
    const originalPlayed=new Set(state.played);
    const mutationSeq=++egpQueueUiMutationSeq;
    egpQueueUiLatestSeq=mutationSeq;

    const internetGuarded=LOCAL_QUEUE_MODE!==true;
    if(internetGuarded)egpInternetQueuePendingCount++;

    // Pintar inmediatamente, sin esperar el turno de red.
    egpApplyQueueOptimisticMutationV1(id,kind);

    localQueueMutationPending++;

    const context={originalQueue,originalPlayed,mutationSeq,internetGuarded};
    const run=()=>persistQueueStateMutationNow(id,kind,context);
    const task=localQueueMutationChain.then(run,run);
    localQueueMutationChain=task.catch(()=>{});

    return task.finally(()=>{
      if(internetGuarded){
        egpInternetQueuePendingCount=Math.max(0,egpInternetQueuePendingCount-1);
      }
      localQueueMutationPending=Math.max(0,localQueueMutationPending-1);
      if(localQueueMutationPending===0)setTimeout(refreshLocalQueue,0);
    });
  }

  async function persistQueueStateMutationNow(songId,kind,context={}){
    const id=String(songId||'');
    if(!id)return;

    const originalQueue=Array.isArray(context.originalQueue)
      ? [...context.originalQueue]
      : [...state.queue];
    const originalPlayed=context.originalPlayed instanceof Set
      ? new Set(context.originalPlayed)
      : new Set(state.played);
    const mutationSeq=Number(context.mutationSeq)||0;
    let internetGuardedHere=false;

    // El optimismo ya ocurrió al tocar. Aquí solo persiste red/Core.

    try{
      if(LOCAL_QUEUE_MODE){
        const song=state.songs.find(x=>String(x.id)===id);
        let path='',body=null;

        if(kind==='add'){
          path='/api/queue/add';
          body={
            id,
            title:song?.titulo||id,
            number:String(song?.numero||song?.n||'')
          };
        }else if(kind==='remove'){
          path='/api/queue/remove';
          body={id};
        }else if(kind==='play'){
          path='/api/queue/played';
          body={id,played:true};
        }else if(kind==='unplay'){
          path='/api/queue/remove';
          body={id};
        }

        try{
          const result=await localQueueRequest(path,body);

          if(!mutationSeq || mutationSeq===egpQueueUiLatestSeq){
            applyLocalQueueSnapshot(result,{force:true});
            processQueueHeadChange(
              originalQueue,
              state.queue,
              originalPlayed,
              state.played
            );
          }

          /*
           * Bridge/Musicos ya recibieron por LAN.
           * Firebase se actualiza despues, sin bloquear la accion.
           */
          egpMirrorQueueLanToFirebase();

          return result;

        }catch(err){
          /*
           * El Core cayo justo durante esta accion.
           * No revertir: continuar por Internet en la misma accion.
           */
          console.warn(
            'LAN caida durante cambio de cola; usando Firebase:',
            err
          );
          LOCAL_QUEUE_MODE=false;
        }
      }

      /* EGP_QUEUE_OPTIMISTIC_STABLE_V1
       * Mantener la vista inmediata mientras Firebase confirma.
       */
      if(!context.internetGuarded){
        egpInternetQueuePendingCount++;
        internetGuardedHere=true;
      }

      /*
       * FAILOVER INTERNET.
       * Intentar Firebase realmente aunque navigator.onLine sea enganoso.
       */
      if(!remoteStateRef)await initRemoteSync(true);
      if(!remoteStateRef||!remoteRunTransaction)throw new Error('Firestore todavía no está listo');

      const result=await remoteRunTransaction(remoteDb,async transaction=>{
        const snap=await transaction.get(remoteStateRef);
        const data=snap.exists()?(snap.data()||{}):{};
        if(data.show_activo!==true)return {status:'show-ended',queue:[],played:[]};

        let q=Array.isArray(data.cola)?[...new Set(data.cola.map(String))]:[];
        let p=new Set(Array.isArray(data.tocadas)?data.tocadas.map(String):[]);

        if(kind==='add'){
          p.delete(id);
          q=insertAtEndOfPending(q,id,p);
        }else if(kind==='remove'){
          q=q.filter(x=>x!==id);
          p.delete(id);
        }else if(kind==='play'){
          p.add(id);
          q=canonicalQueueOrder(q,p);
        }else if(kind==='unplay'){
          p.delete(id);
          q=q.filter(x=>x!==id);
        }

        q=canonicalQueueOrder(q,p);
        const revision=Date.now();
        transaction.update(remoteStateRef,{
          cola:q,tocadas:[...p],
          show_revision:revision,show_writer:DEVICE_ID,updated_at:revision
        });
        return {status:'ok',queue:q,played:[...p]};
      });

      if(result?.status==='show-ended'){
        toast('El show terminó; no se cambió la cola.');
        return;
      }
      if(!mutationSeq || mutationSeq===egpQueueUiLatestSeq){
        state.queue=[...(result?.queue||state.queue)];
        state.played=new Set(result?.played||[...state.played]);
        saveStateLocalOnly();
        renderQueue();
        renderSongs();
        processQueueHeadChange(
          originalQueue,
          state.queue,
          originalPlayed,
          state.played
        );
      }
    }catch(err){
      console.warn('No se pudo guardar el cambio de cola',err);
      if(!mutationSeq || mutationSeq===egpQueueUiLatestSeq){
        state.queue=originalQueue;
        state.played=originalPlayed;
        saveStateLocalOnly();
        renderQueue();
        renderSongs();
      }
      toast(err?.message==='OFFLINE'?'Sin conexión: no se cambió la cola remota.':String(err?.message||'Error desconocido'));
      throw err;
    }finally{
      if(internetGuardedHere){
        egpInternetQueuePendingCount=Math.max(0,egpInternetQueuePendingCount-1);
      }
    }
  }

  let queueNormalizeTimer=0;
  function normalizeRemoteQueueIfNeeded(remoteQueue,playedOrder=state.played){
    const raw=Array.isArray(remoteQueue)?[...new Set(remoteQueue.map(String))]:[];
    const rawSet=new Set(raw);
    const playedRaw=playedOrder instanceof Set?[...playedOrder].map(String):Array.isArray(playedOrder)?[...new Set(playedOrder.map(String))]:[];

    // 6.36.92:
    // "Tocada" solo tiene sentido si la canción todavía pertenece a la cola.
    // IDs Tocada que ya no existen en cola son huérfanos históricos y se limpian.
    const playedClean=playedRaw.filter(id=>rawSet.has(id));
    const canonical=canonicalQueueOrder(raw,playedClean);

    const queueChanged=canonical.join('|')!==raw.join('|');
    const playedChanged=playedClean.join('|')!==playedRaw.join('|');
    if(!queueChanged&&!playedChanged)return;

    clearTimeout(queueNormalizeTimer);
    queueNormalizeTimer=setTimeout(async()=>{
      try{
        if(!navigator.onLine)return;
        if(!remoteStateRef)await initRemoteSync();
        if(!remoteStateRef||!remoteRunTransaction)return;

        await remoteRunTransaction(remoteDb,async transaction=>{
          const snap=await transaction.get(remoteStateRef);
          const data=snap.exists()?(snap.data()||{}):{};
          if(data.show_activo!==true)return;

          const q=Array.isArray(data.cola)?[...new Set(data.cola.map(String))]:[];
          const qSet=new Set(q);
          const pRaw=Array.isArray(data.tocadas)?[...new Set(data.tocadas.map(String))]:[];
          const pClean=pRaw.filter(id=>qSet.has(id));
          const next=canonicalQueueOrder(q,pClean);

          const needsQueue=next.join('|')!==q.join('|');
          const needsPlayed=pClean.join('|')!==pRaw.join('|');
          if(!needsQueue&&!needsPlayed)return;

          const revision=Date.now();
          transaction.update(remoteStateRef,{
            cola:next,
            tocadas:pClean,
            show_revision:revision,
            show_writer:DEVICE_ID,
            updated_at:revision
          });
        });
      }catch(err){
        console.warn('No se pudo normalizar/limpiar la cola remota',err);
      }
    },80);
  }

  function queueOrderFromDom(){
    // La Cola activa muestra solo pendientes. Al reordenar, conservar las Tocadas
    // ocultas dentro del estado interno/Firebase para no alterar historial ni Bridge.
    const visiblePending=[...document.querySelectorAll('#queueList .queue-item[data-song-id]')]
      .map(el=>String(el.dataset.songId||''))
      .filter(Boolean);
    const hiddenPlayed=state.queue.map(String).filter(id=>state.played.has(id));
    return canonicalQueueOrder([...visiblePending,...hiddenPlayed],state.played);
  }

  function queueMoveAnchors(order,movedId){
    const index=order.indexOf(movedId);
    return {
      beforeId:index>0?order[index-1]:null,
      afterId:index>=0&&index<order.length-1?order[index+1]:null,
      intendedFirst:index===0
    };
  }

  async function persistQueueReorder(movedId,localOrder){
    if(!movedId||!Array.isArray(localOrder)||!localOrder.includes(movedId))return;
    const desiredPending=localOrder.map(String).filter(id=>!state.played.has(id));
    const movedIndex=desiredPending.indexOf(String(movedId));
    const beforeId=movedIndex>0?desiredPending[movedIndex-1]:null;
    const afterId=movedIndex>=0&&movedIndex<desiredPending.length-1?desiredPending[movedIndex+1]:null;

    queueDragState.saving=true;
    queueDragState.pendingRemoteQueue=null;
    state.queue=canonicalQueueOrder(localOrder,state.played);
    saveStateLocalOnly();renderSongs();

    try{
      if(LOCAL_QUEUE_MODE){
        try{
          const result=await localQueueRequest('/api/queue/reorder',{
            order:state.queue.map(String)
          });

          applyLocalQueueSnapshot(result,{force:true});
          queueDragState.pendingRemoteQueue=null;
          saveStateLocalOnly();

          egpMirrorQueueLanToFirebase();

          toast('Orden de cola guardado');
          return result;

        }catch(err){
          console.warn(
            'LAN caida durante reordenamiento; usando Firebase:',
            err
          );
          LOCAL_QUEUE_MODE=false;
        }
      }

      if(!remoteStateRef)await initRemoteSync(true);
      if(!remoteStateRef||!remoteRunTransaction)throw new Error('Firestore todavía no está listo');

      const result=await remoteRunTransaction(remoteDb,async transaction=>{
        const snap=await transaction.get(remoteStateRef);
        const data=snap.exists()?(snap.data()||{}):{};
        if(data.show_activo!==true)return {status:'show-ended',queue:[]};

        const p=new Set(Array.isArray(data.tocadas)?data.tocadas.map(String):[]);
        let q=canonicalQueueOrder(Array.isArray(data.cola)?data.cola.map(String):[],p);
        const protectedId=protectedQueueId(q,p);

        if(!q.includes(movedId))return {status:'removed',queue:q};
        if(p.has(movedId)||movedId===protectedId)return {status:'protected',queue:q};

        const pending=q.filter(id=>!p.has(id));
        const done=q.filter(id=>p.has(id));
        const nextPending=pending.filter(id=>id!==movedId);

        let insertAt=nextPending.length;
        if(afterId&&nextPending.includes(afterId))insertAt=nextPending.indexOf(afterId);
        else if(beforeId&&nextPending.includes(beforeId))insertAt=nextPending.indexOf(beforeId)+1;

        // La posición 0 pertenece exclusivamente a la primera pendiente protegida.
        const minIndex=protectedId&&nextPending.includes(protectedId)?nextPending.indexOf(protectedId)+1:0;
        insertAt=Math.max(minIndex,Math.min(insertAt,nextPending.length));
        nextPending.splice(insertAt,0,movedId);

        const next=[...nextPending,...done];
        const revision=Date.now();
        transaction.update(remoteStateRef,{cola:next,show_revision:revision,show_writer:DEVICE_ID,updated_at:revision});
        return {status:'ok',queue:next};
      });

      state.queue=[...(result?.queue||state.queue)];
      queueDragState.pendingRemoteQueue=null;
      saveStateLocalOnly();
      const status=result?.status;
      toast(status==='show-ended'?'El show terminó; no se cambió la cola.':
            status==='removed'?'La canción fue retirada desde otro dispositivo.':
            status==='protected'?'La canción actual está protegida.':
            'Orden de cola guardado');
    }catch(err){
      console.warn('No se pudo guardar el nuevo orden de la cola',err);
      if(queueDragState.pendingRemoteQueue)state.queue=canonicalQueueOrder(queueDragState.pendingRemoteQueue,state.played);
      else state.queue=canonicalQueueOrder(queueDragState.initialOrder,state.played);
      saveStateLocalOnly();
      toast(err?.message==='OFFLINE'?'Sin conexión: no se cambió el orden remoto.':'No se pudo guardar el orden; se restauró la cola.');
    }finally{
      queueDragState.saving=false;
      queueDragState.pendingRemoteQueue=null;
      renderQueue();renderSongs();
    }
  }

  function cleanupQueueDragVisuals(){
    clearTimeout(queueDragState.timer);queueDragState.timer=0;
    queueDragState.ghost?.remove();
    queueDragState.item?.classList.remove('is-dragging');
    $('#queueList')?.classList.remove('is-reordering');
    document.body.classList.remove('queue-drag-active');
    if(queueDragState.handle){
      queueDragState.handle.setAttribute('aria-grabbed','false');
      try{if(queueDragState.pointerId!==null&&queueDragState.handle.hasPointerCapture(queueDragState.pointerId))queueDragState.handle.releasePointerCapture(queueDragState.pointerId);}catch(_){ }
    }
    queueDragState.ghost=null;
  }

  function beginQueueDrag(item,handle,e){
    if(queueDragState.active||queueDragState.saving||!item?.isConnected)return;
    queueDragState.active=true;
    queueDragState.item=item;
    queueDragState.handle=handle;
    queueDragState.pointerId=e.pointerId;
    try {
      if (e.currentTarget && e.currentTarget.setPointerCapture) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    } catch (_) {}
    queueDragState.movedId=String(item.dataset.songId||'');
    queueDragState.initialOrder=[...state.queue];
    queueDragState.pendingRemoteQueue=null;
    item.classList.add('is-dragging');
    $('#queueList')?.classList.add('is-reordering');
    document.body.classList.add('queue-drag-active');
    handle.setAttribute('aria-grabbed','true');
    try{handle.setPointerCapture(e.pointerId);}catch(_){ }
    const rect=item.getBoundingClientRect();
    const ghost=item.cloneNode(true);
    ghost.classList.remove('is-dragging');ghost.classList.add('queue-drag-ghost');
    ghost.style.width=`${rect.width}px`;ghost.style.left=`${rect.left}px`;ghost.style.top=`${rect.top}px`;
    ghost.querySelectorAll('button').forEach(b=>b.tabIndex=-1);
    document.body.appendChild(ghost);queueDragState.ghost=ghost;
    if(navigator.vibrate)try{navigator.vibrate(18);}catch(_){ }
  }

  function moveQueueDrag(e){
    if(!queueDragState.active||e.pointerId!==queueDragState.pointerId)return;
    e.preventDefault();
    queueDragState.lastX=e.clientX;queueDragState.lastY=e.clientY;
    const ghost=queueDragState.ghost;
    if(ghost){const r=ghost.getBoundingClientRect();ghost.style.top=`${e.clientY-r.height/2}px`;}

    const list=$('#queueList'),item=queueDragState.item;
    if(!list||!item)return;

    const protectedId=protectedQueueId();
    const protectedEl=protectedId?list.querySelector(`.queue-item[data-song-id="${CSS.escape(protectedId)}"]`):null;
    const firstPlayed=[...list.querySelectorAll('.queue-item.played[data-song-id]:not(.is-dragging)')][0]||null;
    const candidates=[...list.querySelectorAll('.queue-item[data-song-id]:not(.played):not(.is-dragging)')]
      .filter(el=>String(el.dataset.songId)!==protectedId);

    if(protectedEl){
      const r=protectedEl.getBoundingClientRect();
      if(e.clientY<r.bottom){
        protectedEl.after(item);
        return;
      }
    }

    for(const target of candidates){
      const r=target.getBoundingClientRect();
      if(e.clientY<r.top+r.height/2){list.insertBefore(item,target);return;}
    }

    if(firstPlayed)list.insertBefore(item,firstPlayed);
    else list.appendChild(item);
  }

  function finishQueueDrag(e,cancel=false){
    clearTimeout(queueDragState.timer);queueDragState.timer=0;
    if(!queueDragState.active){queueDragState.pointerId=null;return;}
    if(e&&e.pointerId!==queueDragState.pointerId)return;
    const movedId=queueDragState.movedId;
    const initial=[...queueDragState.initialOrder];
    const finalOrder=cancel?initial:queueOrderFromDom();
    queueDragState.suppressClickUntil=Date.now()+800;
    cleanupQueueDragVisuals();
    queueDragState.active=false;
    queueDragState.pointerId=null;queueDragState.item=null;queueDragState.handle=null;queueDragState.movedId='';
    if(cancel||finalOrder.join('|')===initial.join('|')){state.queue=initial;renderQueue();return;}
    state.queue=[...finalOrder];
    renderQueue();
    persistQueueReorder(movedId,finalOrder);
  }

  function setupQueueDrag(item,song){
    const handle=item.querySelector('.queue-name');
    if(!handle)return;
    const protectedId=protectedQueueId();
    if(state.played.has(song.id)||String(song.id)===protectedId){
      handle.tabIndex=-1;
      handle.removeAttribute('role');
      handle.removeAttribute('aria-grabbed');
      handle.setAttribute('aria-label',state.played.has(song.id)?`${song.titulo}. Canción tocada.`:`${song.titulo}. Canción actual protegida.`);
      return;
    }
    handle.tabIndex=0;
    handle.setAttribute('role','button');
    handle.setAttribute('aria-grabbed','false');
    handle.setAttribute('aria-label',`${song.titulo}. Mantén presionado para cambiar su posición. Con teclado usa Alt más flecha arriba o abajo.`);
    handle.addEventListener('contextmenu',e=>e.preventDefault());
    handle.addEventListener('pointerdown',e=>{
      if(e.button!==undefined&&e.button!==0)return;
      if(queueDragState.saving)return;
      clearTimeout(queueDragState.timer);
      queueDragState.pointerId=e.pointerId;queueDragState.startX=e.clientX;queueDragState.startY=e.clientY;
      queueDragState.lastX=e.clientX;queueDragState.lastY=e.clientY;
      queueDragState.item=item;queueDragState.handle=handle;
      queueDragState.timer=setTimeout(()=>beginQueueDrag(item,handle,e),500);
    });
    handle.addEventListener('pointermove',e=>{
      if(queueDragState.active){moveQueueDrag(e);return;}
      if(e.pointerId!==queueDragState.pointerId)return;
      if(Math.hypot(e.clientX-queueDragState.startX,e.clientY-queueDragState.startY)>16){clearTimeout(queueDragState.timer);queueDragState.timer=0;}
    });
    handle.addEventListener('pointerup',e=>finishQueueDrag(e,false));
    handle.addEventListener('pointercancel',e=>finishQueueDrag(e,true));
    handle.addEventListener('keydown',e=>{
      if(!e.altKey||!(e.key==='ArrowUp'||e.key==='ArrowDown')||queueDragState.saving)return;
      e.preventDefault();
      const protectedId=protectedQueueId();
      const pending=state.queue.filter(id=>!state.played.has(id));
      const done=state.queue.filter(id=>state.played.has(id));
      const i=pending.indexOf(song.id),delta=e.key==='ArrowUp'?-1:1,j=i+delta;
      if(i<0||j<0||j>=pending.length)return;
      if(pending[j]===protectedId||song.id===protectedId)return;
      [pending[i],pending[j]]=[pending[j],pending[i]];
      const order=[...pending,...done];
      queueDragState.initialOrder=[...state.queue];
      state.queue=order;renderQueue();
      requestAnimationFrame(()=>document.querySelector(`#queueList .queue-item[data-song-id="${CSS.escape(song.id)}"] .queue-name`)?.focus());
      persistQueueReorder(song.id,order);
    });
  }

  function renderQueue(){
    if(queueDragState.active||queueDragState.saving)return;
    state.queue=canonicalQueueOrder(state.queue,state.played);

    // Cola activa del Panel = pendientes solamente.
    // Las Tocadas permanecen en state.queue/Firebase, pero desaparecen de esta lista.
    const visibleQueue=state.queue.map(String).filter(id=>!state.played.has(id));
    egpUpdateQueueDurationV1(visibleQueue);
    const currentProtectedId=protectedQueueId();
    const panel=$('#queuePanel'),list=$('#queueList');
    panel.hidden=false;list.innerHTML='';
    $('#queueCount').textContent=`${visibleQueue.length} ${visibleQueue.length===1?'canción':'canciones'}`;
    panel.classList.toggle('has-items', visibleQueue.length > 0);
    if(!visibleQueue.length){
      list.innerHTML='<div class="queue-empty">La cola está vacía</div>';
      return;
    }
    visibleQueue.map(id=>state.songs.find(s=>s.id===id)).filter(Boolean).forEach(song=>{
      const item=document.createElement('div');
      const isPlayed=state.played.has(song.id),isProtected=String(song.id)===currentProtectedId;
      item.className=`queue-item${isPlayed?' played':''}${isProtected?' protected-current':''}`;
      item.dataset.songId=song.id;
      item.innerHTML=`<span class="queue-name"><b>${esc(song.titulo)}${isProtected?'<em class="queue-current-label">Actual</em>':''}</b><small class="egp-queue-meta"><span class="egp-queue-artist">${esc(song.artista||'')}</span><span class="egp-queue-duration" title="Duración">${egpSongDurationTextV1(song.id)}</span></small></span><button class="mini-btn played-toggle ${isPlayed?'is-on':''}" data-q="played">${isPlayed?'Tocada':'Tocada'}</button><button class="mini-btn remove" data-q="remove" aria-label="Quitar de la cola">×</button>`;
      const handleQueueControl=e=>{
        const button=e.target.closest('[data-q]');
        if(!button)return;
        requireSecondQueueTap(song,button.dataset.q,button);
      };
      item.addEventListener('pointerup',e=>{
        if(e.pointerType!=='touch'&&e.pointerType!=='pen') return;
        const button=e.target.closest('[data-q]');
        if(!button)return;
        e.preventDefault();
        button._egmTouchHandledUntil=Date.now()+700;
        handleQueueControl(e);
      });
      item.addEventListener('click',e=>{
        if(queueDragState.suppressClickUntil>Date.now()){e.preventDefault();e.stopPropagation();return;}
        const button=e.target.closest('[data-q]');
        if(button&&button._egmTouchHandledUntil>Date.now()) return;
        handleQueueControl(e);
      });
      item.addEventListener('dblclick',e=>{
        if(queueDragState.suppressClickUntil>Date.now())return;
        if(e.target.closest('[data-q]'))return;
        e.preventDefault();focusSongFromQueue(song.id);
      });
      setupQueueDrag(item,song);
      list.append(item);
    });
  }

  let pendingQueueTap=null;
  function requireSecondQueueTap(song,act,button){
    const key=`${song.id}:queue:${act}`;
    const now=Date.now();
    if(pendingQueueTap?.key===key && now-pendingQueueTap.time<=900){
      clearTimeout(pendingQueueTap.timer);
      pendingQueueTap=null;
      if(act==='played'){
        const wasPlayed=state.played.has(song.id);
        persistQueueStateMutation(song.id,wasPlayed?'unplay':'play').catch(()=>{});
      }else if(act==='remove'){
        persistQueueStateMutation(song.id,'remove').catch(()=>{});
      }
      return;
    }
    if(pendingQueueTap){
      clearTimeout(pendingQueueTap.timer);
    }
    const entry={key,time:now,button,timer:null};
    entry.timer=setTimeout(()=>{
      if(pendingQueueTap===entry) pendingQueueTap=null;
    },900);
    pendingQueueTap=entry;
  }


  const noteViewerState={scale:1,minScale:0.1,maxScale:8,x:0,y:0,pointers:new Map(),startDistance:0,startScale:1,startX:0,startY:0,originX:0,originY:0,lastTap:0};
  function resetNoteViewer(){
    Object.assign(noteViewerState,{scale:1,minScale:0.1,maxScale:8,x:0,y:0,startDistance:0,startScale:1,startX:0,startY:0,originX:0,originY:0,lastTap:0});
    noteViewerState.pointers.clear();
  }
  function applyNoteTransform(img){
    // El elemento parte siempre del centro real del visor. x/y son desplazamientos
    // relativos a ese centro, por lo que abrir Imagen nunca hereda una posición lateral.
    img.style.transform=`translate(-50%,-50%) translate3d(${noteViewerState.x}px,${noteViewerState.y}px,0) scale(${noteViewerState.scale})`;
  }
  function clampNotePosition(img){
    const stage=$('#viewerContent');
    // El visor permite mover libremente la hoja incluso cuando está alejada.
    // El margen amplio evita la sensación de que la imagen se "traba" al llegar al ajuste completo.
    const scaledW=img.clientWidth*noteViewerState.scale;
    const scaledH=img.clientHeight*noteViewerState.scale;
    const freeX=Math.max(stage.clientWidth*0.85,(scaledW+stage.clientWidth)/2);
    const freeY=Math.max(stage.clientHeight*0.85,(scaledH+stage.clientHeight)/2);
    noteViewerState.x=Math.max(-freeX,Math.min(freeX,noteViewerState.x));
    noteViewerState.y=Math.max(-freeY,Math.min(freeY,noteViewerState.y));
  }
  function setNoteScale(img,nextScale,centerX=0,centerY=0){
    const previous=noteViewerState.scale;
    const next=Math.max(noteViewerState.minScale,Math.min(noteViewerState.maxScale,nextScale));
    if(previous!==next){
      const ratio=next/previous;
      noteViewerState.x=centerX-(centerX-noteViewerState.x)*ratio;
      noteViewerState.y=centerY-(centerY-noteViewerState.y)*ratio;
      noteViewerState.scale=next;
      
      clampNotePosition(img);applyNoteTransform(img);
    }
  }
  function fitNoteViewer(img){
    const stage=$('#viewerContent');
    if(!stage||!img)return;
    requestAnimationFrame(()=>{
      const stageW=Math.max(1,stage.clientWidth),stageH=Math.max(1,stage.clientHeight);
      const baseW=Math.max(1,img.naturalWidth||img.width||img.offsetWidth||1);
      const baseH=Math.max(1,img.naturalHeight||img.height||img.offsetHeight||1);
      const margin=24;
      const fit=Math.max(.03,Math.min(1,(stageW-margin*2)/baseW,(stageH-margin*2)/baseH));
      noteViewerState.scale=fit;
      noteViewerState.minScale=Math.max(.02,fit*.2);
      noteViewerState.x=0;
      noteViewerState.y=0;
      applyNoteTransform(img);
    });
  }
  function installNoteGestures(img){
    const stage=$('#viewerContent');
    resetNoteViewer();
    stage.classList.add('is-note-viewer');
    img.classList.add('note-photo');
    img.draggable=false;
    img.style.position='absolute';
    img.style.left='50%';
    img.style.top='50%';
    fitNoteViewer(img);
    const distance=()=>{const [a,b]=[...noteViewerState.pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
    const midpoint=()=>{const [a,b]=[...noteViewerState.pointers.values()];return {x:(a.x+b.x)/2-stage.clientWidth/2,y:(a.y+b.y)/2-stage.clientHeight/2};};
    img.addEventListener('pointerdown',e=>{
      e.preventDefault();img.setPointerCapture(e.pointerId);noteViewerState.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(noteViewerState.pointers.size===1){noteViewerState.startX=e.clientX;noteViewerState.startY=e.clientY;noteViewerState.originX=noteViewerState.x;noteViewerState.originY=noteViewerState.y;}
      if(noteViewerState.pointers.size===2){noteViewerState.startDistance=distance();noteViewerState.startScale=noteViewerState.scale;}
    });
    img.addEventListener('pointermove',e=>{
      if(!noteViewerState.pointers.has(e.pointerId))return;e.preventDefault();noteViewerState.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(noteViewerState.pointers.size===2){const mid=midpoint();setNoteScale(img,noteViewerState.startScale*(distance()/Math.max(1,noteViewerState.startDistance)),mid.x,mid.y);}
      else if(noteViewerState.pointers.size===1){noteViewerState.x=noteViewerState.originX+(e.clientX-noteViewerState.startX);noteViewerState.y=noteViewerState.originY+(e.clientY-noteViewerState.startY);clampNotePosition(img);applyNoteTransform(img);}
    });
    const finish=e=>{noteViewerState.pointers.delete(e.pointerId);if(noteViewerState.pointers.size===1){const p=[...noteViewerState.pointers.values()][0];noteViewerState.startX=p.x;noteViewerState.startY=p.y;noteViewerState.originX=noteViewerState.x;noteViewerState.originY=noteViewerState.y;}clampNotePosition(img);applyNoteTransform(img);};
    img.addEventListener('pointerup',finish);img.addEventListener('pointercancel',finish);
    img.addEventListener('dblclick',e=>{e.preventDefault();setNoteScale(img,noteViewerState.scale>1?1:2,e.clientX-stage.getBoundingClientRect().left-stage.clientWidth/2,e.clientY-stage.getBoundingClientRect().top-stage.clientHeight/2);});
    if(stage.__egpNoteWheelHandler){
      stage.removeEventListener(
        'wheel',
        stage.__egpNoteWheelHandler
      );
    }

    if(stage.__egpNoteGestureStartHandler){
      stage.removeEventListener(
        'gesturestart',
        stage.__egpNoteGestureStartHandler
      );
    }

    if(stage.__egpNoteGestureChangeHandler){
      stage.removeEventListener(
        'gesturechange',
        stage.__egpNoteGestureChangeHandler
      );
    }

    if(stage.__egpNoteGestureEndHandler){
      stage.removeEventListener(
        'gestureend',
        stage.__egpNoteGestureEndHandler
      );
    }

    const viewerPoint=e=>{
      const rect=stage.getBoundingClientRect();

      const hasX=
        Number.isFinite(Number(e.clientX));

      const hasY=
        Number.isFinite(Number(e.clientY));

      return {
        x:
          (hasX ? Number(e.clientX)-rect.left : stage.clientWidth/2)
          -stage.clientWidth/2,
        y:
          (hasY ? Number(e.clientY)-rect.top : stage.clientHeight/2)
          -stage.clientHeight/2
      };
    };

    let macNativeGestureActive=false;
    let macNativeGestureStartScale=1;

    const wheelHandler=e=>{
      if(!stage.classList.contains('is-note-viewer'))return;

      if(!isDesktopMac){
        e.preventDefault();

        const point=viewerPoint(e);
        const factor=e.deltaY<0 ? 1.12 : 0.88;

        setNoteScale(
          img,
          noteViewerState.scale*factor,
          point.x,
          point.y
        );

        return;
      }

      e.preventDefault();

      const unit=
        e.deltaMode===1
          ? 16
          : e.deltaMode===2
            ? Math.max(1,stage.clientHeight)
            : 1;

      const dx=e.deltaX*unit;
      const dy=e.deltaY*unit;

      if(e.ctrlKey){
        if(macNativeGestureActive)return;

        const point=viewerPoint(e);

        const delta=Math.max(
          -22,
          Math.min(22,dy)
        );

        if(Math.abs(delta)<0.001)return;

        const factor=Math.exp(
          -delta*0.012
        );

        setNoteScale(
          img,
          noteViewerState.scale*factor,
          point.x,
          point.y
        );

        return;
      }

      const panX=
        e.shiftKey && Math.abs(dx)<0.01
          ? dy
          : dx;

      const panY=
        e.shiftKey && Math.abs(dx)<0.01
          ? 0
          : dy;

      noteViewerState.x-=panX;
      noteViewerState.y-=panY;

      clampNotePosition(img);
      applyNoteTransform(img);
    };

    const gestureStart=e=>{
      if(!isDesktopMac)return;
      if(!stage.classList.contains('is-note-viewer'))return;

      e.preventDefault();

      macNativeGestureActive=true;
      macNativeGestureStartScale=
        noteViewerState.scale;
    };

    const gestureChange=e=>{
      if(!isDesktopMac)return;
      if(!stage.classList.contains('is-note-viewer'))return;

      e.preventDefault();

      const scale=
        Number.isFinite(Number(e.scale))
          ? Number(e.scale)
          : 1;

      const point=viewerPoint(e);

      setNoteScale(
        img,
        macNativeGestureStartScale*scale,
        point.x,
        point.y
      );
    };

    const gestureEnd=e=>{
      if(!isDesktopMac)return;

      if(e && typeof e.preventDefault==='function'){
        e.preventDefault();
      }

      macNativeGestureActive=false;
    };

    stage.__egpNoteWheelHandler=wheelHandler;
    stage.__egpNoteGestureStartHandler=gestureStart;
    stage.__egpNoteGestureChangeHandler=gestureChange;
    stage.__egpNoteGestureEndHandler=gestureEnd;

    stage.addEventListener(
      'wheel',
      wheelHandler,
      {passive:false}
    );

    stage.addEventListener(
      'gesturestart',
      gestureStart,
      {passive:false}
    );

    stage.addEventListener(
      'gesturechange',
      gestureChange,
      {passive:false}
    );

    stage.addEventListener(
      'gestureend',
      gestureEnd,
      {passive:false}
    );
  }

  function imageField(owner){ return owner==='daniel'?'notasDaniel':'notasElena'; }
  function songbookVisualField(owner){ return owner==='daniel'?'cancioneroDanielVisual':'cancioneroElenaVisual'; }
  function visualField(owner,mode='image'){ return mode==='songbook'?songbookVisualField(owner):imageField(owner); }
  function imageEditScope(owner,mode='image'){ return mode==='songbook'?`${owner}-songbook`:owner; }
  function imagePayload(song,owner){
    const value=song[imageField(owner)];
    let candidate='';
    if(value&&typeof value==='object') candidate=value.composite||value.dataUrl||value.src||value.original||value.archivo||value.file||value.ruta||'';
    else if(value) candidate=value;
    if(candidate) return candidate;
    if(owner==='elena'){
      const fallback=state.notes[slug(song.titulo)];
      return Array.isArray(fallback)?fallback[0]:fallback;
    }
    return '';
  }
  function stableTextHash(value){
    const text=String(value||'').replace(/\r\n?/g,'\n').trim();
    let hash=2166136261;
    for(let i=0;i<text.length;i++){
      hash^=text.charCodeAt(i);
      hash=Math.imul(hash,16777619);
    }
    return `txt-${(hash>>>0).toString(16)}-${text.length}`;
  }
  function importedElenaBoxId(songId){return `import-elena-${String(songId).replace(/[^a-zA-Z0-9_-]/g,'_')}`;}
  function initialImageSourceForSong(song,owner){
    const value=song?.[imageField(owner)];
    if(value&&typeof value==='object'){
      const candidate=value.originalSrc||value.original||value.dataUrl||value.src||'';
      if(candidate)return String(candidate);
    }else if(value)return String(value);
    if(owner==='elena'){
      const fallback=state.notes[slug(song?.titulo||'')];
      const raw=Array.isArray(fallback)?fallback[0]:fallback;
      if(raw){const v=String(raw);return v.startsWith('data:')||v.startsWith('http:')||v.startsWith('https:')||v.startsWith('assets/')?v:`assets/anotaciones/${v}`;}
    }
    return '';
  }
  function estimateSongbookTextHeightPx(box,canvasWidth=1000){
    const text=String(box?.text||'').replace(/\r\n?/g,'\n');
    const widthPx=Math.max(120,(Number(box?.w)||.88)*canvasWidth);
    const fontPx=Number(box?.fontRatio)>0?Number(box.fontRatio)*canvasWidth:Math.max(16,(Number(box?.size)||9)*3);
    const charsPerLine=Math.max(4,Math.floor(widthPx/Math.max(7,fontPx*.56)));
    let lines=0;
    for(const explicit of text.split('\n')){
      if(!explicit){lines+=1;continue;}
      const words=explicit.split(/\s+/).filter(Boolean);
      if(!words.length){lines+=1;continue;}
      let used=0;
      for(const word of words){
        const token=Math.max(1,word.length);
        if(token>charsPerLine){
          if(used)lines+=1;
          lines+=Math.floor(token/charsPerLine);
          used=token%charsPerLine;
        }else if(!used)used=token;
        else if(used+1+token<=charsPerLine)used+=1+token;
        else{lines+=1;used=token;}
      }
      if(used||!words.length)lines+=1;
    }
    return Math.max(fontPx*3.4,lines*fontPx*1.25+fontPx*.9);
  }
  function prepareSongbookLayout(textBoxes,operations=[],canvasWidth=1000,canvasHeight=1300){
    const width=Math.max(600,Number(canvasWidth)||1000);
    const oldHeight=Math.max(800,Number(canvasHeight)||1300);
    const sourceBoxes=Array.isArray(textBoxes)?textBoxes.map(box=>({...box})):[];
    const pixelBoxes=sourceBoxes.map(box=>{
      const top=(Number(box.y)||0)*oldHeight;
      const currentHeight=Math.max(30,(Number(box.h)||.12)*oldHeight);
      const needed=estimateSongbookTextHeightPx(box,width);
      return {box,top,height:Math.max(currentHeight,needed)};
    });
    let newHeight=oldHeight;
    for(const item of pixelBoxes)newHeight=Math.max(newHeight,item.top+item.height+70);
    newHeight=Math.max(1300,Math.ceil(newHeight/50)*50);
    const scaleY=oldHeight/newHeight;
    const boxes=pixelBoxes.map(({box,top,height})=>({...box,y:top/newHeight,h:height/newHeight}));
    const ops=(Array.isArray(operations)?operations:[]).map(op=>({...op,points:Array.isArray(op.points)?op.points.map(point=>({...point,y:(Number(point.y)||0)*scaleY})):[]}));
    return {canvasWidth:width,canvasHeight:newHeight,textBoxes:boxes,operations:ops};
  }
  function importedTextBoxHeight(text){
    return Math.max(.18,estimateSongbookTextHeightPx({text,w:.88,size:9},1000)/1300);
  }
  async function syncElenaSongTextToImageEdit(song,previousText=''){
    if(!song?.id)return null;
    const text=String(song.cancioneroElena||'').replace(/\r\n?/g,'\n').trim();
    const previous=String(previousText||'').replace(/\r\n?/g,'\n').trim();
    const editId=remoteImageKey(song.id,'elena','songbook');
    const existing=await loadRemoteImageEdit(song.id,'elena','songbook')||await offlineStoreGet('imageEdits',editId)||null;
    const boxes=Array.isArray(existing?.textBoxes)?existing.textBoxes.map(box=>({...box})):[];
    const boxId=importedElenaBoxId(song.id);
    const index=boxes.findIndex(box=>box.id===boxId||box.importSource==='cancioneroElena');
    const newHash=stableTextHash(text);
    const oldHash=index>=0?String(boxes[index].importHash||''):stableTextHash(previous);

    // Si el campo no cambió y ya existe la caja importada, no sobrescribir
    // posibles ajustes hechos dentro del editor visual.
    if(text&&index>=0&&oldHash===newHash)return existing;

    if(!text){
      if(index<0)return existing;
      boxes.splice(index,1);
    }else{
      const current=index>=0?boxes[index]:null;
      const box={
        ...(current||{}),
        id:boxId,
        importSource:'cancioneroElena',
        importHash:newHash,
        x:Number.isFinite(Number(current?.x))?Number(current.x):.06,
        y:Number.isFinite(Number(current?.y))?Number(current.y):.06,
        w:Number.isFinite(Number(current?.w))?Number(current.w):.88,
        h:current&&Number.isFinite(Number(current.h))?Number(current.h):importedTextBoxHeight(text),
        rotation:Number(current?.rotation)||0,
        text,
        html:escapeTextHtml(text),
        color:current?.color||'#111111',
        size:Number(current?.size)||9,
        fontRatio:Number(current?.fontRatio)||0,
        bold:false,
        italic:false,
        align:['left','center','right'].includes(current?.align)?current.align:'center',
        locked:true
      };
      if(index>=0)boxes[index]=box;else boxes.unshift(box);
    }

    const layout=prepareSongbookLayout(boxes,existing?.operations,existing?.canvasWidth||1000,existing?.canvasHeight||1300);
    const stamp=Date.now();
    const metadata={
      editId,
      songId:song.id,
      owner:'elena',
      mode:'songbook',
      originalSrc:'',
      canvasWidth:layout.canvasWidth,
      canvasHeight:layout.canvasHeight,
      operations:layout.operations,
      textBoxes:layout.textBoxes.map(serializeImageTextBox),
      updatedAt:stamp,
      format:'vector-v4',
      source:'imageEdits',
      pendingSync:true
    };
    await offlineStorePut('imageEdits',metadata);
    await offlineStorePut('pendingSync',metadata);
    song.cancioneroElenaVisual={original:'',canvasWidth:metadata.canvasWidth,canvasHeight:metadata.canvasHeight,operations:metadata.operations,textBoxes:metadata.textBoxes,updatedAt:stamp,pendingSync:true};

    if(navigator.onLine){
      try{
        await initRemoteSync();
        const ref=remoteImageRef(song.id,'elena','songbook');
        if(ref&&remoteSetDoc){
          const remotePayload={...metadata,pendingSync:false,syncedAt:Date.now()};
          await remoteSetDoc(ref,remotePayload,{merge:false});
          await offlineStorePut('imageEdits',remotePayload);
          await offlineStoreDelete('pendingSync',editId);
          song.cancioneroElenaVisual={original:'',canvasWidth:remotePayload.canvasWidth,canvasHeight:remotePayload.canvasHeight,operations:remotePayload.operations,textBoxes:remotePayload.textBoxes,updatedAt:stamp,remote:true};
          return remotePayload;
        }
      }catch(err){console.warn('Texto Elena guardado localmente; sincronización pendiente',err);}
    }
    return metadata;
  }

  function importedDanielBoxId(songId){return `import-daniel-${String(songId).replace(/[^a-zA-Z0-9_-]/g,'_')}`;}
  async function syncDanielSongTextToImageEdit(song,previousText=''){
    if(!song?.id)return null;
    const text=String(song.cancioneroDaniel||'').replace(/\r\n?/g,'\n').trim();
    const previous=String(previousText||'').replace(/\r\n?/g,'\n').trim();
    const editId=remoteImageKey(song.id,'daniel','songbook');
    const existing=await loadRemoteImageEdit(song.id,'daniel','songbook')||await offlineStoreGet('imageEdits',editId)||null;
    const boxes=Array.isArray(existing?.textBoxes)?existing.textBoxes.map(box=>({...box})):[];
    const boxId=importedDanielBoxId(song.id);
    const index=boxes.findIndex(box=>box.id===boxId||box.importSource==='cancioneroDaniel');
    const newHash=stableTextHash(text);
    const oldHash=index>=0?String(boxes[index].importHash||''):stableTextHash(previous);

    if(text&&index>=0&&oldHash===newHash)return existing;

    if(!text){
      if(index<0)return existing;
      boxes.splice(index,1);
    }else{
      const current=index>=0?boxes[index]:null;
      const box={
        ...(current||{}),
        id:boxId,
        importSource:'cancioneroDaniel',
        importHash:newHash,
        x:Number.isFinite(Number(current?.x))?Number(current.x):.06,
        y:Number.isFinite(Number(current?.y))?Number(current.y):.06,
        w:Number.isFinite(Number(current?.w))?Number(current.w):.88,
        h:current&&Number.isFinite(Number(current.h))?Number(current.h):importedTextBoxHeight(text),
        rotation:Number(current?.rotation)||0,
        text,
        html:escapeTextHtml(text),
        color:current?.color||'#111111',
        size:Number(current?.size)||9,
        fontRatio:Number(current?.fontRatio)||0,
        bold:false,
        italic:false,
        align:['left','center','right'].includes(current?.align)?current.align:'center',
        locked:true
      };
      if(index>=0)boxes[index]=box;else boxes.unshift(box);
    }

    const layout=prepareSongbookLayout(boxes,existing?.operations,existing?.canvasWidth||1000,existing?.canvasHeight||1300);
    const stamp=Date.now();
    const metadata={
      editId,
      songId:song.id,
      owner:'daniel',
      mode:'songbook',
      originalSrc:'',
      canvasWidth:layout.canvasWidth,
      canvasHeight:layout.canvasHeight,
      operations:layout.operations,
      textBoxes:layout.textBoxes.map(serializeImageTextBox),
      updatedAt:stamp,
      format:'vector-v4',
      source:'imageEdits',
      pendingSync:true
    };
    await offlineStorePut('imageEdits',metadata);
    await offlineStorePut('pendingSync',metadata);
    song.cancioneroDanielVisual={original:'',canvasWidth:metadata.canvasWidth,canvasHeight:metadata.canvasHeight,operations:metadata.operations,textBoxes:metadata.textBoxes,updatedAt:stamp,pendingSync:true};

    if(navigator.onLine){
      try{
        await initRemoteSync();
        const ref=remoteImageRef(song.id,'daniel','songbook');
        if(ref&&remoteSetDoc){
          const remotePayload={...metadata,pendingSync:false,syncedAt:Date.now()};
          await remoteSetDoc(ref,remotePayload,{merge:false});
          await offlineStorePut('imageEdits',remotePayload);
          await offlineStoreDelete('pendingSync',editId);
          song.cancioneroDanielVisual={original:'',canvasWidth:remotePayload.canvasWidth,canvasHeight:remotePayload.canvasHeight,operations:remotePayload.operations,textBoxes:remotePayload.textBoxes,updatedAt:stamp,remote:true};
          return remotePayload;
        }
      }catch(err){console.warn('Texto Daniel guardado localmente; sincronización pendiente',err);}
    }
    return metadata;
  }

  function imageCandidates(song,owner){
    const candidates=[];
    const add=value=>{
      if(!value) return;
      const raw=String(value);
      if(raw.startsWith('blob:')) return;
      const src=raw.startsWith('data:')||raw.startsWith('http:')||raw.startsWith('https:')||raw.startsWith('assets/')
        ? raw
        : `assets/anotaciones/${raw}`;
      if(!candidates.includes(src)) candidates.push(src);
    };
    add(imagePayload(song,owner));
    if(owner==='elena'){
      const fallback=state.notes[slug(song.titulo)];
      (Array.isArray(fallback)?fallback:[fallback]).forEach(add);
    }
    return candidates;
  }


  function wrapCanvasTextLines(ctx,text,maxWidth){
    const width=Math.max(1,Number(maxWidth)||1);
    const lines=[];
    const splitLongToken=token=>{
      const chunks=[];
      let current='';
      for(const char of Array.from(String(token||''))){
        const test=current+char;
        if(current&&ctx.measureText(test).width>width){chunks.push(current);current=char;}
        else current=test;
      }
      if(current||!chunks.length)chunks.push(current);
      return chunks;
    };
    for(const paragraph of String(text??'').split(/\n/)){
      if(paragraph===''){lines.push('');continue;}
      const words=paragraph.trim().split(/\s+/).filter(Boolean);
      if(!words.length){lines.push('');continue;}
      let line='';
      for(const word of words){
        const candidate=line?`${line} ${word}`:word;
        if(ctx.measureText(candidate).width<=width){line=candidate;continue;}
        if(line){lines.push(line);line='';}
        if(ctx.measureText(word).width<=width){line=word;continue;}
        const chunks=splitLongToken(word);
        chunks.forEach((chunk,index)=>{
          if(index<chunks.length-1)lines.push(chunk);
          else line=chunk;
        });
      }
      if(line)lines.push(line);
    }
    return lines;
  }

  function drawWrappedCanvasText(ctx,text,{x=0,y=0,maxWidth=1,maxHeight=Infinity,lineHeight=20}={}){
    let yy=y;
    for(const line of wrapCanvasTextLines(ctx,text,maxWidth)){
      if(yy+lineHeight>y+maxHeight+0.5)break;
      ctx.fillText(line,x,yy);
      yy+=lineHeight;
    }
    return yy;
  }

  async function composeRemoteImageEdit(remote,song,owner,mode='image'){
    // Cancionero (Elena/Daniel) comparte el motor visual, pero nunca la foto de Imagen.
    const src=mode==='songbook'
      ? (remote?.originalSrc||remote?.original||'')
      : (remote?.originalSrc||remote?.original||imageCandidates(song,owner)[0]||'');
    const paintComposition=(img=null)=>{
      try{
        const c=document.createElement('canvas');
        let composition=remote||{};
        if(mode==='songbook')composition={...composition,...prepareSongbookLayout(composition.textBoxes,composition.operations,composition.canvasWidth||1000,composition.canvasHeight||1300)};
        if(img&&img.naturalWidth&&img.naturalHeight){
          const ratio=Math.min(1,1800/Math.max(1,img.naturalWidth),2400/Math.max(1,img.naturalHeight));
          c.width=Math.max(1,Math.round(img.naturalWidth*ratio));
          c.height=Math.max(1,Math.round(img.naturalHeight*ratio));
        }else if(mode==='songbook'){
          c.width=Math.max(600,Number(composition.canvasWidth)||1000);
          c.height=Math.max(1300,Number(composition.canvasHeight)||1300);
        }else{
          c.width=1000;c.height=1300;
        }
        const ctx=c.getContext('2d');
        ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);
        if(img)ctx.drawImage(img,0,0,c.width,c.height);
        const overlay=document.createElement('canvas');overlay.width=c.width;overlay.height=c.height;const oc=overlay.getContext('2d');
        const arrowHead=(target,tip,from,size)=>{const angle=Math.atan2(tip.y-from.y,tip.x-from.x),len=Math.max(12,size*3.2),spread=Math.PI/6;target.beginPath();target.moveTo(tip.x,tip.y);target.lineTo(tip.x-len*Math.cos(angle-spread),tip.y-len*Math.sin(angle-spread));target.moveTo(tip.x,tip.y);target.lineTo(tip.x-len*Math.cos(angle+spread),tip.y-len*Math.sin(angle+spread));target.stroke();};
        for(const op of composition?.operations||[]){
          const target=op.tool==='eraser'&&op.target==='photo'?ctx:oc;
          const pts=(op.points||[]).map(p=>({x:p.x*c.width,y:p.y*c.height}));
          if(pts.length<2)continue;
          target.save();target.lineCap='round';target.lineJoin='round';target.lineWidth=Math.max(1,(op.size||.008)*c.width);target.strokeStyle=op.color||'#d00000';target.globalCompositeOperation=op.tool==='eraser'?'destination-out':'source-over';target.beginPath();target.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)target.lineTo(pts[i].x,pts[i].y);target.stroke();if(op.tool==='pencil'&&op.mode&&op.mode!=='free'){arrowHead(target,pts.at(-1),pts.at(-2),target.lineWidth);if(op.mode==='double-arrow')arrowHead(target,pts[0],pts[1],target.lineWidth);}target.restore();
        }
        ctx.drawImage(overlay,0,0);
        for(const box of (Array.isArray(composition?.textBoxes)?composition.textBoxes:[])){
          if(!String(box.text||'').trim())continue;
          ctx.save();
          const x=(Number(box.x)||0)*c.width,y=(Number(box.y)||0)*c.height,bw=Math.max(40,(Number(box.w)||.25)*c.width),bh=Math.max(30,(Number(box.h)||.12)*c.height);
          ctx.translate(x+bw/2,y+bh/2);ctx.rotate((Number(box.rotation)||0)*Math.PI/180);ctx.translate(-bw/2,-bh/2);
          const fontSize=Number(box.fontRatio)>0?Number(box.fontRatio)*c.width:Math.max(16,(Number(box.size)||9)*3)*(c.width/1200);
          ctx.fillStyle=box.color||'#d00000';ctx.font=`${box.italic?'italic ':''}${box.bold?'700':'400'} ${fontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;ctx.textBaseline='top';const align=['left','center','right'].includes(box.align)?box.align:'left';ctx.textAlign=align;const textX=align==='left'?0:align==='center'?bw/2:bw;
          const lineHeight=fontSize*1.25,maxWidth=Math.max(fontSize*2,bw);
          drawWrappedCanvasText(ctx,box.text||'',{x:textX,y:0,maxWidth,maxHeight:bh,lineHeight});
          ctx.restore();
        }
        return c;
      }catch(err){console.warn('No se pudo componer la vista de imagen',err);return '';}
    };
    if(!src)return paintComposition(null);
    return await new Promise(resolve=>{
      const img=new Image();
      img.onload=()=>resolve(paintComposition(img));
      img.onerror=()=>resolve(paintComposition(null));
      img.src=src.startsWith('data:')?src:encodeURI(src);
    });
  }
  function showViewerImage(content,src,song){
    if(!src)return false;
    content.innerHTML='';content.classList.add('is-note-viewer');
    const img=new Image();img.alt=`Imagen de ${song.titulo}`;img.addEventListener('load',()=>installNoteGestures(img),{once:true});img.addEventListener('error',()=>{content.classList.remove('is-note-viewer');content.innerHTML='<div class="viewer-empty"><h3>No se pudo abrir la foto</h3><p>La imagen guardada no pudo cargarse.</p></div>';},{once:true});img.src=src;content.append(img);return true;
  }
  function showViewerCanvas(content,canvas,song){
    if(!(canvas instanceof HTMLCanvasElement))return false;
    content.innerHTML='';content.classList.add('is-note-viewer');
    canvas.classList.add('note-photo');
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',`Imagen de ${song.titulo}`);
    content.append(canvas);
    requestAnimationFrame(()=>installNoteGestures(canvas));
    return true;
  }
  async function showComposedViewerEdit(content,edit,song,owner,mode='image'){
    if(!edit||typeof edit!=='object')return false;
    if((Array.isArray(edit.operations)&&edit.operations.length)||Array.isArray(edit.textBoxes)||edit.originalSrc||edit.original){
      const canvas=await composeRemoteImageEdit(edit,song,owner,mode);
      if(canvas)return showViewerCanvas(content,canvas,song);
    }
    if(edit.composite)return showViewerImage(content,edit.composite,song);
    return false;
  }
  function openViewer(song,type,preferredEdit=null){
    const renderGeneration=++viewerRenderGeneration;
    activeViewerSongId=song.id;activeViewerType=type;
    const label=type==='notes'?'Imagen':type==='daniel-image'?'Imagen Daniel':type==='daniel'?'Daniel':'Letra';
    $('#viewerTitle').textContent=`${label} · ${song.titulo}`;
    const content=$('#viewerContent');content.innerHTML='';content.classList.remove('is-note-viewer');
    if(type==='notes'||type==='daniel-image'||type==='lyrics'||type==='daniel'){
      // 6.36.71.2 · Elena deja de usar el visor antiguo de texto. El botón
      // Letra abre el mismo visor vectorial que Imagen, sobre lienzo blanco
      // cuando no existe fotografía ni capas guardadas.
      const owner=(type==='daniel-image'||type==='daniel')?'daniel':'elena',viewerMode=(type==='lyrics'||type==='daniel')?'songbook':'image',raw=preferredEdit||song[visualField(owner,viewerMode)];
      let rendered=false;
      // 6.36.34 · Si no existe una foto, el visor muestra un lienzo blanco editable.
      // El mismo lienzo se usa como base al mantener pulsado “Editar imagen”.
      const renderBlankCanvas=async()=>{
        if(rendered)return;
        const blankCanvas=await composeRemoteImageEdit({originalSrc:'',operations:[],textBoxes:[]},song,owner,viewerMode);
        if(blankCanvas){rendered=showViewerCanvas(content,blankCanvas,song);return;}
        content.classList.remove('is-note-viewer');
        content.innerHTML='<div class="viewer-empty viewer-blank-canvas" aria-label="Lienzo blanco editable"></div>';
        rendered=true;
      };
      const renderFallback=()=>{
        if(rendered)return;
        const files=viewerMode==='songbook'?[]:imageCandidates(song,owner);
        if(!files.length){void renderBlankCanvas();return;}
        content.innerHTML='';content.classList.add('is-note-viewer');
        const img=new Image();img.alt=`Notas de ${song.titulo}`;let fileIndex=0;
        const tryNext=()=>{
          if(fileIndex>=files.length){content.innerHTML='';void renderBlankCanvas();return;}
          const src=files[fileIndex++];img.src=src.startsWith('data:')?src:encodeURI(src);
        };
        img.addEventListener('load',()=>{rendered=true;installNoteGestures(img);},{once:true});
        img.addEventListener('error',tryNext);
        content.append(img);tryNext();
      };
      content.innerHTML='<div class="viewer-empty"><p>Cargando imagen…</p></div>';
      // Mostrar inmediatamente la copia que ya está en memoria. La consulta
      // remota queda solo como actualización posterior y nunca debe dejar el visor
      // mostrando la versión anterior después de guardar.
      if(raw&&typeof raw==='object'){
        const immediate={...raw,originalSrc:raw.originalSrc||raw.original||'',operations:Array.isArray(raw.operations)?raw.operations:[],textBoxes:Array.isArray(raw.textBoxes)?raw.textBoxes:[]};
        void showComposedViewerEdit(content,immediate,song,owner,viewerMode).then(ok=>{if(renderGeneration!==viewerRenderGeneration)return;if(ok)rendered=true;});
      }
      loadRemoteImageEdit(song.id,owner,viewerMode).then(async remote=>{
        if(renderGeneration!==viewerRenderGeneration)return;
        const localUpdated=Number((raw&&typeof raw==='object'&&raw.updatedAt)||0);
        const remoteUpdated=Number(remote?.updatedAt||0);
        // No reemplazar una edición recién guardada por una respuesta remota vieja.
        if(remote&&remoteUpdated>=localUpdated){
          const ok=await showComposedViewerEdit(content,remote,song,owner,viewerMode);
          if(renderGeneration!==viewerRenderGeneration)return;
          if(ok){rendered=true;song[visualField(owner,viewerMode)]={original:viewerMode==='songbook'?'':(remote.originalSrc||remote.original||''),canvasWidth:remote.canvasWidth||1000,canvasHeight:remote.canvasHeight||1300,operations:Array.isArray(remote.operations)?remote.operations:[],textBoxes:Array.isArray(remote.textBoxes)?remote.textBoxes:[],updatedAt:remote.updatedAt||Date.now(),remote:true};return;}
        }
        if(renderGeneration===viewerRenderGeneration&&!rendered)renderFallback();
      }).catch(err=>{console.warn('No se pudo actualizar el visor desde imageEdits',err);if(renderGeneration===viewerRenderGeneration&&!rendered)renderFallback();});
    } else {
      const isDaniel=type==='daniel';
      const storedLyrics=state.lyrics[song.id]||{};
      const html=isDaniel ? (song.cancioneroDaniel || song.danielLyrics || song.letraDaniel || '') : (song.elenaLyrics || song.cancioneroElena || song.letraElena || storedLyrics.escenarioHtml || storedLyrics.publicaHtml || '');
      if(html){const page=document.createElement('article');page.className='live-songbook-page';page.innerHTML=html;content.append(page);}
      else content.innerHTML=`<div class="viewer-empty"><h3>Sin contenido disponible</h3><p>Esta canción todavía no tiene contenido en el Cancionero ${isDaniel?'Daniel':'Elena'}.</p></div>`;
    }
    $('#viewerDialog').showModal();
  }

  function askConfirm(title,text,onAccept,acceptLabel='Confirmar'){
    state.pendingConfirm=onAccept;$('#confirmTitle').textContent=title;$('#confirmText').textContent=text;$('#confirmAccept').textContent=acceptLabel;$('#confirmDialog').showModal();
  }
  $('#confirmAccept').addEventListener('click',()=>{const fn=state.pendingConfirm;state.pendingConfirm=null;$('#confirmDialog').close();fn?.();});
  $('#confirmCancel').addEventListener('click',()=>{$('#confirmDialog').close();state.pendingConfirm=null;});

  function dialogSnapshot(dialog){
    const fields=$$('input, select, textarea',dialog).map(el=>{
      if(el.type==='file') return `${el.id}:file:${el.files?.[0]?.name||''}`;
      if(el.type==='checkbox'||el.type==='radio') return `${el.id||el.name||el.value}:${el.checked}`;
      return `${el.id||el.name}:${el.value}`;
    });
    if(dialog.id==='newSongDialog') fields.push(`photo:${state.newSongElenaNotes?.dataUrl||''}`);
    if(dialog.id==='editSongDialog') fields.push(`photo:${state.editSongElenaNotes?.dataUrl||state.editSongElenaNotes?.src||''}`);
    if(dialog.id==='songbookEditorDialog'){ fields.push(`html:${$('#songbookEditor').innerHTML}`); fields.push(`drawing:${state.songbookDrawingData||''}`); }
    if(dialog.id==='imageEditorDialog') fields.push(`image-revision:${imageEditorChangeRevision}`);
    return JSON.stringify(fields);
  }
  function rememberDialogState(dialog){dialogBaselines.set(dialog,dialogSnapshot(dialog));}
  function dialogHasUnsavedChanges(dialog){
    if(!trackedDialogIds.has(dialog.id)) return false;
    if(dialog.id==='imageEditorDialog') return imageEditorChangeRevision!==imageEditorSavedRevision;
    return dialogBaselines.get(dialog)!==dialogSnapshot(dialog);
  }
  function closeDialogDirect(dialog){dialog.close();dialogBaselines.delete(dialog);}
  function requestDialogClose(dialog){
    if(!dialogHasUnsavedChanges(dialog)) return closeDialogDirect(dialog);
    askConfirm('Hay cambios sin guardar','¿Deseas salir sin guardar?',()=>closeDialogDirect(dialog),'Salir sin guardar');
  }
  $$('[data-dialog-close]').forEach(btn=>btn.addEventListener('click',()=>{
    const dialog=btn.closest('dialog');
    if(dialog.id==='confirmDialog'){dialog.close();state.pendingConfirm=null;return;}
    if(dialog.id==='viewerDialog'){closeDialogDirect(dialog);return;}
    requestDialogClose(dialog);
  }));
  $$('dialog').forEach(d=>{
    d.addEventListener('click',e=>{if(e.target===d)e.preventDefault();});
    d.addEventListener('cancel',e=>{e.preventDefault();if(trackedDialogIds.has(d.id))requestDialogClose(d);});
  });
  /* EGP GALERIA · CLOUDINARY · DRAG + PROGRESO */
  const EGP_GALLERY_CLOUD_NAME='wi4naurm';
  const EGP_GALLERY_UPLOAD_PRESET='egp_galeria';
  const EGP_GALLERY_ITEMS_KEY='egp-gallery-items-v1';
  const EGP_GALLERY_DELETE_PENDING_KEY='egp-gallery-delete-pending-v1';

  /* Límites actuales del plan Cloudinary Free */
  const EGP_GALLERY_MAX_IMAGE=10*1024*1024;
  const EGP_GALLERY_MAX_VIDEO=100*1024*1024;

  let egpGalleryUploading=false;
  let egpGalleryLastUrl='';
  let egpGalleryActiveTab='image';

  function egpGallerySize(bytes){
    if(bytes<1024*1024){
      return (bytes/1024).toFixed(1)+' KB';
    }
    return (bytes/(1024*1024)).toFixed(1)+' MB';
  }

  function egpGalleryStatus(text,error=false){
    const el=$('#galleryUploadStatus');
    if(!el)return;

    el.textContent=text;
    el.style.color=error?'#ff7b83':'';
  }

  function egpGalleryProgress(percent,show=true){
    const wrap=$('#galleryProgressWrap');
    const bar=$('#galleryUploadProgress');
    const text=$('#galleryProgressText');

    if(!wrap || !bar || !text)return;

    wrap.hidden=!show;

    const value=Math.max(0,Math.min(100,Math.round(percent)));

    bar.value=value;
    text.textContent=value+'%';
  }

  function egpGalleryBusy(value){
    egpGalleryUploading=value;

    const foto=$('#galleryUploadPhotoBtn');
    const video=$('#galleryUploadVideoBtn');
    const drop=$('#galleryDropZone');

    if(foto)foto.disabled=value;
    if(video)video.disabled=value;

    if(drop){
      drop.classList.toggle('is-busy',value);
    }
  }

  function egpGalleryType(file){
    const type=String(file?.type||'').toLowerCase();
    const name=String(file?.name||'').toLowerCase();

    if(
      type.startsWith('image/') ||
      /\.(jpg|jpeg|png|webp|gif|heic|heif|avif)$/i.test(name)
    ){
      return 'image';
    }

    if(
      type.startsWith('video/') ||
      /\.(mp4|mov|m4v|webm|avi|mpeg|mpg)$/i.test(name)
    ){
      return 'video';
    }

    return '';
  }

  function egpGalleryValidate(file){
    const type=egpGalleryType(file);

    if(!type){
      return 'Archivo no compatible: '+file.name;
    }

    if(type==='image' && file.size>EGP_GALLERY_MAX_IMAGE){
      return (
        file.name+' pesa '+egpGallerySize(file.size)+
        '. El máximo de imagen del plan actual es 10 MB.'
      );
    }

    if(type==='video' && file.size>EGP_GALLERY_MAX_VIDEO){
      return (
        file.name+' pesa '+egpGallerySize(file.size)+
        '. El plan gratuito de Cloudinary admite videos de hasta 100 MB.'
      );
    }

    return '';
  }

  function egpGalleryLoadItems(){
    try{
      const value=JSON.parse(
        localStorage.getItem(EGP_GALLERY_ITEMS_KEY)||'[]'
      );
      return Array.isArray(value)?value:[];
    }catch(_){
      return [];
    }
  }

  function egpGallerySaveItems(items){
    localStorage.setItem(
      EGP_GALLERY_ITEMS_KEY,
      JSON.stringify(items)
    );
  }

  function egpGalleryQueueDelete(item){
    try{
      const pending=JSON.parse(
        localStorage.getItem(
          EGP_GALLERY_DELETE_PENDING_KEY
        )||'[]'
      );

      pending.push({
        publicId:item.publicId||'',
        resourceType:item.type||'',
        url:item.url||'',
        deletedAt:Date.now()
      });

      localStorage.setItem(
        EGP_GALLERY_DELETE_PENDING_KEY,
        JSON.stringify(pending)
      );
    }catch(_){}
  }

  function egpGalleryThumb(url){
    if(!url)return '';

    return url.replace(
      '/upload/',
      '/upload/w_360,h_240,c_fill,q_auto,f_auto/'
    );
  }

  function egpGalleryVideoThumb(url){
    if(!url)return '';

    try{
      const u=new URL(url);

      /*
       * Fotograma al 10% del video.
       * JPG explícito para máxima compatibilidad del preview.
       */
      u.pathname=u.pathname.replace(
        '/video/upload/',
        '/video/upload/so_10p,w_480,h_320,c_fill,q_auto,f_jpg/'
      );

      /*
       * Conservamos el public ID y cambiamos únicamente
       * la extensión entregada a JPG.
       */
      u.pathname=u.pathname.replace(
        /\.[^/.]+$/i,
        '.jpg'
      );

      return u.toString();

    }catch(_){
      return url
        .replace(
          '/video/upload/',
          '/video/upload/so_10p,w_480,h_320,c_fill,q_auto,f_jpg/'
        )
        .replace(
          /\.[^/.]+$/i,
          '.jpg'
        );
    }
  }

  function egpGalleryRenderList(){
    const host=$('#galleryItems');
    const photoCount=$('#galleryPhotoCount');
    const videoCount=$('#galleryVideoCount');

    if(!host)return;

    const items=egpGalleryLoadItems();

    const photos=items.filter(item=>item.type==='image');
    const videos=items.filter(item=>item.type==='video');

    if(photoCount){
      photoCount.textContent=String(photos.length);
    }

    if(videoCount){
      videoCount.textContent=String(videos.length);
    }

    const visibles=
      egpGalleryActiveTab==='video'
        ? videos
        : photos;

    host.textContent='';

    if(!visibles.length){
      const empty=document.createElement('p');
      empty.className='module-note egp-gallery-empty';
      empty.textContent=
        egpGalleryActiveTab==='video'
          ? 'Todavía no hay videos.'
          : 'Todavía no hay fotos.';

      host.appendChild(empty);
      return;
    }

    [...visibles].reverse().forEach(item=>{
      const card=document.createElement('article');
      card.className='egp-gallery-item';
      card.dataset.galleryId=item.id;
      card.dataset.galleryType=item.type;

      const media=document.createElement('div');
      media.className='egp-gallery-item-media';

      if(item.type==='image'){
        const img=document.createElement('img');
        img.src=egpGalleryThumb(item.url);
        img.alt=item.name||'Foto';
        img.loading='lazy';

        const rotation=Number(item.rotation||0);

        img.style.transform=`rotate(${rotation}deg)`;

        if(rotation===90 || rotation===270){
          img.classList.add('is-rotated-sideways');
        }

        media.appendChild(img);
      }else{
        const wrap=document.createElement('div');
        wrap.className='egp-gallery-video-preview';

        const img=document.createElement('img');
        img.src=egpGalleryVideoThumb(item.url);
        img.alt=item.name||'Video';
        img.loading='lazy';

        const rotation=Number(item.rotation||0);

        img.style.transform=`rotate(${rotation}deg)`;

        if(rotation===90 || rotation===270){
          img.classList.add('is-rotated-sideways');
        }

        const play=document.createElement('span');
        play.className='egp-gallery-video-play';
        play.textContent='▶';

        img.addEventListener('error',()=>{
          img.hidden=true;
          play.classList.add('is-fallback');
          play.textContent='▶ VIDEO';
        });

        wrap.append(img,play);
        media.appendChild(wrap);
      }

      const info=document.createElement('div');
      info.className='egp-gallery-item-info';

      const name=document.createElement('strong');
      name.textContent=item.name||(
        item.type==='video'?'Video':'Foto'
      );

      const meta=document.createElement('span');

      const fecha=item.createdAt
        ? new Date(item.createdAt).toLocaleString('es-EC')
        : '';

      meta.textContent=[
        item.type==='video'?'VIDEO':'FOTO',
        item.bytes?egpGallerySize(item.bytes):'',
        `GIRO ${Number(item.rotation||0)}°`,
        fecha
      ].filter(Boolean).join(' · ');

      info.append(name,meta);

      const actions=document.createElement('div');
      actions.className='egp-gallery-item-actions';

      const ver=document.createElement('button');
      ver.type='button';
      ver.className='secondary-btn';
      ver.dataset.galleryAction='view';
      ver.textContent='VER';

      const girar=document.createElement('button');
      girar.type='button';
      girar.className='secondary-btn egp-gallery-rotate-btn';
      girar.dataset.galleryAction='rotate';
      girar.textContent='⟳';

      const borrar=document.createElement('button');
      borrar.type='button';
      borrar.className='secondary-btn egp-gallery-delete-btn';
      borrar.dataset.galleryAction='delete';
      borrar.textContent='BORRAR';

      actions.append(ver,girar,borrar);

      card.append(media,info,actions);
      host.appendChild(card);
    });
  }

  function egpGalleryRememberLast(data,file){
    egpGalleryLastUrl=data.secure_url||'';

    const item={
      id:
        String(Date.now())+'-'+
        Math.random().toString(36).slice(2,9),

      url:data.secure_url||'',
      publicId:data.public_id||'',
      type:data.resource_type||egpGalleryType(file)||'',
      format:data.format||'',
      name:file?.name||'',
      bytes:Number(data.bytes||file?.size||0),
      width:Number(data.width||0),
      height:Number(data.height||0),
      duration:Number(data.duration||0),
      rotation:0,
      createdAt:Date.now()
    };

    try{
      localStorage.setItem(
        'egp-gallery-last-upload-v1',
        JSON.stringify(item)
      );

      const items=egpGalleryLoadItems();
      items.push(item);
      egpGallerySaveItems(items);

    }catch(_){}

    const btn=$('#galleryOpenLastBtn');

    if(btn && egpGalleryLastUrl){
      btn.hidden=false;
    }

    egpGalleryRenderList();
  }

  function egpGalleryMigrateLast(){
    try{
      const items=egpGalleryLoadItems();

      if(items.length)return;

      const last=JSON.parse(
        localStorage.getItem(
          'egp-gallery-last-upload-v1'
        )||'null'
      );

      if(!last?.url)return;

      const item={
        id:last.id||('anterior-'+Date.now()),
        url:last.url,
        publicId:last.publicId||'',
        type:last.type||'',
        format:last.format||'',
        name:last.name||'Archivo anterior',
        bytes:Number(last.bytes||0),
        rotation:Number(last.rotation||0),
        createdAt:Number(last.createdAt||Date.now())
      };

      egpGallerySaveItems([item]);

    }catch(_){}
  }

  function egpGalleryFormatTime(seconds){
    if(!Number.isFinite(seconds) || seconds<0)return '0:00';

    const total=Math.floor(seconds);
    const mins=Math.floor(total/60);
    const secs=String(total%60).padStart(2,'0');

    return `${mins}:${secs}`;
  }

  function egpGalleryFitViewerMedia(media,rotation){
    const stage=$('#galleryViewerStage');

    if(!stage || !media)return;

    const isVideo=media.tagName==='VIDEO';

    const sourceW=isVideo
      ? media.videoWidth
      : media.naturalWidth;

    const sourceH=isVideo
      ? media.videoHeight
      : media.naturalHeight;

    if(!sourceW || !sourceH)return;

    const stageW=Math.max(1,stage.clientWidth-20);
    const stageH=Math.max(1,stage.clientHeight-20);

    const sideways=rotation===90 || rotation===270;

    const visualW=sideways ? sourceH : sourceW;
    const visualH=sideways ? sourceW : sourceH;

    const scale=Math.min(
      stageW/visualW,
      stageH/visualH,
      1
    );

    media.style.width=sourceW+'px';
    media.style.height=sourceH+'px';
    media.style.maxWidth='none';
    media.style.maxHeight='none';

    media.style.transform=
      `translate(-50%,-50%) rotate(${rotation}deg) scale(${scale})`;
  }

  function egpGallerySyncVideoControls(){
    const video=$('#galleryViewerVideo');
    const play=$('#galleryVideoPlayBtn');
    const progress=$('#galleryVideoProgress');
    const current=$('#galleryVideoCurrent');
    const duration=$('#galleryVideoDuration');
    const mute=$('#galleryVideoMuteBtn');

    if(!video)return;

    if(play){
      play.textContent=video.paused?'▶':'❚❚';
    }

    if(current){
      current.textContent=
        egpGalleryFormatTime(video.currentTime);
    }

    if(duration){
      duration.textContent=
        egpGalleryFormatTime(video.duration);
    }

    if(progress){
      progress.value=
        Number.isFinite(video.duration) && video.duration>0
          ? Math.round((video.currentTime/video.duration)*1000)
          : 0;
    }

    if(mute){
      mute.textContent=
        (video.muted || video.volume===0)
          ? '🔇'
          : '🔊';
    }
  }

  function egpGalleryToggleVideo(){
    const video=$('#galleryViewerVideo');

    if(!video || video.hidden)return;

    if(video.paused){
      video.play().catch(()=>{});
    }else{
      video.pause();
    }
  }

  function egpGalleryViewItem(item){
    if(!item?.url)return;

    const dialog=$('#galleryViewerDialog');
    const img=$('#galleryViewerImage');
    const video=$('#galleryViewerVideo');
    const controls=$('#galleryVideoControls');
    const label=$('#galleryViewerRotation');

    if(!dialog || !img || !video)return;

    const rotation=Number(item.rotation||0);

    img.hidden=true;
    video.hidden=true;

    if(controls){
      controls.hidden=true;
    }

    img.onload=null;
    video.onloadedmetadata=null;

    img.removeAttribute('src');

    video.pause();
    video.removeAttribute('src');
    video.load();

    if(label){
      label.textContent=`Orientación ${rotation}°`;
    }

    if(!dialog.open){
      dialog.showModal();
    }

    if(item.type==='video'){
      video.dataset.rotation=String(rotation);

      video.onloadedmetadata=()=>{
        egpGalleryFitViewerMedia(video,rotation);
        egpGallerySyncVideoControls();
      };

      video.src=item.url;
      video.hidden=false;

      if(controls){
        controls.hidden=false;
      }

      video.load();

      requestAnimationFrame(()=>{
        egpGalleryFitViewerMedia(video,rotation);
      });

    }else{
      img.dataset.rotation=String(rotation);

      img.onload=()=>{
        egpGalleryFitViewerMedia(img,rotation);
      };

      img.src=item.url;
      img.hidden=false;

      requestAnimationFrame(()=>{
        egpGalleryFitViewerMedia(img,rotation);
      });
    }
  }

  function egpGalleryRotateItem(id){
    const items=egpGalleryLoadItems();
    const index=items.findIndex(x=>x.id===id);

    if(index<0)return;

    const actual=Number(items[index].rotation||0);

    items[index].rotation=(actual+90)%360;

    egpGallerySaveItems(items);
    egpGalleryRenderList();

    egpGalleryStatus(
      `Orientación guardada · ${items[index].rotation}°`
    );
  }

  async function egpGalleryDeleteItem(id){
    const items=egpGalleryLoadItems();
    const item=items.find(x=>x.id===id);

    if(!item)return;

    const ok=window.confirm(
      '¿Borrar este archivo de la galería?'
    );

    if(!ok)return;

    const nuevos=items.filter(x=>x.id!==id);

    egpGallerySaveItems(nuevos);
    egpGalleryQueueDelete(item);
    egpGalleryRenderList();

    egpGalleryStatus(
      'Archivo quitado de la galería.'
    );
  }

  function egpGalleryUploadXHR(file,onProgress){
    return new Promise((resolve,reject)=>{
      const form=new FormData();

      form.append('file',file);
      form.append(
        'upload_preset',
        EGP_GALLERY_UPLOAD_PRESET
      );

      const xhr=new XMLHttpRequest();

      xhr.open(
        'POST',
        `https://api.cloudinary.com/v1_1/${EGP_GALLERY_CLOUD_NAME}/auto/upload`,
        true
      );

      xhr.upload.addEventListener('progress',event=>{
        if(
          event.lengthComputable &&
          typeof onProgress==='function'
        ){
          onProgress(event.loaded,event.total);
        }
      });

      xhr.addEventListener('load',()=>{
        let data={};

        try{
          data=JSON.parse(xhr.responseText||'{}');
        }catch(_){}

        if(
          xhr.status>=200 &&
          xhr.status<300 &&
          data.secure_url
        ){
          resolve(data);
          return;
        }

        reject(
          new Error(
            data?.error?.message ||
            `Cloudinary respondió HTTP ${xhr.status}`
          )
        );
      });

      xhr.addEventListener('error',()=>{
        reject(
          new Error('Error de red durante la subida')
        );
      });

      xhr.addEventListener('abort',()=>{
        reject(
          new Error('Subida cancelada')
        );
      });

      xhr.send(form);
    });
  }

  async function egpGalleryUploadFiles(fileList){
    if(egpGalleryUploading)return;

    const files=[...fileList];

    if(!files.length)return;

    egpGalleryBusy(true);
    egpGalleryProgress(0,true);

    let correctos=0;
    let rechazados=0;

    try{
      for(let i=0;i<files.length;i++){
        const file=files[i];
        const error=egpGalleryValidate(file);

        if(error){
          rechazados++;

          egpGalleryStatus(
            error,
            true
          );

          if(files.length===1){
            egpGalleryProgress(0,false);
            return;
          }

          continue;
        }

        egpGalleryStatus(
          `Subiendo ${i+1} de ${files.length} · ${file.name}`
        );

        const data=await egpGalleryUploadXHR(
          file,
          (loaded,total)=>{
            const archivoPct=total
              ? loaded/total
              : 0;

            const totalPct=
              ((i+archivoPct)/files.length)*100;

            egpGalleryProgress(totalPct,true);
          }
        );

        egpGalleryRememberLast(data,file);
        correctos++;

        egpGalleryProgress(
          ((i+1)/files.length)*100,
          true
        );
      }

      if(correctos && !rechazados){
        egpGalleryStatus(
          correctos===1
            ? 'Guardado exitosamente'
            : `Guardado exitosamente · ${correctos} archivos`
        );
      }else if(correctos && rechazados){
        egpGalleryStatus(
          `Guardados ${correctos} · No admitidos ${rechazados}`,
          true
        );
      }else if(rechazados){
        egpGalleryStatus(
          `${rechazados} archivo(s) no pudieron subirse.`,
          true
        );
      }

    }catch(err){
      console.error(
        'EGP Galería · error:',
        err
      );

      egpGalleryStatus(
        'No se pudo subir: '+
        (err?.message||'Error desconocido'),
        true
      );

    }finally{
      egpGalleryBusy(false);
    }
  }

  $$('.egp-gallery-tabs [data-gallery-tab]')
    .forEach(btn=>btn.addEventListener('click',()=>{
      egpGalleryActiveTab=btn.dataset.galleryTab||'image';

      $$('.egp-gallery-tabs [data-gallery-tab]')
        .forEach(tab=>{
          tab.classList.toggle(
            'is-active',
            tab===btn
          );
        });

      egpGalleryRenderList();
    }));

  function openGallery(){
    egpGalleryMigrateLast();

    try{
      const last=JSON.parse(
        localStorage.getItem(
          'egp-gallery-last-upload-v1'
        )||'null'
      );

      if(last?.url){
        egpGalleryLastUrl=last.url;
        $('#galleryOpenLastBtn').hidden=false;
      }
    }catch(_){}

    egpGalleryRenderList();
    egpGalleryProgress(0,false);
    $('#galleryDialog').showModal();
  }

  $('#galleryItems')?.addEventListener('click',async e=>{
    const btn=e.target.closest(
      '[data-gallery-action]'
    );

    if(!btn)return;

    const card=btn.closest(
      '[data-gallery-id]'
    );

    const id=card?.dataset.galleryId;

    if(!id)return;

    const item=egpGalleryLoadItems()
      .find(x=>x.id===id);

    if(!item)return;

    if(btn.dataset.galleryAction==='view'){
      egpGalleryViewItem(item);
      return;
    }

    if(btn.dataset.galleryAction==='rotate'){
      egpGalleryRotateItem(id);
      return;
    }

    if(btn.dataset.galleryAction==='delete'){
      await egpGalleryDeleteItem(id);
    }
  });

  $('#galleryUploadPhotoBtn')
    ?.addEventListener('click',()=>{
      if(!egpGalleryUploading){
        $('#galleryPhotoInput')?.click();
      }
    });

  $('#galleryUploadVideoBtn')
    ?.addEventListener('click',()=>{
      if(!egpGalleryUploading){
        $('#galleryVideoInput')?.click();
      }
    });

  $('#galleryPhotoInput')
    ?.addEventListener('change',async e=>{
      const files=[...(e.target.files||[])];
      e.target.value='';

      if(files.length){
        await egpGalleryUploadFiles(files);
      }
    });

  $('#galleryVideoInput')
    ?.addEventListener('change',async e=>{
      const files=[...(e.target.files||[])];
      e.target.value='';

      if(files.length){
        await egpGalleryUploadFiles(files);
      }
    });

  const egpGalleryDrop=$('#galleryDropZone');

  egpGalleryDrop?.addEventListener('dragenter',e=>{
    e.preventDefault();

    if(!egpGalleryUploading){
      egpGalleryDrop.classList.add('is-dragover');
    }
  });

  egpGalleryDrop?.addEventListener('dragover',e=>{
    e.preventDefault();

    if(e.dataTransfer){
      e.dataTransfer.dropEffect='copy';
    }

    if(!egpGalleryUploading){
      egpGalleryDrop.classList.add('is-dragover');
    }
  });

  egpGalleryDrop?.addEventListener('dragleave',e=>{
    e.preventDefault();
    egpGalleryDrop.classList.remove('is-dragover');
  });

  egpGalleryDrop?.addEventListener('drop',async e=>{
    e.preventDefault();

    egpGalleryDrop.classList.remove('is-dragover');

    if(egpGalleryUploading)return;

    const files=[...(e.dataTransfer?.files||[])];

    if(files.length){
      await egpGalleryUploadFiles(files);
    }
  });

  egpGalleryDrop?.addEventListener('click',()=>{
    if(!egpGalleryUploading){
      $('#galleryPhotoInput')?.click();
    }
  });

  egpGalleryDrop?.addEventListener('keydown',e=>{
    if(
      !egpGalleryUploading &&
      (e.key==='Enter' || e.key===' ')
    ){
      e.preventDefault();
      $('#galleryPhotoInput')?.click();
    }
  });

  $('#galleryVideoPlayBtn')?.addEventListener('click',()=>{
    egpGalleryToggleVideo();
  });

  $('#galleryViewerVideo')?.addEventListener('click',()=>{
    egpGalleryToggleVideo();
  });

  $('#galleryViewerVideo')?.addEventListener('play',()=>{
    egpGallerySyncVideoControls();
  });

  $('#galleryViewerVideo')?.addEventListener('pause',()=>{
    egpGallerySyncVideoControls();
  });

  $('#galleryViewerVideo')?.addEventListener('timeupdate',()=>{
    egpGallerySyncVideoControls();
  });

  $('#galleryViewerVideo')?.addEventListener('durationchange',()=>{
    egpGallerySyncVideoControls();
  });

  $('#galleryViewerVideo')?.addEventListener('ended',()=>{
    egpGallerySyncVideoControls();
  });

  $('#galleryVideoProgress')?.addEventListener('input',e=>{
    const video=$('#galleryViewerVideo');

    if(
      !video ||
      !Number.isFinite(video.duration) ||
      video.duration<=0
    )return;

    video.currentTime=
      (Number(e.target.value)/1000)*video.duration;

    egpGallerySyncVideoControls();
  });

  $('#galleryVideoMuteBtn')?.addEventListener('click',()=>{
    const video=$('#galleryViewerVideo');

    if(!video)return;

    video.muted=!video.muted;
    egpGallerySyncVideoControls();
  });

  $('#galleryVideoFullscreenBtn')?.addEventListener('click',async()=>{
    const card=$('#galleryViewerCard');

    if(!card)return;

    try{
      if(document.fullscreenElement){
        await document.exitFullscreen();
      }else if(card.requestFullscreen){
        await card.requestFullscreen();
      }
    }catch(_){}
  });

  window.addEventListener('resize',()=>{
    const dialog=$('#galleryViewerDialog');

    if(!dialog?.open)return;

    const video=$('#galleryViewerVideo');
    const img=$('#galleryViewerImage');

    if(video && !video.hidden){
      egpGalleryFitViewerMedia(
        video,
        Number(video.dataset.rotation||0)
      );
    }

    if(img && !img.hidden){
      egpGalleryFitViewerMedia(
        img,
        Number(img.dataset.rotation||0)
      );
    }
  });

  $('#galleryViewerCloseBtn')?.addEventListener('click',()=>{
    const dialog=$('#galleryViewerDialog');
    const video=$('#galleryViewerVideo');

    if(video){
      video.pause();
    }

    if(dialog?.open){
      dialog.close();
    }
  });

  $('#galleryOpenLastBtn')
    ?.addEventListener('click',()=>{
      if(egpGalleryLastUrl){
        window.open(
          egpGalleryLastUrl,
          '_blank',
          'noopener'
        );
      }
    });


  $$('.menu-options button').forEach(btn=>btn.addEventListener('click',()=>{
    // EGP_PANEL_MENU_RESPONSIVE_V1:
    // El menú queda abierto detrás del módulo. Al cerrar el módulo,
    // se vuelve al menú en vez de expulsar al usuario a Configuración.
    if(btn.dataset.module==='new-song') return openNewSong();
    if(btn.dataset.module==='repertoires') return openRepertoires();
    if(btn.dataset.module==='edit-songs') return openEditSongs();
    if(btn.dataset.module==='songbook-elena') return openSongbookList('elena');
    if(btn.dataset.module==='songbook-daniel') return openSongbookList('daniel');
    if(btn.dataset.module==='export-contacts') return openExportContacts();
    if(btn.dataset.module==='upload-photos') return openPhotoManager();
    if(btn.dataset.module==='gallery') return openGallery();
    if(btn.id==='openAuxMonitorsBtn') return;
    if(btn.dataset.module==='security') return openSecurityAuth();
    $('#noticeTitle').textContent=btn.dataset.placeholder;
    $('#noticeDialog').showModal();
  }));
  $('#openMenuBtn').addEventListener('click',()=>{
    $('#toolsMenu').showModal();
    $('#openMenuBtn').setAttribute('aria-expanded','true');
  });
  $('#closeMenuBtn').addEventListener('click',()=>{
    $('#toolsMenu').close();
    $('#openMenuBtn').setAttribute('aria-expanded','false');
  });
  $('#toolsMenu').addEventListener('close',()=>{
    $('#openMenuBtn').setAttribute('aria-expanded','false');
  });


  const defaultGenres=['Blues','Jazz','Rock','Pop','Reggae','Soul','Latino','Balada'];
  function allRepertoires(){
    const map=new Map([['todas','Todas las canciones']]);
    state.customRepertoires.forEach(r=>map.set(r.id,r.name));
    state.songs.forEach(song=>(song.listas||[]).forEach(id=>{if(!map.has(id))map.set(id,titleFromId(id));}));
    return [...map].map(([id,name])=>({id,name})).sort((a,b)=>{
      if(a.id==='todas') return 1;
      if(b.id==='todas') return -1;
      return a.name.localeCompare(b.name,'es');
    });
  }
  function openNewSong(){
    $('#newSongForm').reset();
    clearElenaNotesSelection();
    $('#newSongGenres').innerHTML=defaultGenres.map(g=>`<label class="check-item"><input type="checkbox" value="${esc(g)}">${esc(g)}</label>`).join('');
    $('#newSongRepertoires').innerHTML=allRepertoires().map(r=>`<label class="check-item"><input type="checkbox" value="${esc(r.id)}" ${r.id==='todas'?'checked disabled':''}>${esc(r.name)}</label>`).join('');
    $('#newSongDialog').showModal();
    rememberDialogState($('#newSongDialog'));
  }
  const elenaNotesInput=$('#newSongElenaNotes');
  $('#chooseElenaNotesBtn').addEventListener('click',()=>elenaNotesInput.click());
  $('#removeElenaNotesBtn').addEventListener('click',clearElenaNotesSelection);
  elenaNotesInput.addEventListener('change',async()=>{
    const file=elenaNotesInput.files?.[0];
    if(!file) return clearElenaNotesSelection();
    if(!isPhotoFile(file)){clearElenaNotesSelection();return toast('Selecciona un archivo de imagen');}
    $('#elenaNotesFileName').textContent=file.name;
    try{
      const dataUrl=await normalizePhoto(file);
      state.newSongElenaNotes={name:file.name,type:file.type||'image/*',dataUrl};
      $('#elenaNotesPreviewImage').src=dataUrl;
      $('#elenaNotesPreview').hidden=false;
      $('#removeElenaNotesBtn').hidden=false;
    }catch(err){
      console.error(err);clearElenaNotesSelection();toast('No se pudo leer la imagen');
    }
  });
  function isPhotoFile(file){
    return file.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif|avif|gif|bmp|tiff?)$/i.test(file.name);
  }
  function clearElenaNotesSelection(){
    state.newSongElenaNotes=null;
    if(elenaNotesInput) elenaNotesInput.value='';
    $('#elenaNotesFileName').textContent='Ninguna foto seleccionada';
    $('#elenaNotesPreview').hidden=true;
    $('#elenaNotesPreviewImage').removeAttribute('src');
    $('#removeElenaNotesBtn').hidden=true;
  }
  function readAsDataURL(file){
    return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});
  }
  async function normalizePhoto(file){
    const original=await readAsDataURL(file);
    return new Promise(resolve=>{
      const img=new Image();
      img.onload=()=>{
        const max=1800,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
        const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
        const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
        try{resolve(canvas.toDataURL('image/jpeg',.86));}catch(_){resolve(original);}
      };
      img.onerror=()=>resolve(original);
      img.src=original;
    });
  }

  $$('.lyric-input').forEach(field=>field.addEventListener('paste',e=>{
    e.preventDefault();
    const text=(e.clipboardData||window.clipboardData).getData('text/plain').replace(/\r\n?/g,'\n');
    const start=field.selectionStart,end=field.selectionEnd;
    field.setRangeText(text,start,end,'end');
    field.dispatchEvent(new Event('input',{bubbles:true}));
  }));

  $('#newSongForm').addEventListener('submit',e=>{
    e.preventDefault();
    const title=$('#newSongTitle').value.trim(),artist=$('#newSongArtist').value.trim();
    if(!title||!artist)return toast('Completa título y artista');
    const duplicate=state.songs.some(s=>norm(s.titulo)===norm(title)&&norm(s.artista)===norm(artist));
    if(duplicate)return toast('Esta canción ya existe');
    const genres=$$('#newSongGenres input:checked').map(x=>x.value);
    const lists=['todas',...$$('#newSongRepertoires input:checked:not([value="todas"])').map(x=>x.value)];
    const song={
      id:`custom-${Date.now()}`,
      titulo:title,
      artista:artist,
      idioma:$('#newSongLanguage').value,
      generos:genres,
      listas:[...new Set(lists)],
      letraPublica:$('#newSongPublicLyrics').value.trim(),
      cancioneroElena:$('#newSongElenaLyrics').value.trim(),
      notasElena:state.newSongElenaNotes,
      cancioneroDaniel:$('#newSongDanielLyrics').value.trim(),notasDaniel:state.newSongDanielNotes
    };
    askConfirm('Guardar nueva canción',`Se añadirá “${title}” a la base de canciones.`,async()=>{
      song._sourceIndex=Math.max(-1,...state.songs.map(x=>Number(x._sourceIndex)||0))+1;state.customSongs.push(song);state.songs.push(song);sortMasterSongs();state.customSongs.sort((a,b)=>a.numero-b.numero);try{saveLibraryState();}catch(err){state.customSongs=state.customSongs.filter(s=>s.id!==song.id);state.songs=state.songs.filter(s=>s.id!==song.id);sortMasterSongs();return toast('La foto es demasiado pesada para guardarla. Prueba una imagen más pequeña.');}
      try{await syncElenaSongTextToImageEdit(song,'');}catch(err){console.error(err);toast('Canción guardada; la caja de Elena quedó pendiente');}
      try{await syncDanielSongTextToImageEdit(song,'');}catch(err){console.error(err);toast('Canción guardada; la caja de Daniel quedó pendiente');}
      buildRepertoires();dialogBaselines.delete($('#newSongDialog'));$('#newSongDialog').close();clearElenaNotesSelection();toast('Guardado exitosamente');
      if(state.config)filterSongs();
    },'Guardar');
  });
  function openEditSongs(){
    $('#editSongsSearch').value='';
    renderEditSongsList();
    $('#editSongsDialog').showModal();
  }
  $('#editSongsSearch').addEventListener('input',renderEditSongsList);
  function renderEditSongsList(){
    const q=norm($('#editSongsSearch').value), list=$('#editSongsList');
    const songs=state.songs.filter(song=>!q||norm(song.titulo).includes(q)||norm(song.artista).includes(q));
    $('#editSongsCount').textContent=`${songs.length} canciones`;
    list.innerHTML='';
    songs.forEach(song=>{
      const row=document.createElement('div');row.className='edit-song-row';
      row.innerHTML=`<span class="edit-song-number">${String(song.numero||'').padStart(2,'0')}</span><div><strong>${esc(song.titulo)}</strong><small>${esc(song.artista||'Artista no indicado')}</small></div><button type="button" class="secondary-btn">Editar</button>`;
      row.querySelector('button').addEventListener('click',()=>openEditSong(song.id));
      list.append(row);
    });
    if(!songs.length) list.innerHTML='<div class="viewer-empty"><h3>No se encontraron canciones</h3></div>';
  }
  function openEditSong(id){
    const song=state.songs.find(s=>s.id===id);if(!song)return;
    $('#editSongId').value=id;$('#editSongTitle').value=song.titulo||'';$('#editSongArtist').value=song.artista||'';
    $('#editSongLanguage').value=song.idioma||'Español';
    const songGenres=Array.isArray(song.generos)?song.generos:[];
    const genres=[...new Set([...defaultGenres,...songGenres])];
    const selectedGenres=new Set(songGenres.map(norm));
    $('#editSongGenres').innerHTML=genres.map(g=>`<label class="check-item"><input type="checkbox" value="${esc(g)}" ${selectedGenres.has(norm(g))?'checked':''}>${esc(g)}</label>`).join('');
    const rawLists=Array.isArray(song.listas)?song.listas:[];
    const selectedLists=new Set(rawLists.map(norm));
    $('#editSongRepertoires').innerHTML=allRepertoires().map(r=>{
      const assigned=r.id==='todas'||selectedLists.has(norm(r.id))||selectedLists.has(norm(r.name));
      return `<label class="check-item"><input type="checkbox" value="${esc(r.id)}" ${assigned?'checked':''} ${r.id==='todas'?'disabled':''}>${esc(r.name)}</label>`;
    }).join('');
    $('#editSongPublicLyrics').value=song.letraPublica||'';$('#editSongElenaLyrics').value=song.cancioneroElena||'';$('#editSongDanielLyrics').value=song.cancioneroDaniel||'';state.editSongDanielNotes=song.notasDaniel||null;
    state.editSongElenaNotes=song.notasElena ? structuredClone(song.notasElena) : null;
    refreshEditNotesPreview(song);
    $('#editSongDialog').showModal();rememberDialogState($('#editSongDialog'));
  }
  const editNotesInput=$('#editSongElenaNotes');
  $('#chooseEditElenaNotesBtn').addEventListener('click',()=>editNotesInput.click());
  $('#removeEditElenaNotesBtn').addEventListener('click',()=>{state.editSongElenaNotes=null;editNotesInput.value='';refreshEditNotesPreview();});
  editNotesInput.addEventListener('change',async()=>{
    const file=editNotesInput.files?.[0];if(!file)return;
    if(!isPhotoFile(file)){editNotesInput.value='';return toast('Selecciona un archivo de imagen');}
    try{state.editSongElenaNotes={name:file.name,type:file.type||'image/*',dataUrl:await normalizePhoto(file)};refreshEditNotesPreview();}
    catch(err){console.error(err);toast('No se pudo leer la imagen');}
  });
  function refreshEditNotesPreview(song){
    const note=state.editSongElenaNotes;let src=note?.dataUrl||note?.src||'';
    if(!src && song){const key=slug(song.titulo);let file=state.notes[key];if(Array.isArray(file))file=file[0];if(file)src=`assets/anotaciones/${file}`;}
    $('#editElenaNotesFileName').textContent=note?.name|| (src?'Imagen actual':'Sin imagen');
    $('#removeEditElenaNotesBtn').hidden=!src;
    $('#editElenaNotesPreview').hidden=!src;
    if(src)$('#editElenaNotesPreviewImage').src=src;else $('#editElenaNotesPreviewImage').removeAttribute('src');
  }
  $('#editSongForm').addEventListener('submit',e=>{
    e.preventDefault();const id=$('#editSongId').value,song=state.songs.find(s=>s.id===id);if(!song)return;
    const title=$('#editSongTitle').value.trim(),artist=$('#editSongArtist').value.trim();if(!title||!artist)return toast('Completa título y artista');
    const duplicate=state.songs.some(s=>s.id!==id&&norm(s.titulo)===norm(title)&&norm(s.artista)===norm(artist));if(duplicate)return toast('Esta canción ya existe');
    const updated={...song,titulo:title,artista:artist,idioma:$('#editSongLanguage').value,generos:$$('#editSongGenres input:checked').map(x=>x.value),listas:[...new Set(['todas',...$$('#editSongRepertoires input:checked:not([value="todas"])').map(x=>x.value)])],letraPublica:$('#editSongPublicLyrics').value.trim(),cancioneroElena:$('#editSongElenaLyrics').value.trim(),notasElena:state.editSongElenaNotes,cancioneroDaniel:$('#editSongDanielLyrics').value.trim(),notasDaniel:state.editSongDanielNotes};
    const previousElenaText=String(song.cancioneroElena||'');
    const previousDanielText=String(song.cancioneroDaniel||'');
    askConfirm('Guardar cambios',`Se actualizará “${title}”.`,async()=>{
      const index=state.songs.findIndex(s=>s.id===id);state.songs[index]=updated;
      const customIndex=state.customSongs.findIndex(s=>s.id===id);
      if(customIndex>=0)state.customSongs[customIndex]=updated;else state.songEdits[id]={...updated};
      sortMasterSongs();
      try{saveLibraryState();}catch(err){return toast('La imagen es demasiado pesada para guardarla. Prueba una imagen más pequeña.');}
      try{await syncElenaSongTextToImageEdit(updated,previousElenaText);}catch(err){console.error(err);toast('Canción guardada; la caja de Elena quedó pendiente');}
      try{await syncDanielSongTextToImageEdit(updated,previousDanielText);}catch(err){console.error(err);toast('Canción guardada; la caja de Daniel quedó pendiente');}
      buildRepertoires();dialogBaselines.delete($('#editSongDialog'));$('#editSongDialog').close();renderEditSongsList();if(state.config)filterSongs();toast('Guardado exitosamente');
    },'Guardar');
  });


  let activeSongbookOwner='elena';
  let activeSongbookSongId=null;
  state.songbookDrawingData='';
  let songbookDrawingEnabled=false;
  let drawingCtx=null, drawingSnapshot=null, drawingActive=false, drawingPath=[];
  let editorUndoStack=[], editorRedoStack=[], wordHistoryTimer=null, restoringEditorHistory=false;
  let savedEditorRange=null, currentTextColor='#d00000', currentFontSize='30', currentBold=true, currentItalic=false, currentDrawColor='#d00000';
  let drawHoldTimer=null, drawHoldTriggered=false;

  function songbookField(owner){ return owner==='elena'?'cancioneroElena':'cancioneroDaniel'; }
  function songbookDrawingField(owner){ return owner==='elena'?'cancioneroElenaDibujo':'cancioneroDanielDibujo'; }
  function ownerLabel(owner){ return owner==='elena'?'Elena':'Daniel'; }

  function openSongbookList(owner){
    activeSongbookOwner=owner;$('#songbookListTitle').textContent=`Cancionero ${ownerLabel(owner)}`;$('#songbookSearch').value='';renderSongbookList();$('#songbookListDialog').showModal();
  }
  function renderSongbookList(){
    const q=norm($('#songbookSearch').value),field=songbookField(activeSongbookOwner),songs=state.songs.filter(song=>!q||norm(song.titulo).includes(q)||norm(song.artista).includes(q));
    $('#songbookCount').textContent=`${songs.length} canciones`;const list=$('#songbookSongsList');list.innerHTML='';
    songs.forEach(song=>{const row=document.createElement('div');row.className='edit-song-row';const hasText=Boolean(String(song[field]||'').trim());const hasImage=Boolean(imagePayload(song,activeSongbookOwner));row.innerHTML=`<span class="edit-song-number">${String(song.numero||'').padStart(2,'0')}</span><div><strong>${esc(song.titulo)}</strong><small>${esc(song.artista||'Artista no indicado')} · ${hasText?'Con texto':'Sin texto'} · ${hasImage?'Con imagen':'Sin imagen'}</small></div><div class="edit-song-actions"><button type="button" class="secondary-btn" data-edit-text>Editar letra</button><button type="button" class="secondary-btn" data-edit-image>Editar imagen</button></div>`;row.querySelector('[data-edit-text]').addEventListener('click',()=>openImageEditor(song.id,activeSongbookOwner,'songbook'));row.querySelector('[data-edit-image]').addEventListener('click',()=>openImageEditor(song.id,activeSongbookOwner,'image'));list.append(row);});
    if(!songs.length)list.innerHTML='<div class="viewer-empty"><h3>No se encontraron canciones</h3></div>';
  }
  $('#songbookSearch').addEventListener('input',renderSongbookList);
  function cleanPastedText(html,text){const raw=text||new DOMParser().parseFromString(html||'','text/html').body.innerText||'';return raw.replace(/\r/g,'').replace(/\n{3,}/g,'\n\n').trim();}

  function fullEditorSnapshot(){return{html:$('#songbookEditor').innerHTML,drawing:state.songbookDrawingData||''};}
  function sameSnapshot(a,b){return a&&b&&a.html===b.html&&a.drawing===b.drawing;}
  function resetEditorHistory(){editorUndoStack=[fullEditorSnapshot()];editorRedoStack=[];updateEditorHistoryButtons();}
  function updateEditorHistoryButtons(){$('#songbookUndo').disabled=editorUndoStack.length<=1;$('#songbookRedo').disabled=!editorRedoStack.length;}
  function commitEditorHistory(){if(restoringEditorHistory)return;clearTimeout(wordHistoryTimer);const snap=fullEditorSnapshot();if(!sameSnapshot(editorUndoStack.at(-1),snap)){editorUndoStack.push(snap);if(editorUndoStack.length>120)editorUndoStack.shift();editorRedoStack=[];}updateEditorHistoryButtons();}
  function scheduleWordHistory(){clearTimeout(wordHistoryTimer);wordHistoryTimer=setTimeout(commitEditorHistory,500);}
  function restoreEditorState(snap){restoringEditorHistory=true;$('#songbookEditor').innerHTML=snap.html;state.songbookDrawingData=snap.drawing||'';loadSongbookDrawing(state.songbookDrawingData);restoringEditorHistory=false;updateEditorHistoryButtons();}
  function undoEditor(){commitEditorHistory();if(editorUndoStack.length<=1)return;editorRedoStack.push(editorUndoStack.pop());restoreEditorState(editorUndoStack.at(-1));}
  function redoEditor(){if(!editorRedoStack.length)return;const next=editorRedoStack.pop();editorUndoStack.push(next);restoreEditorState(next);}

  function openSongbookEditor(id){
    const song=state.songs.find(s=>s.id===id);if(!song)return;activeSongbookSongId=id;const field=songbookField(activeSongbookOwner);
    $('#songbookEditorOwner').textContent=`CANCIONERO ${ownerLabel(activeSongbookOwner).toUpperCase()}`;$('#songbookEditorTitle').textContent=`${song.titulo} · ${song.artista||''}`;
    const editor=$('#songbookEditor'),saved=String(song[field]||'');editor.innerHTML=saved.includes('<')?saved:esc(saved).replace(/\n/g,'<br>');
    currentTextColor='#d00000';currentFontSize='30';currentBold=true;currentItalic=false;$('#songbookFontSize').value='30';updateColorButton();updateFormatButtons();
    state.songbookDrawingData=String(song[songbookDrawingField(activeSongbookOwner)]||'');songbookDrawingEnabled=false;$('#songbookDrawToggle').classList.remove('is-active');$('#songbookDrawingCanvas').classList.remove('is-active');editor.contentEditable='true';
    $('#songbookEditorDialog').showModal();requestAnimationFrame(()=>{resizeSongbookCanvas();loadSongbookDrawing(state.songbookDrawingData);rememberDialogState($('#songbookEditorDialog'));resetEditorHistory();});setTimeout(()=>{placeCaretAtEnd(editor);applyTypingFormat();saveEditorSelection();},80);
  }
  function placeCaretAtEnd(el){const range=document.createRange(),sel=window.getSelection();range.selectNodeContents(el);range.collapse(false);sel.removeAllRanges();sel.addRange(range);el.focus();}
  function selectionInsideEditor(){const sel=window.getSelection();return sel&&sel.rangeCount&&$('#songbookEditor').contains(sel.anchorNode);}
  function saveEditorSelection(){if(selectionInsideEditor())savedEditorRange=window.getSelection().getRangeAt(0).cloneRange();}
  function restoreEditorSelection(){const editor=$('#songbookEditor');editor.focus();if(savedEditorRange){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(savedEditorRange);}}
  document.addEventListener('selectionchange',()=>{if($('#songbookEditorDialog').open&&selectionInsideEditor()){saveEditorSelection();updateFormatButtonsFromSelection();}});
  function applyTypingFormat(){restoreEditorSelection();document.execCommand('styleWithCSS',false,true);document.execCommand('foreColor',false,currentTextColor);const bold=document.queryCommandState('bold');if(bold!==currentBold)document.execCommand('bold');const italic=document.queryCommandState('italic');if(italic!==currentItalic)document.execCommand('italic');saveEditorSelection();applyFontSize(currentFontSize);}
  function updateColorButton(){$('#songbookColorSwatch').style.background=currentTextColor;$$('[data-text-color]').forEach(b=>b.classList.toggle('is-active',b.dataset.textColor===currentTextColor));}
  function updateFormatButtons(){$('#songbookBold').classList.toggle('is-active',currentBold);$('#songbookItalic').classList.toggle('is-active',currentItalic);}
  function updateFormatButtonsFromSelection(){currentBold=document.queryCommandState('bold');currentItalic=document.queryCommandState('italic');updateFormatButtons();}
  function positionPopover(pop,anchor){const r=anchor.getBoundingClientRect();pop.hidden=false;const w=pop.offsetWidth;let left=Math.min(Math.max(6,r.left),window.innerWidth-w-6);let top=r.bottom+5;if(top+pop.offsetHeight>window.innerHeight-6)top=Math.max(6,r.top-pop.offsetHeight-5);pop.style.left=`${left}px`;pop.style.top=`${top}px`;}
  function closeToolbarPopovers(except){[$('#songbookColorMenu'),$('#songbookDrawOptions'),$('#songbookEraserOptions')].forEach(p=>{if(p!==except)p.hidden=true;});}

  function resizeSongbookCanvas(){const canvas=$('#songbookDrawingCanvas'),stage=$('#songbookPaperStage');if(!canvas||!stage)return;const ratio=Math.max(1,window.devicePixelRatio||1),w=Math.max(1,stage.scrollWidth),h=Math.max(1,stage.scrollHeight),old=state.songbookDrawingData;canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);canvas.style.width=`${w}px`;canvas.style.height=`${h}px`;drawingCtx=canvas.getContext('2d');drawingCtx.setTransform(ratio,0,0,ratio,0,0);drawingCtx.lineCap='round';drawingCtx.lineJoin='round';if(old)loadSongbookDrawing(old);}
  function loadSongbookDrawing(data){const canvas=$('#songbookDrawingCanvas');if(!drawingCtx||!canvas)return;drawingCtx.clearRect(0,0,parseFloat(canvas.style.width)||canvas.width,parseFloat(canvas.style.height)||canvas.height);if(!data)return;const img=new Image();img.onload=()=>drawingCtx.drawImage(img,0,0,parseFloat(canvas.style.width),parseFloat(canvas.style.height));img.src=data;}
  function saveDrawingData(){state.songbookDrawingData=$('#songbookDrawingCanvas').toDataURL('image/png');}
  function canvasPoint(e){const r=$('#songbookDrawingCanvas').getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
  function drawArrowHead(ctx,from,to){
    const dx=to.x-from.x,dy=to.y-from.y,distance=Math.hypot(dx,dy);
    if(distance<0.5)return;
    const ux=dx/distance,uy=dy/distance,width=Number($('#songbookDrawWidth').value||5);
    const headLength=14+width,headHalfWidth=Math.max(6,headLength*.48);
    // La punta se prolonga fuera del último punto, en la dirección real del trazo.
    const tip={x:to.x+ux*headLength*.55,y:to.y+uy*headLength*.55};
    const base={x:tip.x-ux*headLength,y:tip.y-uy*headLength};
    const px=-uy,py=ux;
    ctx.beginPath();
    ctx.moveTo(base.x+px*headHalfWidth,base.y+py*headHalfWidth);
    ctx.lineTo(tip.x,tip.y);
    ctx.lineTo(base.x-px*headHalfWidth,base.y-py*headHalfWidth);
    ctx.stroke();
  }
  function drawPath(points,mode){if(points.length<2)return;drawingCtx.beginPath();drawingCtx.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)drawingCtx.lineTo(points[i].x,points[i].y);drawingCtx.stroke();if(mode==='arrow'||mode==='double-arrow')drawArrowHead(drawingCtx,points.at(-2),points.at(-1));if(mode==='double-arrow')drawArrowHead(drawingCtx,points[1],points[0]);}
  function toggleDrawing(force){songbookDrawingEnabled=force??!songbookDrawingEnabled;$('#songbookDrawToggle').classList.toggle('is-active',songbookDrawingEnabled&&$('#songbookDrawMode').value!=='eraser');if($('#songbookDrawMode').value!=='eraser')$('#songbookEraserToggle')?.classList.remove('is-active');$('#songbookDrawingCanvas').classList.toggle('is-active',songbookDrawingEnabled);$('#songbookEditor').contentEditable=String(!songbookDrawingEnabled);if(songbookDrawingEnabled)resizeSongbookCanvas();}
  function updateDrawColorUI(){
    const input=$('#songbookDrawColor');
    if(input)input.value=currentDrawColor;
    const toggle=$('#songbookDrawToggle');
    if(toggle){
      toggle.style.setProperty('--active-draw-color',currentDrawColor);
      toggle.style.setProperty('--active-draw-text-color',['#111111','#1565c0','#16833b','#d00000'].includes(currentDrawColor)?'#fff':'#111');
    }
    $$('[data-draw-color]').forEach(btn=>btn.classList.toggle('is-active',btn.dataset.drawColor===currentDrawColor));
  }

  $('#songbookColorBtn').addEventListener('click',e=>{e.stopPropagation();const pop=$('#songbookColorMenu');if(!pop.hidden){pop.hidden=true;return;}closeToolbarPopovers(pop);positionPopover(pop,e.currentTarget);});
  $$('[data-text-color]').forEach(btn=>btn.addEventListener('click',()=>{currentTextColor=btn.dataset.textColor;updateColorButton();restoreEditorSelection();document.execCommand('styleWithCSS',false,true);document.execCommand('foreColor',false,currentTextColor);saveEditorSelection();commitEditorHistory();$('#songbookColorMenu').hidden=true;}));
  $('.songbook-toolbar').addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault();});
  $$('[data-editor-command]').forEach(btn=>btn.addEventListener('click',()=>{restoreEditorSelection();document.execCommand(btn.dataset.editorCommand,false,null);currentBold=document.queryCommandState('bold');currentItalic=document.queryCommandState('italic');updateFormatButtons();saveEditorSelection();commitEditorHistory();}));
  function applyFontSize(size){
    currentFontSize=String(size);
    restoreEditorSelection();
    const editor=$('#songbookEditor'),sel=window.getSelection();
    if(!sel||!sel.rangeCount||!editor.contains(sel.anchorNode))return;
    const range=sel.getRangeAt(0);
    if(!range.collapsed){
      const span=document.createElement('span');span.style.fontSize=`${currentFontSize}px`;
      try{span.append(range.extractContents());range.insertNode(span);range.selectNodeContents(span);sel.removeAllRanges();sel.addRange(range);}catch{document.execCommand('fontSize',false,'7');}
    }else{
      const span=document.createElement('span');
      span.style.fontSize=`${currentFontSize}px`;span.style.color=currentTextColor;
      span.style.fontWeight=currentBold?'700':'400';span.style.fontStyle=currentItalic?'italic':'normal';
      const marker=document.createTextNode('\u200B');span.append(marker);range.insertNode(span);
      range.setStart(marker,1);range.collapse(true);sel.removeAllRanges();sel.addRange(range);
    }
    saveEditorSelection();commitEditorHistory();
  }
  $('#songbookFontSize').addEventListener('pointerdown',saveEditorSelection);
  $('#songbookFontSize').addEventListener('mousedown',saveEditorSelection);
  $('#songbookFontSize').addEventListener('change',e=>applyFontSize(e.target.value));
  $('#songbookUndo').addEventListener('click',undoEditor);$('#songbookRedo').addEventListener('click',redoEditor);
  $('#songbookTextTool').addEventListener('click',()=>{songbookDrawingEnabled=false;$('#songbookDrawToggle').classList.remove('is-active');$('#songbookEraserToggle').classList.remove('is-active');$('#songbookTextTool').classList.add('is-active');$('#songbookDrawingCanvas').classList.remove('is-active');$('#songbookEditor').contentEditable='true';$('#songbookEditor').focus();});

  $('#songbookDrawToggle').addEventListener('pointerdown',e=>{e.preventDefault();drawHoldTriggered=false;drawHoldTimer=setTimeout(()=>{drawHoldTriggered=true;closeToolbarPopovers($('#songbookDrawOptions'));positionPopover($('#songbookDrawOptions'),$('#songbookDrawToggle'));},480);});
  function finishDrawButtonPress(){clearTimeout(drawHoldTimer);if(!drawHoldTriggered)toggleDrawing();}
  $('#songbookDrawToggle').addEventListener('pointerup',finishDrawButtonPress);$('#songbookDrawToggle').addEventListener('pointercancel',()=>clearTimeout(drawHoldTimer));$('#songbookDrawToggle').addEventListener('contextmenu',e=>e.preventDefault());
  $$('[data-draw-color]').forEach(btn=>btn.addEventListener('click',e=>{
    e.preventDefault();e.stopPropagation();
    currentDrawColor=btn.dataset.drawColor;
    updateDrawColorUI();
  }));
  $('#songbookClearDrawing').addEventListener('click',()=>askConfirm('Borrar dibujo','Se eliminarán todos los trazos de esta canción.',()=>{drawingCtx.clearRect(0,0,parseFloat($('#songbookDrawingCanvas').style.width),parseFloat($('#songbookDrawingCanvas').style.height));state.songbookDrawingData='';commitEditorHistory();},'Borrar'));
  updateDrawColorUI();
  let songbookEraserHold=0;
  $('#songbookEraserToggle').addEventListener('pointerdown',e=>{songbookEraserHold=setTimeout(()=>{const pop=$('#songbookEraserOptions');closeToolbarPopovers(pop);positionPopover(pop,e.currentTarget);},550);});
  ['pointerup','pointercancel','pointerleave'].forEach(name=>$('#songbookEraserToggle').addEventListener(name,()=>clearTimeout(songbookEraserHold)));
  $('#songbookEraserToggle').addEventListener('click',()=>{$('#songbookDrawMode').value='eraser';toggleDrawing(true);$('#songbookEraserToggle').classList.add('is-active');$('#songbookDrawToggle').classList.remove('is-active');});
  $$('[data-eraser-size]').forEach(btn=>btn.addEventListener('click',()=>{$('#songbookDrawWidth').value=btn.dataset.eraserSize;$('#songbookDrawMode').value='eraser';toggleDrawing(true);$('#songbookEraserOptions').hidden=true;$('#songbookEraserToggle').classList.add('is-active');}));

  $('#songbookDrawingCanvas').addEventListener('pointerdown',e=>{if(!songbookDrawingEnabled)return;e.preventDefault();drawingActive=true;drawingPath=[canvasPoint(e)];drawingSnapshot=drawingCtx.getImageData(0,0,$('#songbookDrawingCanvas').width,$('#songbookDrawingCanvas').height);drawingCtx.globalCompositeOperation=$('#songbookDrawMode').value==='eraser'?'destination-out':'source-over';drawingCtx.strokeStyle=$('#songbookDrawColor').value;drawingCtx.lineWidth=Number($('#songbookDrawWidth').value);e.currentTarget.setPointerCapture(e.pointerId);});
  $('#songbookDrawingCanvas').addEventListener('pointermove',e=>{if(!drawingActive)return;e.preventDefault();drawingPath.push(canvasPoint(e));drawingCtx.putImageData(drawingSnapshot,0,0);drawingCtx.globalCompositeOperation=$('#songbookDrawMode').value==='eraser'?'destination-out':'source-over';drawingCtx.strokeStyle=$('#songbookDrawColor').value;drawingCtx.lineWidth=Number($('#songbookDrawWidth').value);drawPath(drawingPath,$('#songbookDrawMode').value);});
  function finishDrawing(e){if(!drawingActive)return;drawingActive=false;saveDrawingData();commitEditorHistory();try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}}
  $('#songbookDrawingCanvas').addEventListener('pointerup',finishDrawing);$('#songbookDrawingCanvas').addEventListener('pointercancel',finishDrawing);
  window.addEventListener('resize',()=>{closeToolbarPopovers();if($('#songbookEditorDialog').open)resizeSongbookCanvas();});
  document.addEventListener('click',e=>{if(!e.target.closest('.toolbar-popover-wrap')&&!e.target.closest('.compact-popover'))closeToolbarPopovers();});

  $('#songbookEditor').addEventListener('paste',e=>{e.preventDefault();restoreEditorSelection();const text=cleanPastedText(e.clipboardData.getData('text/html'),e.clipboardData.getData('text/plain'));document.execCommand('insertText',false,text);applyTypingFormat();commitEditorHistory();});
  $('#songbookEditor').addEventListener('beforeinput',e=>{if(e.inputType==='insertText'&&/[\s.,;:!?]/.test(e.data||''))commitEditorHistory();});
  $('#songbookEditor').addEventListener('input',()=>{saveEditorSelection();scheduleWordHistory();});
  $('#songbookEditor').addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redoEditor():undoEditor();}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='y'){e.preventDefault();redoEditor();}});

  $('#saveSongbookBtn').addEventListener('click',()=>{commitEditorHistory();const song=state.songs.find(s=>s.id===activeSongbookSongId);if(!song)return;const field=songbookField(activeSongbookOwner),html=$('#songbookEditor').innerHTML.trim();askConfirm('Guardar cancionero',`Se actualizará “${song.titulo}”.`,()=>{song[field]=html;song[songbookDrawingField(activeSongbookOwner)]=state.songbookDrawingData||'';const ci=state.customSongs.findIndex(s=>s.id===song.id);if(ci>=0)state.customSongs[ci]={...song};else state.songEdits[song.id]={...song};saveStateLocalOnly();syncRemoteLibrary(true);dialogBaselines.delete($('#songbookEditorDialog'));$('#songbookEditorDialog').close();renderSongbookList();toast('Guardado exitosamente');},'Guardar');});

  let activeRepertoireId = null;

  /*
   * EGP_REPERTOIRE_DRAFT_SELECTION_V1
   *
   * La selección se conserva aunque el usuario busque/filtre canciones.
   * El contador representa TODO el repertorio en edición, no solo
   * los checkboxes actualmente visibles.
   */
  let repertoireDraftIds=null;

  function repertoireSongIds(repId){
    if(repId==='todas') return new Set(state.songs.map(song=>song.id));
    return new Set(state.songs.filter(song=>(song.listas||[]).includes(repId)).map(song=>song.id));
  }

  function resetRepertoireDraft(repId=activeRepertoireId){
    repertoireDraftIds=repertoireSongIds(repId);
  }

  function openRepertoires(){
    const reps=allRepertoires();
    activeRepertoireId = reps.find(r=>r.id===(state.config?.repertoire||''))?.id || reps.find(r=>r.id!=='todas')?.id || 'todas';
    resetRepertoireDraft();
    $('#newRepertoireName').value='';
    $('#repertoireSongSearch').value='';
    renderRepertoireManager();
    $('#repertoiresDialog').showModal();
    rememberDialogState($('#repertoiresDialog'));
  }

  function renderRepertoireManager(){
    const reps=allRepertoires();
    if(!reps.some(r=>r.id===activeRepertoireId)) activeRepertoireId=reps[0]?.id||'todas';
    $('#repertoireTotalCount').textContent=`${reps.length}`;
    const box=$('#repertoireManagerList');box.innerHTML='';
    reps.forEach(rep=>{
      const count=rep.id==='todas'?state.songs.length:state.songs.filter(song=>(song.listas||[]).includes(rep.id)).length;
      const button=document.createElement('button');
      button.type='button';
      button.className=`repertoire-select${rep.id===activeRepertoireId?' is-active':''}${rep.id==='todas'?' protected-repertoire':''}`;
      button.innerHTML=`<span><strong>${esc(rep.name)}</strong><small>${count} ${count===1?'canción':'canciones'}</small></span><b>›</b>`;
      button.addEventListener('click',()=>{
        if(dialogHasUnsavedChanges($('#repertoiresDialog'))){
          askConfirm('Cambios sin guardar','Se perderán los cambios del repertorio actual.',()=>{activeRepertoireId=rep.id;resetRepertoireDraft();renderRepertoireManager();rememberDialogState($('#repertoiresDialog'));},'Continuar');
        }else{activeRepertoireId=rep.id;resetRepertoireDraft();renderRepertoireManager();rememberDialogState($('#repertoiresDialog'));}
      });
      box.append(button);
    });
    renderSelectedRepertoire();
  }

  function renderSelectedRepertoire(){
    const rep=allRepertoires().find(r=>r.id===activeRepertoireId);
    const editor=$('#repertoireEditor');
    if(!rep){editor.hidden=true;return;}
    editor.hidden=false;
    const protectedRep=rep.id==='todas';
    const nameInput=$('#selectedRepertoireName');
    nameInput.value=rep.name;nameInput.disabled=protectedRep;
    $('#deleteSelectedRepertoireBtn').hidden=protectedRep;
    $('#duplicateSelectedRepertoireBtn').hidden=false;
    $('#saveRepertoireBtn').hidden=protectedRep;
    $('.repertoire-selection-help').textContent=protectedRep?'Lista maestra automática: incluye todas las canciones.':'Marca para agregar. Desmarca para quitar del repertorio.';
    renderRepertoireSongs();
  }

  function renderRepertoireSongs(){
    const rep=allRepertoires().find(r=>r.id===activeRepertoireId);if(!rep)return;

    if(!(repertoireDraftIds instanceof Set)){
      resetRepertoireDraft(rep.id);
    }

    const selected=repertoireDraftIds;
    const q=norm($('#repertoireSongSearch').value);
    const songs=state.songs.filter(song=>!q||norm(song.titulo).includes(q)||norm(song.artista).includes(q));
    $('#selectedRepertoireCount').textContent=selected.size;
    $('#repertoireSongsVisibleCount').textContent=`${songs.length} visibles`;
    const list=$('#repertoireSongsList');list.innerHTML='';
    songs.forEach(song=>{
      const label=document.createElement('label');label.className='repertoire-song-item';
      label.innerHTML=`<input type="checkbox" value="${esc(song.id)}" ${selected.has(song.id)?'checked':''} ${rep.id==='todas'?'disabled':''}><span class="repertoire-song-copy"><strong>${esc(song.titulo)}</strong><small>${esc(song.artista||'Artista no indicado')}</small></span><em>${String(song.numero||'').padStart(2,'0')}</em>`;
      label.querySelector('input').addEventListener('change',event=>{
        if(rep.id==='todas')return;

        const input=event.currentTarget;

        if(input.checked){
          repertoireDraftIds.add(song.id);
        }else{
          repertoireDraftIds.delete(song.id);
        }

        $('#selectedRepertoireCount').textContent=
          repertoireDraftIds.size;
      });
      list.append(label);
    });
    if(!songs.length)list.innerHTML='<div class="viewer-empty"><h3>No se encontraron canciones</h3><p>Prueba con otro título o artista.</p></div>';
  }

  $('#repertoireSongSearch').addEventListener('input',renderRepertoireSongs);

  $('#addRepertoireBtn').addEventListener('click',()=>{
    const name=$('#newRepertoireName').value.trim();if(!name)return toast('Escribe un nombre');
    if(allRepertoires().some(r=>norm(r.name)===norm(name)))return toast('Ese repertorio ya existe');
    const id=`rep-${slug(name)}-${Date.now().toString().slice(-5)}`;
    state.customRepertoires.push({id,name});
    activeRepertoireId=id;
    repertoireDraftIds=new Set();
    $('#newRepertoireName').value='';
    saveLibraryState();buildRepertoires();renderRepertoireManager();rememberDialogState($('#repertoiresDialog'));toast('Guardado exitosamente');
  });

  $('#saveRepertoireBtn').addEventListener('click',()=>{
    const rep=allRepertoires().find(r=>r.id===activeRepertoireId);if(!rep||rep.id==='todas')return;
    const name=$('#selectedRepertoireName').value.trim();if(!name)return toast('Escribe un nombre');
    if(allRepertoires().some(r=>r.id!==rep.id&&norm(r.name)===norm(name)))return toast('Ese repertorio ya existe');
    const checked=new Set(
      repertoireDraftIds instanceof Set
        ? repertoireDraftIds
        : repertoireSongIds(rep.id)
    );
    askConfirm('Guardar repertorio',`Se actualizará “${name}” con ${checked.size} canciones.`,()=>{
      let item=state.customRepertoires.find(r=>r.id===rep.id);
      if(!item){item={id:rep.id,name:rep.name};state.customRepertoires.push(item);}
      item.name=name;
      const listasRevision=Date.now();

      state.songs.forEach(song=>{
        const listas=new Set(song.listas||[]);listas.add('todas');
        checked.has(song.id)?listas.add(rep.id):listas.delete(rep.id);
        song.listas=[...listas];

        const ci=state.customSongs.findIndex(s=>s.id===song.id);

        if(ci>=0){
          state.customSongs[ci]={...song};
        }else{
          /*
           * EGP_EXPLICIT_REPERTOIRE_LISTS_V1
           * Este cambio SÍ proviene del editor de repertorios.
           */
          state.songEdits[song.id]={
            ...song,
            _listasRevision:listasRevision
          };
        }
      });
      if(state.config?.repertoire===rep.id)state.config.repertoireName=name;
      invalidateRepertoireCache();
      saveLibraryState(true);
      buildRepertoires();
      resetRepertoireDraft(rep.id);
      renderRepertoireManager();
      rememberDialogState($('#repertoiresDialog'));
      if(state.config)filterSongs();
      toast('Guardado exitosamente');
    },'Guardar');
  });


  $('#duplicateSelectedRepertoireBtn').addEventListener('click',()=>{
    const rep=allRepertoires().find(r=>r.id===activeRepertoireId);if(!rep)return;
    const sourceIds=repertoireSongIds(rep.id);
    const baseName=`Copia de ${rep.name}`;
    let name=baseName, n=2;
    while(allRepertoires().some(r=>norm(r.name)===norm(name))) name=`${baseName} ${n++}`;
    askConfirm('Duplicar repertorio',`Se creará “${name}” con ${sourceIds.size} canciones.`,()=>{
      const id=`rep-${slug(name)}-${Date.now().toString().slice(-5)}`;
      state.customRepertoires.push({id,name});
      const listasRevision=Date.now();

      state.songs.forEach(song=>{
        const listas=new Set(song.listas||[]);listas.add('todas');
        if(sourceIds.has(song.id))listas.add(id);
        song.listas=[...listas];

        const ci=state.customSongs.findIndex(s=>s.id===song.id);

        if(ci>=0){
          state.customSongs[ci]={...song};
        }else{
          state.songEdits[song.id]={
            ...song,
            _listasRevision:listasRevision
          };
        }
      });
      activeRepertoireId=id;
      resetRepertoireDraft(id);
      invalidateRepertoireCache();
      saveLibraryState(true);buildRepertoires();renderRepertoireManager();rememberDialogState($('#repertoiresDialog'));toast('Guardado exitosamente');
    },'Duplicar');
  });

  $('#deleteSelectedRepertoireBtn').addEventListener('click',()=>{
    const rep=allRepertoires().find(r=>r.id===activeRepertoireId);if(!rep||rep.id==='todas')return;
    askConfirm('Eliminar repertorio',`Se quitará “${rep.name}” de todas las canciones. Las canciones no serán eliminadas.`,()=>{
      state.customRepertoires=state.customRepertoires.filter(r=>r.id!==rep.id);

      const listasRevision=Date.now();

      state.songs.forEach(song=>{
        song.listas=[
          ...new Set([
            'todas',
            ...(song.listas||[])
              .filter(
                id=>
                  id!==rep.id &&
                  id!=='todas'
              )
          ])
        ];

        const ci=
          state.customSongs.findIndex(
            s=>s.id===song.id
          );

        if(ci>=0){
          state.customSongs[ci]={...song};
        }else{
          state.songEdits[song.id]={
            ...song,
            _listasRevision:listasRevision
          };
        }
      });

      if(state.config?.repertoire===rep.id){state.config.repertoire='todas';state.config.repertoireName='Todas las canciones';}
      activeRepertoireId=allRepertoires().find(r=>r.id!=='todas')?.id||'todas';
      saveLibraryState();buildRepertoires();renderRepertoireManager();rememberDialogState($('#repertoiresDialog'));toast('Guardado exitosamente');
    },'Eliminar');
  });

  function toast(msg){
    const el=$('#toast');
    if(!el)return;

    /*
     * Un <dialog> abierto pertenece al top layer.
     * El toast debe estar DENTRO del dialog para verse delante.
     */
    const dialog=document.querySelector('dialog[open]');

    if(dialog && !dialog.contains(el)){
      if(!toast.home){
        toast.home={
          parent:el.parentNode,
          next:el.nextSibling
        };
      }
      dialog.appendChild(el);
    }

    el.textContent=msg;
    el.classList.add('show');

    clearTimeout(toast.t);

    toast.t=setTimeout(()=>{
      el.classList.remove('show');

      setTimeout(()=>{
        if(toast.home && toast.home.parent){
          if(toast.home.next && toast.home.next.parentNode===toast.home.parent){
            toast.home.parent.insertBefore(el,toast.home.next);
          }else{
            toast.home.parent.appendChild(el);
          }
        }
      },200);
    },2800);
  }
  function norm(v=''){return String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
  function slug(v=''){return norm(v).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
  function esc(v=''){return String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}


  // Entrega 6.16 — Exportar contactos
  const DANIEL_PHONE='593992890540';
  function readContacts(){
    const candidates=['egm-contactos','contactos','egm-panel-v3-contactos']; let list=[];
    for(const key of candidates){try{const value=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(value))list.push(...value);}catch(_){} }
    try{const saved=JSON.parse(localStorage.getItem('egm-panel-v3')||'{}');if(Array.isArray(saved.contacts))list.push(...saved.contacts);if(Array.isArray(saved.contactos))list.push(...saved.contactos);}catch(_){}
    return list.map((x,i)=>({id:x.id||i,nombre:x.nombre||x.name||'Sin nombre',telefono:String(x.telefono||x.phone||'').replace(/\D/g,''),fecha:x.fecha||x.date||x.creado_en||x.createdAt||'',hora:x.hora||x.time||'',cancion:x.cancion||x.song||'',lugar:x.lugar||x.venue||'',perfil:x.perfil||x.perfil_clientes||x.profile||'',show:x.show||x.show_id||''})).filter(x=>x.telefono);
  }
  function uniqueContacts(list){const m=new Map();list.forEach(x=>{if(!m.has(x.telefono))m.set(x.telefono,x)});return [...m.values()];}
  function openExportContacts(){
    const contacts=readContacts(); const shows=[...new Set(contacts.map(x=>x.show).filter(Boolean))]; const venues=[...new Set(contacts.map(x=>x.lugar).filter(Boolean))];
    $('#exportShow').innerHTML='<option value="all">Todos</option>'+shows.map(x=>`<option>${esc(x)}</option>`).join('');
    $('#exportVenue').innerHTML='<option value="all">Todos</option>'+venues.map(x=>`<option>${esc(x)}</option>`).join('');
    $('#exportContactsDialog').showModal(); updateExportCount();
  }
  function filteredContacts(){let list=readContacts();const sh=$('#exportShow').value,v=$('#exportVenue').value,p=$('#exportProfile').value,fr=$('#exportDateFrom').value,to=$('#exportDateTo').value;list=list.filter(x=>(sh==='all'||x.show===sh)&&(v==='all'||x.lugar===v)&&(p==='all'||x.perfil===p));if(fr)list=list.filter(x=>String(x.fecha).slice(0,10)>=fr);if(to)list=list.filter(x=>String(x.fecha).slice(0,10)<=to);return uniqueContacts(list);}
  function updateExportCount(){$('#exportCount').textContent=filteredContacts().length;}
  ['exportContent','exportFormat','exportShow','exportVenue','exportProfile','exportDateFrom','exportDateTo'].forEach(id=>$('#'+id).addEventListener('change',updateExportCount));
  function contactRows(){const only=$('#exportContent').value==='phones';const rows=filteredContacts();return {only,rows};}
  function exportText(){const {only,rows}=contactRows();return only?rows.map(x=>'+'+x.telefono).join('\n'):['nombre\tteléfono\tfecha\thora\tcanción\tlugar\tperfil\tshow',...rows.map(x=>[x.nombre,'+'+x.telefono,x.fecha,x.hora,x.cancion,x.lugar,x.perfil,x.show].join('\t'))].join('\n');}
  function downloadContacts(){const {only,rows}=contactRows();if(!rows.length)return toast('No hay contactos para exportar');askConfirm('Exportar contactos',`Se exportarán ${rows.length} contactos únicos.`,()=>{let blob,name;if($('#exportFormat').value==='text'){blob=new Blob([exportText()],{type:'text/plain;charset=utf-8'});name='contactos.txt';}else{const heads=only?['Teléfono']:['Nombre','Teléfono','Fecha','Hora','Canción','Lugar','Perfil','Show'];const body=rows.map(x=>only?['+'+x.telefono]:[x.nombre,'+'+x.telefono,x.fecha,x.hora,x.cancion,x.lugar,x.perfil,x.show]);const html='<table><tr>'+heads.map(x=>`<th>${esc(x)}</th>`).join('')+'</tr>'+body.map(r=>'<tr>'+r.map(x=>`<td>${esc(x)}</td>`).join('')+'</tr>').join('')+'</table>';blob=new Blob(['\ufeff'+html],{type:'application/vnd.ms-excel'});name='contactos.xls';}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);toast('Exportado exitosamente.');},'Exportar');}
  function securitySettings(){try{return {...{password:'2907',danielPhone:'593992890540',elenaPhone:'593987388915'},...JSON.parse(localStorage.getItem('egm-security-settings')||'{}')}}catch(_){return {password:'2907',danielPhone:'593992890540',elenaPhone:'593987388915'}}}
  function whatsappNumberElena(){return String(securitySettings().elenaPhone||'593987388915').replace(/\D/g,'');}
  function whatsappNumberDaniel(){return String(securitySettings().danielPhone||'593992890540').replace(/\D/g,'');}
  function shareContacts(phone){const rows=filteredContacts();if(!rows.length)return toast('No hay contactos para exportar');askConfirm('Enviar contactos',`Se enviarán ${rows.length} contactos únicos por WhatsApp.`,()=>{window.open(`https://wa.me/${phone}?text=${encodeURIComponent(exportText())}`,'_blank','noopener');toast('Exportado exitosamente.');},'Abrir WhatsApp');}
  $('#downloadContactsBtn').addEventListener('click',downloadContacts);$('#whatsappDanielBtn').addEventListener('click',()=>shareContacts(whatsappNumberDaniel()));$('#whatsappElenaBtn').addEventListener('click',()=>shareContacts(whatsappNumberElena()));

  // Entrega 6.20 — Seguridad y teléfonos
  function openSecurityAuth(){
    $('#securityCurrentPassword').value='';
    $('#securityAuthError').hidden=true;
    $('#securityAuthDialog').showModal();
    setTimeout(()=>$('#securityCurrentPassword').focus(),50);
  }
  $('#securityAuthForm').addEventListener('submit',e=>{
    e.preventDefault();
    if($('#securityCurrentPassword').value!==securitySettings().password){
      $('#securityAuthError').hidden=false;
      return;
    }
    $('#securityAuthDialog').close();
    const cfg=securitySettings();
    $('#securityNewPassword').value=cfg.password;
    $('#securityConfirmPassword').value=cfg.password;
    $('#securityDanielPhone').value=cfg.danielPhone;
    $('#securityElenaPhone').value=cfg.elenaPhone;
    $('#securityFormError').hidden=true;
    $('#securityDialog').showModal();
    rememberDialogState($('#securityDialog'));
  });
  $('#securityForm').addEventListener('submit',e=>{
    e.preventDefault();
    const password=$('#securityNewPassword').value.trim();
    const confirmPassword=$('#securityConfirmPassword').value.trim();
    const danielPhone=$('#securityDanielPhone').value.replace(/\D/g,'');
    const elenaPhone=$('#securityElenaPhone').value.replace(/\D/g,'');
    const error=$('#securityFormError');
    if(password.length<4){error.textContent='La contraseña debe tener al menos 4 caracteres.';error.hidden=false;return;}
    if(password!==confirmPassword){error.textContent='Las contraseñas no coinciden.';error.hidden=false;return;}
    if(danielPhone.length<8||elenaPhone.length<8){error.textContent='Revisa los números de WhatsApp.';error.hidden=false;return;}
    error.hidden=true;
    askConfirm('Guardar seguridad','Se cambiarán la contraseña del panel y los teléfonos de WhatsApp.',()=>{
      localStorage.setItem('egm-security-settings',JSON.stringify({password,danielPhone,elenaPhone}));
      rememberDialogState($('#securityDialog'));
      toast('Guardado exitosamente');
    },'Guardar');
  });

  // Entrega 6.17 — Subir fotos y editor real de encuadre
  let activePhotoSlot='portada',photoDrafts={},dragState=null;
  const PHOTO_DEFAULTS={x:50,y:50,zoom:100,intensity:55,direction:'to bottom',color:'#000000',opacity:70};

  // ========================================================
  // EGP FOTOS RESPONSIVAS — DESKTOP / MOBILE
  // ========================================================

  let egpPhotoTargetMode =
    localStorage.getItem('egm-photo-target-mode') || 'auto';

  function egpPhotoDeviceIsMobile(){
    return /iPhone|iPad|iPod|Android|Mobile|Windows Phone/i
      .test(navigator.userAgent || '');
  }

  function egpPhotoResolvedTarget(){
    if(egpPhotoTargetMode === 'desktop') return 'desktop';
    if(egpPhotoTargetMode === 'mobile') return 'mobile';

    return egpPhotoDeviceIsMobile()
      ? 'mobile'
      : 'desktop';
  }

  function photoStorageKey(slot){
    return String(slot || '') + '__' + egpPhotoResolvedTarget();
  }

  function egpPhotoClone(value){
    try{
      return structuredClone(value);
    }catch(_){
      try{
        return JSON.parse(JSON.stringify(value));
      }catch(__){
        return value;
      }
    }
  }

  function egpPhotoPrepareVariants(data){
    const target = egpPhotoResolvedTarget();
    const result = data && typeof data === 'object'
      ? data
      : {};

    Object.keys(result).forEach(key => {
      if(
        key.endsWith('__desktop') ||
        key.endsWith('__mobile')
      ){
        return;
      }

      const variant = key + '__' + target;

      if(result[variant] === undefined){
        result[variant] = egpPhotoClone(result[key]);
      }
    });

    return result;
  }

  function egpPhotoSyncTargetUI(){
    const resolved = egpPhotoResolvedTarget();

    document
      .querySelectorAll('input[name="egpPhotoTarget"]')
      .forEach(input => {
        input.checked = input.value === egpPhotoTargetMode;
      });

    const status =
      document.getElementById('egpPhotoTargetStatus');

    if(status){
      const automatic =
        egpPhotoTargetMode === 'auto'
          ? 'Automático detectó: '
          : 'Destino seleccionado: ';

      status.textContent =
        automatic +
        (resolved === 'mobile'
          ? 'MÓVIL'
          : 'COMPUTADORA');
    }
  }

  document.addEventListener('change', event => {
    const input = event.target;

    if(
      !input ||
      input.name !== 'egpPhotoTarget'
    ){
      return;
    }

    egpPhotoTargetMode = input.value;

    localStorage.setItem(
      'egm-photo-target-mode',
      egpPhotoTargetMode
    );

    egpPhotoSyncTargetUI();

    /*
     * Cambiar de variante SIN cerrar el modal.
     * Así evitamos que aparezca por un instante
     * la Configuración que está debajo.
     */
    try{
      syncPhotoControls();
      renderPhotoPreview();
    }catch(_){}
  });

  document.addEventListener(
    'DOMContentLoaded',
    egpPhotoSyncTargetUI
  );


  const EGP_PHOTO_PENDING_KEY=
    'egm-photo-sync-pending-v1';

  let egpPhotoSyncBusy=false;


  function egpPhotoAllowedKeys(){
    return new Set([
      'portada__desktop',
      'portada__mobile',
      'info__desktop',
      'info__mobile',
      'bio__desktop',
      'bio__mobile',
      'carta1__desktop',
      'carta1__mobile',
      'carta2__desktop',
      'carta2__mobile'
    ]);
  }


  function egpPhotoLoadPending(){
    try{
      const value=JSON.parse(
        localStorage.getItem(EGP_PHOTO_PENDING_KEY)||'{}'
      );

      return value && typeof value==='object'
        ? value
        : {};
    }catch(_){
      return {};
    }
  }


  function egpPhotoSavePending(value){
    try{
      const clean=value && typeof value==='object'
        ? value
        : {};

      if(Object.keys(clean).length){
        localStorage.setItem(
          EGP_PHOTO_PENDING_KEY,
          JSON.stringify(clean)
        );
      }else{
        localStorage.removeItem(
          EGP_PHOTO_PENDING_KEY
        );
      }
    }catch(err){
      console.warn(
        'No se pudo guardar el estado pendiente de fotos',
        err
      );
    }
  }


  function egpPhotoMarkPending(
    key,
    updatedAt,
    targets={core:true,firebase:true}
  ){
    const pending=egpPhotoLoadPending();

    pending[key]={
      updatedAt:Number(updatedAt)||Date.now(),
      core:targets.core===true,
      firebase:targets.firebase===true
    };

    egpPhotoSavePending(pending);
  }


  function egpPhotoApplySyncResult(
    key,
    updatedAt,
    target,
    ok
  ){
    const pending=egpPhotoLoadPending();
    const item=pending[key];

    if(!item)return;

    if(
      Number(item.updatedAt)!==
      Number(updatedAt)
    ){
      return;
    }

    item[target]=!ok;

    if(
      item.core!==true &&
      item.firebase!==true
    ){
      delete pending[key];
    }else{
      pending[key]=item;
    }

    egpPhotoSavePending(pending);
  }


  function egpPhotoBuildPayload(
    key,
    updatedAt=Date.now()
  ){
    if(!egpPhotoAllowedKeys().has(key)){
      throw new Error(
        'Destino de foto no permitido'
      );
    }

    const sources=loadPhotoSources();
    const settings=loadPhotoSettings();
    const saved=settings[key]||{};
    const src=sources[key]||saved.src||'';

    if(!src){
      throw new Error(
        'La foto activa no tiene imagen'
      );
    }

    return {
      type:'site-photo',
      key,
      src,
      x:saved.x ?? 50,
      y:saved.y ?? 50,
      zoom:saved.zoom ?? 100,
      intensity:saved.intensity ?? 55,
      direction:saved.direction || 'to bottom',
      color:saved.color || '#000000',
      opacity:saved.opacity ?? 70,
      fileName:saved.fileName || '',
      updatedAt:Number(updatedAt)||Date.now()
    };
  }


  async function egpLoadPhotosFromCore(){
    const controller=new AbortController();

    const timer=setTimeout(
      ()=>controller.abort(),
      2500
    );

    try{
      const response=await fetch(
        EGP_PHOTOS_CORE_URL+'/api/photos',
        {
          cache:'no-store',
          signal:controller.signal
        }
      );

      if(!response.ok){
        throw new Error(
          'Core de fotos no respondió'
        );
      }

      const data=await response.json();

      if(
        !data?.ok ||
        !data.photos ||
        typeof data.photos!=='object'
      ){
        throw new Error(
          'Respuesta inválida del Core de fotos'
        );
      }

      return data.photos;

    }finally{
      clearTimeout(timer);
    }
  }


  async function egpLoadPhotosFromFirebase(){
    if(!navigator.onLine){
      throw new Error(
        'Sin conexión a Internet'
      );
    }

    await initRemoteSync();

    if(
      !remoteDb ||
      !remoteDoc ||
      !remoteGetDoc
    ){
      throw new Error(
        'Firebase todavía no está listo'
      );
    }

    const keys=[
      ...egpPhotoAllowedKeys()
    ];

    const entries=await Promise.all(
      keys.map(async key=>{
        const ref=remoteDoc(
          remoteDb,
          'imageEdits',
          'site-photo-' + key
        );

        const snap=await remoteGetDoc(ref);

        if(!snap.exists()){
          return null;
        }

        const value=snap.data()||{};

        if(!value.src){
          return null;
        }

        return [key,value];
      })
    );

    return Object.fromEntries(
      entries.filter(Boolean)
    );
  }


  async function egpSavePhotoToFirebase(
    key,
    payload
  ){
    if(!payload?.src){
      throw new Error(
        'La foto no tiene imagen'
      );
    }

    if(payload.src.length>850000){
      throw new Error(
        'La foto supera el límite de Firebase'
      );
    }

    if(!navigator.onLine){
      throw new Error(
        'Sin conexión a Internet'
      );
    }

    await initRemoteSync();

    if(
      !remoteDb ||
      !remoteDoc ||
      !remoteSetDoc
    ){
      throw new Error(
        'Firebase todavía no está listo'
      );
    }

    const ref=remoteDoc(
      remoteDb,
      'imageEdits',
      'site-photo-' + key
    );

    await remoteSetDoc(
      ref,
      payload,
      {merge:false}
    );

    return true;
  }


  async function egpSavePhotoToCore(
    key,
    payload
  ){
    const controller=new AbortController();

    const timer=setTimeout(
      ()=>controller.abort(),
      5000
    );

    try{
      const photos={};
      photos[key]=payload;

      const response=await fetch(
        EGP_PHOTOS_CORE_URL+'/api/photos',
        {
          method:'POST',
          headers:{
            'Content-Type':'application/json'
          },
          body:JSON.stringify({photos}),
          signal:controller.signal
        }
      );

      const data=await response.json();

      if(
        !response.ok ||
        data?.ok===false
      ){
        throw new Error(
          data?.error ||
          'No se pudo guardar la foto en Core'
        );
      }

      return true;

    }finally{
      clearTimeout(timer);
    }
  }


  async function egpSyncPhotoKey(
    key,
    {
      updatedAt=Date.now(),
      core=true,
      firebase=true
    }={}
  ){
    const stamp=Number(updatedAt)||Date.now();
    const payload=egpPhotoBuildPayload(
      key,
      stamp
    );

    const corePromise=core
      ? egpSavePhotoToCore(
          key,
          payload
        )
      : Promise.resolve(true);

    const firebasePromise=firebase
      ? egpSavePhotoToFirebase(
          key,
          payload
        )
      : Promise.resolve(true);

    const results=await Promise.allSettled([
      corePromise,
      firebasePromise
    ]);

    const coreOK=
      !core ||
      results[0].status==='fulfilled';

    const firebaseOK=
      !firebase ||
      results[1].status==='fulfilled';

    if(core){
      egpPhotoApplySyncResult(
        key,
        stamp,
        'core',
        coreOK
      );
    }

    if(firebase){
      egpPhotoApplySyncResult(
        key,
        stamp,
        'firebase',
        firebaseOK
      );
    }

    if(!coreOK){
      console.warn(
        'Foto pendiente de Core',
        results[0].reason
      );
    }

    if(!firebaseOK){
      console.warn(
        'Foto pendiente de Firebase',
        results[1].reason
      );
    }

    return {
      coreOK,
      firebaseOK,
      updatedAt:stamp
    };
  }


  async function egpFlushPendingPhotoSync(){
    if(egpPhotoSyncBusy)return;

    const pending=egpPhotoLoadPending();
    const entries=Object.entries(pending);

    if(!entries.length)return;

    egpPhotoSyncBusy=true;

    try{
      for(const [key,item] of entries){
        const current=
          egpPhotoLoadPending()[key];

        if(!current)continue;

        if(
          Number(current.updatedAt)!==
          Number(item.updatedAt)
        ){
          continue;
        }

        try{
          await egpSyncPhotoKey(
            key,
            {
              updatedAt:item.updatedAt,
              core:item.core===true,
              firebase:item.firebase===true
            }
          );
        }catch(err){
          console.warn(
            'Foto pendiente de sincronización',
            key,
            err
          );
        }
      }
    }finally{
      egpPhotoSyncBusy=false;
    }
  }


  window.addEventListener(
    'online',
    ()=>{
      setTimeout(
        egpFlushPendingPhotoSync,
        500
      );
    }
  );


  document.addEventListener(
    'visibilitychange',
    ()=>{
      if(!document.hidden){
        setTimeout(
          egpFlushPendingPhotoSync,
          300
        );
      }
    }
  );


  setTimeout(
    egpFlushPendingPhotoSync,
    2500
  );


  setInterval(
    ()=>{
      if(
        Object.keys(
          egpPhotoLoadPending()
        ).length
      ){
        egpFlushPendingPhotoSync();
      }
    },
    30000
  );


  function loadPhotoSettings(){
    try{
      return egpPhotoPrepareVariants(
        JSON.parse(
          localStorage.getItem('egm-photo-settings') || '{}'
        )
      );
    }catch(_){
      return {};
    }
  }
  function loadPhotoSources(){
    try{
      return egpPhotoPrepareVariants(
        JSON.parse(
          localStorage.getItem('egm-photo-originals') || '{}'
        )
      );
    }catch(_){
      return {};
    }
  }
  function currentPhotoDraft(){
    if(!photoDrafts[photoStorageKey(activePhotoSlot)]){
      const saved=loadPhotoSettings()[photoStorageKey(activePhotoSlot)]||{},sources=loadPhotoSources();
      photoDrafts[photoStorageKey(activePhotoSlot)]={...PHOTO_DEFAULTS,...saved,src:sources[photoStorageKey(activePhotoSlot)]||saved.src||''};
    }
    return photoDrafts[photoStorageKey(activePhotoSlot)];
  }
  function syncPhotoControls(){
    const d=currentPhotoDraft();
    $('#photoPosX').value=d.x;$('#photoPosY').value=d.y;$('#photoZoom').value=d.zoom;
    $('#gradientIntensity').value=d.intensity;$('#gradientDirection').value=d.direction;
    $('#gradientColor').value=d.color;$('#gradientOpacity').value=d.opacity;
    const preview=$('#photoPreview');
    const photoLabels={
      portada:'INICIO',
      info:'1 INFO',
      bio:'BIO',
      carta1:'1 CARTA',
      carta2:'2 CARTA'
    };
    $('#photoPreviewLabel').textContent=photoLabels[activePhotoSlot]||activePhotoSlot;
    renderPhotoPreview();
  }
  function renderPhotoPreview(){
    const d=currentPhotoDraft(),img=$('.photo-preview-image'),grad=$('.photo-preview-gradient');
    img.style.backgroundImage=d.src?`url("${d.src}")`:'none';img.style.backgroundPosition=`${d.x}% ${d.y}%`;img.style.backgroundSize=`${d.zoom}%`;
    const alpha=(Number(d.opacity)/100)*(Number(d.intensity)/100);
    grad.style.background=`linear-gradient(${d.direction}, ${hexRgba(d.color,0)} 0%, ${hexRgba(d.color,alpha)} 100%)`;
    $$('.photo-controls input[type=range]').forEach(el=>el.parentElement.querySelector('output').textContent=el.value+'%');
  }
  function hexRgba(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`}
  async function openPhotoManager(){
    egpPhotoSyncTargetUI();/* EGP TARGET */

    const settings=structuredClone(loadPhotoSettings());
    const sources=loadPhotoSources();
    photoDrafts={};

    ['portada','info','bio','carta1','carta2'].forEach(slot=>{
      const saved=settings[slot]||{};
      photoDrafts[slot]={
        ...PHOTO_DEFAULTS,
        ...saved,
        src:sources[slot]||saved.src||''
      };
    });

    // EGP_PANEL_MENU_RESPONSIVE_V1: abrir primero; sincronizar después.
    // Así "Subir fotos" responde al primer toque incluso si Core/Firebase tarda.
    activePhotoSlot='portada';
    $$('[data-photo-slot]').forEach(
      b=>b.classList.toggle('is-active',b.dataset.photoSlot===activePhotoSlot)
    );
    syncPhotoControls();
    $('#photoSourceInput').value='';
    $('#photoSourceStatus').textContent=
      currentPhotoDraft().fileName||'Ninguna imagen seleccionada';
    const photoManagerDialog=$('#photoManagerDialog');
    if(photoManagerDialog && !photoManagerDialog.open){
      photoManagerDialog.showModal();
      rememberDialogState(photoManagerDialog);
    }

    let remotePhotos=null;

    try{
      /*
       * Durante un show la infraestructura local manda.
       */
      remotePhotos=await egpLoadPhotosFromCore();

    }catch(coreError){
      console.warn(
        'Core de fotos no disponible; intentando Firebase',
        coreError
      );

      try{
        /*
         * Fuera de la red EGP, Firebase mantiene
         * el acceso compartido entre dispositivos.
         */
        remotePhotos=await egpLoadPhotosFromFirebase();

      }catch(firebaseError){
        console.warn(
          'Firebase de fotos no disponible; usando copia local',
          firebaseError
        );
      }
    }

    Object.entries(remotePhotos||{}).forEach(([key,value])=>{
      if(!value || typeof value!=='object') return;

      const localSaved=settings[key]||{};
      const localSrc=
        sources[key]||
        localSaved.src||
        '';

      const localUpdated=
        Number(localSaved.updatedAt)||0;

      const remoteUpdated=
        Number(value.updatedAt)||0;

      if(
        localSrc &&
        localUpdated>remoteUpdated
      ){
        photoDrafts[key]={
          ...PHOTO_DEFAULTS,
          ...localSaved,
          src:localSrc
        };

        return;
      }

      photoDrafts[key]={
        ...PHOTO_DEFAULTS,
        ...value
      };
    });

    activePhotoSlot='portada';
    $$('[data-photo-slot]').forEach(
      b=>b.classList.toggle('is-active',b.dataset.photoSlot===activePhotoSlot)
    );

    syncPhotoControls();
    $('#photoSourceInput').value='';
    $('#photoSourceStatus').textContent=
      currentPhotoDraft().fileName||'Ninguna imagen seleccionada';

    if(photoManagerDialog && !photoManagerDialog.open){
      photoManagerDialog.showModal();
    }
    if(photoManagerDialog) rememberDialogState(photoManagerDialog);
  }
  $$('[data-photo-slot]').forEach(b=>b.addEventListener('click',()=>{activePhotoSlot=b.dataset.photoSlot;$$('[data-photo-slot]').forEach(x=>x.classList.toggle('is-active',x===b));syncPhotoControls();$('#photoSourceInput').value='';$('#photoSourceStatus').textContent=currentPhotoDraft().fileName||'Ninguna imagen seleccionada';}));
  const photoSourceInput=$('#photoSourceInput');
  const photoSourceStatus=$('#photoSourceStatus');
  $('#choosePhotoSourceBtn').addEventListener('click',()=>{photoSourceInput.value='';photoSourceInput.click();});

  const photoLibrary=$('#photoLibrary');
  const choosePhotoLibraryBtn=$('#choosePhotoLibraryBtn');
  const closePhotoLibraryBtn=$('#closePhotoLibraryBtn');

  if(choosePhotoLibraryBtn){
    choosePhotoLibraryBtn.addEventListener('click',()=>{
      if(photoLibrary) photoLibrary.hidden=false;
    });
  }

  if(closePhotoLibraryBtn){
    closePhotoLibraryBtn.addEventListener('click',()=>{
      if(photoLibrary) photoLibrary.hidden=true;
    });
  }

  $$('.photo-library-item').forEach(btn=>{
    btn.addEventListener('click',async()=>{
      const src=btn.dataset.photoLibrary;
      if(!src) return;

      try{
        const response=await fetch(src,{cache:'no-store'});

        if(!response.ok){
          throw new Error('No se pudo abrir la foto de biblioteca');
        }

        const blob=await response.blob();

        const file=new File(
          [blob],
          src.split('/').pop() || 'foto.jpg',
          {type:blob.type || 'image/jpeg'}
        );

        const prepared=await preparePhotoForPanel(file);

        currentPhotoDraft().src=prepared;
        currentPhotoDraft().fileName=file.name;

        photoSourceStatus.textContent=file.name;

        renderPhotoPreview();

        if(photoLibrary) photoLibrary.hidden=true;

        toast('Foto de biblioteca lista para guardar');

      }catch(err){
        toast(err?.message || 'No se pudo cargar la foto');
      }
    });
  });

  async function preparePhotoForPanel(file){
    if(!file||!String(file.type||'').startsWith('image/'))throw new Error('Selecciona un archivo de imagen');
    if(file.size>25*1024*1024)throw new Error('La imagen supera 25 MB');
    const objectUrl=URL.createObjectURL(file);
    try{
      const img=new Image();img.decoding='async';
      await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('Este formato no pudo abrirse en este dispositivo'));img.src=objectUrl;});
      const maxSide=1800,ratio=Math.min(1,maxSide/Math.max(img.naturalWidth||1,img.naturalHeight||1));
      const w=Math.max(1,Math.round(img.naturalWidth*ratio)),h=Math.max(1,Math.round(img.naturalHeight*ratio));
      const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
      const ctx=canvas.getContext('2d',{alpha:false});ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);ctx.drawImage(img,0,0,w,h);
      let data=canvas.toDataURL('image/webp',.84);
      if(!data.startsWith('data:image/webp'))data=canvas.toDataURL('image/jpeg',.86);
      return data;
    }finally{URL.revokeObjectURL(objectUrl);}
  }
  photoSourceInput.addEventListener('change',async e=>{
    const f=e.target.files?.[0];if(!f)return;
    photoSourceStatus.textContent='Procesando imagen…';
    try{
      const src=await preparePhotoForPanel(f);
      currentPhotoDraft().src=src;currentPhotoDraft().fileName=f.name;
      photoSourceStatus.textContent=f.name;renderPhotoPreview();toast('Imagen lista para guardar');
    }catch(err){photoSourceStatus.textContent='Ninguna imagen seleccionada';toast(err?.message||'No se pudo leer la imagen');}
  });
  const photoMap={photoPosX:'x',photoPosY:'y',photoZoom:'zoom',gradientIntensity:'intensity',gradientDirection:'direction',gradientColor:'color',gradientOpacity:'opacity'};
  Object.entries(photoMap).forEach(([id,key])=>$('#'+id).addEventListener('input',e=>{currentPhotoDraft()[key]=e.target.value;renderPhotoPreview();}));
  $('#resetPhotoFrameBtn').addEventListener('click',()=>askConfirm('Restablecer encuadre','La imagen original se conservará y solo se restablecerán los ajustes de esta foto.',()=>{const src=currentPhotoDraft().src,fileName=currentPhotoDraft().fileName;photoDrafts[photoStorageKey(activePhotoSlot)]={...PHOTO_DEFAULTS,src,fileName};syncPhotoControls();},'Restablecer'));
  const preview=$('#photoPreview');
  preview.addEventListener('pointerdown',e=>{if(!currentPhotoDraft().src)return;preview.setPointerCapture(e.pointerId);dragState={id:e.pointerId,startX:e.clientX,startY:e.clientY,x:Number(currentPhotoDraft().x),y:Number(currentPhotoDraft().y)};});
  preview.addEventListener('pointermove',e=>{if(!dragState||dragState.id!==e.pointerId)return;const rect=preview.getBoundingClientRect(),d=currentPhotoDraft();d.x=Math.max(0,Math.min(100,dragState.x+((e.clientX-dragState.startX)/rect.width)*100));d.y=Math.max(0,Math.min(100,dragState.y+((e.clientY-dragState.startY)/rect.height)*100));$('#photoPosX').value=Math.round(d.x);$('#photoPosY').value=Math.round(d.y);renderPhotoPreview();});
  const endDrag=e=>{if(dragState&&(!e||dragState.id===e.pointerId))dragState=null;};preview.addEventListener('pointerup',endDrag);preview.addEventListener('pointercancel',endDrag);
  $('#savePhotoSettingsBtn').addEventListener('click',()=>askConfirm('Guardar fotografías','Se conservarán las imágenes originales y se guardarán por separado únicamente los parámetros de encuadre.',()=>{
    /*
     * Conservar TODO lo que ya existe.
     * Solo actualizar las variantes editadas en esta sesión.
     * Así COMPUTADORA y MÓVIL nunca se borran entre sí.
     */
    const sources=loadPhotoSources();
    const settings=loadPhotoSettings();

    const activeKey=
      photoStorageKey(activePhotoSlot);

    const syncStamp=Date.now();

    if(photoDrafts[activeKey]){
      photoDrafts[activeKey].updatedAt=
        syncStamp;
    }else{
      const active=currentPhotoDraft();
      active.updatedAt=syncStamp;
    }

    Object.entries(photoDrafts).forEach(([slot,d])=>{
      sources[slot]=d.src||'';
      const {src,fileName,...params}=d;
      settings[slot]={
        ...params,
        fileName:fileName||''
      };
    });

    try{
      localStorage.setItem(
        'egm-photo-originals',
        JSON.stringify(sources)
      );

      localStorage.setItem(
        'egm-photo-settings',
        JSON.stringify(settings)
      );

      egpPhotoMarkPending(
        activeKey,
        syncStamp,
        {
          core:true,
          firebase:true
        }
      );

      rememberDialogState(
        $('#photoManagerDialog')
      );

      egpSyncPhotoKey(
        activeKey,
        {
          updatedAt:syncStamp,
          core:true,
          firebase:true
        }
      ).then(result=>{
        if(
          result.coreOK &&
          result.firebaseOK
        ){
          toast(
            'Guardado exitosamente · Firebase + Core'
          );

        }else if(result.coreOK){
          toast(
            'Guardado exitosamente · Core · Firebase pendiente'
          );

        }else if(result.firebaseOK){
          toast(
            'Guardado exitosamente · Firebase · Core pendiente'
          );

        }else{
          toast(
            'Guardado local · sincronización pendiente'
          );
        }
      }).catch(err=>{
        console.warn(
          'Sincronización de foto pendiente',
          err
        );

        toast(
          'Guardado local · sincronización pendiente'
        );
      });
    }
    catch(_){
      toast('La imagen es demasiado grande. Usa una imagen más liviana.');
    }
  },'Guardar'));



  const IMAGE_COLORS=['#d00000','#111111','#ffffff','#0057d9','#ffd400'];
  const imageEditorState={original:'',overlay:'',sources:[],canvasWidth:1000,canvasHeight:1300,operations:[],textBoxes:[],activeTextBoxId:null,tool:'pencil',pencilSize:8,eraserSize:100,textSize:9,pencilColor:'#d00000',textColor:'#d00000',drawMode:'free',eraserTarget:'annotations',drawing:false,last:null,path:[],undo:[],redo:[],textBold:false,textItalic:false,textX:.05,textY:.05,scale:1,panX:0,panY:0,pointers:new Map(),pinch:null,panning:null,textGesture:null};
  let imageEditorChangeRevision=0,imageEditorSavedRevision=0,imageTextAutosaveTimer=0;
  function markImageEditorDirty(){imageEditorChangeRevision++;}
  function resetImageEditorDirty(){imageEditorChangeRevision=0;imageEditorSavedRevision=0;}
  function markImageEditorSaved(){imageEditorSavedRevision=imageEditorChangeRevision;}
  function scheduleImageTextAutosave(){
    clearTimeout(imageTextAutosaveTimer);
    imageTextAutosaveTimer=setTimeout(()=>{
      const run=()=>persistImageEditorLayers(false).catch?.(()=>{});
      if('requestIdleCallback' in window)requestIdleCallback(run,{timeout:1200});else setTimeout(run,0);
    },1100);
  }
  const imageInlineText=$('#imageInlineText');
  function imageEditorCanvas(){return $('#imageEditorCanvas');}
  function imageBaseCanvas(){return $('#imageBaseCanvas');}
  function imageEditorPaper(){return $('#imageEditorPaper');}
  function imageEditorContext(){return imageEditorCanvas().getContext('2d');}
  function imageBaseContext(){return imageBaseCanvas().getContext('2d');}
  function setCanvasSize(w,h){for(const c of [imageBaseCanvas(),imageEditorCanvas()]){c.width=w;c.height=h;c.style.aspectRatio=`${w}/${h}`;}const stage=$('#imageEditorStage'),displayW=Math.max(260,Math.min(w,(stage?.clientWidth||innerWidth)-24,1100));const paper=imageEditorPaper();paper.style.width=`${displayW}px`;paper.style.height=`${displayW*h/w}px`;paper.style.aspectRatio=`${w}/${h}`;}
  function imageEditorComposite(){const b=imageBaseCanvas(),o=imageEditorCanvas(),out=document.createElement('canvas');out.width=b.width;out.height=b.height;const x=out.getContext('2d');x.drawImage(b,0,0);x.drawImage(o,0,0);return out.toDataURL('image/png');}
  function imageLayerSnapshot(){return {base:imageBaseCanvas().toDataURL('image/png'),overlay:imageEditorCanvas().toDataURL('image/png')};}
  function sameSnapshot(a,b){return a&&b&&a.base===b.base&&a.overlay===b.overlay;}
  function pushImageHistory(){const snap=imageLayerSnapshot();if(!sameSnapshot(imageEditorState.undo.at(-1),snap)){imageEditorState.undo.push(snap);if(imageEditorState.undo.length>40)imageEditorState.undo.shift();imageEditorState.redo=[];}updateImageHistory();}
  function updateImageHistory(){$('#imageUndo').disabled=imageEditorState.undo.length<=1;$('#imageRedo').disabled=!imageEditorState.redo.length;}
  function drawDataUrl(canvas,src,done){const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);if(!src){done?.();return;}const img=new Image();img.onload=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);done?.();};img.onerror=()=>done?.();img.src=src;}
  function restoreImageSnapshot(snap){if(!snap)return;drawDataUrl(imageBaseCanvas(),snap.base);drawDataUrl(imageEditorCanvas(),snap.overlay);}
  function applyImageTransform(){imageEditorPaper().style.transform=`translate3d(${imageEditorState.panX}px,${imageEditorState.panY}px,0) scale(${imageEditorState.scale})`;}
  function resetImageViewport(){imageEditorState.scale=1;imageEditorState.panX=0;imageEditorState.panY=0;applyImageTransform();requestAnimationFrame(()=>{const stage=$('#imageEditorStage'),paper=imageEditorPaper();if(!stage||!paper)return;const stageW=Math.max(1,stage.clientWidth),stageH=Math.max(1,stage.clientHeight),paperW=Math.max(1,paper.offsetWidth),paperH=Math.max(1,paper.offsetHeight);const margin=24;const fitScale=Math.max(.12,Math.min(1,(stageW-margin*2)/paperW,(stageH-margin*2)/paperH));imageEditorState.scale=fitScale;imageEditorState.panX=(stageW-paperW*fitScale)/2;imageEditorState.panY=(stageH-paperH*fitScale)/2;applyImageTransform();});}
  function zoomImageAt(clientX,clientY,factor){const stage=$('#imageEditorStage'),r=stage.getBoundingClientRect();const x=clientX-r.left,y=clientY-r.top;const old=imageEditorState.scale;const safe=Math.max(.94,Math.min(1.06,Number(factor)||1));const next=Math.max(.12,Math.min(20,old*safe));if(Math.abs(next-old)<.0001)return;imageEditorState.panX=x-(x-imageEditorState.panX)*(next/old);imageEditorState.panY=y-(y-imageEditorState.panY)*(next/old);imageEditorState.scale=next;applyImageTransform();}
  function replayImageOperations(){
    const base=imageBaseCanvas(), overlay=imageEditorCanvas(), bw=base.width, bh=base.height;
    for(const op of imageEditorState.operations||[]){
      const target=op.tool==='eraser'&&op.target==='photo'?base:overlay;
      const ctx=target.getContext('2d'), pts=(op.points||[]).map(p=>({x:p.x*bw,y:p.y*bh}));
      if(pts.length<2)continue;
      ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=Math.max(1,(op.size||.008)*bw);
      ctx.strokeStyle=op.color||'#d00000';ctx.globalCompositeOperation=op.tool==='eraser'?'destination-out':'source-over';
      ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);ctx.stroke();
      if(op.tool==='pencil'&&op.mode&&op.mode!=='free'){const oldSize=imageEditorState.pencilSize;imageEditorState.pencilSize=ctx.lineWidth;ctx.beginPath();strokeArrow(ctx,pts,op.mode==='double-arrow');ctx.stroke();imageEditorState.pencilSize=oldSize;}
      ctx.restore();
    }
  }
  function operationFromCurrentPath(){
    const c=imageEditorCanvas(), w=Math.max(1,c.width), h=Math.max(1,c.height);
    return {tool:imageEditorState.tool,target:imageEditorState.eraserTarget,color:imageEditorState.pencilColor,size:(imageEditorState.tool==='eraser'?imageEditorState.eraserSize:imageEditorState.pencilSize)/w,mode:imageEditorState.drawMode,points:(imageEditorState.path||[]).map(p=>({x:p.x/w,y:p.y/h}))};
  }
  function renderImageEditor(){
    const sources=[...(imageEditorState.sources||[])];
    const blank=()=>{const w=Math.max(600,Number(imageEditorState.canvasWidth)||1000),h=Math.max(800,Number(imageEditorState.canvasHeight)||1300);imageEditorState.canvasWidth=w;imageEditorState.canvasHeight=h;setCanvasSize(w,h);const b=imageBaseContext(),o=imageEditorContext();b.fillStyle='#fff';b.fillRect(0,0,w,h);o.clearRect(0,0,w,h);replayImageOperations();imageEditorState.undo=[imageLayerSnapshot()];updateImageHistory();resetImageViewport();renderTextBoxes();};
    const loadNext=()=>{const base=sources.shift();if(!base){blank();return;}const img=new Image();img.onload=()=>{imageEditorState.original=base;const ratio=Math.min(1,1800/img.naturalWidth,2400/img.naturalHeight);const w=Math.max(1,Math.round(img.naturalWidth*ratio)),h=Math.max(1,Math.round(img.naturalHeight*ratio));setCanvasSize(w,h);const b=imageBaseContext(),o=imageEditorContext();b.clearRect(0,0,w,h);b.drawImage(img,0,0,w,h);o.clearRect(0,0,w,h);replayImageOperations();if(imageEditorState.overlay){const ov=new Image();ov.onload=()=>{o.drawImage(ov,0,0,w,h);imageEditorState.undo=[imageLayerSnapshot()];updateImageHistory();resetImageViewport();renderTextBoxes();};ov.onerror=()=>{imageEditorState.undo=[imageLayerSnapshot()];updateImageHistory();resetImageViewport();renderTextBoxes();};ov.src=imageEditorState.overlay;}else{imageEditorState.undo=[imageLayerSnapshot()];updateImageHistory();resetImageViewport();renderTextBoxes();}};img.onerror=loadNext;img.src=encodeURI(base);};loadNext();
  }
  function syncImageSwatches(){$('#imageTextSwatch').style.background=imageEditorState.textColor;$('#imagePencilSwatch').style.background=imageEditorState.pencilColor;}
  function remoteImageKey(songId,owner,mode='image'){return `${imageEditScope(owner,mode)}-${String(songId).replace(/[^a-zA-Z0-9_-]/g,'_')}`;}
  function remoteImageRef(songId,owner,mode='image'){
    if(!remoteDb||!remoteDoc)return null;
    return remoteDoc(remoteDb,'imageEdits',remoteImageKey(songId,owner,mode));
  }
  async function loadRemoteImageEdit(songId,owner,mode='image'){
    const editId=remoteImageKey(songId,owner,mode);
    const local=await offlineStoreGet('imageEdits',editId);
    if(!navigator.onLine)return local;
    try{
      await initRemoteSync();
      if(!remoteGetDoc)throw new Error('Firestore todavía no está listo');
      const ref=remoteImageRef(songId,owner,mode);
      if(!ref)throw new Error('No se pudo crear la referencia imageEdits');
      const snap=await remoteGetDoc(ref);
      const remote=snap.exists()?(snap.data()||null):null;
      // Una edición local pendiente nunca debe ser reemplazada por una copia
      // remota anterior. Cuando no hay cambios pendientes, Firestore vuelve a
      // ser la fuente compartida entre dispositivos.
      const latest=(local&&local.pendingSync)?local:(remote||local);
      if(latest){await offlineStorePut('imageEdits',{...latest,editId});cacheEditorImage(latest.originalSrc||latest.original||'');}
      return latest;
    }catch(err){console.warn('Se usará la edición offline',err);return local;}
  }
  async function openImageEditor(songId,owner,mode='image'){
    const song=state.songs.find(x=>x.id===songId);if(!song)return;
    activeImageMode=mode==='songbook'?'songbook':'image';
    const viewerMatchesOwner=owner==='daniel'
      ? activeViewerType==='daniel-image'
      : (activeViewerType==='notes'||activeViewerType==='lyrics');
    returnToImageViewer=Boolean($('#viewerDialog')?.open&&activeViewerSongId===songId&&viewerMatchesOwner);
    activeImageSongId=songId;activeImageOwner=owner;
    $('#imageEditorTitle').textContent=activeImageMode==='songbook'
      ? `Cancionero ${ownerLabel(owner)} · ${song.titulo}`
      : `Imagen ${ownerLabel(owner)} · ${song.titulo}`;
    const editorDialog=$('#imageEditorDialog');
    const uploadTrigger=$('#imageUploadTrigger');
    const uploadWrap=uploadTrigger?.closest('.toolbar-popover-wrap');
    const uploadInput=$('#imageSourceInput');
    const hideUpload=activeImageMode==='songbook';
    // Cancionero Elena y Cancionero Daniel comparten el editor visual, pero
    // nunca deben ofrecer controles para subir, reemplazar o eliminar fotos.
    if(editorDialog){
      editorDialog.classList.toggle('is-songbook-mode',hideUpload);
      editorDialog.dataset.editorMode=activeImageMode;
    }
    if(uploadTrigger){
      uploadTrigger.hidden=hideUpload;
      uploadTrigger.disabled=hideUpload;
      uploadTrigger.style.setProperty('display',hideUpload?'none':'','important');
      uploadTrigger.setAttribute('aria-hidden',hideUpload?'true':'false');
      uploadTrigger.tabIndex=hideUpload?-1:0;
    }
    if(uploadWrap){
      uploadWrap.hidden=hideUpload;
      uploadWrap.style.setProperty('display',hideUpload?'none':'','important');
      uploadWrap.setAttribute('aria-hidden',hideUpload?'true':'false');
    }
    if(uploadInput){uploadInput.disabled=hideUpload;uploadInput.tabIndex=hideUpload?-1:0;}
    if(imageUploadMenu)imageUploadMenu.hidden=true;
    const localRaw=song[visualField(owner,activeImageMode)];
    const remote=await loadRemoteImageEdit(songId,owner,activeImageMode);
    // 6.36.37: el editor usa la misma fuente oficial que el visor. Si existe
    // imageEdits, sus capas siempre prevalecen sobre copias antiguas del objeto canción.
    const raw=remote ? {
      original:remote.originalSrc||remote.original||'',
      canvasWidth:Number(remote.canvasWidth)||1000,
      canvasHeight:Number(remote.canvasHeight)||1300,
      operations:Array.isArray(remote.operations)?remote.operations:[],
      textBoxes:Array.isArray(remote.textBoxes)?remote.textBoxes:[],
      updatedAt:remote.updatedAt||Date.now(),remote:true
    } : (localRaw&&typeof localRaw==='object'?localRaw:{});
    if(remote) song[visualField(owner,activeImageMode)]={...raw};
    const baseSources=[];
    const addBase=value=>{if(!value)return;const v=String(value);if(!baseSources.includes(v))baseSources.push(v);};
    if(activeImageMode==='image'){
      addBase(raw.original);
      // Evitar usar una previsualización compuesta como foto base: el editor debe
      // reconstruir siempre foto + operaciones + cajas editables.
      const fieldValue=localRaw&&typeof localRaw==='object'?(localRaw.original||localRaw.src||localRaw.dataUrl||''):localRaw;
      addBase(fieldValue);
      if(owner==='elena'){
        const fallback=state.notes[slug(song.titulo)];
        (Array.isArray(fallback)?fallback:[fallback]).forEach(value=>{
          if(!value)return;const v=String(value);addBase(v.startsWith('data:')||v.startsWith('http:')||v.startsWith('https:')||v.startsWith('assets/')?v:`assets/anotaciones/${v}`);
        });
      }
    }
    const prepared=activeImageMode==='songbook'?prepareSongbookLayout(raw.textBoxes,raw.operations,raw.canvasWidth||1000,raw.canvasHeight||1300):{canvasWidth:Number(raw.canvasWidth)||1000,canvasHeight:Number(raw.canvasHeight)||1300,textBoxes:Array.isArray(raw.textBoxes)?raw.textBoxes:[],operations:Array.isArray(raw.operations)?raw.operations:[]};
    imageEditorState.sources=baseSources;imageEditorState.original=baseSources[0]||'';imageEditorState.overlay=raw.drawingOverlay||raw.overlay||'';imageEditorState.canvasWidth=prepared.canvasWidth;imageEditorState.canvasHeight=prepared.canvasHeight;imageEditorState.operations=prepared.operations.map(x=>({...x,points:Array.isArray(x.points)?x.points.map(p=>({...p})):[]}));imageEditorState.textBoxes=prepared.textBoxes.map(x=>({...x}));imageEditorState.activeTextBoxId=null;
    Object.assign(imageEditorState,{tool:'pencil',pencilSize:8,eraserSize:100,textSize:9,pencilColor:'#d00000',textColor:'#d00000',drawMode:'free',eraserTarget:'annotations',drawing:false,textBold:false,textItalic:false,textX:.05,textY:.05,scale:1,panX:0,panY:0,textGesture:null});imageInlineText.value='';imageInlineText.hidden=true;
    $('#imageToolPencil').classList.add('is-active');$('#imageToolEraser').classList.remove('is-active');$('#imageTextTool').classList.remove('is-active');syncImageSwatches();resetImageEditorDirty();$('#imageEditorDialog').showModal();requestAnimationFrame(()=>{renderImageEditor();rememberDialogState($('#imageEditorDialog'));});
  }
  const imageUploadMenu=$('#imageUploadOptions');
  $('#imageUploadTrigger').addEventListener('click',e=>{
    e.preventDefault();e.stopPropagation();
    if(activeImageMode==='songbook')return;
    if(!imageUploadMenu.hidden){imageUploadMenu.hidden=true;return;}
    positionPopover(imageUploadMenu,$('#imageUploadTrigger'));
  });
  $('#imageChoosePhotoBtn').addEventListener('click',e=>{
    e.preventDefault();e.stopPropagation();
    if(activeImageMode==='songbook')return;
    const input=$('#imageSourceInput');
    input.disabled=false;
    input.value='';
    // Mantener la apertura dentro del gesto real del usuario. En Firefox/macOS
    // showPicker es más fiable que un click programático sobre un input oculto.
    try{
      if(typeof input.showPicker==='function')input.showPicker();
      else input.click();
    }catch(err){
      try{input.click();}catch(_){toast('No se pudo abrir el selector de archivos');}
    }
    imageUploadMenu.hidden=true;
  });
  $('#imageDeletePhotoBtn').addEventListener('click',()=>{
    imageUploadMenu.hidden=true;
    if(activeImageMode==='songbook')return;
    if(!imageEditorState.original){toast('No hay una foto para eliminar');return;}
    askConfirm('Eliminar fotografía','Se eliminará únicamente la fotografía. Los dibujos y cajas de texto se conservarán sobre un lienzo blanco.',async()=>{
      imageEditorState.original='';
      imageEditorState.sources=[];
      imageEditorState.overlay='';
      renderImageEditor();
      await persistImageEditorLayers(false);
      toast('Fotografía eliminada · lienzo blanco activo');
    },'Eliminar');
  });
  document.addEventListener('pointerdown',e=>{
    if(!imageUploadMenu.hidden&&!e.target.closest('#imageUploadOptions,#imageUploadTrigger'))imageUploadMenu.hidden=true;
  });
  async function compressEditorPhoto(file){
    const dataUrl=await new Promise((resolve,reject)=>{const r=new FileReader();r.onerror=()=>reject(new Error('No se pudo leer la imagen'));r.onload=()=>resolve(String(r.result||''));r.readAsDataURL(file);});
    const img=await new Promise((resolve,reject)=>{const x=new Image();x.onload=()=>resolve(x);x.onerror=()=>reject(new Error('No se pudo abrir la imagen'));x.src=dataUrl;});
    let maxW=1280,maxH=1800,quality=.78,result='';
    for(let pass=0;pass<6;pass++){
      const ratio=Math.min(1,maxW/Math.max(1,img.naturalWidth),maxH/Math.max(1,img.naturalHeight));
      const w=Math.max(1,Math.round(img.naturalWidth*ratio)),h=Math.max(1,Math.round(img.naturalHeight*ratio));
      const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
      const ctx=canvas.getContext('2d',{alpha:false});ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(img,0,0,w,h);
      result=canvas.toDataURL('image/jpeg',quality);
      // Mantener el documento imageEdits con margen bajo el límite de 1 MiB de Firestore.
      if(result.length<=650000)return result;
      quality=Math.max(.48,quality-.08);maxW=Math.round(maxW*.86);maxH=Math.round(maxH*.86);
    }
    if(result.length>780000)throw new Error('La foto sigue siendo demasiado grande; elige una imagen más pequeña');
    return result;
  }
  $('#imageSourceInput').addEventListener('change',async e=>{
    const file=e.target.files?.[0];if(!file)return;
    if(!/^image\/(jpeg|png|webp)$/i.test(file.type)){toast('Selecciona una imagen JPG, PNG o WEBP');e.target.value='';return;}
    if(file.size>20*1024*1024){toast('La imagen supera 20 MB');e.target.value='';return;}
    const proceed=async()=>{
      try{
        toast('Preparando imagen…');
        const compressed=await compressEditorPhoto(file);
        imageEditorState.original=compressed;imageEditorState.sources=[compressed];imageEditorState.overlay='';markImageEditorDirty();
        // Al reemplazar la foto se conservan las operaciones y cajas como capas editables.
        renderImageEditor();
        await persistImageEditorLayers(false);
        toast('Imagen lista para guardar');
      }catch(err){console.error(err);toast(err?.message||'No se pudo preparar la imagen');}
    };
    if(imageEditorState.original)askConfirm('Reemplazar imagen','La fotografía vinculada será reemplazada. Las anotaciones actuales se conservarán en una capa separada.',proceed,'Reemplazar');else await proceed();
  });
  function textBoxLayer(){
    let layer=$('#imageTextBoxLayer');
    if(!layer){layer=document.createElement('div');layer.id='imageTextBoxLayer';layer.className='image-textbox-layer';imageEditorPaper().append(layer);}
    return layer;
  }
  function escapeTextHtml(value){return String(value||'').replace(/[&<>]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[ch])).replace(/\n/g,'<br>');}
  function normalizeTextBoxRichContent(box){
    if(typeof box.html==='string')return;
    let html=escapeTextHtml(box.text||'');
    if(box.bold)html=`<b>${html}</b>`;
    if(box.italic)html=`<i>${html}</i>`;
    box.html=html;
    box.bold=false;box.italic=false;
  }
  function newTextBox(x,y){
    const box={id:`txt-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,x,y,w:.34,h:.13,rotation:0,text:'',html:'',color:imageEditorState.textColor,size:imageEditorState.textSize,bold:false,italic:false,align:'left',locked:false};
    imageEditorState.textBoxes.push(box);imageEditorState.activeTextBoxId=box.id;markImageEditorDirty();renderTextBoxes(true);return box;
  }
  function activeTextBox(){return imageEditorState.textBoxes.find(x=>x.id===imageEditorState.activeTextBoxId)||null;}
  function applyTextBoxStyle(el,box){
    normalizeTextBoxRichContent(box);
    el.style.left=`${box.x*100}%`;el.style.top=`${box.y*100}%`;el.style.width=`${box.w*100}%`;el.style.height=`${box.h*100}%`;el.style.transform=`rotate(${box.rotation||0}deg)`;
    const area=el.querySelector('.text-box-editor');
    if(area&&document.activeElement!==area&&area.innerHTML!==box.html)area.innerHTML=box.html||'';
    if(area){
      box.locked=Boolean(box.locked);
      el.classList.toggle('is-locked',box.locked);
      area.contentEditable=box.locked?'false':'true';
      area.setAttribute('aria-readonly',box.locked?'true':'false');
      const paperWidth=Math.max(1,imageEditorPaper().offsetWidth||1);
      const fontPx=Number(box.fontRatio)>0?Number(box.fontRatio)*paperWidth:Math.max(16,(box.size||9)*3);
      area.style.color=box.color||'#d00000';area.style.fontSize=`${fontPx}px`;area.style.fontWeight='400';area.style.fontStyle='normal';area.style.textAlign=['left','center','right'].includes(box.align)?box.align:'left';
    }
  }
  function renderTextBoxes(focusActive=false){
    const layer=textBoxLayer();layer.innerHTML='';
    imageEditorState.textBoxes.forEach(box=>{
      const el=document.createElement('div');el.className='image-text-box'+(box.id===imageEditorState.activeTextBoxId?' is-selected':'');el.dataset.id=box.id;
      el.innerHTML='<div class="text-box-editor" contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true" aria-label="Caja de texto"></div><button type="button" class="text-box-delete" aria-label="Eliminar texto"><b>×</b><small>Eliminar</small></button><button type="button" class="text-box-align" aria-label="Cambiar alineación del texto"><b>≡</b><small>Alinear</small></button><button type="button" class="text-box-lock" aria-label="Bloquear caja con doble toque"><b>🔓</b><small>Bloquear</small></button><button type="button" class="text-box-move" aria-label="Mover caja"><b>↔</b><small>Mover</small></button><button type="button" class="text-box-rotate" aria-label="Girar caja"><b>↻</b><small>Girar</small></button><button type="button" class="text-box-resize" aria-label="Cambiar tamaño"><b>↘</b><small>Tamaño</small></button>';
      applyTextBoxStyle(el,box);layer.append(el);
      const area=el.querySelector('.text-box-editor');
      const rememberSelection=()=>{const sel=getSelection();if(!sel||!sel.rangeCount)return;const range=sel.getRangeAt(0);if(area.contains(range.commonAncestorContainer))box._selection=range.cloneRange();};
      area.addEventListener('focus',()=>{if(box.locked){area.blur();return;}imageEditorState.activeTextBoxId=box.id;renderTextBoxSelection();updateImageTextFormatButtons(area);setTimeout(keepFocusedTextBoxVisible,60);});
      area.addEventListener('keyup',rememberSelection);area.addEventListener('pointerup',rememberSelection);area.addEventListener('selectstart',()=>setTimeout(rememberSelection,0));
      area.addEventListener('input',()=>{if(box.locked)return;box.html=area.innerHTML;box.text=area.innerText.replace(/\n$/,'');rememberSelection();updateImageTextFormatButtons(area);markImageEditorDirty();scheduleImageTextAutosave();setTimeout(keepFocusedTextBoxVisible,0);});
      area.addEventListener('blur',()=>{if(!box.locked&&imageEditorChangeRevision!==imageEditorSavedRevision)scheduleImageTextAutosave();});
      el.addEventListener('pointerdown',e=>{if(box.locked&&!e.target.closest('button')){imageEditorState.activeTextBoxId=box.id;renderTextBoxSelection();e.preventDefault();e.stopPropagation();}});
      el.querySelector('.text-box-delete').addEventListener('pointerdown',e=>{if(box.locked)return;e.preventDefault();e.stopPropagation();imageEditorState.textBoxes=imageEditorState.textBoxes.filter(x=>x.id!==box.id);imageEditorState.activeTextBoxId=null;markImageEditorDirty();renderTextBoxes();persistImageEditorLayers(false);});
      const alignButton=el.querySelector('.text-box-align');
      const syncAlignButton=()=>{const align=['left','center','right'].includes(box.align)?box.align:'left';alignButton.dataset.align=align;alignButton.querySelector('b').textContent=align==='left'?'≡':align==='center'?'☰':'≣';alignButton.setAttribute('aria-label',`Alineación ${align}. Pulsar para cambiar`);};
      syncAlignButton();
      alignButton.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();});
      alignButton.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(box.locked)return;imageEditorState.activeTextBoxId=box.id;const order=['left','center','right'];const current=order.includes(box.align)?box.align:'left';box.align=order[(order.indexOf(current)+1)%order.length];area.style.textAlign=box.align;syncAlignButton();renderTextBoxSelection();markImageEditorDirty();persistImageEditorLayers(false);});
      const lockButton=el.querySelector('.text-box-lock');
      const syncLockButton=()=>{lockButton.querySelector('b').textContent=box.locked?'🔒':'🔓';lockButton.querySelector('small').textContent=box.locked?'Bloqueada':'Bloquear';lockButton.setAttribute('aria-label',box.locked?'Caja bloqueada. Doble toque para desbloquear':'Caja desbloqueada. Doble toque para bloquear');};
      syncLockButton();
      let lastLockTap=0,lastLockPointer='';
      lockButton.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();});
      lockButton.addEventListener('pointerup',e=>{e.preventDefault();e.stopPropagation();const now=Date.now(),kind=e.pointerType||'mouse';if(kind===lastLockPointer&&now-lastLockTap<430){lastLockTap=0;lastLockPointer='';box.locked=!box.locked;imageEditorState.activeTextBoxId=box.id;syncImageTextBoxesFromDom();markImageEditorDirty();renderTextBoxes();persistImageEditorLayers(false);}else{lastLockTap=now;lastLockPointer=kind;imageEditorState.activeTextBoxId=box.id;renderTextBoxSelection();}});
      bindTextBoxDrag(el.querySelector('.text-box-move'),el,box);
      bindTextBoxResize(el.querySelector('.text-box-resize'),box);
      bindTextBoxRotate(el.querySelector('.text-box-rotate'),box);
    });
    if(focusActive){const area=layer.querySelector(`[data-id="${imageEditorState.activeTextBoxId}"] .text-box-editor`);if(area){try{area.focus({preventScroll:true});}catch(_){area.focus();}const range=document.createRange(),sel=getSelection();range.selectNodeContents(area);range.collapse(false);sel.removeAllRanges();sel.addRange(range);activeTextBox()._selection=range.cloneRange();}}
  }
  function renderTextBoxSelection(){textBoxLayer().querySelectorAll('.image-text-box').forEach(el=>el.classList.toggle('is-selected',el.dataset.id===imageEditorState.activeTextBoxId));}
  function bindTextBoxDrag(handle,el,box){let drag=null;
    handle.addEventListener('pointerdown',e=>{if(box.locked)return;imageEditorState.activeTextBoxId=box.id;renderTextBoxSelection();const paper=imageEditorPaper(),r=paper.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,bx:box.x,by:box.y,w:r.width,h:r.height};handle.setPointerCapture?.(e.pointerId);e.preventDefault();e.stopPropagation();});
    handle.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;box.x=Math.max(-1.5,Math.min(2.5,drag.bx+(e.clientX-drag.x)/drag.w));box.y=Math.max(-1.5,Math.min(2.5,drag.by+(e.clientY-drag.y)/drag.h));applyTextBoxStyle(el,box);e.preventDefault();});
    const end=e=>{if(!drag||drag.id!==e.pointerId)return;drag=null;markImageEditorDirty();persistImageEditorLayers(false);};handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',end);
  }
  function bindTextBoxResize(handle,box){let d=null;handle.addEventListener('pointerdown',e=>{if(box.locked)return;const r=imageEditorPaper().getBoundingClientRect();d={id:e.pointerId,x:e.clientX,y:e.clientY,w:box.w,h:box.h,pw:r.width,ph:r.height};handle.setPointerCapture?.(e.pointerId);e.preventDefault();e.stopPropagation();});handle.addEventListener('pointermove',e=>{if(!d||d.id!==e.pointerId)return;box.w=Math.max(.12,Math.min(2,d.w+(e.clientX-d.x)/d.pw));box.h=Math.max(.07,Math.min(2,d.h+(e.clientY-d.y)/d.ph));applyTextBoxStyle(handle.parentElement,box);e.preventDefault();});const end=e=>{if(d&&d.id===e.pointerId){d=null;markImageEditorDirty();persistImageEditorLayers(false);}};handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',end);}
  function bindTextBoxRotate(handle,box){let d=null;handle.addEventListener('pointerdown',e=>{if(box.locked)return;const r=handle.parentElement.getBoundingClientRect();d={id:e.pointerId,cx:r.left+r.width/2,cy:r.top+r.height/2,start:Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2)),rotation:box.rotation||0};handle.setPointerCapture?.(e.pointerId);e.preventDefault();e.stopPropagation();});handle.addEventListener('pointermove',e=>{if(!d||d.id!==e.pointerId)return;const a=Math.atan2(e.clientY-d.cy,e.clientX-d.cx);box.rotation=d.rotation+(a-d.start)*180/Math.PI;applyTextBoxStyle(handle.parentElement,box);e.preventDefault();});const end=e=>{if(d&&d.id===e.pointerId){d=null;markImageEditorDirty();persistImageEditorLayers(false);}};handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',end);}
  function activeTextEditor(){const box=activeTextBox();return box?textBoxLayer().querySelector(`[data-id="${box.id}"] .text-box-editor`):null;}
  function restoreImageTextSelection(area,box){
    if(!area||!box)return false;
    try{area.focus({preventScroll:true});}catch(_){area.focus();}
    const sel=getSelection();
    if(box._selection&&area.contains(box._selection.commonAncestorContainer)){sel.removeAllRanges();sel.addRange(box._selection);return true;}
    const range=document.createRange();range.selectNodeContents(area);range.collapse(false);sel.removeAllRanges();sel.addRange(range);box._selection=range.cloneRange();return true;
  }
  function updateImageTextFormatButtons(area=activeTextEditor()){
    if(area&&document.activeElement===area){imageEditorState.textBold=document.queryCommandState('bold');imageEditorState.textItalic=document.queryCommandState('italic');}
    $('#imageBold').classList.toggle('is-active',Boolean(imageEditorState.textBold));$('#imageItalic').classList.toggle('is-active',Boolean(imageEditorState.textItalic));
  }
  function applyImageTextCommand(command){
    const box=activeTextBox(),area=activeTextEditor();
    if(!box||!area){imageEditorState[command==='bold'?'textBold':'textItalic']=!imageEditorState[command==='bold'?'textBold':'textItalic'];updateImageTextFormatButtons();return;}
    restoreImageTextSelection(area,box);
    document.execCommand('styleWithCSS',false,false);
    document.execCommand(command,false,null);
    box.html=area.innerHTML;box.text=area.innerText.replace(/\n$/,'');
    const sel=getSelection();if(sel?.rangeCount&&area.contains(sel.getRangeAt(0).commonAncestorContainer))box._selection=sel.getRangeAt(0).cloneRange();
    updateImageTextFormatButtons(area);markImageEditorDirty();persistImageEditorLayers(false);
  }
  function syncInlineTextStyle(){
    const box=activeTextBox();if(box){box.color=imageEditorState.textColor;box.size=imageEditorState.textSize;const el=textBoxLayer().querySelector(`[data-id="${box.id}"]`);if(el)applyTextBoxStyle(el,box);}
    updateImageTextFormatButtons();syncImageSwatches();
  }
  function placeImageTextAt(clientX,clientY){const paper=imageEditorPaper(),r=paper.getBoundingClientRect();const x=(clientX-r.left)/Math.max(1,r.width),y=(clientY-r.top)/Math.max(1,r.height);newTextBox(x,y);}
  function activateImageText(){imageEditorState.tool='text';imageEditorPaper().classList.add('text-mode');$('#imageTextTool').classList.add('is-active');$('#imageToolPencil').classList.remove('is-active');$('#imageToolEraser').classList.remove('is-active');syncInlineTextStyle();}
  function syncImageTextBoxesFromDom(){
    const layer=document.querySelector('#imageTextBoxLayer');
    if(!layer)return;
    layer.querySelectorAll('.image-text-box[data-id]').forEach(el=>{
      const box=imageEditorState.textBoxes.find(item=>item.id===el.dataset.id);
      const area=el.querySelector('.text-box-editor');
      if(!box||!area)return;
      box.html=area.innerHTML;
      box.text=area.innerText.replace(/\n$/,'');
      const paperWidth=Math.max(1,imageEditorPaper().offsetWidth||1);
      const fontPx=parseFloat(area.style.fontSize||getComputedStyle(area).fontSize)||Math.max(16,(box.size||9)*3);
      box.fontRatio=fontPx/paperWidth;
      const align=area.style.textAlign||getComputedStyle(area).textAlign;
      if(['left','center','right'].includes(align))box.align=align;
    });
  }
  function commitImageText(){
    // Copia el contenido visible sin ejecutar una composición pesada en cada cambio de herramienta.
    syncImageTextBoxesFromDom();
    renderTextBoxes();
    scheduleImageTextAutosave();
  }
  let suppressTextClick=false,textHold=0;const imageTextButton=$('#imageTextTool'),imageTextMenu=$('#imageTextOptions');imageTextButton.addEventListener('contextmenu',e=>e.preventDefault());imageTextButton.addEventListener('click',()=>{if(suppressTextClick){suppressTextClick=false;return;}if(!imageTextMenu.hidden){imageTextMenu.hidden=true;return;}activateImageText();});imageTextButton.addEventListener('pointerdown',()=>{clearTimeout(textHold);suppressTextClick=false;textHold=setTimeout(()=>{suppressTextClick=true;activateImageText();positionPopover(imageTextMenu,imageTextButton);},520);});['pointerup','pointercancel'].forEach(n=>imageTextButton.addEventListener(n,()=>clearTimeout(textHold)));
  $$('[data-image-text-color]').forEach(b=>b.addEventListener('click',()=>{imageEditorState.textColor=b.dataset.imageTextColor;$('#imageTextOptions').hidden=true;syncInlineTextStyle();}));
  $$('[data-image-text-size]').forEach(b=>b.addEventListener('click',()=>{imageEditorState.textSize=Number(b.dataset.imageTextSize);$('#imageTextOptions').hidden=true;syncInlineTextStyle();}));
  $('#imageBold').addEventListener('pointerdown',e=>e.preventDefault());
  $('#imageItalic').addEventListener('pointerdown',e=>e.preventDefault());
  $('#imageBold').addEventListener('click',()=>applyImageTextCommand('bold'));
  $('#imageItalic').addEventListener('click',()=>applyImageTextCommand('italic'));
  function activateImagePencil(){
    commitImageText();
    imageEditorState.tool='pencil';
    imageEditorPaper().classList.remove('text-mode');
    $('#imageTextTool').classList.remove('is-active');
    $('#imageToolPencil').classList.add('is-active');
    $('#imageToolEraser').classList.remove('is-active');
    syncImageEraserCursor();
  }
  $('#imageToolPencil').addEventListener('click',e=>{const menu=$('#imagePencilOptions');if(menu&&!menu.hidden){menu.hidden=true;e.preventDefault();return;}activateImagePencil();});
  $$('[data-image-pencil-color]').forEach(b=>b.addEventListener('click',()=>{activateImagePencil();imageEditorState.pencilColor=b.dataset.imagePencilColor;$('#imagePencilOptions').hidden=true;syncImageSwatches();}));
  let imageEraserHold=0;$('#imageToolEraser').addEventListener('pointerdown',e=>{imageEraserHold=setTimeout(()=>positionPopover($('#imageEraserOptions'),e.currentTarget),550);});['pointerup','pointercancel','pointerleave'].forEach(name=>$('#imageToolEraser').addEventListener(name,()=>clearTimeout(imageEraserHold)));
  $('#imageToolEraser').addEventListener('click',()=>{commitImageText();imageEditorState.tool='eraser';imageEditorPaper().classList.remove('text-mode');$('#imageToolEraser').classList.add('is-active');$('#imageToolPencil').classList.remove('is-active');$('#imageTextTool').classList.remove('is-active');syncImageEraserCursor();});
  $$('[data-image-eraser-target]').forEach(btn=>btn.addEventListener('click',()=>{imageEditorState.eraserTarget=btn.dataset.imageEraserTarget;imageEditorState.tool='eraser';$('#imageEraserOptions').hidden=true;syncImageEraserCursor();toast(imageEditorState.eraserTarget==='photo'?'Borrador: parte de la foto':'Borrador: anotaciones');}));
  $$('[data-image-eraser-size]').forEach(btn=>btn.addEventListener('click',()=>{imageEditorState.eraserSize=Number(btn.dataset.imageEraserSize);imageEditorState.tool='eraser';$('#imageEraserOptions').hidden=true;syncImageEraserCursor();}));
  function finishImagePencilOptionChange(control){
    activateImagePencil();
    const menu=$('#imagePencilOptions');
    if(menu)menu.hidden=true;
    control?.blur?.();
  }
  $('#imageDrawSize').addEventListener('change',e=>{
    imageEditorState.pencilSize=Number(e.target.value);
    finishImagePencilOptionChange(e.currentTarget);
  });
  $('#imageDrawMode').addEventListener('change',e=>{
    imageEditorState.drawMode=e.target.value;
    finishImagePencilOptionChange(e.currentTarget);
  });
  function imagePoint(e){const c=imageEditorCanvas(),r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*c.width/r.width,y:(e.clientY-r.top)*c.height/r.height};}
  function imageEraserCursor(){
    let cursor=$('#imageEraserCursor');
    if(!cursor){cursor=document.createElement('div');cursor.id='imageEraserCursor';cursor.className='image-eraser-cursor';cursor.hidden=true;$('#imageEditorStage').append(cursor);}
    return cursor;
  }
  function syncImageEraserCursor(e){
    const cursor=imageEraserCursor(),active=imageEditorState.tool==='eraser';
    imageEditorPaper().classList.toggle('eraser-mode',active);
    if(!active){cursor.hidden=true;return;}
    const canvas=imageEditorCanvas(),rect=canvas.getBoundingClientRect();
    const diameter=Math.max(6,imageEditorState.eraserSize*(rect.width/Math.max(1,canvas.width)));
    cursor.style.width=`${diameter}px`;cursor.style.height=`${diameter}px`;
    cursor.dataset.target=imageEditorState.eraserTarget;
    if(e){const stageRect=$('#imageEditorStage').getBoundingClientRect();cursor.style.left=`${e.clientX-stageRect.left}px`;cursor.style.top=`${e.clientY-stageRect.top}px`;cursor.hidden=false;}
  }
  function hideImageEraserCursor(e){if(!e||e.pointerType!=='mouse')imageEraserCursor().hidden=true;}
  function arrowTangent(path,atEnd=true){if(!path||path.length<2)return null;const edge=atEnd?path.length-1:0,step=atEnd?-1:1,tip=path[edge];let i=edge+step;while(i>=0&&i<path.length){const q=path[i];if(Math.hypot(tip.x-q.x,tip.y-q.y)>=Math.max(5,imageEditorState.pencilSize*.8))return {from:q,tip};i+=step;}const q=path[Math.max(0,Math.min(path.length-1,edge+step))];return {from:q,tip};}
  function strokeArrow(ctx,path,both=false){const len=Math.max(18,imageEditorState.pencilSize*3);const head=t=>{const ang=Math.atan2(t.tip.y-t.from.y,t.tip.x-t.from.x);ctx.moveTo(t.tip.x,t.tip.y);ctx.lineTo(t.tip.x-len*Math.cos(ang-Math.PI/6),t.tip.y-len*Math.sin(ang-Math.PI/6));ctx.moveTo(t.tip.x,t.tip.y);ctx.lineTo(t.tip.x-len*Math.cos(ang+Math.PI/6),t.tip.y-len*Math.sin(ang+Math.PI/6));};const end=arrowTangent(path,true);if(end)head(end);if(both){const start=arrowTangent(path,false);if(start)head(start);}}
  imageEditorCanvas().addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&imageEditorState.pointers.size>1)return;const pencilMenu=$('#imagePencilOptions');if(pencilMenu&&!pencilMenu.hidden){pencilMenu.hidden=true;activateImagePencil();}if(imageEditorState.tool==='text')return;syncImageEraserCursor(e);e.preventDefault();imageEditorState.drawing=true;imageEditorState.last=imagePoint(e);imageEditorState.path=[imageEditorState.last];e.currentTarget.setPointerCapture(e.pointerId);});
  imageEditorCanvas().addEventListener('pointermove',e=>{syncImageEraserCursor(e);if(imageEditorState.pointers.size>=2)return;if(!imageEditorState.drawing)return;e.preventDefault();const p=imagePoint(e),target=imageEditorState.tool==='eraser'&&imageEditorState.eraserTarget==='photo'?imageBaseCanvas():imageEditorCanvas(),ctx=target.getContext('2d');ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=imageEditorState.tool==='eraser'?imageEditorState.eraserSize:imageEditorState.pencilSize;ctx.strokeStyle=imageEditorState.pencilColor;ctx.globalCompositeOperation=imageEditorState.tool==='eraser'?'destination-out':'source-over';ctx.beginPath();ctx.moveTo(imageEditorState.last.x,imageEditorState.last.y);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.restore();imageEditorState.last=p;imageEditorState.path.push(p);});
  const finishImageDraw=e=>{hideImageEraserCursor(e);if(!imageEditorState.drawing)return;imageEditorState.drawing=false;if(imageEditorState.tool==='pencil'&&imageEditorState.drawMode!=='free'&&imageEditorState.path.length>1){const ctx=imageEditorContext();ctx.save();ctx.strokeStyle=imageEditorState.pencilColor;ctx.lineWidth=imageEditorState.pencilSize;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();strokeArrow(ctx,imageEditorState.path,imageEditorState.drawMode==='double-arrow');ctx.stroke();ctx.restore();}if(imageEditorState.path.length>1){imageEditorState.operations.push(operationFromCurrentPath());markImageEditorDirty();}pushImageHistory();persistImageEditorLayers(false);};imageEditorCanvas().addEventListener('pointerup',finishImageDraw);imageEditorCanvas().addEventListener('pointercancel',finishImageDraw);imageEditorCanvas().addEventListener('pointerenter',e=>syncImageEraserCursor(e));imageEditorCanvas().addEventListener('pointerleave',e=>{if(!imageEditorState.drawing)imageEraserCursor().hidden=true;});
  $('#imageUndo').addEventListener('click',()=>{if(imageEditorState.undo.length<=1)return;imageEditorState.redo.push(imageEditorState.undo.pop());restoreImageSnapshot(imageEditorState.undo.at(-1));updateImageHistory();});$('#imageRedo').addEventListener('click',()=>{if(!imageEditorState.redo.length)return;const x=imageEditorState.redo.pop();imageEditorState.undo.push(x);restoreImageSnapshot(x);updateImageHistory();});
  let imageKeyboardRestorePanY=null;
  function restoreImageViewportAfterKeyboard(){
    if(imageKeyboardRestorePanY===null)return;
    imageEditorState.panY=imageKeyboardRestorePanY;imageKeyboardRestorePanY=null;applyImageTransform();
  }
  function keepFocusedTextBoxVisible(){
    const dialog=$('#imageEditorDialog'),vv=window.visualViewport,area=document.activeElement?.closest?.('.text-box-editor');
    if(!dialog?.open||!vv||!area||area.contentEditable==='false')return;
    const viewportBottom=vv.offsetTop+vv.height,viewportTop=vv.offsetTop,margin=18,toolbarGap=62;
    const rect=area.getBoundingClientRect();
    if(vv.height>=window.innerHeight*.82){restoreImageViewportAfterKeyboard();return;}
    if(imageKeyboardRestorePanY===null)imageKeyboardRestorePanY=imageEditorState.panY;
    let shift=0;
    if(rect.bottom>viewportBottom-margin)shift=rect.bottom-(viewportBottom-margin);
    else if(rect.top<viewportTop+toolbarGap)shift=rect.top-(viewportTop+toolbarGap);
    if(Math.abs(shift)>1){imageEditorState.panY-=shift;applyImageTransform();}
  }
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize',()=>requestAnimationFrame(keepFocusedTextBoxVisible));
    window.visualViewport.addEventListener('scroll',()=>requestAnimationFrame(keepFocusedTextBoxVisible));
  }
  document.addEventListener('focusout',e=>{if(e.target?.classList?.contains('text-box-editor'))setTimeout(()=>{if(!document.activeElement?.classList?.contains('text-box-editor'))restoreImageViewportAfterKeyboard();},180);},true);
  const imageStage=$('#imageEditorStage');
  let nativeTouchPinch=null;
  const touchCenterAndDistance=touches=>{
    const a=touches[0],b=touches[1],r=imageStage.getBoundingClientRect();
    return {cx:(a.clientX+b.clientX)/2-r.left,cy:(a.clientY+b.clientY)/2-r.top,distance:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))};
  };
  // iPhone/Android: una sola ruta táctil para el pellizco. Evita que Safari procese
  // a la vez GestureEvent + PointerEvent, que era lo que desplazaba la imagen.
  imageStage.addEventListener('touchstart',e=>{
    if(e.touches.length!==2)return;
    e.preventDefault();
    const g=touchCenterAndDistance(e.touches);
    nativeTouchPinch={distance:g.distance,scale:imageEditorState.scale,localX:(g.cx-imageEditorState.panX)/imageEditorState.scale,localY:(g.cy-imageEditorState.panY)/imageEditorState.scale};
    imageEditorState.pinch=null;
    imageEditorState.pointers.clear();
    if(imageEditorState.drawing){imageEditorState.drawing=false;imageEditorState.path=[];restoreImageSnapshot(imageEditorState.undo.at(-1));}
  },{passive:false,capture:true});
  imageStage.addEventListener('touchmove',e=>{
    if(!nativeTouchPinch||e.touches.length!==2)return;
    e.preventDefault();
    const g=touchCenterAndDistance(e.touches),raw=g.distance/nativeTouchPinch.distance;
    const next=Math.max(.12,Math.min(20,nativeTouchPinch.scale*Math.pow(raw,.9)));
    imageEditorState.scale=next;
    imageEditorState.panX=g.cx-nativeTouchPinch.localX*next;
    imageEditorState.panY=g.cy-nativeTouchPinch.localY*next;
    applyImageTransform();
  },{passive:false,capture:true});
  const finishNativeTouchPinch=e=>{if(e.touches.length<2)nativeTouchPinch=null;};
  imageStage.addEventListener('touchend',finishNativeTouchPinch,{passive:true,capture:true});
  imageStage.addEventListener('touchcancel',()=>{nativeTouchPinch=null;},{passive:true,capture:true});
  // 6.36.33 · Visor Mac robusto y lienzo blanco sin imagen.
  // - Safari/Chrome envían el pellizco como wheel + ctrlKey.
  // - El desplazamiento fino del trackpad mueve la hoja.
  // - La rueda física del mouse conserva el zoom centrado en el cursor.
  let imageWheelFrame=0,imageWheelZoomDelta=0,imageWheelX=0,imageWheelY=0;
  imageStage.addEventListener('wheel',e=>{
    e.preventDefault();
    const dx=Number.isFinite(e.deltaX)?e.deltaX:0;
    const dy=Number.isFinite(e.deltaY)?e.deltaY:0;
    const looksLikeTrackpadScroll=!e.ctrlKey&&e.deltaMode===0&&(Math.abs(dx)>0.01||Math.abs(dy)<48);
    if(looksLikeTrackpadScroll){
      // Dos dedos: mover la hoja sin límites artificiales.
      imageEditorState.panX-=dx;
      imageEditorState.panY-=dy;
      applyImageTransform();
      return;
    }
    // Pellizco o rueda física: acumular eventos y aplicar un solo cambio por frame.
    imageWheelZoomDelta+=Math.max(-36,Math.min(36,dy));
    imageWheelX=e.clientX;imageWheelY=e.clientY;
    if(imageWheelFrame)return;
    imageWheelFrame=requestAnimationFrame(()=>{
      const delta=imageWheelZoomDelta;imageWheelZoomDelta=0;imageWheelFrame=0;
      const sensitivity=e.ctrlKey?0.00115:0.00165;
      const factor=Math.max(.94,Math.min(1.06,Math.exp(-delta*sensitivity)));
      zoomImageAt(imageWheelX,imageWheelY,factor);
    });
  },{passive:false});
  // Safari puede emitir GestureEvent en algunas versiones/PWA.
  let safariGesture=null;
  imageStage.addEventListener('gesturestart',e=>{
    e.preventDefault();
    if(nativeTouchPinch)return;
    const r=imageStage.getBoundingClientRect();
    const clientX=Number.isFinite(e.clientX)&&e.clientX?e.clientX:r.left+r.width/2;
    const clientY=Number.isFinite(e.clientY)&&e.clientY?e.clientY:r.top+r.height/2;
    const cx=clientX-r.left,cy=clientY-r.top;
    safariGesture={startScale:imageEditorState.scale,localX:(cx-imageEditorState.panX)/imageEditorState.scale,localY:(cy-imageEditorState.panY)/imageEditorState.scale};
  },{passive:false});
  imageStage.addEventListener('gesturechange',e=>{
    e.preventDefault();if(nativeTouchPinch||!safariGesture)return;
    const r=imageStage.getBoundingClientRect();
    const clientX=Number.isFinite(e.clientX)&&e.clientX?e.clientX:r.left+r.width/2;
    const clientY=Number.isFinite(e.clientY)&&e.clientY?e.clientY:r.top+r.height/2;
    const cx=clientX-r.left,cy=clientY-r.top;
    const next=Math.max(.12,Math.min(20,safariGesture.startScale*Math.pow(Math.max(.05,Number(e.scale)||1),.82)));
    imageEditorState.scale=next;
    imageEditorState.panX=cx-safariGesture.localX*next;
    imageEditorState.panY=cy-safariGesture.localY*next;
    applyImageTransform();
  },{passive:false});
  imageStage.addEventListener('gestureend',e=>{e.preventDefault();safariGesture=null;},{passive:false});
  imageStage.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&nativeTouchPinch)return;imageEditorState.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(imageEditorState.pointers.size===2){
    // El segundo dedo convierte inmediatamente el gesto en zoom y cancela cualquier trazo iniciado por el primero.
    if(imageEditorState.drawing){imageEditorState.drawing=false;imageEditorState.path=[];restoreImageSnapshot(imageEditorState.undo.at(-1));}
    const [a,b]=[...imageEditorState.pointers.values()],r=imageStage.getBoundingClientRect();
    const cx=(a.x+b.x)/2-r.left,cy=(a.y+b.y)/2-r.top;
    imageEditorState.pinch={
      distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),
      scale:imageEditorState.scale,
      // Coordenadas locales del escenario: evita que iPhone desplace la imagen abajo/derecha.
      localX:(cx-imageEditorState.panX)/imageEditorState.scale,
      localY:(cy-imageEditorState.panY)/imageEditorState.scale
    };
    imageEditorState.panning=null;imageEditorState.textGesture=null;
  }else if(imageEditorState.tool==='text'&&!e.target.closest('.image-text-box,.egm-editor-toolbar')){imageEditorState.textGesture={id:e.pointerId,x:e.clientX,y:e.clientY,panX:imageEditorState.panX,panY:imageEditorState.panY,moved:false};}else if(e.target===imageStage){imageEditorState.panning={id:e.pointerId,x:e.clientX,y:e.clientY,panX:imageEditorState.panX,panY:imageEditorState.panY};imageStage.setPointerCapture?.(e.pointerId);}},true);
  imageStage.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&nativeTouchPinch)return;if(imageEditorState.pointers.has(e.pointerId))imageEditorState.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(imageEditorState.pointers.size===2&&imageEditorState.pinch){
    const [a,b]=[...imageEditorState.pointers.values()],d=Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),r=imageStage.getBoundingClientRect(),cx=(a.x+b.x)/2-r.left,cy=(a.y+b.y)/2-r.top;
    const pinch=imageEditorState.pinch;
    // Escala absoluta desde el inicio del gesto: evita acumular errores y que la imagen derive abajo/derecha.
    const raw=d/pinch.distance;
    const next=Math.max(.12,Math.min(20,pinch.scale*Math.pow(raw,.82)));
    imageEditorState.scale=next;
    imageEditorState.panX=cx-pinch.localX*next;
    imageEditorState.panY=cy-pinch.localY*next;
    applyImageTransform();e.preventDefault();
  }else if(imageEditorState.textGesture?.id===e.pointerId){const dx=e.clientX-imageEditorState.textGesture.x,dy=e.clientY-imageEditorState.textGesture.y;if(Math.hypot(dx,dy)>6)imageEditorState.textGesture.moved=true;if(imageEditorState.textGesture.moved){imageEditorState.panX=imageEditorState.textGesture.panX+dx;imageEditorState.panY=imageEditorState.textGesture.panY+dy;applyImageTransform();e.preventDefault();}}else if(imageEditorState.panning?.id===e.pointerId){imageEditorState.panX=imageEditorState.panning.panX+e.clientX-imageEditorState.panning.x;imageEditorState.panY=imageEditorState.panning.panY+e.clientY-imageEditorState.panning.y;applyImageTransform();e.preventDefault();}},true);
  const endImagePointer=e=>{const tg=imageEditorState.textGesture?.id===e.pointerId?imageEditorState.textGesture:null;imageEditorState.pointers.delete(e.pointerId);if(imageEditorState.pointers.size<2)imageEditorState.pinch=null;if(tg&&!tg.moved&&imageEditorState.tool==='text'){imageTextMenu.hidden=true;placeImageTextAt(e.clientX,e.clientY);}if(imageEditorState.textGesture?.id===e.pointerId)imageEditorState.textGesture=null;if(imageEditorState.panning?.id===e.pointerId)imageEditorState.panning=null;};imageStage.addEventListener('pointerup',endImagePointer,true);imageStage.addEventListener('pointercancel',endImagePointer,true);
  function drawTextBoxesToContext(ctx,w,h){
    imageEditorState.textBoxes.forEach(box=>{if(!String(box.text||'').trim())return;ctx.save();const x=box.x*w,y=box.y*h,bw=box.w*w,bh=box.h*h;ctx.translate(x+bw/2,y+bh/2);ctx.rotate((box.rotation||0)*Math.PI/180);ctx.translate(-bw/2,-bh/2);const fontSize=Number(box.fontRatio)>0?Number(box.fontRatio)*w:Math.max(18,(box.size||9)*3)*(w/Math.max(1,imageEditorPaper().offsetWidth));ctx.fillStyle=box.color||'#d00000';ctx.font=`${box.italic?'italic ':''}${box.bold?'700':'400'} ${fontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;ctx.textBaseline='top';const align=['left','center','right'].includes(box.align)?box.align:'left';ctx.textAlign=align;const textX=align==='left'?0:align==='center'?bw/2:bw;const lineHeight=fontSize*1.25,maxWidth=Math.max(fontSize*2,bw);drawWrappedCanvasText(ctx,box.text||'',{x:textX,y:0,maxWidth,maxHeight:bh,lineHeight});ctx.restore();});
  }
  function serializeImageTextBox(box){
    // Firestore solo recibe datos simples. Rangos de selección, nodos DOM y
    // otras propiedades temporales del editor nunca deben salir del navegador.
    const clean={};
    for(const [key,value] of Object.entries(box||{})){
      if(key.startsWith('_'))continue;
      if(value===undefined||typeof value==='function')continue;
      if(value===null||['string','number','boolean'].includes(typeof value))clean[key]=value;
      else if(Array.isArray(value))clean[key]=value.map(item=>item&&typeof item==='object'?JSON.parse(JSON.stringify(item)):item);
      else if(value&&value.constructor===Object)clean[key]=JSON.parse(JSON.stringify(value));
    }
    clean.align=['left','center','right'].includes(clean.align)?clean.align:'left';
    return clean;
  }
  async function saveImageEditorVectorsRemote(){
    syncImageTextBoxesFromDom();
    const stamp=Date.now();
    const editId=remoteImageKey(activeImageSongId,activeImageOwner,activeImageMode);
    const metadata={editId,songId:activeImageSongId,owner:activeImageOwner,mode:activeImageMode,originalSrc:activeImageMode==='songbook'?'':(imageEditorState.original||''),canvasWidth:imageBaseCanvas().width||imageEditorState.canvasWidth||1000,canvasHeight:imageBaseCanvas().height||imageEditorState.canvasHeight||1300,operations:(imageEditorState.operations||[]).map(op=>({...op,points:(op.points||[]).map(p=>({...p}))})),textBoxes:imageEditorState.textBoxes.map(serializeImageTextBox),updatedAt:stamp,format:'vector-v4',source:'imageEdits',pendingSync:true};
    // El guardado local siempre ocurre primero y nunca depende de internet.
    await offlineStorePut('imageEdits',metadata);
    await offlineStorePut('pendingSync',metadata);
    cacheEditorImage(metadata.originalSrc);
    if(!navigator.onLine)return metadata;
    try{
      await initRemoteSync();
      if(!remoteSetDoc||!remoteGetDoc)throw new Error('Firestore todavía no está listo');
      // La foto elegida se comprime antes de llegar aquí y se guarda junto a las capas.
      // Así queda visible también en otros dispositivos sin depender de Firebase Storage.
      const originalSrc=String(metadata.originalSrc||'');
      if(originalSrc.startsWith('data:')&&originalSrc.length>780000)throw new Error('La foto supera el tamaño seguro para Firestore');
      const remotePayload={...metadata,originalSrc,pendingSync:false,syncedAt:Date.now()};
      const ref=remoteImageRef(activeImageSongId,activeImageOwner,activeImageMode);
      if(!ref)throw new Error('No se pudo crear el documento remoto de la edición');
      const timeout=new Promise((_,reject)=>setTimeout(()=>reject(new Error('Firestore tardó demasiado en responder')),15000));
      await Promise.race([remoteSetDoc(ref,remotePayload,{merge:false}),timeout]);
      const check=await Promise.race([remoteGetDoc(ref),timeout]);
      const remote=check.exists()?check.data():null;
      if(!remote||Number(remote.updatedAt)!==stamp||remote.source!=='imageEdits')throw new Error('Firestore no confirmó la edición en imageEdits/'+editId);
      const synced={...metadata,...remote,pendingSync:false};
      await offlineStorePut('imageEdits',synced);
      await offlineStoreDelete('pendingSync',editId);
      console.info('[EGM imageEdits] guardado confirmado:',editId,remote.updatedAt);
      return synced;
    }catch(err){
      console.warn('Guardado local; sincronización pendiente',err);
      return metadata;
    }
  }
  async function refreshOpenImageViewer(edit,song,owner,mode='image'){
    const viewer=$('#viewerDialog');
    const expectedType=mode==='songbook'?(owner==='daniel'?'daniel':'lyrics'):(owner==='daniel'?'daniel-image':'notes');
    if(!viewer?.open)return false;
    // El editor puede cerrarse antes de que Safari actualice la pila de dialogs.
    // Forzamos el visor activo a la canción recién guardada y pintamos la copia
    // en memoria, sin esperar otra lectura de Firestore.
    activeViewerSongId=song.id;
    activeViewerType=expectedType;
    $('#viewerTitle').textContent=`${expectedType==='daniel-image'?'Imagen Daniel':expectedType==='lyrics'?'Letra':expectedType==='daniel'?'Daniel':'Imagen'} · ${song.titulo}`;
    const normalized={...edit,originalSrc:edit?.originalSrc||edit?.original||'',operations:Array.isArray(edit?.operations)?edit.operations:[],textBoxes:Array.isArray(edit?.textBoxes)?edit.textBoxes:[]};
    const content=$('#viewerContent');
    content.innerHTML='';
    content.classList.remove('is-note-viewer');
    const ok=await showComposedViewerEdit(content,normalized,song,owner,mode);
    if(!ok){
      const src=mode==='songbook'
        ? (normalized.originalSrc||'')
        : (normalized.originalSrc||imageCandidates(song,owner)[0]);
      if(src)return showViewerImage(content,src,song);
    }
    return ok;
  }

  async function persistImageEditorLayers(syncRemote=false){
    syncImageTextBoxesFromDom();
    const song=state.songs.find(x=>x.id===activeImageSongId);if(!song)return false;
    const composite=imageEditorComposite();
    let saved={original:activeImageMode==='songbook'?'':(imageEditorState.original||imageCandidates(song,activeImageOwner)[0]||''),canvasWidth:imageBaseCanvas().width||imageEditorState.canvasWidth||1000,canvasHeight:imageBaseCanvas().height||imageEditorState.canvasHeight||1300,operations:(imageEditorState.operations||[]).map(op=>({...op,points:(op.points||[]).map(p=>({...p}))})),textBoxes:imageEditorState.textBoxes.map(serializeImageTextBox),composite,updatedAt:Date.now()};
    if(syncRemote){const remote=await saveImageEditorVectorsRemote();saved={original:remote.originalSrc,canvasWidth:remote.canvasWidth||1000,canvasHeight:remote.canvasHeight||1300,operations:remote.operations,textBoxes:remote.textBoxes,composite,updatedAt:remote.updatedAt,remote:!remote.pendingSync,pendingSync:Boolean(remote.pendingSync)};}
    song[visualField(activeImageOwner,activeImageMode)]=saved;
    const ci=state.customSongs.findIndex(x=>x.id===song.id);if(ci>=0)state.customSongs[ci]={...song};else state.songEdits[song.id]={...song};
    saveStateLocalOnly();renderSongbookList();renderSongs();
    return saved;
  }

  // 6.36.54 · El visor que queda debajo se actualiza cuando el dialog del editor
  // realmente terminó de cerrarse. Safari/iOS no siempre repinta un dialog inferior
  // mientras el superior sigue en la pila modal.
  $('#imageEditorDialog').addEventListener('close',()=>{
    clearTimeout(imageTextAutosaveTimer);
    const pending=pendingViewerRefresh;
    pendingViewerRefresh=null;
    returnToImageViewer=false;
    if(!pending)return;
    requestAnimationFrame(()=>requestAnimationFrame(async()=>{
      const song=state.songs.find(x=>x.id===pending.songId);
      const expectedType=pending.mode==='songbook'?(pending.owner==='daniel'?'daniel':'lyrics'):(pending.owner==='daniel'?'daniel-image':'notes');
      if(!song||!$('#viewerDialog')?.open||activeViewerSongId!==pending.songId||activeViewerType!==expectedType)return;
      try{
        // Invalida cualquier lectura remota antigua iniciada cuando se abrió el visor.
        viewerRenderGeneration++;
        await refreshOpenImageViewer(pending.edit,song,pending.owner,pending.mode||'image');
      }catch(err){
        console.error('No se pudo redibujar el visor abierto después de cerrar el editor',err);
      }
    }));
  });
  $('#saveImageEditorBtn').addEventListener('click',()=>{
    commitImageText();
    const song=state.songs.find(x=>x.id===activeImageSongId);if(!song)return;
    const saveSongId=activeImageSongId;
    const saveOwner=activeImageOwner;
    askConfirm('Guardar imagen',`Se guardarán las capas de ${ownerLabel(saveOwner)} para “${song.titulo}”.`,async()=>{
      const btn=$('#saveImageEditorBtn');
      btn.disabled=true;
      btn.textContent='Guardando…';
      toast('Guardando…');
      try{
        // Guardar primero la edición completa en IndexedDB y Firestore.
        // El editor solo se cierra después de que la copia local quede confirmada.
        clearTimeout(imageTextAutosaveTimer);
        const saved=await persistImageEditorLayers(true);
        if(!saved)throw new Error('No se pudo preparar la edición');
        markImageEditorSaved();
        const editId=remoteImageKey(saveSongId,saveOwner,activeImageMode);
        const local=await offlineStoreGet('imageEdits',editId);
        const savedSong=state.songs.find(x=>x.id===saveSongId)||song;
        const immediateEdit={...saved,originalSrc:saved.originalSrc||saved.original||'',operations:Array.isArray(saved.operations)?saved.operations:[],textBoxes:Array.isArray(saved.textBoxes)?saved.textBoxes:[]};
        savedSong[visualField(saveOwner,activeImageMode)]={
          original:immediateEdit.originalSrc||immediateEdit.original||'',
          canvasWidth:immediateEdit.canvasWidth||1000,
          canvasHeight:immediateEdit.canvasHeight||1300,
          operations:Array.isArray(immediateEdit.operations)?immediateEdit.operations:[],
          textBoxes:Array.isArray(immediateEdit.textBoxes)?immediateEdit.textBoxes:[],
          updatedAt:immediateEdit.updatedAt||Date.now(),
          remote:!immediateEdit.pendingSync
        };
        visualContentCache.set(visualCacheKey(saveSongId,saveOwner,activeImageMode),imageEditHasVisibleContent(immediateEdit));
        // 6.36.54: no refrescar mientras el editor todavía está por encima.
        // Guardamos una orden pendiente y el evento real `close` del dialog redibuja
        // exactamente el visor que queda visible debajo. Esto también cubre el caso
        // en que el usuario pulsa la X después de haber guardado.
        if(returnToImageViewer){
          pendingViewerRefresh={edit:immediateEdit,songId:saveSongId,owner:saveOwner,mode:activeImageMode};
        }
        rememberDialogState($('#imageEditorDialog'));
        dialogBaselines.delete($('#imageEditorDialog'));
        $('#imageEditorDialog').close();
        toast(local?.pendingSync
          ? 'Guardado en el dispositivo · pendiente de sincronización'
          : `Guardado y sincronizado · imageEdits/${editId}`);
      }catch(err){
        console.error('No se pudo guardar la imagen',err);
        toast(`No se guardó: ${err.message||'revisa Firestore'}`);
      }finally{
        btn.disabled=false;
        btn.textContent='Guardar';
      }
    },'Guardar');
  });

  const viewerEdit=$('#viewerEditBtn');
  let viewerEditHold=0;
  viewerEdit.addEventListener('pointerdown',()=>{viewerEditHold=setTimeout(()=>{const song=state.songs.find(x=>x.id===activeViewerSongId);if(!song)return;if(activeViewerType==='lyrics'){openImageEditor(song.id,'elena','songbook');}else if(activeViewerType==='daniel'){openImageEditor(song.id,'daniel','songbook');}else if(activeViewerType==='notes'){openImageEditor(song.id,'elena','image');}else if(activeViewerType==='daniel-image'){openImageEditor(song.id,'daniel','image');}},650);});
  ['pointerup','pointercancel','pointerleave'].forEach(name=>viewerEdit.addEventListener(name,()=>clearTimeout(viewerEditHold)));


  function bindImageInput(id,setter){const el=$(id);if(!el)return;el.addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;if(!/^image\/(jpeg|png|webp)$/i.test(f.type))return toast('Selecciona una imagen JPG, PNG o WEBP');const r=new FileReader();r.onload=()=>setter(r.result);r.readAsDataURL(f);});}
  bindImageInput('#newSongDanielNotes',v=>state.newSongDanielNotes=v);
  bindImageInput('#editSongDanielNotes',v=>state.editSongDanielNotes=v);

  // 6.36.79 · Cancionero Daniel abre directamente con un toque/clic.
  // Se eliminó por completo el menú por pulsación sostenida Cancionero/Imagen.


  // El zoom por doble toque se bloquea con touch-action: manipulation en CSS.
  // No cancelamos touchend: Android necesita completar ambos pointerup para detectar el doble toque.
  document.addEventListener('dblclick',event=>{
    if(event.target.closest('button,.song-action,.mini-btn,[role="button"]')) event.preventDefault();
  },{passive:false,capture:true});


  /*
   * EGP CONFIG LAN CONSOLIDADA V86
   * EGP_CORE_SHOW_AUTHORITY_V1
   *
   * 8788 recibe configuración + sesión + revisión + cronómetro.
   * 8790 conserva su contrato histórico de pedidos.
   */
  const EGP_REQUESTS_LAN_URL=EGP_AUDIT_LOCAL?'http://10.10.10.2:8796':(location.hostname==='elenagirjoaba.com'?location.origin+'/__egp_lan':'http://10.10.10.2:8790');

  async function egpPublicarConfigLan(data={}){
    const cfg=state.config||{};
    const active=
      ('show_activo' in data)
        ? data.show_activo===true
        : Boolean(state.config);

    const explicitStart=
      ('inicio_show' in data)
        ? Number(data.inicio_show)||0
        : 0;

    const configStart=
      cfg.startedAt
        ? new Date(cfg.startedAt).getTime()
        : 0;

    const rememberedStart=
      Number(
        latestRemoteState?.inicio_show ||
        latestRemoteState?.show_id ||
        0
      )||0;

    const startValue=
      active
        ? (
            explicitStart ||
            configStart ||
            rememberedStart ||
            Date.now()
          )
        : 0;

    const showId=String(
      startValue ||
      latestRemoteState?.show_id ||
      ''
    );

    const sessionId=String(
      data.show_session_id ||
      (
        showId && showId!=='0'
          ? `show-${showId}`
          : ''
      )
    );

    const enabled=
      ('pedidos_panel' in data)
        ? (
            active &&
            data.pedidos_panel===true
          )
        : (
            active &&
            cfg.requests===true
          );

    const mode=
      ('pedidos_modo' in data)
        ? (
            data.pedidos_modo==='uno_por_turno'
              ? 'uno_por_turno'
              : 'libre'
          )
        : (
            cfg.requestsMode==='uno_por_turno'
              ? 'uno_por_turno'
              : 'libre'
          );

    const repertoire=
      ('lista_activa' in data)
        ? String(data.lista_activa||'todas')
        : String(cfg.repertoire||'todas');

    const repertoireName=
      ('repertorio_nombre' in data)
        ? String(data.repertorio_nombre||'')
        : String(cfg.repertoireName||'');

    const ids=
      Array.isArray(data.repertorio_activo_ids)
        ? data.repertorio_activo_ids.map(String)
        : (
            repertoire==='todas'
              ? state.songs
              : state.songs.filter(
                  song=>
                    (song.listas||[]).includes(
                      repertoire
                    )
                )
          ).map(song=>String(song.id));

    const whatsappRequested=
      ('pedidos_whatsapp' in data)
        ? data.pedidos_whatsapp===true
        : cfg.whatsapp===true;

    const whatsapp=
      active &&
      !enabled &&
      whatsappRequested;

    const publicQueue=
      ('mostrar_cola' in data)
        ? data.mostrar_cola!==false
        : cfg.publicQueue!==false;

    const venue=
      ('lugar' in data)
        ? String(data.lugar||'')
        : String(cfg.venue||'');

    const profile=
      ('perfil_clientes' in data)
        ? String(
            data.perfil_clientes||''
          )
        : String(cfg.profile||'');

    const advertising=
      ('uso_publicidad' in data)
        ? data.uso_publicidad===true
        : cfg.advertising===true;

    const timerElapsed=
      active
        ? Math.max(
            0,
            Number(
              ('cronometro_elapsed_ms' in data)
                ? data.cronometro_elapsed_ms
                : showTimer.elapsedMs
            )||0
          )
        : 0;

    const timerRunning=
      active &&
      (
        ('cronometro_running' in data)
          ? data.cronometro_running===true
          : showTimer.running===true
      );

    const timerStarted=
      timerRunning
        ? Number(
            ('cronometro_started_at' in data)
              ? data.cronometro_started_at
              : showTimer.startedAt
          )||0
        : 0;

    const revision=
      Number(data.show_revision)||Date.now();

    const publicConfigPayload={
      show_active:active,
      show_activo:active,
      show_id:showId,
      show_session_id:sessionId,
      show_revision:revision,
      show_writer:DEVICE_ID,

      pedidos_panel:enabled,
      pedidos_modo:mode,
      pedidos_whatsapp:whatsapp,
      mostrar_cola:publicQueue,

      lista_activa:repertoire,
      listaActiva:repertoire,
      repertorio_nombre:repertoireName,
      repertorio_activo_ids:ids,
      repertorioActivoIds:ids,

      lugar:venue,
      perfil_clientes:profile,
      uso_publicidad:advertising,

      inicio_show:startValue,
      cronometro_schema:SHOW_TIMER_SCHEMA,
      cronometro_elapsed_ms:timerElapsed,
      cronometro_running:timerRunning,
      cronometro_started_at:timerStarted
    };

    let coreResult=null;
    let legacyOk=false;

    try{
      const coreResponse=await fetch(
        `${LOCAL_CORE_URL}/api/public-config`,
        {
          method:'POST',
          headers:{
            'Content-Type':'application/json'
          },
          cache:'no-store',
          body:JSON.stringify(
            publicConfigPayload
          )
        }
      );

      const coreJson=await coreResponse.json();

      if(
        !coreResponse.ok ||
        coreJson?.ok===false
      ){
        throw new Error(
          coreJson?.error ||
          `Local Core HTTP ${coreResponse.status}`
        );
      }

      coreResult=coreJson;
      LOCAL_QUEUE_MODE=true;

    }catch(coreErr){
      console.warn(
        'Core 8788 no disponible para configuración:',
        coreErr
      );
    }

    const legacyPayload={
      show_active:active,
      show_id:showId,
      pedidos_panel:enabled,
      pedidos_modo:mode,
      pedidos_whatsapp:whatsapp,
      mostrar_cola:publicQueue,
      lista_activa:repertoire,
      repertorio_nombre:repertoireName,
      repertorio_activo_ids:ids,
      lugar:venue,
      perfil_clientes:profile,
      uso_publicidad:advertising
    };

    try{
      const legacyResponse=await fetch(
        `${EGP_REQUESTS_LAN_URL}/api/config`,
        {
          method:'POST',
          headers:{
            'Content-Type':'application/json'
          },
          cache:'no-store',
          body:JSON.stringify(
            legacyPayload
          )
        }
      );

      if(!legacyResponse.ok){
        throw new Error(
          `LAN 8790 HTTP ${legacyResponse.status}`
        );
      }

      legacyOk=true;

    }catch(err){
      console.warn(
        'Fallback LAN de Pedidos no disponible:',
        err
      );
    }

    if(!coreResult&&!legacyOk){
      throw new Error(
        'No se pudo publicar configuración en Core ni LAN pedidos'
      );
    }

    return coreResult||{
      ok:true,
      publicConfig:publicConfigPayload
    };
  }

  /* EGP PEDIDOS AL PANEL · implementación integrada en el núcleo del Panel */
  const EGP_PEDIDOS_PANEL_KEY='egp-pedidos-panel-enabled-v1';

  function egpCrearInterfazPedidos(){
    if(!document.getElementById('requestsToggle')){
      const whatsapp=document.getElementById('whatsappToggle');
      const card=whatsapp?.closest('.switch-card');
      if(card){
        const nueva=document.createElement('div');
        nueva.className='switch-card';
        nueva.innerHTML=`
          <div>
            <strong>Pedidos al panel</strong>
            <small>Recibir pedidos en una lista para aceptar antes de enviarlos a la cola.</small>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex:0 0 auto">
            <select id="requestsModeSelect" aria-label="Modo de pedidos" style="width:116px;max-width:116px;border:1px solid #30343d;border-radius:9px;background:#0d0f13;color:inherit;padding:7px 6px;font-size:12px">
              <option value="libre">Libre</option>
              <option value="uno_por_turno">1 por turno</option>
            </select>
            <label class="switch">
              <input id="requestsToggle" type="checkbox">
              <span></span>
            </label>
          </div>
        `;
        card.insertAdjacentElement('afterend',nueva);
        const toggle=nueva.querySelector('#requestsToggle');
        const mode=nueva.querySelector('#requestsModeSelect');
        toggle.checked=false; // EGP_DEFAULT_PEDIDOS_OFF_V1: solo un show remoto activo puede volver a encenderlo
        mode.value=state.config?.requestsMode==='uno_por_turno'?'uno_por_turno':'libre';
        const publishCurrent=async()=>{
          if(toggle.checked===true&&whatsapp)whatsapp.checked=false;
          localStorage.setItem(EGP_PEDIDOS_PANEL_KEY,toggle.checked?'1':'0');
          if(state.config){
            state.config.requests=toggle.checked===true;
            state.config.whatsapp=state.config.requests?false:(whatsapp?.checked===true);
            state.config.requestsMode=mode.value==='uno_por_turno'?'uno_por_turno':'libre';
            saveStateLocalOnly();
            const pedidosPatch={pedidos_whatsapp:state.config.whatsapp===true,pedidos_panel:state.config.requests,pedidos_modo:state.config.requestsMode};
            await egpPublicarConfigLan({show_activo:true,inicio_show:new Date(state.config.startedAt).getTime(),...pedidosPatch});
            if(!EGP_AUDIT_LOCAL){
              try{await publishShowPatch(pedidosPatch);}catch(err){console.warn('Pedidos pendientes de sincronizar',err);}
            }
          }
        };
        toggle.addEventListener('change',publishCurrent);
        mode.addEventListener('change',publishCurrent);

        if(whatsapp&&!whatsapp.dataset.egpPedidosExclusion){
          whatsapp.dataset.egpPedidosExclusion='1';
          whatsapp.addEventListener('change',async()=>{
            if(whatsapp.checked===true)toggle.checked=false;
            localStorage.setItem(EGP_PEDIDOS_PANEL_KEY,toggle.checked?'1':'0');
            if(state.config){
              state.config.whatsapp=whatsapp.checked===true;
              state.config.requests=state.config.whatsapp?false:(toggle.checked===true);
              state.config.requestsMode=mode.value==='uno_por_turno'?'uno_por_turno':'libre';
              saveStateLocalOnly();
              const pedidosPatch={pedidos_whatsapp:state.config.whatsapp===true,pedidos_panel:state.config.requests===true,pedidos_modo:state.config.requestsMode};
              try{await egpPublicarConfigLan({show_activo:true,inicio_show:new Date(state.config.startedAt).getTime(),...pedidosPatch});}catch(err){console.warn('Pedidos LAN pendientes',err);}
              if(!EGP_AUDIT_LOCAL){
                try{await publishShowPatch(pedidosPatch);}catch(err){console.warn('Pedidos pendientes de sincronizar',err);}
              }
            }
          });
        }
      }
    }

    if(!document.getElementById('egpPedidosBtn')){
      const right=document.querySelector('.live-toolbar-right');
      const ui24=document.getElementById('ui24rBtn');
      if(right){
        const btn=document.createElement('button');
        btn.id='egpPedidosBtn';
        btn.className='toolbar-btn egp-pedidos-btn';
        btn.type='button';
        if(ui24)right.insertBefore(btn,ui24);else right.prepend(btn);
      }
    }

    if(!document.getElementById('egpPedidosDialog')){
      const dialog=document.createElement('dialog');
      dialog.id='egpPedidosDialog';
      dialog.className='egp-pedidos-dialog';
      dialog.innerHTML=`
        <div class="egp-pedidos-panel">
          <div class="egp-pedidos-head">
            <div><strong>Pedidos</strong><small id="egpPedidosResumen">0 pendientes</small></div>
            <button id="egpPedidosCerrar" type="button" aria-label="Cerrar">×</button>
          </div>
          <div id="egpPedidosLista" class="egp-pedidos-lista"></div>
        </div>
      `;
      document.body.appendChild(dialog);
      dialog.addEventListener('cancel',e=>e.preventDefault());
      document.getElementById('egpPedidosCerrar')?.addEventListener('click',()=>dialog.close());
    }

    document.getElementById('egpPedidosBtn')?.addEventListener('click',()=>{
      egpRenderPedidos();
      document.getElementById('egpPedidosDialog')?.showModal();
    });
    egpRenderPedidos();
  }

  function egpEscPedidos(value=''){
    return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#039;");
  }

  function egpHoraPedido(ms){
    const n=Number(ms||0);if(!n)return '';
    try{return new Date(n).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});}catch{return '';}
  }

  function egpCombinarPedidosV85(){
    const mapa=new Map();

    [...egpPedidosFirebase,...egpPedidosLan]
      .sort((a,b)=>Number(a?.creado_en_ms||0)-Number(b?.creado_en_ms||0))
      .forEach(p=>{
        const telefono=String(p?.telefono||'').replace(/\D/g,'');
        const songId=String(p?.cancion_id||'');
        const personaKey=telefono&&songId?`${telefono}|${songId}`:'';
        const id=String(p?.id||'');

        const existente=[...mapa.values()].find(x=>
          telefono && songId &&
          String(x?.telefono||'').replace(/\D/g,'')===telefono &&
          String(x?.cancion_id||'')===songId
        );

        if(existente){
          if(!p?.__egp_lan_v85 && existente?.__egp_lan_v85){
            for(const [k,v] of mapa.entries())if(v===existente)mapa.delete(k);
            mapa.set(id?`id:${id}`:`persona:${personaKey}`,p);
          }
          return;
        }

        if(id)mapa.set(`id:${id}`,p);
        else if(personaKey)mapa.set(`persona:${personaKey}`,p);
      });

    egpPedidosPendientes=[...mapa.values()];
    egpRenderPedidos();
  }

  function egpSyncPedidosFromRemote(data={}){
    const showId=String(data.inicio_show||'');
    const lista=Array.isArray(data.pedidos_panel_lista)?data.pedidos_panel_lista:[];
    egpPedidosFirebase=lista
      .filter(p=>String(p.show_id||'')===showId&&p.estado==='pendiente')
      .sort((a,b)=>Number(a.creado_en_ms||0)-Number(b.creado_en_ms||0));
    egpCombinarPedidosV85();
  }

  function egpPedidosAgrupados(){
    const grupos=new Map();

    egpPedidosPendientes.forEach(pedido=>{
      const songId=String(pedido?.cancion_id||'');
      if(!songId)return;

      if(!grupos.has(songId)){
        grupos.set(songId,{
          songId,
          cancion:pedido.cancion||'Canción',
          creado_en_ms:Number(pedido.creado_en_ms||0),
          pedidos:[]
        });
      }

      const grupo=grupos.get(songId);
      grupo.pedidos.push(pedido);
      const t=Number(pedido.creado_en_ms||0);
      if(t&&(grupo.creado_en_ms===0||t<grupo.creado_en_ms))grupo.creado_en_ms=t;
    });

    return [...grupos.values()].sort((a,b)=>
      Number(a.creado_en_ms||0)-Number(b.creado_en_ms||0)
    );
  }

  /* EGP USUARIOS PEDIDOS V82 */
  const EGP_USUARIOS_PEDIDOS_V82='egp-usuarios-pedidos-v82';

  function egpShowUsuariosKeyV82(){
    return String(
      state.config?.startedAt ||
      latestRemoteState?.inicio_show ||
      'show-actual'
    );
  }

  function egpPersonaKeyV82(pedido){
    const tel=String(
      pedido?.telefono ||
      pedido?.telefono_whatsapp ||
      pedido?.phone ||
      ''
    ).replace(/\D/g,'');
    if(tel)return `tel:${tel}`;
    return `pedido:${String(pedido?.id||'sin-id')}`;
  }

  function egpMapaUsuariosV82(){
    try{
      const all=JSON.parse(localStorage.getItem(EGP_USUARIOS_PEDIDOS_V82)||'{}');
      const key=egpShowUsuariosKeyV82();
      return (all[key]&&typeof all[key]==='object')?all[key]:{};
    }catch(err){
      return {};
    }
  }

  function egpGuardarMapaUsuariosV82(mapa){
    try{
      const all=JSON.parse(localStorage.getItem(EGP_USUARIOS_PEDIDOS_V82)||'{}');
      all[egpShowUsuariosKeyV82()]=mapa;
      localStorage.setItem(EGP_USUARIOS_PEDIDOS_V82,JSON.stringify(all));
    }catch(err){}
  }

  function egpAsignarUsuariosV82(){
    const mapa=egpMapaUsuariosV82();
    let max=Object.values(mapa).map(Number).filter(Number.isFinite).reduce((a,b)=>Math.max(a,b),0);

    [...egpPedidosPendientes]
      .sort((a,b)=>Number(a?.creado_en_ms||0)-Number(b?.creado_en_ms||0))
      .forEach(p=>{
        const key=egpPersonaKeyV82(p);
        if(!mapa[key]){
          max+=1;
          mapa[key]=max;
        }
      });

    egpGuardarMapaUsuariosV82(mapa);
    return mapa;
  }

  function egpUsuariosGrupoV82(pedidos,mapa){
    return [...new Set(
      pedidos
        .map(p=>Number(mapa[egpPersonaKeyV82(p)]||0))
        .filter(n=>n>0)
    )].sort((a,b)=>a-b);
  }

  function egpCssUsuariosV82(){
    if(document.getElementById('egpCssUsuariosV82'))return;
    const style=document.createElement('style');
    style.id='egpCssUsuariosV82';
    style.textContent=`
      .egp-pedido-numero-v82{
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:flex-start;
        min-width:42px;
        flex:0 0 auto;
      }
      .egp-pedido-users-v82{
        display:flex;
        gap:3px;
        flex-wrap:wrap;
        justify-content:center;
        margin-top:3px;
        color:#ff3b30;
        font-size:.68rem;
        line-height:1;
        font-weight:900;
      }
      .egp-pedido-user-v82{
        color:#ff2d2d!important;
        -webkit-text-fill-color:#ff2d2d!important;
        opacity:1!important;
        white-space:nowrap;
      }
    `;
    document.head.appendChild(style);
  }

  function egpRenderPedidos(){
    egpCssUsuariosV82();

    const btn=document.getElementById('egpPedidosBtn');
    const lista=document.getElementById('egpPedidosLista');
    const resumen=document.getElementById('egpPedidosResumen');
    const grupos=egpPedidosAgrupados();
    const totalPedidos=egpPedidosPendientes.length;
    const mapaUsuarios=egpAsignarUsuariosV82();

    if(btn){
      btn.textContent=`Pedidos ${totalPedidos}`;
      btn.classList.toggle('has-pedidos',totalPedidos>0);
    }

    if(resumen){
      if(!totalPedidos)resumen.textContent='0 pendientes';
      else resumen.textContent=`${grupos.length} ${grupos.length===1?'canción':'canciones'} · ${totalPedidos} ${totalPedidos===1?'pedido':'pedidos'}`;
    }

    if(!lista)return;

    if(!totalPedidos){
      lista.innerHTML='<div class="egp-pedidos-vacio">No hay pedidos pendientes.</div>';
      return;
    }

    lista.innerHTML=grupos.map(grupo=>{
      const numero=activeRepertoireNumber(grupo.songId)||'—';
      const cantidad=grupo.pedidos.length;
      const usuarios=egpUsuariosGrupoV82(grupo.pedidos,mapaUsuarios);

      return `
        <article class="egp-pedido-item egp-pedido-item--compacto">
          <div class="egp-pedido-info egp-pedido-info--compacto">
            <strong>
              <span class="egp-pedido-numero-v82">
                <span class="egp-pedido-numero">${numero}</span>
                <span class="egp-pedido-users-v82">
                  ${usuarios.map(u=>`<span class="egp-pedido-user-v82">U${u}</span>`).join('')}
                </span>
              </span>
              <span>${egpEscPedidos(grupo.cancion)}</span>
            </strong>
          </div>
          ${cantidad>1?`<b class="egp-pedido-cantidad">×${cantidad}</b>`:''}
          <button class="egp-pedido-aceptar" type="button" data-song-id="${egpEscPedidos(grupo.songId)}">Aceptar</button>
        </article>`;
    }).join('');

    lista.querySelectorAll('.egp-pedido-aceptar').forEach(button=>{
      button.addEventListener('click',()=>egpAceptarPedido(button.dataset.songId,button));
    });
  }

  /* EGP PEDIDOS LAN PANEL V77 */
  async function egpPedidosLanPanelV85(){
    if(document.hidden)return;
    try{
      const configResponse=await fetch(`${EGP_REQUESTS_LAN_URL}/api/config`,{cache:'no-store'});
      if(!configResponse.ok)return;
      const configLan=await configResponse.json();

      // 8790 es autoridad únicamente para las órdenes/pedidos LAN.
      // La configuración del show y sus switches vienen de 8788/Firebase.
      // Nunca reescribir state.config desde /api/config de 8790.
      if(!configLan?.ok || configLan.show_active!==true || !configLan.show_id){
        egpPedidosLan=[];
        egpCombinarPedidosV85();
        return;
      }

      const r=await fetch(
        `${EGP_REQUESTS_LAN_URL}/api/orders?show_id=${encodeURIComponent(String(configLan.show_id))}&estado=pendiente`,
        {cache:'no-store'}
      );
      if(!r.ok)return;
      const data=await r.json();
      if(!data?.ok||!Array.isArray(data.orders))return;

      const antes=JSON.stringify(egpPedidosLan.map(p=>String(p?.id||'')).sort());
      egpPedidosLan=data.orders.map(p=>({...p,__egp_lan_v85:true}));
      const despues=JSON.stringify(egpPedidosLan.map(p=>String(p?.id||'')).sort());
      if(antes!==despues)egpCombinarPedidosV85();
    }catch(err){
      console.warn('No se pudieron leer Pedidos LAN:',err);
    }
  }

  let egpPedidosLanTimerV85=0;
  function egpProgramarPedidosLanPanelV85(delay=2500){
    clearTimeout(egpPedidosLanTimerV85);
    egpPedidosLanTimerV85=setTimeout(async()=>{
      await egpPedidosLanPanelV85();
      egpProgramarPedidosLanPanelV85(2500);
    },delay);
  }

  egpProgramarPedidosLanPanelV85(200);
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden)egpPedidosLanPanelV85();
  });

  async function egpAceptarPedidosLanV85(pedidos){
    if(!pedidos.length)return;
    const r=await fetch(`${EGP_REQUESTS_LAN_URL}/api/orders/accept`,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      cache:'no-store',
      body:JSON.stringify({ids:pedidos.map(p=>String(p.id))})
    });
    if(!r.ok)throw new Error('No se pudo aceptar pedido LAN');
    const data=await r.json();
    if(!data?.ok)throw new Error('Pedido LAN rechazado');
  }

  async function egpAceptarPedido(songId,button){
    const id=String(songId||'');
    const pedidos=egpPedidosPendientes.filter(p=>String(p?.cancion_id||'')===id);
    if(!id||!pedidos.length)return;

    const pedidosLan=pedidos.filter(p=>p?.__egp_lan_v85);
    const pedidosFirebase=pedidos.filter(p=>!p?.__egp_lan_v85);

    button.disabled=true;
    button.textContent='Aceptando…';

    try{
      if(!state.queue.map(String).includes(id)){
        await persistQueueStateMutation(id,'add');
      }

      if(pedidosLan.length){
        await egpAceptarPedidosLanV85(pedidosLan);
      }

      if(pedidosFirebase.length){
        if(!remoteStateRef)await initRemoteSync(true);
        if(!remoteDb||!remoteDoc||!window.__egmUpdateDoc||!remoteRunTransaction||!remoteStateRef){
          throw new Error('Firebase todavía no está listo');
        }

        const aceptadoEn=Date.now();
        await Promise.all(
          pedidosFirebase.map(pedido=>{
            const ref=remoteDoc(remoteDb,'pedidos',String(pedido.id));
            return window.__egmUpdateDoc(ref,{
              estado:'aceptado',
              aceptado_en_ms:aceptadoEn
            });
          })
        );

        const idsFirebase=new Set(pedidosFirebase.map(p=>String(p.id)));
        await remoteRunTransaction(remoteDb,async transaction=>{
          const snap=await transaction.get(remoteStateRef);
          const data=snap.exists()?(snap.data()||{}):{};
          const actual=Array.isArray(data.pedidos_panel_lista)?data.pedidos_panel_lista:[];
          transaction.update(remoteStateRef,{
            pedidos_panel_lista:actual.filter(x=>!idsFirebase.has(String(x?.id||'')))
          });
        });
      }

      const idsAceptados=new Set(pedidos.map(p=>String(p.id)));
      egpPedidosFirebase=egpPedidosFirebase.filter(p=>!idsAceptados.has(String(p.id)));
      egpPedidosLan=egpPedidosLan.filter(p=>!idsAceptados.has(String(p.id)));
      egpCombinarPedidosV85();

      toast(
        pedidos.length>1
          ? `${pedidos.length} pedidos aceptados y enviados a la cola.`
          : 'Pedido aceptado y enviado a la cola.'
      );
    }catch(err){
      console.error('No se pudo aceptar pedido:',err);
      button.disabled=false;
      button.textContent='Aceptar';
      toast('No se pudo aceptar el pedido.');
    }
  }

  async function egpCerrarPedidosPendientes(){
    const pendientes=[...egpPedidosPendientes];
    if(remoteDb&&remoteDoc&&window.__egmUpdateDoc&&pendientes.length){
      await Promise.allSettled(pendientes.map(p=>{
        const ref=remoteDoc(remoteDb,'pedidos',String(p.id));
        return window.__egmUpdateDoc(ref,{estado:'cerrado',cerrado_en_ms:Date.now()});
      }));
    }
    egpPedidosPendientes=[];
    egpPedidosFirebase=[];
    egpPedidosLan=[];
    egpRenderPedidos();
  }

  egpCrearInterfazPedidos();
  /* EGP_PLAYLIST_V1 — library, storage and append-only queue integration. */
  function egpInstallPlaylistsV1(){
    const KEY='egp_playlists_v1', STORE='egp-panel-playlists-v1';
    // EGP_PLAYLIST_CLOUD_SYNC_V1 — shared like repertories, not the show queue.
    const PLAYLIST_CLOUD_ENABLED=true;
    const by=id=>document.getElementById(id);
    const MAX_BYTES=120000;
    const clean=v=>{
      if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).length>200)throw Error('Playlists inválidas');
      const out={};
      for(const [id,r] of Object.entries(v)){
        if(!/^pl-[A-Za-z0-9-]{1,97}$/.test(id)||!r||!Number.isSafeInteger(r.clock)||r.clock<=0||typeof r.writer!=='string'||!r.writer||r.writer.length>100||typeof r.name!=='string'||r.name.length>100||!Array.isArray(r.songIds)||r.songIds.length>300||r.songIds.some(s=>typeof s!=='string'||!s||s.length>120)||new Set(r.songIds).size!==r.songIds.length)throw Error('Playlist inválida');
        const deleted=r.deleted===true;
        if(!deleted&&(!r.name.trim()||!r.songIds.length))throw Error('Faltan nombre o canciones');
        out[id]={clock:r.clock,writer:r.writer,deleted,name:deleted?'':r.name.trim(),songIds:deleted?[]:[...r.songIds]};
      }
      if(new TextEncoder().encode(JSON.stringify(out)).length>MAX_BYTES)throw Error('Almacenamiento de playlists lleno');
      return out;
    };
    const signature=v=>JSON.stringify(Object.keys(v).sort().map(k=>[k,v[k]]));
    const merge=(a,b)=>{
      const out={...a};
      for(const [id,r] of Object.entries(b)){
        const p=out[id];
        if(!p||r.clock>p.clock||(r.clock===p.clock&&r.writer>p.writer))out[id]=r;
      }
      return clean(out);
    };
    let entries={}, storageOK=true;
    try{entries=clean(JSON.parse(localStorage.getItem(STORE)||'{}'));}catch(e){storageOK=false;console.warn('Playlist caché',e);}
    const persist=v=>{
      const next=clean(v);
      localStorage.setItem(STORE,JSON.stringify(next));
      entries=next;storageOK=true;
    };
    const list=()=>Object.entries(entries).filter(([,r])=>!r.deleted).sort((a,b)=>a[1].name.localeCompare(b[1].name,'es',{sensitivity:'base'}));
    let draft=null,baseDraft='',busy=false,syncing=false,rerun=false,lastSync=0,cloudOK=false,coreOK=false,cloudSig=null,lastCoreRevision=null;
    const draftSig=()=>draft?JSON.stringify([draft.name,draft.songIds]):'';
    const dirty=()=>draft&&draftSig()!==baseDraft;
    const discard=()=>!dirty()||window.confirm('¿Descartar los cambios sin guardar?');
    const uuid=()=> 'pl-'+(globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2));
    const songs=()=>new Map(state.songs.map(s=>[String(s.id),s]));
    const title=id=>songs().get(id)?.titulo||('Canción no disponible ('+id+')');
    const compatible=r=>{
      const available=new Set(repertoireSongs().map(s=>String(s.id)));
      return r.songIds.length>0&&r.songIds.every(id=>available.has(id));
    };
    const status=()=>{
      const label=!storageOK?'No se pudo leer el almacenamiento local':syncing?'Sincronizando…':coreOK&&cloudOK?'Guardado · Core e internet':coreOK?'Guardado · Core local':cloudOK?'Guardado · Internet':'Guardado en este dispositivo';
      for(const el of document.querySelectorAll('.egp-pl-status'))el.textContent=label;
    };
    const bounded=(job,ms=6500)=>new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(Error('Sin conexión')),ms);
      Promise.resolve(job).then(v=>{clearTimeout(timer);resolve(v);},e=>{clearTimeout(timer);reject(e);});
    });
    const accept=v=>{
      const joined=merge(entries,clean(v||{}));
      if(signature(joined)!==signature(entries)){persist(joined);renderLists();}
    };
    async function sync(force=false){
      if(syncing){if(force)rerun=true;return;}
      if(!force&&Date.now()-lastSync<45000)return;
      if(!storageOK)return;
      syncing=true;lastSync=Date.now();status();
      try{
        coreOK=false;cloudOK=false;
        // Read first, merge before publishing. Neither service can erase the cache.
        let coreSig=null;
        try{
          const result=await localQueueRequest('/api/playlists');
          accept(result.entries);coreOK=true;coreSig=signature(clean(result.entries));
          if(coreSig!==signature(entries)){
            const saved=await localQueueRequest('/api/playlists',{entries});
            accept(saved.entries);coreSig=signature(clean(saved.entries));
          }
        }catch(e){coreOK=false;console.debug('Playlists Core:',e.message);}
        if(PLAYLIST_CLOUD_ENABLED&&!EGP_AUDIT_LOCAL){
          try{
            if(!remoteStateRef)await bounded(initRemoteSync(true));
            if(!remoteStateRef||!remoteRunTransaction)throw Error('Internet no disponible');
            // Reuse the latest server snapshot if it already contains the exact merged set.
            const cached=latestRemoteServerState?.[KEY];
            if(cached)accept(cached);
            const localSig=signature(entries);
            if(Object.keys(entries).length===0&&cached===undefined&&latestRemoteServerState){
              cloudOK=true;
            }else if(cached&&signature(clean(cached))===localSig){
              cloudOK=true;
            }else{
              const result=await bounded(remoteRunTransaction(remoteDb,async tx=>{
                const snap=await tx.get(remoteStateRef);
                if(!snap.exists())throw Error('Configuración no disponible');
                const previous=clean(snap.data()?.[KEY]||{});
                const joined=merge(previous,entries);
                if(signature(previous)!==signature(joined))tx.update(remoteStateRef,{[KEY]:joined});
                return joined;
              }));
              accept(result);cloudOK=true;
            }
          }catch(e){console.debug('Playlists internet:',e.message);}
        }
        if(coreOK&&coreSig!==signature(entries)){
          try{
            const current=await localQueueRequest('/api/playlists',{entries});
            accept(current.entries);
          }catch(e){coreOK=false;console.debug('Playlists Core escritura:',e.message);}
        }
      }finally{syncing=false;status();if(rerun){rerun=false;setTimeout(()=>sync(true),0);}}
    }
    // Cloud changes are received by the existing Firestore listener, no new listener or timer.
    window.__egpPlaylistCloudV1=data=>{
      if(!PLAYLIST_CLOUD_ENABLED)return;
      try{
        const v=clean(data?.[KEY]||{});
        const sig=signature(v);
        if(sig===cloudSig)return;
        cloudSig=sig;accept(v);
        if(signature(entries)!==sig||Object.keys(v).length)sync(true);
      }catch(e){console.warn('Playlists snapshot:',e);}
    };
    window.__egpPlaylistObserveCoreV1=(snapshot,entering)=>{
      const revision=snapshot?.playlistRevision;
      if(revision===undefined)return;
      if(entering||revision!==lastCoreRevision){
        lastCoreRevision=revision;
        sync(true);
      }
    };

    const style=document.createElement('style');
    style.textContent=`
      #egpPlaylistManager .egp-pl-ordered,#egpPlaylistManager .egp-pl-catalog{display:grid;gap:6px;max-height:245px;overflow:auto;padding:2px}
      #egpPlaylistManager .egp-pl-row{display:flex;align-items:center;gap:6px;padding:8px;border:1px solid #30343d;background:#15181e;border-radius:10px}
      #egpPlaylistManager .egp-pl-row strong{flex:1;min-width:0;overflow-wrap:anywhere;font-size:.88rem}
      #egpPlaylistManager .egp-pl-mini{border:1px solid #41454e;background:#272b34;border-radius:8px;color:#fff;min-width:30px;min-height:32px;cursor:pointer}
      #egpPlaylistManager .egp-pl-mini:disabled{opacity:.35}
      #egpPlaylistManager .egp-pl-label{font-size:.85rem;color:#abb0ba;margin:12px 0 5px}
      .egp-pl-status{font-size:.78rem;color:#a7aab4;margin:8px 0}
      #egpPlaylistLive .egp-pl-live-list{display:grid;gap:8px;max-height:55vh;overflow:auto;margin:12px 0}
      #egpPlaylistLive .egp-pl-live-list button:disabled{opacity:.45}
      #egpPlaylistManager .repertoire-tools{flex-wrap:wrap}
      #egpPlaylistManager .module-actions{flex-wrap:wrap}
      #egpPlaylistToolbarGroup{display:flex!important;align-items:center;gap:6px;min-width:0;justify-self:end}
      .egp-mac-desktop body.live-mode #egpPlaylistToolbarGroup{grid-column:4!important}
      #egpPlaylistBtn{white-space:nowrap;background:#302b45;color:#fff}
      @media(orientation:portrait){body.live-mode .live-toolbar-right{grid-template-columns:repeat(5,minmax(0,1fr))!important}body.live-mode #egpPlaylistToolbarGroup{display:contents!important}body.live-mode #egpPlaylistToolbarGroup>button{width:100%!important;min-width:0!important;padding-inline:3px!important;font-size:11px!important}}
      @media(max-width:760px){#egpPlaylistToolbarGroup{gap:3px}#egpPlaylistBtn{padding-inline:6px!important;font-size:11px!important;min-width:0}#egpPlaylistManager .repertoire-manager-layout{display:flex;flex-direction:column}#egpPlaylistManager .repertoire-sidebar{max-height:130px;overflow:auto}#egpPlaylistManager .egp-pl-ordered,#egpPlaylistManager .egp-pl-catalog{max-height:190px}}
      /* EGP_PLAYLIST_COMPACT_LAYOUT_V2 */
      #egpPlaylistManager{
        --pl-row-height:42px;--pl-row-gap:5px;
        max-width:100%;max-height:100%;overflow:hidden
      }
      #egpPlaylistManager .repertoire-manager-card{
        width:min(1120px,calc(100vw - 24px));
        height:min(820px,calc(100vh - 24px));
        height:min(820px,calc(100dvh - 24px));
        max-height:calc(100vh - 24px);
        max-height:calc(100dvh - 24px);
        padding:14px 16px;overflow:hidden;
        display:grid;grid-template-columns:minmax(0,1fr) auto;
        grid-template-rows:auto auto minmax(0,1fr);gap:4px 10px
      }
      #egpPlaylistManager .repertoire-manager-card>h3{
        grid-area:1/1/2/2;margin:0;font-size:1.22rem;line-height:1.25
      }
      #egpPlaylistManager .repertoire-manager-card>.egp-pl-status{
        grid-area:2/1/3/2;margin:0;font-size:.75rem;line-height:1.25
      }
      #egpPlaylistManager .repertoire-manager-card>.repertoire-tools{
        grid-area:1/2/3/3;margin:0 46px 0 0;gap:6px;
        align-self:center;flex-wrap:nowrap
      }
      #egpPlaylistManager #egpPlClose{right:12px;top:12px;width:36px;height:36px}
      #egpPlaylistManager .repertoire-tools button,
      #egpPlaylistManager .repertoire-actions button{
        padding:8px 12px;min-height:38px;box-shadow:none;font-size:.84rem;
        white-space:nowrap;border-radius:10px
      }
      #egpPlaylistManager .repertoire-manager-layout{
        grid-area:3/1/4/3;display:grid;grid-template-columns:230px minmax(0,1fr);
        gap:10px;align-items:stretch;min-height:0;min-width:0;margin-top:6px
      }
      #egpPlaylistManager .repertoire-sidebar{
        max-height:none;min-height:0;min-width:0;overflow:hidden;padding:10px;
        display:flex;flex-direction:column;gap:5px;align-self:stretch
      }
      #egpPlaylistManager .repertoire-sidebar-title{padding:0 2px 4px}
      #egpPlaylistManager #egpPlList{overflow:auto;min-height:0;gap:5px}
      #egpPlaylistManager #egpPlList .repertoire-select{padding:8px 10px;border-radius:10px}
      #egpPlaylistManager #egpPlEditor{
        display:flex;flex-direction:column;gap:6px;min-width:0;min-height:0;
        padding:10px;overflow:hidden
      }
      #egpPlaylistManager #egpPlEditor[hidden],
      #egpPlaylistManager #egpPlDelete[hidden]{display:none!important}
      #egpPlaylistManager .repertoire-editor-head{
        order:0;display:grid;grid-template-columns:minmax(0,1fr) auto;
        gap:8px;align-items:stretch;flex:0 0 auto
      }
      #egpPlaylistManager .repertoire-name-field{padding:6px 9px;gap:3px;border-radius:10px}
      #egpPlaylistManager .repertoire-name-field span{font-size:.72rem}
      #egpPlaylistManager #egpPlName{height:36px;padding:6px 9px;font-size:.95rem}
      #egpPlaylistManager .repertoire-count-card{
        display:flex;flex-direction:column;justify-content:center;
        min-width:75px;min-height:0;gap:1px;padding:5px 9px;border-radius:10px
      }
      #egpPlaylistManager .repertoire-count-card strong{font-size:1.3rem;line-height:1.15}
      #egpPlaylistManager .repertoire-count-card span{font-size:.7rem}
      #egpPlaylistManager .repertoire-actions{
        order:1;margin:0;display:flex;gap:6px;flex-wrap:nowrap;flex:0 0 auto
      }
      #egpPlaylistManager .repertoire-actions .danger-btn{margin-right:auto}
      #egpPlaylistManager .repertoire-actions button{width:auto}
      #egpPlaylistManager #egpPlSave{margin-left:auto}
      #egpPlaylistManager #egpPlEditor>.egp-pl-label{
        order:2;margin:3px 0 0;font-size:.78rem;flex:0 0 auto
      }
      #egpPlaylistManager #egpPlOrder{
        order:3;display:grid;grid-auto-rows:var(--pl-row-height);align-content:start;
        gap:var(--pl-row-gap);padding:0 3px 0 0;flex:0 0 auto;
        max-height:calc(var(--pl-row-height) * 3 + var(--pl-row-gap) * 2);
        overflow-y:auto;overscroll-behavior:contain;min-width:0
      }
      #egpPlaylistManager .repertoire-song-search{
        order:4;display:block;margin:1px 0 0;flex:0 0 auto
      }
      #egpPlaylistManager #egpPlSearch{
        display:block;width:100%;min-height:36px;font-size:16px;
        padding:5px 9px;box-sizing:border-box
      }
      #egpPlaylistManager #egpPlCatalog{
        order:5;display:grid;grid-auto-rows:var(--pl-row-height);align-content:start;
        gap:var(--pl-row-gap);padding:0 3px 0 0;flex:1 1 0;min-height:0;max-height:none;
        overflow-y:auto;overscroll-behavior:contain
      }
      #egpPlaylistManager .egp-pl-row{
        height:var(--pl-row-height);min-height:var(--pl-row-height);
        padding:3px 7px;gap:5px;border-radius:9px;min-width:0
      }
      #egpPlaylistManager .egp-pl-row strong{
        white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.85rem
      }
      #egpPlaylistManager .egp-pl-mini{min-width:34px;min-height:34px;padding:0 5px}
      @media(max-width:780px){
        #egpPlaylistManager{--pl-row-height:44px;--pl-row-gap:4px}
        #egpPlaylistManager .repertoire-manager-card{
          width:calc(100vw - 12px);
          height:calc(100vh - 12px);height:calc(100dvh - 12px);
          max-height:calc(100vh - 12px);max-height:calc(100dvh - 12px);
          padding:10px;grid-template-columns:minmax(0,1fr);
          grid-template-rows:auto auto auto minmax(0,1fr);gap:4px;border-radius:15px
        }
        #egpPlaylistManager .repertoire-manager-card>h3{grid-area:1/1/2/2;padding-right:42px}
        #egpPlaylistManager .repertoire-manager-card>.egp-pl-status{grid-area:2/1/3/2;padding-right:42px}
        #egpPlaylistManager .repertoire-manager-card>.repertoire-tools{
          grid-area:3/1/4/2;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:5px
        }
        #egpPlaylistManager .repertoire-tools button,
        #egpPlaylistManager .repertoire-actions button{
          padding:6px 4px;min-height:40px;font-size:.77rem
        }
        #egpPlaylistManager .repertoire-manager-layout{
          grid-area:4/1/5/2;display:flex;flex-direction:column;gap:5px;margin-top:2px
        }
        #egpPlaylistManager .repertoire-sidebar{
          flex:0 0 auto;padding:5px 6px;gap:3px;max-height:none;border-radius:10px
        }
        #egpPlaylistManager .repertoire-sidebar-title{padding:0 2px;font-size:.74rem}
        #egpPlaylistManager #egpPlList{
          flex-direction:row;display:flex;gap:5px;overflow-x:auto;overflow-y:hidden
        }
        #egpPlaylistManager #egpPlList .repertoire-select{
          flex:0 0 auto;width:auto;min-width:124px;max-width:190px;
          padding:5px 7px;gap:5px;font-size:.8rem
        }
        #egpPlaylistManager #egpPlList .repertoire-select span{gap:1px}
        #egpPlaylistManager #egpPlList .repertoire-select small{font-size:.68rem}
        #egpPlaylistManager #egpPlList .repertoire-select b{font-size:.9rem}
        #egpPlaylistManager #egpPlEditor{flex:1 1 0;padding:6px;gap:4px;border-radius:12px}
        #egpPlaylistManager #egpPlName{font-size:16px}
        #egpPlaylistManager .repertoire-actions{gap:4px}
        #egpPlaylistManager .repertoire-actions button{flex:1;min-width:0;width:auto}
        #egpPlaylistManager #egpPlSave{flex:1.4}
        #egpPlaylistManager .egp-pl-row{padding:2px 5px}
        #egpPlaylistManager .egp-pl-row strong{font-size:.8rem}
        #egpPlaylistManager .egp-pl-mini{min-width:36px;min-height:36px}
      }
      @media(max-height:570px){
        #egpPlaylistManager .repertoire-manager-card{overflow-y:auto;grid-template-rows:auto auto minmax(420px,1fr)}
        #egpPlaylistManager #egpPlCatalog{min-height:90px}
      }
      @media(max-width:780px) and (max-height:570px){
        #egpPlaylistManager .repertoire-manager-card{grid-template-rows:auto auto auto minmax(460px,1fr)}
      }
      /* END EGP_PLAYLIST_COMPACT_LAYOUT_V2 */
      /* EGP_PLAYLIST_DRAG_STYLE_V1 */
      #egpPlaylistManager #egpPlOrder{position:relative}
      #egpPlaylistManager .egp-pl-grip{
        touch-action:none;user-select:none;-webkit-user-select:none;
        -webkit-touch-callout:none;cursor:grab;color:#c6bfde;background:#292638;
        flex:0 0 auto;font-size:16px;font-weight:900;line-height:1
      }
      #egpPlaylistManager #egpPlOrder.egp-pl-drag-active{
        user-select:none;-webkit-user-select:none;cursor:grabbing;scroll-behavior:auto
      }
      #egpPlaylistManager #egpPlOrder.egp-pl-drag-active .egp-pl-row{
        position:relative;transition:transform 155ms cubic-bezier(.22,.75,.25,1)
      }
      #egpPlaylistManager #egpPlOrder.egp-pl-drag-active .egp-pl-drag-source{
        z-index:3;transition:none;background:#302b42;border-color:#a39bc9;
        box-shadow:0 7px 18px rgb(0 0 0/.48);cursor:grabbing
      }
      #egpPlaylistManager .egp-pl-drag-source .egp-pl-grip{cursor:grabbing;color:#fff}
      @media(prefers-reduced-motion:reduce){
        #egpPlaylistManager #egpPlOrder.egp-pl-drag-active .egp-pl-row{transition:none}
      }
      /* END EGP_PLAYLIST_DRAG_STYLE_V1 */
      /* EGP_PLAYLIST_FULL_ORDER_V1 */
      #egpPlaylistManager .egp-pl-order-head{
        order:2;display:flex;align-items:center;justify-content:space-between;
        gap:6px;flex:0 0 auto;min-width:0
      }
      #egpPlaylistManager .egp-pl-order-head .egp-pl-label{margin:0;font-size:.78rem}
      #egpPlaylistManager .egp-pl-order-actions{display:flex;gap:5px;flex:0 0 auto}
      #egpPlaylistManager .egp-pl-order-actions button{
        min-height:32px;padding:5px 8px;font-size:.78rem;white-space:nowrap
      }
      #egpPlaylistManager #egpPlFullHeader[hidden]{display:none!important}
      #egpPlaylistManager.egp-pl-full-order{
        width:100vw;height:100vh;height:100dvh;max-width:100vw;max-height:100dvh;
        margin:0;border:0;overflow:hidden;background:#17191f
      }
      #egpPlaylistManager.egp-pl-full-order .repertoire-manager-card{
        width:100%;height:100%;max-width:none;max-height:none;margin:0;
        border:0;border-radius:0;display:flex;flex-direction:column;overflow:hidden;
        padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left))
      }
      #egpPlaylistManager.egp-pl-full-order .repertoire-manager-card>h3,
      #egpPlaylistManager.egp-pl-full-order .repertoire-manager-card>.egp-pl-status,
      #egpPlaylistManager.egp-pl-full-order .repertoire-manager-card>.repertoire-tools,
      #egpPlaylistManager.egp-pl-full-order #egpPlClose,
      #egpPlaylistManager.egp-pl-full-order .repertoire-sidebar,
      #egpPlaylistManager.egp-pl-full-order .repertoire-editor-head,
      #egpPlaylistManager.egp-pl-full-order .repertoire-actions,
      #egpPlaylistManager.egp-pl-full-order .egp-pl-order-head,
      #egpPlaylistManager.egp-pl-full-order .repertoire-song-search,
      #egpPlaylistManager.egp-pl-full-order #egpPlCatalog{display:none!important}
      #egpPlaylistManager.egp-pl-full-order .repertoire-manager-layout{
        display:flex;flex-direction:column;flex:1 1 0;min-height:0;margin:0;gap:0
      }
      #egpPlaylistManager.egp-pl-full-order #egpPlEditor{
        flex:1 1 0;display:flex;min-height:0;gap:8px;padding:0;overflow:hidden;
        border:0;border-radius:0;background:transparent
      }
      #egpPlaylistManager #egpPlFullHeader{
        display:flex;order:0;align-items:center;gap:9px;flex:0 0 auto;
        border-bottom:1px solid #2b2f38;padding:2px 0 8px
      }
      #egpPlaylistManager .egp-pl-full-title{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
      #egpPlaylistManager .egp-pl-full-title strong{font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      #egpPlaylistManager .egp-pl-full-title small{font-size:.72rem;color:#a7aab4}
      #egpPlaylistManager #egpPlFullHeader button{min-height:40px;padding:7px 11px;font-size:.85rem;box-shadow:none;white-space:nowrap}
      #egpPlaylistManager.egp-pl-full-order #egpPlOrder{
        order:1;flex:1 1 0;min-height:0;height:auto;max-height:none;overflow:auto;
        --pl-row-height:50px;--pl-row-gap:6px
      }
      #egpPlaylistManager.egp-pl-full-order .egp-pl-row{padding:4px 8px}
      #egpPlaylistManager.egp-pl-full-order .egp-pl-grip{min-width:42px;min-height:40px}
      #egpPlaylistManager.egp-pl-full-order .egp-pl-row strong{font-size:.95rem}
      #egpListExportDialog .module-note{margin:4px 0 14px;overflow-wrap:anywhere}
      #egpListExportDialog .egp-export-format{display:flex;gap:10px}
      #egpListExportDialog .egp-export-format button{flex:1;min-height:44px}
      #repertoiresDialog .egp-rep-view-actions{display:flex;justify-content:flex-end;gap:6px;margin:8px 0}
      #repertoiresDialog .egp-rep-view-actions button{font-size:.82rem;padding:7px 10px}










      @media(max-width:780px){
        #egpPlaylistManager .egp-pl-order-head .egp-pl-label{font-size:.72rem}
        #egpPlaylistManager .egp-pl-order-actions button{font-size:.73rem;padding:5px 6px;min-height:36px}
        #egpPlaylistManager #egpPlFullHeader{gap:5px;flex-wrap:wrap}
        #egpPlaylistManager #egpPlFullHeader button{padding:7px 8px;font-size:.78rem}
        #egpPlaylistManager .egp-pl-full-title{flex:1 1 90px}
        #egpPlaylistManager.egp-pl-full-order #egpPlOrder{--pl-row-height:48px;--pl-row-gap:5px}
        #egpPlaylistManager.egp-pl-full-order .egp-pl-row strong{font-size:.83rem}


      }
      /* END EGP_PLAYLIST_FULL_ORDER_V1 */
    `;
    document.head.append(style);
    const make=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
    const btn=(txt,fn,cls='egp-pl-mini')=>{const el=make('button',cls,txt);el.type='button';el.addEventListener('click',fn);return el;};
    const manager=make('dialog','modal');manager.id='egpPlaylistManager';
    manager.innerHTML=`<div class="module-card repertoire-manager-card">
      <button type="button" class="modal-x" id="egpPlClose" aria-label="Cerrar">×</button><h3>Playlist</h3>
      <p class="egp-pl-status"></p><div class="repertoire-tools"><button type="button" class="primary-btn" id="egpPlNew">Nueva playlist</button><button type="button" class="secondary-btn" id="egpPlFromQueue">Guardar cola actual</button></div>
      <div class="repertoire-manager-layout"><aside class="repertoire-sidebar"><div class="repertoire-sidebar-title"><strong>Playlists</strong><span id="egpPlCount"></span></div><div class="repertoire-list" id="egpPlList"></div></aside>
      <section class="repertoire-editor" id="egpPlEditor" hidden><div id="egpPlFullHeader" hidden><button type="button" class="secondary-btn" id="egpPlFullBack">← Volver</button><div class="egp-pl-full-title"><strong id="egpPlFullTitle"></strong><small id="egpPlFullCount"></small></div><button type="button" class="secondary-btn" id="egpPlFullExport">Exportar</button><button type="button" class="primary-btn" id="egpPlFullSave">Guardar</button></div><div class="repertoire-editor-head"><label class="field repertoire-name-field"><span>Nombre</span><input id="egpPlName" maxlength="100" placeholder="Ej. Bailables" autocomplete="off"></label><div class="repertoire-count-card"><strong id="egpPlSongCount">0</strong><span>canciones</span></div></div>
      <div class="module-actions repertoire-actions"><button type="button" class="danger-btn" id="egpPlDelete">Eliminar</button><button type="button" class="secondary-btn" id="egpPlDuplicate">Duplicar</button><button type="button" class="primary-btn" id="egpPlSave">Guardar cambios</button></div>
      <div class="egp-pl-order-head"><p class="egp-pl-label">Orden de la playlist</p><div class="egp-pl-order-actions"><button type="button" class="secondary-btn" id="egpPlEditOrder">Editar orden</button><button type="button" class="secondary-btn" id="egpPlExport">Exportar</button></div></div><div class="egp-pl-ordered" id="egpPlOrder"></div>
      <div class="edit-search repertoire-song-search"><input type="search" id="egpPlSearch" placeholder="Buscar canción o artista" autocomplete="off"></div><div class="egp-pl-catalog" id="egpPlCatalog"></div>
      </section></div></div>`;
    document.body.append(manager);
    const live=make('dialog','modal');live.id='egpPlaylistLive';
    live.innerHTML=`<div class="module-card compact-card"><button type="button" class="modal-x" id="egpPlLiveClose" aria-label="Cerrar">×</button><h3>Playlist</h3><p class="egp-pl-status"></p><div class="egp-pl-live-list" id="egpPlLiveList"></div><button type="button" class="secondary-btn" id="egpPlLiveSave">Guardar cola actual</button><button type="button" class="secondary-btn" id="egpPlLiveManage">Administrar playlists</button></div>`;
    document.body.append(live);
    function select(id,name,ids){
      if(!discard())return;
      const r=entries[id];
      draft={id,name:name??r?.name??'',songIds:[...(ids??r?.songIds??[])],clock:r?.clock||0};
      baseDraft=draftSig();
      by('egpPlName').value=draft.name;by('egpPlSearch').value='';by('egpPlOrder').scrollTop=0;
      by('egpPlEditor').hidden=false;renderLists();renderEditor();
    }
    function renderLists(){
      const all=list(),side=by('egpPlList'),target=by('egpPlLiveList');
      side.replaceChildren();target.replaceChildren();by('egpPlCount').textContent=all.length;for(const id of ['egpPlLiveClose','egpPlLiveSave','egpPlLiveManage'])by(id).disabled=busy;
      const card=(id,r,fn)=>{
        const b=btn('',fn,'repertoire-select');
        const span=make('span');span.append(make('strong','',r.name),make('small','',r.songIds.length+' canciones · '+egpDurationSummaryV1(r.songIds).text));b.append(span,make('b','','›'));return b;
      };
      for(const [id,r] of all){
        const b=card(id,r,()=>select(id));if(draft?.id===id)b.classList.add('is-active');side.append(b);
        if(compatible(r)){const q=card(id,r,()=>load(id));q.disabled=busy;target.append(q);}
      }
      if(!all.length)side.append(make('p','egp-pl-label','Todavía no hay playlists.'));
      if(!target.children.length)target.append(make('p','egp-pl-label','No hay playlists compatibles con este repertorio.'));
      status();
    }
    // EGP_PLAYLIST_DRAG_V1 — pointer/touch reorder with animated slots.
    let playlistDrag=null;
    function playlistDragTarget(slots,top){
      let target=0,distance=Infinity;
      slots.forEach((slot,i)=>{const d=Math.abs(slot-top);if(d<distance){distance=d;target=i;}});
      return target;
    }
    function playlistReorderIds(ids,from,to){
      if(from<0||to<0||from>=ids.length||to>=ids.length||from===to)return ids.slice();
      const next=ids.slice();next.splice(to,0,next.splice(from,1)[0]);return next;
    }
    function playlistCancelDrag(){
      if(playlistDrag)playlistFinishDrag(false);
    }
    function playlistPaintDrag(schedule=true,allowScroll=true){
      const d=playlistDrag;
      if(!d||!d.active)return;
      const {order,rows,from,row}=d;
      if(!row.isConnected||draft?.id!==d.draftId||!manager.open){playlistFinishDrag(false);return;}
      const rect=order.getBoundingClientRect();
      const edge=Math.min(26,rect.height/4);
      // Only while a grip is being dragged: scroll when approaching either edge.
      let scroll=0;
      if(d.y<rect.top+edge)scroll=-Math.min(12,2+(rect.top+edge-d.y)*.28);
      else if(d.y>rect.bottom-edge)scroll=Math.min(12,2+(d.y-rect.bottom+edge)*.28);
      if(allowScroll&&scroll)order.scrollTop+=scroll;
      const slots=rows.map(r=>r.offsetTop);
      const low=order.scrollTop;
      const high=Math.max(low,order.scrollTop+order.clientHeight-row.offsetHeight);
      const desired=d.y-rect.top+order.scrollTop-d.grab;
      const top=Math.max(low,Math.min(high,desired));
      const to=playlistDragTarget(slots,top);
      d.to=to;
      for(let i=0;i<rows.length;i++){
        let shift=0;
        if(i===from)shift=top-slots[from];
        else if(from<to&&i>from&&i<=to)shift=slots[i-1]-slots[i];
        else if(to<from&&i>=to&&i<from)shift=slots[i+1]-slots[i];
        rows[i].style.transform='translateY('+shift+'px)';
      }
      if(schedule)d.frame=requestAnimationFrame(()=>playlistPaintDrag());
    }
    function playlistFinishDrag(commit){
      const d=playlistDrag;
      if(!d)return;
      playlistDrag=null;
      if(d.frame)cancelAnimationFrame(d.frame);
      document.removeEventListener('pointermove',d.move,true);
      document.removeEventListener('pointerup',d.up,true);
      document.removeEventListener('pointercancel',d.cancel,true);
      window.removeEventListener('blur',d.cancel);
      d.grip.removeEventListener('lostpointercapture',d.cancel);
      try{if(d.grip.hasPointerCapture(d.pointer))d.grip.releasePointerCapture(d.pointer);}catch(_){}
      const order=d.order;
      const canCommit=commit&&d.active&&d.from!==d.to&&draft?.id===d.draftId&&
        draft.songIds.length===d.ids.length&&draft.songIds.every((id,i)=>id===d.ids[i]);
      const before=canCommit?new Map(d.ids.map((id,i)=>[id,d.rows[i].getBoundingClientRect().top])):null;
      order.classList.remove('egp-pl-drag-active');
      for(const r of d.rows){r.classList.remove('egp-pl-drag-source');r.style.transform='';}
      if(!canCommit)return;
      draft.songIds=playlistReorderIds(draft.songIds,d.from,d.to);
      renderEditor();
      // FLIP animation: finish the last few pixels from rendered drag positions.
      if(!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){
        Array.from(order.children).forEach((r,i)=>{
          const old=before.get(draft.songIds[i]);if(old===undefined)return;
          const delta=old-r.getBoundingClientRect().top;
          if(Math.abs(delta)>1&&typeof r.animate==='function'){
            r.animate([{transform:'translateY('+delta+'px)'},{transform:'translateY(0)'}],
              {duration:160,easing:'cubic-bezier(.22,.75,.25,1)'});
          }
        });
      }
    }
    function playlistBeginDrag(event,grip,index){
      if(event.isPrimary===false||(event.pointerType==='mouse'&&event.button!==0)||!draft||draft.songIds.length<2)return;
      event.preventDefault();
      playlistCancelDrag();
      const order=by('egpPlOrder'),rows=Array.from(order.children),row=rows[index];
      if(!row)return;
      const pointer=event.pointerId;
      const d={order,rows,row,grip,pointer,from:index,to:index,ids:draft.songIds.slice(),draftId:draft.id,
        y:event.clientY,start:event.clientY,grab:event.clientY-row.getBoundingClientRect().top,active:false,frame:0};
      d.move=e=>{
        if(e.pointerId!==pointer)return;
        e.preventDefault();d.y=e.clientY;
        if(!d.active&&Math.abs(d.y-d.start)>=4){
          d.active=true;order.classList.add('egp-pl-drag-active');row.classList.add('egp-pl-drag-source');
          playlistPaintDrag();
        }
      };
      d.up=e=>{if(e.pointerId===pointer){e.preventDefault();d.y=e.clientY;if(d.active)playlistPaintDrag(false,false);playlistFinishDrag(true);}};
      d.cancel=e=>{if(e.pointerId===undefined||e.pointerId===pointer)playlistFinishDrag(false);};
      playlistDrag=d;
      document.addEventListener('pointermove',d.move,{capture:true,passive:false});
      document.addEventListener('pointerup',d.up,{capture:true,passive:false});
      document.addEventListener('pointercancel',d.cancel,true);
      window.addEventListener('blur',d.cancel);
      grip.addEventListener('lostpointercapture',d.cancel);
      try{grip.setPointerCapture(pointer);}catch(_){}
    }
    function playlistDragGrip(id,index){
      const grip=make('button','egp-pl-mini egp-pl-grip','☰');grip.type='button';
      grip.setAttribute('aria-label','Arrastrar '+title(id)+'; usa flechas arriba y abajo para mover');
      grip.title='Arrastra para cambiar el orden';
      grip.disabled=draft.songIds.length<2;
      grip.addEventListener('pointerdown',e=>playlistBeginDrag(e,grip,index));
      grip.addEventListener('keydown',e=>{
        if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;
        e.preventDefault();
        const target=index+(e.key==='ArrowUp'?-1:1);
        if(target<0||target>=draft.songIds.length)return;
        move(index,target-index);
        const next=by('egpPlOrder').children[target];
        next?.scrollIntoView?.({block:'nearest'});
        next?.querySelector('.egp-pl-grip')?.focus({preventScroll:true});
      });
      return grip;
    }
    manager.addEventListener('close',playlistCancelDrag);
    // END EGP_PLAYLIST_DRAG_V1
    function renderEditor(){
      playlistCancelDrag();
      if(!draft)return;
      by('egpPlSongCount').textContent=draft.songIds.length;
      updateFullOrderTitle();
      by('egpPlDelete').hidden=!entries[draft.id]||entries[draft.id].deleted;
      const order=by('egpPlOrder'),scrollBefore=order.scrollTop;order.replaceChildren();
      draft.songIds.forEach((id,i)=>{
        const row=make('div','egp-pl-row');
        const up=btn('↑',()=>move(i,-1)),down=btn('↓',()=>move(i,1));
        up.disabled=i===0;down.disabled=i===draft.songIds.length-1;
        up.ariaLabel='Subir '+title(id);down.ariaLabel='Bajar '+title(id);
        const del=btn('×',()=>{draft.songIds.splice(i,1);renderEditor();});del.ariaLabel='Quitar '+title(id);
        row.append(playlistDragGrip(id,i),make('strong','',(i+1)+'. '+title(id)),make('span','egp-pl-duration',egpSongDurationTextV1(id)),up,down,del);order.append(row);
      });
      order.scrollTop=scrollBefore;
      renderCatalog();
    }
    function move(i,delta){const j=i+delta;if(j<0||j>=draft.songIds.length)return;[draft.songIds[i],draft.songIds[j]]=[draft.songIds[j],draft.songIds[i]];renderEditor();}
    function renderCatalog(){
      if(!draft)return;
      const query=norm(by('egpPlSearch').value), cat=by('egpPlCatalog');cat.replaceChildren();
      const selected=new Set(draft.songIds);
      const items=state.songs.filter(s=>!selected.has(String(s.id))&&norm((s.titulo||'')+' '+(s.artista||'')+' '+(s.numero||'')).includes(query)).sort((a,b)=>String(a.titulo).localeCompare(String(b.titulo),'es'));
      for(const song of items){
        const row=make('div','egp-pl-row');
        const add=btn('+',()=>{if(draft.songIds.length>=300)return toast('Máximo 300 canciones');draft.songIds.push(String(song.id));renderEditor();});
        add.ariaLabel='Agregar '+song.titulo;row.append(make('strong','',song.titulo+(song.artista?' · '+song.artista:'')),make('span','egp-pl-duration',egpSongDurationTextV1(song.id)),add);cat.append(row);
      }
    }
    function save(deleted=false){
      if(!draft)return;
      if(!deleted&&(!draft.name.trim()||!draft.songIds.length))return toast('Escribe un nombre y agrega canciones.');
      const prev=entries[draft.id];
      if(prev&&prev.clock!==draft.clock&&!window.confirm('Esta playlist cambió en otro dispositivo. ¿Guardar tu versión?'))return;
      const record={clock:Math.max(Date.now(),(prev?.clock||0)+1),writer:DEVICE_ID,deleted,name:deleted?'':draft.name.trim(),songIds:deleted?[]:draft.songIds.slice()};
      try{persist(merge(entries,{[draft.id]:record}));}
      catch(e){toast('No se guardó: '+e.message);return;}
      if(deleted){draft=null;baseDraft='';by('egpPlEditor').hidden=true;}
      else{draft.clock=record.clock;draft.name=record.name;baseDraft=draftSig();by('egpPlName').value=record.name;}
      coreOK=false;cloudOK=false;renderLists();renderEditor();toast(deleted?'Playlist eliminada':'Playlist guardada');sync(true);
    }
    function openManager(fromQueue=false){
      if(live.open)live.close();
      if(!manager.open){draft=null;baseDraft='';by('egpPlEditor').hidden=true;manager.showModal();}
      if(fromQueue){
        const ids=state.queue.map(String).filter(id=>!state.played.has(id));
        if(!ids.length)toast('La cola pendiente está vacía.');
        else select(uuid(),'',[...new Set(ids)]);
      }
      renderLists();sync(true);
    }
    async function load(id){
      const r=entries[id];
      if(busy||!r||r.deleted||!compatible(r)||!showActiveConfirmed)return;
      const ids=r.songIds.slice(), session=String(currentAppliedShowSession||'');
      if(!session)return toast('No se confirmó la sesión del show.');
      busy=true;renderLists();
      const local=LOCAL_QUEUE_MODE===true;
      const seq=++egpQueueUiMutationSeq;egpQueueUiLatestSeq=seq;
      localQueueMutationPending++;if(!local)egpInternetQueuePendingCount++;
      const run=async()=>{
        if(!showActiveConfirmed||session!==String(currentAppliedShowSession||'')||!compatible(r)||LOCAL_QUEUE_MODE!==local)throw Error('Cambió la conexión o el show; vuelve a intentar.');
        const originalQueue=[...state.queue],originalPlayed=new Set(state.played);
        let added,skipped;
        if(local){
          const res=await localQueueRequest('/api/queue/playlist',{songIds:ids,session});
          added=res.playlistAdded;skipped=res.playlistSkipped;
          if(seq===egpQueueUiLatestSeq&&session===String(currentAppliedShowSession||'')){
            applyLocalQueueSnapshot(res,{force:true});
            processQueueHeadChange(originalQueue,state.queue,originalPlayed,state.played);
          }
          egpMirrorQueueLanToFirebase();
        }else{
          if(!remoteStateRef)await initRemoteSync(true);
          if(!remoteStateRef||!remoteRunTransaction)throw Error('Sin conexión a internet');
          const res=await remoteRunTransaction(remoteDb,async tx=>{
            const snap=await tx.get(remoteStateRef), data=snap.data()||{};
            if(data.show_activo!==true||egpRemoteShowSession(data)!==session||LOCAL_QUEUE_MODE)throw Error('Cambió el show o la autoridad');
            const q=Array.isArray(data.cola)?data.cola.map(String):[],p=new Set((Array.isArray(data.tocadas)?data.tocadas:[]).map(String));
            const existing=new Set([...q,...p]);const append=ids.filter(s=>!existing.has(s));
            const queue=canonicalQueueOrder([...q,...append],p);
            if(append.length){
              const rev=Math.max(Date.now(),Number(data.show_revision||0)+1);
              tx.update(remoteStateRef,{cola:queue,tocadas:[...p],show_revision:rev,show_writer:DEVICE_ID,updated_at:rev});
            }
            return {queue,played:[...p],added:append.length,skipped:ids.length-append.length};
          });
          added=res.added;skipped=res.skipped;
          if(seq===egpQueueUiLatestSeq&&session===String(currentAppliedShowSession||'')){
            state.queue=res.queue;state.played=new Set(res.played);saveStateLocalOnly();renderQueue();renderSongs();
            processQueueHeadChange(originalQueue,state.queue,originalPlayed,state.played);
          }
        }
        live.close();toast(added+' canciones añadidas'+(skipped?' · '+skipped+' ya presentes o tocadas':''));
      };
      const task=localQueueMutationChain.then(run,run);localQueueMutationChain=task.catch(()=>{});
      try{await task;}catch(e){toast('No se confirmó la playlist: '+e.message);console.warn(e);}
      finally{busy=false;localQueueMutationPending=Math.max(0,localQueueMutationPending-1);if(!local)egpInternetQueuePendingCount=Math.max(0,egpInternetQueuePendingCount-1);renderLists();setTimeout(refreshLocalQueue,0);}
    }
    // EGP_LIST_EXPORT_V1 — generates PDF/JPG entirely on the device.
    const exportRows=(ids)=>{
      const map=songs();
      return ids.map(id=>{
        const s=map.get(String(id));
        return {title:s?.titulo||('Canción '+id),artist:s?.artista||''};
      });
    };
    const exportName=name=>String(name||'Lista').replace(/[\\/:*?"<>|\x00-\x1F]/g,'-').trim().slice(0,96)||'Lista';
    const exportCanvas=(w=1200,h=1697)=>{
      const c=document.createElement('canvas');c.width=w;c.height=h;return c;
    };
    function exportWrap(ctx,value,width){
      const text=String(value||'').replace(/\s+/g,' ').trim();
      if(!text)return [''];
      const lines=[];let line='';
      for(const word of text.split(' ')){
        const candidate=line?line+' '+word:word;
        if(ctx.measureText(candidate).width<=width){line=candidate;continue;}
        if(line){lines.push(line);line='';}
        // Preserve every character even for unusually long titles.
        for(const char of word){
          if(line&&ctx.measureText(line+char).width>width){lines.push(line);line='';}
          line+=char;
        }
      }
      if(line)lines.push(line);
      return lines.length?lines:[''];
    }
    const exportFont=(size,weight=400)=>weight+' '+size+'px Arial, sans-serif';
    function exportMeasure(ctx,items,width,start=0){
      ctx.font=exportFont(26,600);
      return items.map((row,i)=>{
        const lines=exportWrap(ctx,row.title+(row.artist?' — '+row.artist:''),width-75);
        return {number:start+i+1,lines,height:Math.max(42,lines.length*33+11)};
      });
    }
    function exportHeader(ctx,name,count,width,type){
      ctx.fillStyle='#121822';ctx.font=exportFont(43,700);
      const lines=exportWrap(ctx,name,width-124);
      let y=65;for(const line of lines){ctx.fillText(line,62,y);y+=49;}
      ctx.font=exportFont(24,500);ctx.fillStyle='#526070';
      ctx.fillText(type+' · '+count+' canciones',62,y+1);
      ctx.fillStyle='#d4a147';ctx.fillRect(62,y+20,width-124,4);
      return y+42;
    }
    function exportDrawRows(ctx,rows,x,y,width){
      for(const r of rows){
        ctx.fillStyle='#74551e';ctx.font=exportFont(25,700);
        ctx.fillText(String(r.number).padStart(2,' ') + '.',x,y+29);
        ctx.font=exportFont(26,600);ctx.fillStyle='#19222d';
        for(let j=0;j<r.lines.length;j++)ctx.fillText(r.lines[j],x+66,y+29+j*33);
        ctx.fillStyle='#e4e7eb';ctx.fillRect(x,y+r.height-1,width,1);
        y+=r.height;
      }
      return y;
    }
    function exportBytes(canvas){
      const url=canvas.toDataURL('image/jpeg',.91);
      if(!url.startsWith('data:image/jpeg;base64,'))throw Error('No se pudo generar la imagen');
      const raw=atob(url.split(',')[1]);const result=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)result[i]=raw.charCodeAt(i);
      return result;
    }
    function exportJpg(name,items,type){
      const width=1200,probe=exportCanvas(width,100),ctx=probe.getContext('2d');
      const top=exportHeader(ctx,name,items.length,width,type);
      const columns=items.length>42?2:1;
      const gap=32,colWidth=(width-124-(columns-1)*gap)/columns;
      const perColumn=Math.ceil(items.length/columns);
      const blocks=Array.from({length:columns},(_,i)=>exportMeasure(ctx,items.slice(i*perColumn,(i+1)*perColumn),colWidth,i*perColumn));
      const height=Math.ceil(top+Math.max(...blocks.map(b=>b.reduce((sum,r)=>sum+r.height,0)))+50);
      // Conservative mobile canvas limits. A JPG always remains a single image.
      const scale=Math.min(1,15000/height,Math.sqrt(11_000_000/(width*height)));
      const canvas=exportCanvas(Math.ceil(width*scale),Math.ceil(height*scale)),out=canvas.getContext('2d');
      out.scale(scale,scale);out.fillStyle='#ffffff';out.fillRect(0,0,width,height);
      exportHeader(out,name,items.length,width,type);
      blocks.forEach((block,i)=>exportDrawRows(out,block,62+i*(colWidth+gap),top,colWidth));
      const result=new Blob([exportBytes(canvas)],{type:'image/jpeg'});
      canvas.width=1;probe.width=1;
      return result;
    }
    function exportPdfPages(name,items,type){
      const W=1200,H=1697,canvas=exportCanvas(W,H),ctx=canvas.getContext('2d');
      const top=exportHeader(ctx,name,items.length,W,type);
      const rows=exportMeasure(ctx,items,W-124),groups=[];let group=[],height=top;
      for(const row of rows){
        if(row.height>H-top-80)throw Error('Un título es demasiado largo para exportar');
        if(group.length&&height+row.height>H-80){groups.push(group);group=[];height=top;}
        group.push(row);height+=row.height;
      }
      if(group.length)groups.push(group);
      const pages=[];
      for(let i=0;i<groups.length;i++){
        ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);
        exportHeader(ctx,name,items.length,W,type);
        exportDrawRows(ctx,groups[i],62,top,W-124);
        ctx.font=exportFont(19,400);ctx.fillStyle='#526070';
        ctx.textAlign='right';ctx.fillText('Página '+(i+1)+' de '+groups.length,W-62,H-34);ctx.textAlign='left';
        pages.push({width:W,height:H,bytes:exportBytes(canvas)});
      }
      canvas.width=1;return pages;
    }
    // Valid multipage PDF without fonts/CDNs. Each page embeds its own JPEG.
    function exportPdfBlob(pages){
      const enc=new TextEncoder(),chunks=[],offsets=[0];let length=0;
      const write=v=>{const b=typeof v==='string'?enc.encode(v):v;chunks.push(b);length+=b.byteLength;};
      const obj=(n,body)=>{offsets[n]=length;write(n+' 0 obj\n');write(body);write('\nendobj\n');};
      const stream=(n,dict,bytes)=>{
        offsets[n]=length;write(n+' 0 obj\n<< '+dict+' /Length '+bytes.length+' >>\nstream\n');
        write(bytes);write('\nendstream\nendobj\n');
      };
      write('%PDF-1.4\n');write(new Uint8Array([37,226,227,207,211,10]));
      obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
      obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
      pages.forEach((page,i)=>{
        const n=3+i*3;
        obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+(n+2)+' 0 R >> >> /Contents '+(n+1)+' 0 R >>');
        stream(n+1,'',enc.encode('q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n'));
        stream(n+2,'/Type /XObject /Subtype /Image /Width '+page.width+' /Height '+page.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode',page.bytes);
      });
      const xref=length,count=pages.length*3+3;
      write('xref\n0 '+count+'\n0000000000 65535 f \n');
      for(let n=1;n<count;n++)write(String(offsets[n]).padStart(10,'0')+' 00000 n \n');
      write('trailer\n<< /Size '+count+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
      return new Blob(chunks,{type:'application/pdf'});
    }
    function exportDownload(blob,filename){
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download=filename;
      document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    }
    async function exportShare(blob,filename){
      // Prefer the native sharing/saving sheet on touch devices, fallback to download.
      if(window.matchMedia?.('(pointer:coarse)')?.matches&&navigator.share&&typeof File==='function'){
        const file=new File([blob],filename,{type:blob.type});
        if(navigator.canShare?.({files:[file]})){
          try{await navigator.share({files:[file],title:filename});return;}
          catch(e){if(e?.name==='AbortError')return;}
        }
      }
      exportDownload(blob,filename);
    }
    const exportDialog=make('dialog','modal');exportDialog.id='egpListExportDialog';
    exportDialog.innerHTML=`<div class="module-card compact-card">
      <button type="button" class="modal-x" id="egpListExportClose" aria-label="Cerrar">×</button>
      <h3>Exportar</h3><p class="module-note" id="egpListExportCaption"></p>
      <div class="module-actions egp-export-format"><button type="button" class="primary-btn" id="egpListExportPdf">PDF</button>
      <button type="button" class="secondary-btn" id="egpListExportJpg">JPG</button></div></div>`;
    document.body.append(exportDialog);
    let exportSelection=null;
    function openListExport(name,ids,type){
      if(!ids.length)return toast('La lista está vacía');
      exportSelection={name:name.trim()||type,items:exportRows(ids),type};
      by('egpListExportCaption').textContent=exportSelection.name+' · '+ids.length+' canciones';
      if(!exportDialog.open)exportDialog.showModal();
    }
    async function runListExport(format){
      if(!exportSelection)return;
      const {name,items,type}=exportSelection;
      try{
        const blob=format==='pdf'?exportPdfBlob(exportPdfPages(name,items,type)):exportJpg(name,items,type);
        await exportShare(blob,exportName(name)+'.'+format);
        if(exportDialog.open)exportDialog.close();
      }catch(e){toast('No se pudo exportar: '+e.message);console.warn(e);}
    }
    by('egpListExportClose').onclick=()=>exportDialog.close();
    by('egpListExportPdf').onclick=()=>runListExport('pdf');
    by('egpListExportJpg').onclick=()=>runListExport('jpg');
    // END EGP_LIST_EXPORT_V1
    function playlistExportCurrent(){
      if(!draft)return;
      openListExport(draft.name,[...draft.songIds],'Playlist');
    }
    function updateFullOrderTitle(){
      if(!draft)return;
      by('egpPlFullTitle').textContent=draft.name.trim()||'Playlist sin nombre';
      by('egpPlFullCount').textContent=draft.songIds.length+' canciones · '+egpDurationSummaryV1(draft.songIds).text;
    }
    function setFullOrder(open){
      if(open&&!draft)return;
      playlistCancelDrag();
      manager.classList.toggle('egp-pl-full-order',!!open);
      by('egpPlFullHeader').hidden=!open;
      if(open)updateFullOrderTitle();
    }
    by('egpPlEditOrder').onclick=()=>{if(draft?.songIds.length)setFullOrder(true);else toast('Agrega canciones primero');};
    by('egpPlFullBack').onclick=()=>setFullOrder(false);
    by('egpPlExport').onclick=playlistExportCurrent;
    by('egpPlFullExport').onclick=playlistExportCurrent;
    by('egpPlFullSave').onclick=()=>save();
    manager.addEventListener('close',()=>setFullOrder(false));

    // Repertoire selected songs, same alphabetical order as the existing live panel.
    function repertoireExportSelection(){
      const rep=allRepertoires().find(r=>r.id===activeRepertoireId);
      if(!rep)return null;
      const selected=repertoireDraftIds instanceof Set?repertoireDraftIds:repertoireSongIds(rep.id);
      const ids=state.songs.filter(s=>selected.has(s.id)).sort((a,b)=>
        String(a.titulo||'').localeCompare(String(b.titulo||''),'es',{sensitivity:'base'})||
        String(a.artista||'').localeCompare(String(b.artista||''),'es',{sensitivity:'base'})).map(s=>String(s.id));
      return {name:by('selectedRepertoireName')?.value?.trim()||rep.name,ids};
    }
    const repEditor=by('repertoireEditor');
    if(repEditor&&!by('egpRepExportActions')){
      const actions=make('div','egp-rep-view-actions');actions.id='egpRepExportActions';
      actions.append(
        btn('Exportar',()=>{const selected=repertoireExportSelection();if(selected)openListExport(selected.name,selected.ids,'Repertorio');},'primary-btn'));
      repEditor.querySelector('.repertoire-editor-head')?.after(actions);
    }
    const closeManager=()=>{if(manager.classList.contains('egp-pl-full-order')){setFullOrder(false);return;}if(discard())manager.close();};
    by('egpPlClose').onclick=closeManager;manager.addEventListener('cancel',e=>{e.preventDefault();closeManager();});
    by('egpPlNew').onclick=()=>select(uuid(),'');
    by('egpPlFromQueue').onclick=()=>openManager(true);
    by('egpPlName').oninput=e=>{if(draft)draft.name=e.target.value;};
    by('egpPlSearch').oninput=renderCatalog;
    by('egpPlSave').onclick=()=>save();
    by('egpPlDelete').onclick=()=>{if(window.confirm('¿Eliminar esta playlist de todos los dispositivos?'))save(true);};
    by('egpPlDuplicate').onclick=()=>{if(draft){const copy={...draft,songIds:draft.songIds.slice()};select(uuid(),copy.name.slice(0,92)+' (copia)',copy.songIds);}};
    by('egpPlLiveClose').onclick=()=>{if(!busy)live.close();};
    live.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
    by('egpPlLiveSave').onclick=()=>{if(!busy)openManager(true);};
    by('egpPlLiveManage').onclick=()=>{if(!busy)openManager();};
    const rep=document.querySelector('#toolsMenu [data-module="repertoires"]');
    if(rep){const item=btn('',()=>{
          by('toolsMenu').close();
          by('openMenuBtn')?.setAttribute('aria-expanded','false');
          requestAnimationFrame(()=>{
            try{openManager();}
            catch(e){console.error(e);toast('Playlist: '+e.message);}
          });
        });item.className='';item.append(make('b','','♫'),make('span','','Playlist'));rep.after(item);}
    const pedidos=by('egpPedidosBtn');
    if(pedidos){const group=make('div');group.id='egpPlaylistToolbarGroup';pedidos.before(group);const launch=btn('Playlist',()=>{renderLists();live.showModal();sync(true);},'toolbar-btn');launch.id='egpPlaylistBtn';group.append(launch,pedidos);}
    window.addEventListener('online',()=>sync(true));
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});
    window.addEventListener('storage',e=>{if(e.key===STORE&&e.newValue)try{accept(JSON.parse(e.newValue));}catch(_){}});
    setTimeout(()=>sync(),1500);
  }
  try{egpInstallPlaylistsV1();}catch(e){console.error('EGP Playlist V1:',e);}
  /* END EGP_PLAYLIST_V1 */

  // La autorización dura únicamente durante esta sesión de la app.
  // Sobrevive a recargas y al cambiar temporalmente a otra app,
  // pero desaparece al cerrar completamente esta ventana/app.
  const PANEL_AUTH_SESSION_KEY='egm-panel-auth-session-v1';

  /*
   * Migración de seguridad:
   * versiones anteriores guardaban por error la autorización en localStorage.
   * Se elimina ese residuo; NO concede acceso a la sesión actual.
   */
  try{
    localStorage.removeItem(PANEL_AUTH_SESSION_KEY);
  }catch(_){}

  function rememberPanelAuth(){
    try{
      /*
       * Autorización SOLO de esta sesión real.
       * Una recarga dentro de la misma app conserva sessionStorage.
       * Una nueva sesión de la app vuelve a pedir contraseña.
       */
      sessionStorage.setItem(PANEL_AUTH_SESSION_KEY,'1');

      /*
       * Limpieza de la implementación anterior.
       * No usamos más este permiso persistente.
       */
      localStorage.removeItem(PANEL_AUTH_SESSION_KEY);
    }catch(_){}
  }

  function panelAuthSessionValid(){
    try{
      /*
       * IMPORTANTE:
       * No leer localStorage aquí.
       * El permiso persistente era la causa de que Android entrara
       * incluso después de reinstalar la PWA.
       */
      return sessionStorage.getItem(PANEL_AUTH_SESSION_KEY)==='1';
    }catch(_){
      return false;
    }
  }

  // Android/iPhone: permitir siempre el desplazamiento vertical normal.
  // La prevención global de touchmove podía bloquear el scroll en PWA/Android.
  // El rebote/recarga se controla por CSS con overscroll-behavior.

  const login=$('#panelLogin'),loginForm=$('#panelLoginForm'),loginPassword=$('#panelLoginPassword'),loginError=$('#panelLoginError');

  // Contraseña una vez por sesión real de la app.
  // Una recarga, actualización del Service Worker o cambio temporal a otra app
  // no debe volver a pedirla.
  const egpInstalledPwaAuthBypassV1=egpInstalledPwaContextV1();

  if(egpInstalledPwaAuthBypassV1 || panelAuthSessionValid()){
    login.hidden=true;
    login.setAttribute('aria-hidden','true');
  }else{
    login.removeAttribute('hidden');
    login.setAttribute('aria-hidden','false');
    login.hidden=false;
  }

  /* EGP_INSTALLED_PWA_AUTH_RESUME_V1 */
  window.addEventListener('pageshow',()=>{
    if(!egpInstalledPwaContextV1())return;
    login.hidden=true;
    login.setAttribute('aria-hidden','true');
    if(loginError)loginError.hidden=true;
  });

  loginForm.addEventListener('submit',e=>{
    e.preventDefault();
    const security=JSON.parse(localStorage.getItem('egm-security-settings')||'{}');

    if(loginPassword.value===(security.password||'2907')){
      rememberPanelAuth();
      login.hidden=true;
      login.setAttribute('aria-hidden','true');
      loginError.hidden=true;
      loginPassword.value='';

      if(
        LOCAL_QUEUE_MODE &&
        showActiveConfirmed &&
        state.config
      ){
        showLive();
      }else if(latestRemoteState){
        applyRemotePanelState(latestRemoteState);
      }else if(
        !document.documentElement.classList.contains(
          'egp-show-resolving-v2'
        )
      ){
        showConfig();
      }
    }else{
      loginError.hidden=false;
    }
  });
  loadData().then(async()=>{
    /*
     * EGP_BOOTSTRAP_AUTHORITY_GATE_V2
     * Nunca enseñar Config mientras aún estamos averiguando
     * si el show vive en Core o Firebase.
     */
    let resolved=null;

    const resolveStartup=async()=>{
      resolved=await egpResolvePanelAuthorityV2({
        startup:true,
        showConfigWhenInactive:true
      });
      return resolved;
    };

    try{
      for(let attempt=0;attempt<3;attempt++){
        await resolveStartup();

        if(
          resolved?.reachable &&
          !resolved?.syncing
        )break;

        await new Promise(
          resolve=>setTimeout(resolve,450)
        );
      }

      /*
       * Si Firebase ya tiene un show pero Core aún está poniéndose al día,
       * conservar la pantalla de Sincronizando; NUNCA enseñar Config.
       */
      if(resolved?.syncing){
        for(let extra=0;extra<20 && resolved?.syncing;extra++){
          await new Promise(
            resolve=>setTimeout(resolve,500)
          );
          await resolveStartup();
        }
      }

      if(!resolved?.reachable){
        console.warn(
          'Core y Firebase no respondieron durante el arranque.'
        );

        state.config=null;
        state.queue=[];
        state.played.clear();
        showActiveConfirmed=false;
        currentAppliedShowSession='';
        saveStateLocalOnly();

        if(
          panelAuthValid() &&
          $('#panelLogin').hidden
        ){
          showConfig(false);
        }
      }

      if(resolved?.syncing){
        console.warn(
          'Show remoto pendiente de confirmación en Core; se mantiene la pantalla de sincronización.'
        );

        const retry=setInterval(async()=>{
          try{
            const again=await resolveStartup();
            if(again?.reachable && !again?.syncing){
              clearInterval(retry);
              document.documentElement.classList.remove(
                'egp-show-resolving-v2'
              );
            }
          }catch(_){}
        },1000);

      }else{
        document.documentElement.classList.remove(
          'egp-show-resolving-v2'
        );
      }

    }catch(err){
      console.warn(
        'No se pudo resolver todavía el estado del show.',
        err
      );

      document.documentElement.classList.remove(
        'egp-show-resolving-v2'
      );
    }

    egpPedidosLanPanelV85();

    // Pedidos de clientes con Internet llegan por Firebase.
    // Reintentar el listener aunque navigator.onLine sea enganoso en la red EGP.
    let egpFirebasePedidosEnsureTimerV1=0;
    const egpAsegurarFirebasePedidosV1=async()=>{
      clearTimeout(egpFirebasePedidosEnsureTimerV1);
      if(!remoteStateRef&&!EGP_AUDIT_LOCAL){
        try{
          await initRemoteSync(true);
          console.log('Firebase pedidos: listener listo');
        }catch(err){
          console.warn('Firebase pedidos todavia no disponible:',err);
        }
      }
      egpFirebasePedidosEnsureTimerV1=setTimeout(egpAsegurarFirebasePedidosV1,5000);
    };
    egpFirebasePedidosEnsureTimerV1=setTimeout(egpAsegurarFirebasePedidosV1,1200);
  });
})();



/* Entrega 6.36 · controlador base de la barra nueva */
(function(){
  const $id=id=>document.getElementById(id);
  const textDialog=$id('songbookEditorDialog');
  const imageDialog=$id('imageEditorDialog');
  if(!textDialog||!imageDialog)return;

  function closeAllPopovers(except){
    document.querySelectorAll('.egm-editor-toolbar .compact-popover').forEach(p=>{if(p!==except)p.hidden=true;});
  }
  function showHeldPopover(button,popover){
    if(!button||!popover)return;
    closeAllPopovers(popover);
    const r=button.getBoundingClientRect();
    popover.hidden=false;
    requestAnimationFrame(()=>{
      const pr=popover.getBoundingClientRect();
      const left=Math.max(8,Math.min(innerWidth-pr.width-8,r.left+r.width/2-pr.width/2));
      const top=Math.max(8,r.top-pr.height-8);
      popover.style.left=left+'px';popover.style.top=top+'px';
    });
  }
  function bindHold(button,popover,delay=520){
    if(!button||!popover)return;
    let timer=0,held=false,touchActive=false,suppressClickUntil=0,startX=0,startY=0;
    const clear=()=>{clearTimeout(timer);timer=0;};
    const open=()=>{
      held=true;
      suppressClickUntil=Date.now()+700;
      showHeldPopover(button,popover);
      if(navigator.vibrate) navigator.vibrate(18);
    };

    // iPhone/iPad: Safari puede abrir “Copiar / Traducir” antes del click.
    // Capturamos el gesto táctil desde touchstart y anulamos el menú nativo.
    button.addEventListener('touchstart',e=>{
      if(e.touches.length!==1)return;
      touchActive=true;held=false;
      startX=e.touches[0].clientX;startY=e.touches[0].clientY;
      e.preventDefault();
      clear();timer=setTimeout(open,delay);
    },{passive:false});
    button.addEventListener('touchmove',e=>{
      if(!touchActive||e.touches.length!==1)return;
      const t=e.touches[0];
      if(Math.hypot(t.clientX-startX,t.clientY-startY)>12)clear();
      e.preventDefault();
    },{passive:false});
    button.addEventListener('touchend',e=>{
      if(!touchActive)return;
      e.preventDefault();clear();touchActive=false;
      if(!held){
        // Ejecutar primero el clic real de la herramienta y solo después
        // bloquear el clic fantasma que Safari/iOS genera al terminar el toque.
        suppressClickUntil=0;
        button.click();
        suppressClickUntil=Date.now()+500;
      }
      held=false;
    },{passive:false});
    button.addEventListener('touchcancel',()=>{clear();touchActive=false;held=false;},{passive:true});

    // Mouse, trackpad, Android y Apple Pencil mediante Pointer Events.
    button.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'||touchActive)return;
      held=false;clear();timer=setTimeout(open,delay);
    });
    ['pointerup','pointercancel','pointerleave'].forEach(type=>button.addEventListener(type,clear));

    ['contextmenu','selectstart','dragstart'].forEach(type=>button.addEventListener(type,e=>e.preventDefault()));
    button.addEventListener('click',e=>{
      if(held||Date.now()<suppressClickUntil){
        e.preventDefault();e.stopImmediatePropagation();held=false;
      }
    },true);
  }
  bindHold($id('songbookTextTool'),$id('songbookTextOptions'));
  bindHold($id('songbookAlign'),$id('songbookAlignOptions'));
  bindHold($id('songbookDrawToggle'),$id('songbookDrawOptions'));
  bindHold($id('songbookEraserToggle'),$id('songbookEraserOptions'));
  bindHold($id('imageToolPencil'),$id('imagePencilOptions'));
  bindHold($id('imageToolEraser'),$id('imageEraserOptions'));
  bindHold($id('imageUploadTrigger'),null);

  const textModeButtons=[$id('songbookTextTool'),$id('songbookDrawToggle'),$id('songbookEraserToggle')].filter(Boolean);
  function setExclusive(button,buttons){buttons.forEach(b=>b.classList.toggle('is-active',b===button));}
  textModeButtons.forEach(b=>b.addEventListener('click',()=>setExclusive(b,textModeButtons)));
  const imageModeButtons=[$id('imageTextTool'),$id('imageToolPencil'),$id('imageToolEraser')].filter(Boolean);
  imageModeButtons.forEach(b=>b.addEventListener('click',()=>setExclusive(b,imageModeButtons)));

  $id('songbookAlignOptions')?.addEventListener('click',e=>{
    const align=e.target.closest('[data-align]')?.dataset.align;if(!align)return;
    const command=align==='left'?'justifyLeft':align==='center'?'justifyCenter':'justifyRight';
    document.execCommand(command,false,null);$id('songbookAlignOptions').hidden=true;$id('songbookEditor')?.focus();
  });

  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.egm-tool-wrap,.compact-popover'))closeAllPopovers();});
  [textDialog,imageDialog].forEach(dialog=>dialog.addEventListener('close',closeAllPopovers));
})();

/* Entrega V4.1 · sincronización visual de colores en T y lápiz */
(function(){
  const byId=id=>document.getElementById(id);
  const paint=(id,color)=>{const el=byId(id);if(el)el.style.background=color||'#d00000';};
  const textColor=byId('songbookColorMenu');
  textColor?.addEventListener('click',e=>{const b=e.target.closest('[data-text-color]');if(b)paint('songbookColorSwatch',b.dataset.textColor);});
  const drawColors=byId('songbookDrawColorMenu');
  drawColors?.addEventListener('click',e=>{const b=e.target.closest('[data-draw-color]');if(b)paint('songbookPencilSwatch',b.dataset.drawColor);});
  const imageColor=byId('imageDrawColor');
  imageColor?.addEventListener('input',()=>paint('imagePencilSwatch',imageColor.value));
  paint('songbookColorSwatch',byId('songbookColorSwatch')?.style.background||'#d00000');
  paint('songbookPencilSwatch',byId('songbookDrawColor')?.value||'#d00000');
  paint('imagePencilSwatch',imageColor?.value||'#d00000');

  // === AUXILIARES / MONITORES DEV ===
  const AUX_NAMES_KEY='egp_aux_monitor_names_v1';

  const AUX_DEFAULTS={
    stereo:['Cantante','Batería','Bajo','Piano'],
    mono:['Cantante','Batería','Bajo','Piano','Aux 5','Aux 6','Aux 7','Aux 8']
  };

  function loadAuxMonitorNames(){
    try{
      const saved=JSON.parse(localStorage.getItem(AUX_NAMES_KEY)||'null');
      return {
        stereo:Array.isArray(saved?.stereo)?saved.stereo:AUX_DEFAULTS.stereo,
        mono:Array.isArray(saved?.mono)?saved.mono:AUX_DEFAULTS.mono
      };
    }catch(_){
      return structuredClone(AUX_DEFAULTS);
    }
  }

  function fillAuxMonitorForm(){
    const data=loadAuxMonitorNames();
    data.stereo.forEach((name,i)=>{
      const el=document.getElementById(`auxStereo${i+1}`);
      if(el)el.value=name||'';
    });
    data.mono.forEach((name,i)=>{
      const el=document.getElementById(`auxMono${i+1}`);
      if(el)el.value=name||'';
    });
  }

  document.getElementById('openAuxMonitorsBtn')?.addEventListener('click',()=>{
    fillAuxMonitorForm();
    document.getElementById('auxMonitorsDialog')?.showModal();
  });

  document.getElementById('closeAuxMonitorsBtn')?.addEventListener('click',()=>{
    document.getElementById('auxMonitorsDialog')?.close();
  });

  document.getElementById('auxMonitorsForm')?.addEventListener('submit',e=>{
    e.preventDefault();

    const stereo=Array.from({length:4},(_,i)=>
      document.getElementById(`auxStereo${i+1}`)?.value.trim()||`Aux ${i+1}`
    );

    const mono=Array.from({length:8},(_,i)=>
      document.getElementById(`auxMono${i+1}`)?.value.trim()||`Aux ${i+1}`
    );

    const save=async()=>{
      const btn=document.querySelector('#auxMonitorsForm .aux-save-btn');

      if(btn){
        btn.disabled=true;
        btn.textContent='Guardando…';

        try{
          btn.animate(
            [
              {transform:'scale(1)',opacity:1},
              {transform:'scale(.985)',opacity:.82},
              {transform:'scale(1)',opacity:1}
            ],
            {duration:700,iterations:Infinity}
          ).cancel();
        }catch(_){}
      }

      localStorage.setItem(
        AUX_NAMES_KEY,
        JSON.stringify({stereo,mono})
      );

      const monitoreo_perfiles={
        stereo:[
          {id:'stereo-1-2',nombre:stereo[0],aux:'1-2'},
          {id:'stereo-3-4',nombre:stereo[1],aux:'3-4'},
          {id:'stereo-5-6',nombre:stereo[2],aux:'5-6'},
          {id:'stereo-7-8',nombre:stereo[3],aux:'7-8'}
        ],
        mono:mono.map((nombre,i)=>({
          id:`mono-${i+1}`,
          nombre,
          aux:String(i+1)
        }))
      };

      try{
        const cfgResponse=await fetch(
          'configuracion.json',
          {cache:'no-store'}
        );

        if(!cfgResponse.ok){
          throw new Error('No se pudo leer configuracion.json');
        }

        const cfg=await cfgResponse.json();

        if(!cfg?.firebase?.projectId || !cfg?.firebase?.apiKey){
          throw new Error('Configuración Firebase incompleta');
        }

        const stringValue=value=>({
          stringValue:String(value ?? '')
        });

        const profileValue=item=>({
          mapValue:{
            fields:{
              id:stringValue(item.id),
              nombre:stringValue(item.nombre),
              aux:stringValue(item.aux)
            }
          }
        });

        const firestoreBody={
          fields:{
            kind:{
              stringValue:'egp_monitor_config_v1'
            },
            updated_at:{
              integerValue:String(Date.now())
            },
            monitoreo_perfiles:{
              mapValue:{
                fields:{
                  stereo:{
                    arrayValue:{
                      values:
                        monitoreo_perfiles.stereo.map(profileValue)
                    }
                  },
                  mono:{
                    arrayValue:{
                      values:
                        monitoreo_perfiles.mono.map(profileValue)
                    }
                  }
                }
              }
            }
          }
        };

        const auxUrl=
          'https://firestore.googleapis.com/v1/projects/' +
          encodeURIComponent(cfg.firebase.projectId) +
          '/databases/(default)/documents/imageEdits/' +
          'egp-system-monitoreo-v1?key=' +
          encodeURIComponent(cfg.firebase.apiKey);

        const auxResponse=await Promise.race([
          fetch(
            auxUrl,
            {
              method:'PATCH',
              headers:{
                'Content-Type':'application/json'
              },
              body:JSON.stringify(firestoreBody),
              cache:'no-store'
            }
          ),
          new Promise((_,reject)=>
            setTimeout(
              ()=>reject(new Error('Firebase REST tardó demasiado')),
              8000
            )
          )
        ]);

        if(!auxResponse.ok){
          const detail=await auxResponse.text();

          throw new Error(
            'Firebase REST ' +
            auxResponse.status +
            ': ' +
            detail.slice(0,300)
          );
        }

        fillAuxMonitorForm();

        if(btn){
          btn.textContent='✓ Sincronizado';

          btn.animate(
            [
              {transform:'scale(1)'},
              {transform:'scale(1.035)'},
              {transform:'scale(.99)'},
              {transform:'scale(1.02)'},
              {transform:'scale(1)'}
            ],
            {
              duration:700,
              easing:'ease-out'
            }
          );

          setTimeout(()=>{
            btn.textContent='Guardar';
            btn.disabled=false;
          },1600);
        }

        toast('Nombres actualizados en EGP Músicos');

      }catch(err){
        console.error(
          'No se pudieron sincronizar nombres AUX',
          err
        );

        if(btn){
          btn.textContent='⚠ Reintentar';
          btn.disabled=false;

          btn.animate(
            [
              {transform:'translateX(0)'},
              {transform:'translateX(-5px)'},
              {transform:'translateX(5px)'},
              {transform:'translateX(-3px)'},
              {transform:'translateX(3px)'},
              {transform:'translateX(0)'}
            ],
            {duration:420}
          );
        }

        toast(
          'No se pudo sincronizar con EGP Músicos. Intenta nuevamente.'
        );
      }
    };

    if(typeof askConfirm==='function'){
      askConfirm(
        'Guardar auxiliares',
        '¿Deseas guardar estos nombres de monitores?',
        save,
        'Guardar'
      );
    }else{
      save();
    }
  });
})();

/* EGP_MOBILE_QUEUE_SCROLL_MEASURE_V2
 * Scroll móvil determinista.
 * Vertical: alto exacto de hasta 4 filas.
 * Horizontal: alto real hasta el borde inferior del visualViewport.
 */
(function egpMobileQueueScrollMeasureV2(){
  const start=()=>{
    const panel=document.getElementById('queuePanel');
    const list=document.getElementById('queueList');
    if(!panel||!list)return;

    const isTouchDevice=()=>(
      Number(navigator.maxTouchPoints||0)>0 ||
      'ontouchstart' in window
    );

    const isMobileWidth=()=>(
      Number(window.innerWidth||0)<=1100
    );

    let raf=0;
    let lastKey='';

    const reset=()=>{
      document.documentElement.classList.remove('egp-mobile-queue-scroll-v2');
      list.style.removeProperty('height');
      list.style.removeProperty('max-height');
      list.style.removeProperty('overflow-y');
      list.style.removeProperty('overflow-x');
      list.style.removeProperty('touch-action');
      panel.style.removeProperty('overflow');
      lastKey='';
    };

    const update=()=>{
      cancelAnimationFrame(raf);
      raf=requestAnimationFrame(()=>{
        if(!isTouchDevice()||!isMobileWidth()){
          reset();
          return;
        }

        document.documentElement.classList.add('egp-mobile-queue-scroll-v2');

        const items=[...list.querySelectorAll(':scope > .queue-item')];

        const portrait=(
          window.matchMedia('(orientation:portrait)').matches ||
          window.innerHeight>=window.innerWidth
        );

        let height=0;

        if(portrait){
          const visible=items.slice(0,Math.min(4,items.length));

          if(visible.length){
            const style=getComputedStyle(list);
            const gap=parseFloat(style.rowGap||style.gap||'0')||0;
            const rows=visible.reduce(
              (sum,item)=>sum+item.getBoundingClientRect().height,
              0
            );
            height=Math.ceil(rows+gap*Math.max(0,visible.length-1));
          }else{
            height=Math.ceil(list.scrollHeight||0);
          }
        }else{
          const vv=window.visualViewport;
          const viewportBottom=vv
            ? Number(vv.offsetTop||0)+Number(vv.height||0)
            : Number(window.innerHeight||0);

          const rect=list.getBoundingClientRect();
          height=Math.max(72,Math.floor(viewportBottom-rect.top-12));
        }

        const key=[
          portrait?'P':'L',
          height,
          items.length,
          Math.round(window.innerWidth||0),
          Math.round(window.innerHeight||0)
        ].join('|');

        if(key===lastKey)return;
        lastKey=key;

        panel.style.setProperty('overflow','hidden','important');
        list.style.setProperty('height',height+'px','important');
        list.style.setProperty('max-height',height+'px','important');
        list.style.setProperty('overflow-y','auto','important');
        list.style.setProperty('overflow-x','hidden','important');
        list.style.setProperty('touch-action','pan-y','important');

        const maxScroll=Math.max(0,list.scrollHeight-list.clientHeight);
        if(list.scrollTop>maxScroll)list.scrollTop=maxScroll;
      });
    };

    const mutation=new MutationObserver(update);
    mutation.observe(list,{childList:true,subtree:false});

    const resize=new ResizeObserver(update);
    resize.observe(panel);

    window.addEventListener('resize',update,{passive:true});
    window.addEventListener('orientationchange',()=>{
      lastKey='';
      setTimeout(update,60);
      setTimeout(update,250);
    },{passive:true});

    if(window.visualViewport){
      window.visualViewport.addEventListener('resize',update,{passive:true});
    }

    update();
  };

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',start,{once:true});
  }else{
    start();
  }
})();


/* EGP_IOS_QUEUE_TOUCH_SCROLL_V1 */
/* EGP_IOS_QUEUE_MOMENTUM_V1
 * Mantiene el scroll manual fiable de R15 y añade física inercial:
 * la velocidad final del dedo determina cuánto continúa desplazándose.
 */
(function egpQueueTouchScrollAndIndicatorV2(){
  const start=()=>{
    const panel=document.getElementById('queuePanel');
    const list=document.getElementById('queueList');
    if(!panel||!list)return;

    const isiOS=(
      /iPad|iPhone|iPod/.test(navigator.userAgent||'') ||
      (
        navigator.platform==='MacIntel' &&
        Number(navigator.maxTouchPoints||0)>1
      )
    );

    let touch=null;
    let momentumFrame=0;
    let momentumVelocity=0;
    let momentumLastTime=0;

    const stopMomentum=()=>{
      if(momentumFrame){
        cancelAnimationFrame(momentumFrame);
        momentumFrame=0;
      }
      momentumVelocity=0;
      momentumLastTime=0;
    };

    const clampScroll=value=>{
      const max=Math.max(
        0,
        list.scrollHeight-list.clientHeight
      );

      return Math.max(
        0,
        Math.min(max,Number(value)||0)
      );
    };

    /* EGP_QUEUE_DRAG_EDGE_SCROLL_V1
     * Durante reordenamiento NO existe scroll libre.
     * Solo se desplaza en los bordes superior/inferior.
     */
    let dragEdgeY=null;
    let dragEdgeFrame=0;

    const stopDragEdgeScroll=()=>{
      if(dragEdgeFrame){
        cancelAnimationFrame(dragEdgeFrame);
        dragEdgeFrame=0;
      }
      dragEdgeY=null;
    };

    const dragEdgeStep=()=>{
      if(
        !list.classList.contains('is-reordering') ||
        dragEdgeY===null
      ){
        stopDragEdgeScroll();
        return;
      }

      const rect=list.getBoundingClientRect();
      const edge=Math.max(
        34,
        Math.min(58,rect.height*0.22)
      );

      let delta=0;

      if(dragEdgeY<rect.top+edge){
        const strength=Math.max(
          0,
          Math.min(
            1,
            (rect.top+edge-dragEdgeY)/edge
          )
        );
        delta=-(2+strength*8);

      }else if(dragEdgeY>rect.bottom-edge){
        const strength=Math.max(
          0,
          Math.min(
            1,
            (dragEdgeY-(rect.bottom-edge))/edge
          )
        );
        delta=2+strength*8;
      }

      if(delta!==0){
        list.scrollTop=clampScroll(
          list.scrollTop+delta
        );
      }

      dragEdgeFrame=requestAnimationFrame(
        dragEdgeStep
      );
    };

    document.addEventListener(
      'pointermove',
      event=>{
        if(
          !list.classList.contains('is-reordering')
        )return;

        stopMomentum();
        dragEdgeY=event.clientY;

        if(!dragEdgeFrame){
          dragEdgeFrame=requestAnimationFrame(
            dragEdgeStep
          );
        }
      },
      {capture:true,passive:true}
    );

    ['pointerup','pointercancel'].forEach(type=>{
      document.addEventListener(
        type,
        stopDragEdgeScroll,
        {capture:true,passive:true}
      );
    });

    const beginMomentum=velocity=>{
      stopMomentum();

      if(Math.abs(velocity)<0.025)return;

      momentumVelocity=Math.max(
        -3.6,
        Math.min(3.6,velocity)
      );

      momentumLastTime=performance.now();

      const step=now=>{
        const dt=Math.min(
          34,
          Math.max(1,now-momentumLastTime)
        );

        momentumLastTime=now;

        const before=list.scrollTop;
        const next=clampScroll(
          before + momentumVelocity*dt
        );

        list.scrollTop=next;

        momentumVelocity *= Math.pow(
          0.9982,
          dt
        );

        const max=Math.max(
          0,
          list.scrollHeight-list.clientHeight
        );

        const hitEdge=
          Math.abs(next-before)<0.08 &&
          (
            next<=0 ||
            next>=max
          );

        if(
          hitEdge ||
          Math.abs(momentumVelocity)<0.018
        ){
          stopMomentum();
          return;
        }

        momentumFrame=requestAnimationFrame(step);
      };

      momentumFrame=requestAnimationFrame(step);
    };

    /* EGP_ANDROID_QUEUE_DRAG_LOCK_V1
     * Android Chrome puede reclamar pan-y aunque el long-press ya activó
     * el reordenamiento. Mientras #queueList está is-reordering, bloquear
     * únicamente ese pan nativo. Fuera del drag no intercepta nada.
     */
    document.addEventListener(
      'touchmove',
      event=>{
        if(
          !list.classList.contains('is-reordering')
        )return;

        stopMomentum();

        if(event.cancelable){
          event.preventDefault();
        }
      },
      {capture:true,passive:false}
    );

    if(isiOS){
      list.addEventListener(
        'touchstart',
        event=>{
          stopMomentum();

          if(event.touches.length!==1)return;
          if(event.target.closest('button'))return;

          const t=event.touches[0];
          const now=performance.now();

          touch={
            y:t.clientY,
            lastY:t.clientY,
            lastTime:now,
            velocity:0,
            moved:false
          };
        },
        {passive:true}
      );

      list.addEventListener(
        'touchmove',
        event=>{
          if(event.touches.length!==1)return;

          if(list.classList.contains('is-reordering')){
            touch=null;
            stopMomentum();
            event.preventDefault();
            return;
          }

          if(!touch)return;

          const t=event.touches[0];
          const now=performance.now();

          const dy=touch.lastY-t.clientY;
          const dt=Math.max(
            1,
            now-touch.lastTime
          );

          if(Math.abs(touch.y-t.clientY)>3){
            touch.moved=true;
          }

          touch.lastY=t.clientY;
          touch.lastTime=now;

          if(!touch.moved)return;

          const max=Math.max(
            0,
            list.scrollHeight-list.clientHeight
          );

          if(max<=0)return;

          list.scrollTop=clampScroll(
            list.scrollTop+dy
          );

          const instant=dy/dt;

          touch.velocity=
            touch.velocity*0.58 +
            instant*0.42;

          event.preventDefault();
        },
        {passive:false}
      );

      list.addEventListener(
        'touchend',
        ()=>{
          if(touch&&touch.moved){
            beginMomentum(
              touch.velocity
            );
          }
          touch=null;
        },
        {passive:true}
      );

      list.addEventListener(
        'touchcancel',
        ()=>{
          touch=null;
          stopMomentum();
        },
        {passive:true}
      );
    }

    const bar=document.createElement('div');
    bar.className='egp-queue-scroll-indicator-v1';
    bar.hidden=true;

    const thumb=document.createElement('div');
    thumb.className='egp-queue-scroll-thumb-v1';

    bar.appendChild(thumb);
    panel.appendChild(bar);

    let raf=0;

    const update=()=>{
      cancelAnimationFrame(raf);

      raf=requestAnimationFrame(()=>{
        const client=Math.max(
          1,
          list.clientHeight
        );

        const total=Math.max(
          client,
          list.scrollHeight
        );

        const max=Math.max(
          0,
          total-client
        );

        const itemCount=
          list.querySelectorAll(
            ':scope > .queue-item'
          ).length;

        const hasIndicator=
          itemCount>4 ||
          max>2;

        bar.hidden=!hasIndicator;

        if(!hasIndicator)return;

        bar.style.top=list.offsetTop+'px';
        bar.style.height=client+'px';

        const thumbH=max>2
          ? Math.max(
              24,
              Math.min(
                client,
                client*(client/total)
              )
            )
          : client;

        const travel=Math.max(
          0,
          client-thumbH
        );

        const y=max>0
          ? travel*(list.scrollTop/max)
          : 0;

        thumb.style.height=thumbH+'px';
        thumb.style.transform=
          `translateY(${y}px)`;
      });
    };

    list.addEventListener(
      'scroll',
      update,
      {passive:true}
    );

    window.addEventListener(
      'resize',
      update,
      {passive:true}
    );

    window.addEventListener(
      'orientationchange',
      ()=>{
        stopMomentum();
        stopDragEdgeScroll();
        setTimeout(update,80);
        setTimeout(update,280);
      },
      {passive:true}
    );

    if(window.visualViewport){
      window.visualViewport.addEventListener(
        'resize',
        update,
        {passive:true}
      );
    }

    new MutationObserver(update).observe(
      list,
      {childList:true}
    );

    new ResizeObserver(update).observe(list);

    update();
  };

  if(document.readyState==='loading'){
    document.addEventListener(
      'DOMContentLoaded',
      start,
      {once:true}
    );
  }else{
    start();
  }
})();

/* EGP_IOS_SUBMENU_SAFE_CLASS_V1 */
(function egpIOSSubmenuSafeClassV1(){
  try{
    const ua=String(navigator.userAgent||'');
    const platform=String(navigator.platform||'');
    const touch=Number(navigator.maxTouchPoints||0);
    const isiOS=
      /iPhone|iPad|iPod/i.test(ua) ||
      (platform==='MacIntel' && touch>1);
    if(isiOS){
      document.documentElement.classList.add('egp-ios-submenu-safe');
    }
  }catch(_){}
})();
