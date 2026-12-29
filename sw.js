/* PictoPet · modo sin conexión
   Guarda la app, Kirbu y los pictogramas en el dispositivo para que abra sin internet.
   Si agregas archivos nuevos (pictogramas, poses), súmalos a ARCHIVOS y sube la VERSION. */
const VERSION='pictopet-v3-fiestas';
const ARCHIVOS=[
"./",
"index.html",
"manifest.webmanifest?v=2",
"icon-180-kirbu.png",
"icon-192-kirbu.png",
"icon-512-kirbu.png",
"icon-maskable-512-kirbu.png",
"kirbu/k_blink.webp",
"kirbu/k_concern.webp",
"kirbu/k_curious.webp",
"kirbu/k_happy.webp",
"kirbu/k_proud.webp",
"kirbu/k_sleeping.webp",
"kirbu/k_sleepy.webp",
"kirbu/k_surprised.webp",
"kirbu/k_talkclosed.webp",
"kirbu/k_talkopen.webp",
"kirbu/k_tired.webp",
"kirbu/k_veryhappy.webp",
"kirbu/p_almost.webp",
"kirbu/p_celebrate.webp",
"kirbu/p_charging.webp",
"kirbu/p_cleaning.webp",
"kirbu/p_lowbat.webp",
"kirbu/p_playing.webp",
"kirbu/p_present.webp",
"kirbu/p_ready.webp",
"kirbu/p_sleeping.webp",
"kirbu/p_thinking.webp",
"kirbu/p_wave.webp",
"pictos/abrazo.svg",
"pictos/agua.svg",
"pictos/almuerzo.svg",
"pictos/audifonos.svg",
"pictos/babero.svg",
"pictos/bano.svg",
"pictos/bateria.svg",
"pictos/beso.svg",
"pictos/bloques.svg",
"pictos/burbujas.svg",
"pictos/cama.svg",
"pictos/cara.svg",
"pictos/carrito.svg",
"pictos/casa.svg",
"pictos/cena.svg",
"pictos/cepillo_bebe.svg",
"pictos/chaqueta.svg",
"pictos/chupete.svg",
"pictos/colacion.svg",
"pictos/colegio.svg",
"pictos/control.svg",
"pictos/corazon.svg",
"pictos/crayones.svg",
"pictos/cuaderno.svg",
"pictos/cuchara.svg",
"pictos/cuna.svg",
"pictos/desayuno.svg",
"pictos/dibujar.svg",
"pictos/dientes.svg",
"pictos/dientes2.svg",
"pictos/difer.svg",
"pictos/dormir.svg",
"pictos/estrella.svg",
"pictos/estuche.svg",
"pictos/fono.svg",
"pictos/ocupacional.svg",
"pictos/psicologo.svg",
"pictos/kinesiologia.svg",
"pictos/psicopedagogia.svg",
"pictos/neurologo.svg",
"pictos/psiquiatra.svg",
"pictos/musicoterapia.svg",
"pictos/equinoterapia.svg",
"pictos/hidroterapia.svg",
"pictos/gente.svg",
"pictos/cena_familia.svg",
"pictos/doce.svg",
"pictos/fuegos.svg",
"pictos/protector.svg",
"pictos/viejito.svg",
"pictos/regalos.svg",
"pictos/gorro.svg",
"pictos/jardin.svg",
"pictos/juguete.svg",
"pictos/juguetes.svg",
"pictos/libreta.svg",
"pictos/libro.svg",
"pictos/libro_carton.svg",
"pictos/luz.svg",
"pictos/mama.svg",
"pictos/mamadera.svg",
"pictos/manana.svg",
"pictos/manos.svg",
"pictos/medico.svg",
"pictos/mochila.svg",
"pictos/musica.svg",
"pictos/nariz.svg",
"pictos/no.svg",
"pictos/noche.svg",
"pictos/numeros.svg",
"pictos/panal.svg",
"pictos/panuelos.svg",
"pictos/papa.svg",
"pictos/papilla.svg",
"pictos/paseo.svg",
"pictos/pelo.svg",
"pictos/pelota.svg",
"pictos/pijama.svg",
"pictos/plaza.svg",
"pictos/puerta.svg",
"pictos/remedio.svg",
"pictos/ropa.svg",
"pictos/si.svg",
"pictos/siesta.svg",
"pictos/silla_auto.svg",
"pictos/silla_comer.svg",
"pictos/sol.svg",
"pictos/tablet.svg",
"pictos/tarde.svg",
"pictos/tarea.svg",
"pictos/terapia.svg",
"pictos/tina.svg",
"pictos/tuto.svg",
"pictos/vacaciones.svg",
"pictos/vaso.svg",
"pictos/wc.svg",
"pictos/zapatos.svg"
];
const FUENTES=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
const guardar=(req,res)=>{if(res&&(res.ok||res.type==='opaque')){const copia=res.clone();caches.open(VERSION).then(c=>c.put(req,copia))}return res};
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  // La página: primero internet (para recibir cambios), y si no hay o tarda, la copia guardada.
  if(req.mode==='navigate'||(url.origin===location.origin&&/\/(index\.html)?$/.test(url.pathname))){
    e.respondWith(new Promise(resolve=>{
      let listo=false;const usarCopia=()=>caches.match('index.html').then(r=>r||caches.match('./')).then(r=>{if(!listo&&r){listo=true;resolve(r)}});
      const t=setTimeout(usarCopia,4000);
      fetch(req).then(r=>{clearTimeout(t);caches.open(VERSION).then(c=>c.put('index.html',r.clone()));if(!listo){listo=true;resolve(r)}})
        .catch(()=>{clearTimeout(t);usarCopia().then(()=>{if(!listo){listo=true;resolve(Response.error())}})});
    }));
    return;
  }
  // Tipografías de Google: la copia guardada y, si no hay, internet.
  if(FUENTES.test(req.url)){
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>guardar(req,res))));
    return;
  }
  // Imágenes y demás archivos de la app: la copia guardada al tiro, y se actualiza en segundo plano.
  if(url.origin===location.origin){
    e.respondWith(caches.match(req).then(r=>{const red=fetch(req).then(res=>guardar(req,res)).catch(()=>r);return r||red}));
  }
});
