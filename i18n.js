/* Interfície en la llengua de cada secció.
   La web està escrita en valencià. Quan el body té data-l="cas" o "eng", este fitxer canvia els textos
   de la pantalla al castellà o a l'anglés amb els diccionaris de baix (text valencià exacte → traducció)
   i unes regles per als textos amb números. En anglés, el botó «En valencià» (classe trv al body)
   torna a l'original i passa els enunciats anglesos al valencià (diccionari I18N.back).
   - Els elements .notr no es tradueixen (Qui eres?, informe per a pares, panell del pare).
   - Els elements .trh porten el text original a data-src (teoria i regles amb **negreta**).
   - El contingut d'anglés (teoria, regles, explicacions) es tradueix a i18n-eng.js. */
(function(){
const I=window.I18N=window.I18N||{};
['cas','eng','back'].forEach(k=>{I[k]=I[k]||{};});I.rx=I.rx||{};['cas','eng','back'].forEach(k=>{I.rx[k]=I.rx[k]||[]});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
I.md=x=>esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
I.mode=()=>{const b=document.body;if(!b)return'val';const l=b.dataset.l;if(l==='eng')return b.classList.contains('trv')?'back':'eng';return l==='cas'?'cas':'val'};
function one(c,m){const d=I[m];if(has(d,c))return d[c];
 for(const [re,f] of I.rx[m]){const r=c.match(re);if(!r)continue;const v=typeof f==='function'?f(r,x=>I.t(x,m)):c.replace(re,f);if(v!=null)return v}
 if(c.includes(' · ')){const ps=c.split(' · ');let ch=false;const o=ps.map(p=>{const r=p?one(p,m):null;if(r!=null){ch=true;return r}return p});if(ch)return o.join(' · ')}
 {const k=c.indexOf(': ');if(k>0){const a=one(c.slice(0,k+1),m);if(a!=null){const b=one(c.slice(k+2),m);return a+' '+(b!=null?b:c.slice(k+2))}}}
 return null}
/* tradueix un text (respectant els espais del principi i del final); si no el sap, el torna igual */
I.t=(s,m)=>{m=m||I.mode();if(m==='val'||s==null)return s;s=String(s);const x=s.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!x[2])return s;const r=one(x[2],m);return r==null?s:x[1]+r+x[3]};
const SKIP='script,style,textarea,svg,.notr';
const ATTR=['title','aria-label','placeholder'];
function at(e,m){for(const a of ATTR){if(!e.hasAttribute(a))continue;const v=e.getAttribute(a);e.__oa=e.__oa||{};const ta=e.__ta||(e.__ta={});
  if(ta[a]!==undefined&&v!==ta[a])delete e.__oa[a];const o=e.__oa[a]!==undefined?e.__oa[a]:v;const t=I.t(o,m);if(t!==v)e.setAttribute(a,t);e.__oa[a]=o;ta[a]=t}}
function el(e,m){at(e,m);
 if(e.classList.contains('trh')){const src=e.dataset.src||'';const d=I[m]||null;const t=d&&has(d,src)?d[src]:src;if(e.__h!==t){e.innerHTML=I.md(t);e.__h=t}return false}
 return true}
function txt(n,m){if(n.__t!==undefined&&n.data!==n.__t)n.__o=undefined;const o=n.__o!==undefined?n.__o:n.data;const t=I.t(o,m);if(t!==n.data)n.data=t;n.__o=o;n.__t=t}
function walk(root,m){if(!root)return;
 if(root.nodeType===3){const p=root.parentElement;if(p&&!p.closest(SKIP))txt(root,m);return}
 if(root.nodeType!==1||root.closest('.notr'))return;if(root.closest(SKIP)){at(root,m);return}
 if(!el(root,m))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>{if(n.nodeType===3)return NodeFilter.FILTER_ACCEPT;if(n.matches(SKIP)){if(!n.matches('.notr'))at(n,m);return NodeFilter.FILTER_REJECT}return el(n,m)?NodeFilter.FILTER_SKIP:NodeFilter.FILTER_REJECT}});
 let n;while(n=w.nextNode())txt(n,m)}
let busy=false,last=null;const TITLE={val:'Repàs de llengües',back:'Repàs de llengües',cas:'Repaso de lenguas',eng:'Language review'};const HL={val:'ca',back:'ca',cas:'es',eng:'en'};
function all(){const m=I.mode();last=m;walk(document.body,m);if(document.title!==TITLE[m]&&/Repàs de llengües|Repaso de lenguas|Language review/.test(document.title))document.title=TITLE[m];document.documentElement.lang=HL[m]}
let ob=null;
function cb(recs){if(busy)return;busy=true;try{const m=I.mode();if(m!==last)all();else{for(const r of recs){if(r.type==='childList')r.addedNodes.forEach(n=>walk(n,m));else if(r.type==='characterData')walk(r.target,m);else if(r.type==='attributes'&&r.target!==document.body)walk(r.target,m)}}}finally{if(ob)ob.takeRecords();busy=false}}
I.refresh=()=>{busy=true;try{all()}finally{if(ob)ob.takeRecords();busy=false}};
I.start=()=>{if(ob)return;ob=new MutationObserver(cb);ob.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['data-l','class','title','aria-label','placeholder']});I.refresh()};
})();

/* ---------- textos de la interfície: [valencià, castellano, English] ---------- */
(function(){const I=window.I18N;const add=(rows)=>rows.forEach(([v,c,e])=>{if(c!=null)I.cas[v]=c;if(e!=null)I.eng[v]=e});
add([
// capçalera i inici
['Repàs de llengües','Repaso de lenguas','Language review'],
['Entra com a visitant','Entrar como visitante','Enter as a guest'],
['Llengua','Lengua','Language'],
['5è de primària','5.º de primaria','Year 5'],['6è de primària','6.º de primaria','Year 6'],["1r d'ESO",'1.º de ESO','1st ESO'],["2n d'ESO",'2.º de ESO','2nd ESO'],
['Sessió de hui','Sesión de hoy',"Today's session"],
['Comença','Empieza','Start'],['Les meues errades','Mis errores','My mistakes'],['Pràctica a mida','Práctica a medida','Custom practice'],
['Preguntes:','Preguntas:','Questions:'],
['dies seguits','días seguidos','days in a row'],['respostes','respuestas','answers'],['encerts','aciertos','correct'],
['Objectiu de la setmana:','Objetivo de la semana:','Weekly goal:'],['aconseguit!','¡conseguido!','done!'],
['Cap errada pendent. Les preguntes que falles tornaran a eixir fins que les domines.','No tienes errores pendientes. Las preguntas que falles volverán a salir hasta que las domines.','No mistakes to review. The questions you get wrong will come back until you master them.'],
['Temes','Temas','Topics'],
['Unitat que fem ara a classe:','Unidad que hacemos ahora en clase:','Unit we are doing in class now:'],
['Cap en concret (es barreja tot)','Ninguna en concreto (se mezcla todo)','None in particular (mix everything)'],
['Unitats','Unidades','Units'],['Ortografia','Ortografía','Spelling'],['Gramàtica','Gramática','Grammar'],['Vocabulari','Vocabulario','Vocabulary'],['Escriure','Escribir','Writing'],['Lectura i literatura','Lectura y literatura','Reading and literature'],
['Plus','Plus','Plus'],['A classe','En clase','In class'],['🏅 Medalla','🏅 Medalla','🏅 Medal'],['Medalla: dominat al 80%','Medalla: dominado al 80 %','Medal: 80% mastered'],
['Entra al tema','Entra en el tema','Open topic'],['Practica','Practica','Practise'],
['Altres temes (repàs per habilitats i nivell Plus)','Otros temas (repaso por habilidades y nivel Plus)','Other topics (review by skills and Plus level)'],
['Listening','Escucha','Listening'],
['Paraules','Palabras','Words'],['Frases','Frases','Sentences'],['Dictats de textos','Dictados de textos','Text dictations'],
["Als dictats de textos tries l'extensió (curt, mitjà o llarg) i la dificultat (fàcil, mitjana o difícil).",'En los dictados de textos eliges la extensión (corto, medio o largo) y la dificultad (fácil, media o difícil).','In text dictations you choose the length (short, medium or long) and the level (easy, medium or hard).'],
['Fitxes per imprimir','Fichas para imprimir','Worksheets to print'],
['50 fitxes per llengua, ordenades per unitats i amb solucionari al final.','50 fichas por lengua, ordenadas por unidades y con solucionario al final.','50 worksheets per language, in unit order, with the answers at the end.'],
['Obri les fitxes','Abre las fichas','Open the worksheets'],
['Progrés','Progreso','Progress'],['Últimes sessions','Últimas sesiones','Latest sessions'],
['Encara no hi ha cap sessió.','Todavía no hay ninguna sesión.','No sessions yet.'],
['Informe per a pares','Informe para padres','Report for parents'],
['Mida de la lletra:','Tamaño de la letra:','Text size:'],['Normal','Normal','Normal'],['Gran','Grande','Large'],['Molt gran','Muy grande','Extra large'],
['Esborra el progrés','Borra el progreso','Delete progress'],["Sí, esborra'l",'Sí, bórralo','Yes, delete it'],['Sí, esborra','Sí, borra','Yes, delete'],['No','No','No'],
['Tens una sessió a mitges:','Tienes una sesión a medias:','You have an unfinished session:'],['Continua','Continúa','Continue'],['Descarta-la','Descártala','Discard it'],
['El progrés es guarda en este navegador (cada ordinador o tauleta porta el seu). Funciona sense connexió després de la primera visita.','El progreso se guarda en este navegador (cada ordenador o tableta tiene el suyo). Funciona sin conexión después de la primera visita.','Your progress is saved in this browser (each computer or tablet has its own). It works offline after the first visit.'],
['Este navegador no pot llegir en veu alta: el listening no estarà disponible.','Este navegador no puede leer en voz alta: la escucha no estará disponible.','This browser cannot read aloud: listening will not be available.'],
['Hi ha una versió nova de la web.','Hay una versión nueva de la web.','There is a new version of the website.'],['Actualitza','Actualiza','Update'],
['Tanca','Cierra','Close'],['Torna','Vuelve','Back'],['Torna a la pàgina anterior','Vuelve a la página anterior','Go back to the previous page'],
['Imprimix','Imprime','Print'],
// tipus d'exercici
['Tots els tipus','Todos los tipos','All types'],['Tots','Todos','All'],['Test','Test','Multiple choice'],['Emplenar buits','Rellenar huecos','Fill in the gaps'],['Classificar','Clasificar','Classify'],['Relacionar','Relacionar','Match'],['Ordenar frases','Ordenar frases','Order sentences'],['Escolta i respon','Escucha y responde','Listen and answer'],["Troba l'error",'Encuentra el error','Find the mistake'],['Transforma la frase','Transforma la frase','Transform the sentence'],['Toca i marca','Toca y marca','Tap and mark'],['Vertader o fals','Verdadero o falso','True or false'],['Dedueix','Deduce','Infer'],['Text amb buits','Texto con huecos','Text with gaps'],['Mediació','Mediación','Mediation'],
// sessions (etiquetes)
['Errades','Errores','Mistakes'],['Examen','Examen','Test'],['Lectura','Lectura','Reading'],['Examen a mida','Examen a medida','Custom test'],['Redacció','Redacción','Writing'],['Escriu','Escribe','Write'],['Dictat','Dictado','Dictation'],['Exposició oral','Exposición oral','Oral presentation'],['Lectura en veu alta','Lectura en voz alta','Reading aloud'],['Pràctica','Práctica','Practice'],
['Molt bé','Muy bien','Very well'],['Bé, però puc millorar','Bien, pero puedo mejorar','OK, but I can do better'],["M'he embussat",'Me he atascado','I got stuck'],
// pregunta
['Pissarra','Pizarra','Whiteboard'],['Pissarra per a fer proves','Pizarra para hacer pruebas','Whiteboard for working out'],['Teoria','Teoría','Theory'],['Teoria de la unitat','Teoría de la unidad','Unit theory'],
['Guarda i continua després','Guarda y continúa después','Save and continue later'],['Eixir','Salir','Exit'],['Eixir sense guardar','Salir sin guardar','Exit without saving'],
['Regla','Regla','Rule'],['Escolta el text','Escucha el texto','Listen to the text'],['Següent','Siguiente','Next'],
['Comprova','Comprueba','Check'],['Esborra','Borra','Clear'],['Tria…','Elige…','Choose…'],['Escolta','Escucha','Listen'],['Més a poc a poc','Más despacio','Slower'],['Escolta-ho','Escúchalo','Listen to it'],
['Resposta','Respuesta','Answer'],['La teua frase','Tu frase','Your sentence'],['Paraula corregida','Palabra corregida','Corrected word'],['Escriu-la bé…','Escríbela bien…','Write it correctly…'],
["Mira-ho bé: s'amagarà i l'hauràs d'escriure",'Míralo bien: se esconderá y tendrás que escribirlo','Look carefully: it will hide and you will have to write it'],['Ara escriu-ho','Ahora escríbelo','Now write it'],
['Este aparell no té veu: llig el text i respon.','Este aparato no tiene voz: lee el texto y responde.','This device has no voice: read the text and answer.'],
['Teclat: 1-4 per a triar, Intro per a continuar.','Teclado: 1-4 para elegir, Intro para continuar.','Keyboard: 1-4 to choose, Enter to continue.'],
["Teclat: els números trien les paraules en l'ordre en què apareixen, Retrocés desfà, Intro comprova.",'Teclado: los números eligen las palabras en el orden en que aparecen, Retroceso deshace, Intro comprueba.','Keyboard: numbers choose the words in the order they appear, Backspace undoes, Enter checks.'],
["Teclat: Tab per a passar d'una a altra, fletxes per a triar, Intro comprova.",'Teclado: Tab para pasar de una a otra, flechas para elegir, Intro comprueba.','Keyboard: Tab to move from one to the next, arrows to choose, Enter checks.'],
['Teclat: escriu i prem Intro.','Teclado: escribe y pulsa Intro.','Keyboard: type and press Enter.'],
['Toca primer la paraula equivocada.','Toca primero la palabra equivocada.','First tap the wrong word.'],['Escriu la paraula corregida.','Escribe la palabra corregida.','Write the correct word.'],['Omple tots els buits abans de comprovar.','Rellena todos los huecos antes de comprobar.','Fill in all the gaps first.'],
['Classifica totes les paraules abans de comprovar.','Clasifica todas las palabras antes de comprobar.','Classify all the words first.'],['Relaciona-les totes abans de comprovar.','Relaciónalas todas antes de comprobar.','Match them all first.'],
['Molt bé!','¡Muy bien!','Very good!'],['Perfecte!','¡Perfecto!','Perfect!'],['Genial!','¡Genial!','Great!'],['Correcte!','¡Correcto!','Correct!'],['Així es fa!','¡Así se hace!','Well done!'],
['Quasi! Revisa els accents.','¡Casi! Revisa las tildes.','Almost! Check the accents.'],['No és correcte.','No es correcto.','Not correct.'],
['La resposta és:','La respuesta es:','The answer is:'],['Resposta guardada.','Respuesta guardada.','Answer saved.'],['Acaba i mira la nota','Acaba y mira la nota','Finish and see your mark'],['Acaba','Acaba','Finish'],
// final
['Correccions','Correcciones','Corrections'],['Vas respondre:','Respondiste:','You answered:'],['Correcta:','Correcta:','Correct:'],['✓ Correcta:','✓ Correcta:','✓ Correct:'],['Recorda:','Recuerda:','Remember:'],['Per a repassar','Para repasar','To review'],['Resposta:','Respuesta:','Answer:'],
['Excel·lent!','¡Excelente!','Excellent!'],['Notable. Molt bé!','Notable. ¡Muy bien!','Very good! Well done!'],['Aprovat. Repassa les errades.','Aprobado. Repasa los errores.','Pass. Review your mistakes.'],['Encara cal repassar esta unitat.','Todavía hay que repasar esta unidad.','You still need to review this unit.'],
['Objectiu de la setmana aconseguit! 🎉','¡Objetivo de la semana conseguido! 🎉','Weekly goal achieved! 🎉'],
['Perfecte! Ho domines.','¡Perfecto! Lo dominas.','Perfect! You have mastered it.'],['Molt bé! Quasi tot correcte.','¡Muy bien! Casi todo correcto.','Very good! Almost all correct.'],['Bé! Repassa les que has fallat.','¡Bien! Repasa las que has fallado.','Good! Review the ones you got wrong.'],['Cal repassar-ho una mica més. Les errades tornaran a eixir.','Hay que repasarlo un poco más. Los errores volverán a salir.','You need to review it a bit more. Your mistakes will come back.'],
['Una altra ronda','Otra ronda','Another round'],["Torna a l'inici",'Vuelve al inicio','Back to start'],['Torna al tema','Vuelve al tema','Back to the topic'],
// teoria
['Practica este tema','Practica este tema','Practise this topic'],
// pàgina del tema
['Resultats','Resultados','Results'],['Errades freqüents','Errores frecuentes','Common mistakes'],['Teoria i exercicis','Teoría y ejercicios','Theory and exercises'],['Dictats','Dictados','Dictations'],['Fitxes','Fichas','Worksheets'],
['dominat','dominado','mastered'],['exercicis','ejercicios','exercises'],["última nota d'examen",'última nota de examen','last test mark'],
['Practica tota la unitat','Practica toda la unidad','Practise the whole unit'],['Repetix les errades','Repite los errores','Repeat your mistakes'],
['És la unitat que fem ara a classe','Es la unidad que hacemos ahora en clase',"It's the unit we are doing in class now"],
['Què faig ara?','¿Qué hago ahora?','What do I do now?'],
["Comença per la teoria (pestanya «Teoria i exercicis») i després practica la unitat.",'Empieza por la teoría (pestaña «Teoría y ejercicios») y después practica la unidad.','Start with the theory («Theory and exercises» tab) and then practise the unit.'],
['Comença practicant la unitat.','Empieza practicando la unidad.','Start by practising the unit.'],
['Continua practicant: amb el 80% dominat guanyes la medalla.','Sigue practicando: con el 80 % dominado ganas la medalla.','Keep practising: with 80% mastered you win the medal.'],
["Ja estàs a punt: fes l'examen de la unitat.",'Ya estás preparado: haz el examen de la unidad.','You are ready: take the unit test.'],
['Prova un dictat de la unitat (pestanya «Dictats»).','Prueba un dictado de la unidad (pestaña «Dictados»).','Try a dictation from the unit («Dictations» tab).'],
['Molt bé! Per a acabar, escriu una redacció (pestanya «Escriu»).','¡Muy bien! Para acabar, escribe una redacción (pestaña «Escribe»).','Very good! To finish, write a text («Write» tab).'],
["Molt bé! Torna d'ací uns dies per a repassar.",'¡Muy bien! Vuelve dentro de unos días para repasar.','Very good! Come back in a few days to review.'],
['preguntes fetes','preguntas hechas','questions done'],['respostes bones','respuestas buenas','right answers'],['errades','errores','mistakes'],
['Encara no has practicat este tema.','Todavía no has practicado este tema.',"You haven't practised this topic yet."],['Exàmens','Exámenes','Tests'],['Encara cap examen.','Todavía ningún examen.','No tests yet.'],
['Les últimes respostes equivocades: què vas posar, la resposta bona i per què.','Las últimas respuestas equivocadas: qué pusiste, la respuesta buena y por qué.','Your latest wrong answers: what you wrote, the right answer and why.'],
['(en blanc)','(en blanco)','(blank)'],['· ara ja l\'encertes','· ahora ya la aciertas','· now you get it right'],['ja l\'encertes','ya la aciertas','now you get it right'],
['Ací apareixeran les respostes equivocades amb la correcció.','Aquí aparecerán las respuestas equivocadas con la corrección.','Your wrong answers will appear here with the correction.'],
['errada','error','mistake'],['Practica estes errades','Practica estos errores','Practise these mistakes'],["Cap errada en este tema. Així m'agrada!",'Ningún error en este tema. ¡Así me gusta!','No mistakes in this topic. Great job!'],
['Obri-la en gran o imprimix-la','Ábrela en grande o imprímela','Open it full size or print it'],['Exercicis per tipus','Ejercicios por tipo','Exercises by type'],
['Respon les preguntes','Responde las preguntas','Answer the questions'],['Escolta-la','Escúchala','Listen to it'],['Llig en veu alta','Lee en voz alta','Read aloud'],["● Grava't",'● Grábate','● Record yourself'],['■ Para','■ Para','■ Stop'],["Grava't",'Grábate','Record yourself'],
["Escolta't:",'Escúchate:','Listen to yourself:'],['Escolta el model','Escucha el modelo','Listen to the model'],["Com t'ha eixit?",'¿Cómo te ha salido?','How did it go?'],
["Guardat a l'informe. Pots tornar a gravar-te quan vulgues.",'Guardado en el informe. Puedes volver a grabarte cuando quieras.','Saved in the report. You can record yourself again whenever you want.'],
['Gravant… parla a poc a poc i segueix el guió.','Grabando… habla despacio y sigue el guion.','Recording… speak slowly and follow your plan.'],['Gravant… llig a poc a poc i amb bona entonació.','Grabando… lee despacio y con buena entonación.','Recording… read slowly and with good intonation.'],
["No s'ha pogut usar el micròfon. Cal donar permís al navegador.",'No se ha podido usar el micrófono. Hay que dar permiso al navegador.','The microphone could not be used. Allow it in the browser.'],
['La veu del navegador et dicta el text a trossos. Pots repetir-lo i fer-lo més lent.','La voz del navegador te dicta el texto a trozos. Puedes repetirlo y hacerlo más lento.','The browser voice reads the text to you in chunks. You can repeat it and make it slower.'],
["Este aparell no té veu en esta llengua: el text apareix a trossos uns segons i l'escrius de memòria.",'Este aparato no tiene voz en esta lengua: el texto aparece a trozos unos segundos y lo escribes de memoria.','This device has no voice in this language: the text appears in chunks for a few seconds and you write it from memory.'],
['Després es corregix paraula per paraula.','Después se corrige palabra por palabra.','Then it is corrected word by word.'],
['Més dictats per extensió i dificultat','Más dictados por extensión y dificultad','More dictations by length and level'],['Tria curt, mitjà o llarg i fàcil, mitjana o difícil.','Elige corto, medio o largo y fácil, media o difícil.','Choose short, medium or long and easy, medium or hard.'],
['El tema 1 té un model per a comparar quan acabes.','El tema 1 tiene un modelo para comparar cuando acabes.','Topic 1 has a model to compare with when you finish.'],
["Tria un tema, prepara el guió amb les tres parts i grava't parlant uns dos minuts. Després escolta't i valora com t'ha eixit.",'Elige un tema, prepara el guion con las tres partes y grábate hablando unos dos minutos. Después escúchate y valora cómo te ha salido.','Choose a topic, prepare your plan with the three parts and record yourself speaking for about two minutes. Then listen and decide how it went.'],
["Este aparell no pot gravar: fes l'exposició davant d'algú de casa.",'Este aparato no puede grabar: haz la exposición delante de alguien de casa.','This device cannot record: give your talk to someone at home.'],
["Les fitxes d'esta unitat per a imprimir, amb el solucionari al final.",'Las fichas de esta unidad para imprimir, con el solucionario al final.',"This unit's worksheets to print, with the answers at the end."],
['Obri les fitxes de la unitat','Abre las fichas de la unidad','Open the unit worksheets'],
// dictat
['Curt','Corto','Short'],['Mitjà','Medio','Medium'],['Llarg','Largo','Long'],['Fàcil','Fácil','Easy'],['Mitjana','Media','Medium'],['Difícil','Difícil','Hard'],['Totes','Todas','All'],
['Extensió','Extensión','Length'],['Dificultat','Dificultad','Level'],['Un altre text','Otro texto','Another text'],['Escriu el dictat','Escribe el dictado','Write the dictation'],['Corregix','Corrige','Correct it'],
['Tros','Trozo','Chunk'],['Repetix','Repite','Repeat'],['Anterior','Anterior','Previous'],['Següent tros','Siguiente trozo','Next chunk'],['Escolta-ho tot','Escúchalo todo','Listen to all of it'],['Velocitat normal','Velocidad normal','Normal speed'],
['Prem «Mostra» per a vore el tros.','Pulsa «Muestra» para ver el trozo.','Press «Show» to see the chunk.'],['Mostra','Muestra','Show'],
['Escriu el dictat abans de corregir.','Escribe el dictado antes de corregir.','Write the dictation before correcting it.'],
['Bé, però repassa les paraules en roig.','Bien, pero repasa las palabras en rojo.','Good, but review the words in red.'],["Cal repassar-lo: torna a fer-lo d'ací un temps.",'Hay que repasarlo: vuelve a hacerlo dentro de un tiempo.','You need to review it: do it again in a while.'],
['En verd, les paraules correctes.','En verde, las palabras correctas.','In green, the correct words.'],['Ratllada',"Tachada",'Crossed out'],[', la que has escrit malament, i al costat la correcta.',', la que has escrito mal, y al lado la correcta.',', the one you wrote wrong, with the correct one next to it.'],
['Ondulada','Ondulada','Wavy'],[": falla un accent o l'apòstrof.",': falla una tilde o una mayúscula.',': a capital letter or an apostrophe is wrong.'],['Marcada','Marcada','Highlighted'],[': et falta.',': te falta.',': it is missing.'],
['Accent o majúscula','Tilde o mayúscula','Accent or capital letter'],['Falta esta paraula','Falta esta palabra','This word is missing'],
['El text original','El texto original','The original text'],['Torna a fer-lo','Vuelve a hacerlo','Do it again'],
// pràctica a mida
['Quins exercicis?','¿Qué ejercicios?','Which exercises?'],["Tria'n un o més.",'Elige uno o más.','Choose one or more.'],['Quants?','¿Cuántos?','How many?'],['Com els vols fer?','¿Cómo los quieres hacer?','How do you want to do them?'],
["La dificultat depén del tipus d'exercici, de la llargària, del nivell (Plus) i de les preguntes que més et costen.",'La dificultad depende del tipo de ejercicio, de la longitud, del nivel (Plus) y de las preguntas que más te cuestan.','The level depends on the type of exercise, its length, the Plus level and the questions you find hardest.'],
['Bateria','Batería','One by one'],["Un a un, amb la correcció i l'explicació després de cada exercici.",'Uno a uno, con la corrección y la explicación después de cada ejercicio.','One at a time, with the correction and explanation after each exercise.'],
['Tipus examen','Tipo examen','Test style'],['Tots seguits, sense ajudes. Al final, la nota, les correccions i les explicacions.','Todos seguidos, sin ayudas. Al final, la nota, las correcciones y las explicaciones.','All in a row, with no help. At the end, your mark, the corrections and the explanations.'],
['No hi ha cap exercici amb esta combinació. Prova amb un altre tipus o una altra dificultat.','No hay ningún ejercicio con esta combinación. Prueba con otro tipo u otra dificultad.','There are no exercises with this combination. Try another type or level.'],
["Comença l'examen",'Empieza el examen','Start the test'],
// escriu
["Abans d'acabar, comprova:",'Antes de acabar, comprueba:','Before you finish, check:'],['Mostra un model','Muestra un modelo','Show a model'],['He acabat','He acabado',"I've finished"],['La teua redacció','Tu redacción','Your text'],
['Un model possible','Un modelo posible','A possible model'],["Escriu una mica més abans d'acabar.",'Escribe un poco más antes de acabar.','Write a bit more before you finish.'],['Revisió automàtica','Revisión automática','Automatic check'],
["Esta revisió només mira coses que es poden comptar. El contingut i l'ortografia, revisa'ls tu o amb una persona adulta.",'Esta revisión solo mira cosas que se pueden contar. El contenido y la ortografía, revísalos tú o con una persona adulta.','This check only looks at things that can be counted. Check the content and spelling yourself or with an adult.'],
['Totes les oracions comencen amb majúscula.','Todas las oraciones empiezan con mayúscula.','All sentences start with a capital letter.'],['El text acaba amb un signe de puntuació.','El texto acaba con un signo de puntuación.','The text ends with a punctuation mark.'],['Falta el punt final.','Falta el punto final.','The full stop at the end is missing.'],
['No repetixes massa cap paraula.','No repites demasiado ninguna palabra.',"You don't repeat any word too much."],
['Escriu «I» (jo) sempre amb majúscula.',null,'Always write «I» with a capital letter.'],['«I» sempre en majúscula: correcte.',null,'«I» always in capitals: correct.'],
['Guió de l\'exposició','Guion de la exposición','Talk plan'],// pissarra
['✥ Pissarra','✥ Pizarra','✥ Whiteboard'],['Llapis','Lápiz','Pen'],['Goma','Goma','Eraser'],['Esborra-ho tot','Bórralo todo','Clear all'],['Tanca ✕','Cierra ✕','Close ✕'],['⇥ Al costat','⇥ Al lado','⇥ To the side'],
['Negre','Negro','Black'],['Blau','Azul','Blue'],['Roig','Rojo','Red'],['Verd','Verde','Green'],['Arrossega per a moure','Arrastra para mover','Drag to move'],['Canvia la mida','Cambia el tamaño','Resize'],['Torna-la al seu lloc','Vuelve a ponerla en su sitio','Put it back in its place'],
['Ordena la frase','Ordena la frase','Order the sentence'],['Alumne','Alumno','Student'],['Solucionari','Solucionario','Answer key'],['Imprimix o guarda en PDF','Imprime o guarda en PDF','Print or save as PDF'],['Torna a la web','Vuelve a la web','Back to the website'],
// exàmens per imprimir
['Exàmens per imprimir','Exámenes para imprimir','Exams to print'],['Models','Modelos','Versions'],['Només A','Solo A','Only A'],['A i B','A y B','A and B'],['A, B i C','A, B y C','A, B and C'],
['Solucions','Soluciones','Answers'],['Sense','Sin','None'],["Dins de l'examen",'Dentro del examen','In the exam'],['En full a part','En hoja aparte','On a separate sheet'],
['Un altre examen','Otro examen','Another exam'],['🖨️ Imprimix','🖨️ Imprime','🖨️ Print'],["Temes de l'examen",'Temas del examen','Exam topics'],['Buida','Vacía','Clear'],['Una menys','Una menos','One less'],['Una més','Una más','One more'],
["Tria quantes preguntes vols de cada tema. En total han de ser 10: 6 preguntes d'1 punt, 2 de 0,5 i 2 d'1,5 (comprensió lectora i expressió escrita).",'Elige cuántas preguntas quieres de cada tema. En total tienen que ser 10: 6 preguntas de 1 punto, 2 de 0,5 y 2 de 1,5 (comprensión lectora y expresión escrita).','Choose how many questions you want from each topic. There must be 10 in total: 6 questions worth 1 point, 2 worth 0.5 and 2 worth 1.5 (reading comprehension and writing).'],
['🖨️ Imprimix un examen','🖨️ Imprime un examen','🖨️ Print an exam'],['Exàmens a mida','Exámenes a medida','Custom exams'],['Prepara un examen mesclat','Prepara un examen mixto','Make a mixed exam'],
["Exàmens de 10 punts per a imprimir, d'un tema o mesclant temes, amb models A-D i solucions dins, a part o sense.",'Exámenes de 10 puntos para imprimir, de un tema o mezclando temas, con modelos A-D y soluciones dentro, aparte o sin ellas.','10-point exams to print, from one topic or mixing topics, with versions A-D and answers in the exam, on a separate sheet or none.'],
['Repàs bàsic','Repaso básico','Basic review'],['Altres temes (repàs bàsic, per habilitats i nivell Plus)','Otros temas (repaso básico, por habilidades y nivel Plus)','Other topics (basic review, by skills and Plus level)'],
['La veu del navegador et dicta el text a trossos. Pots repetir-lo i fer-lo més lent. Després es corregix paraula per paraula.','La voz del navegador te dicta el texto a trozos. Puedes repetirlo y hacerlo más lento. Después se corrige palabra por palabra.','The browser voice reads the text to you in chunks. You can repeat it and make it slower. Then it is corrected word by word.'],
["Este aparell no té veu en esta llengua: el text apareix a trossos uns segons i l'escrius de memòria. Després es corregix paraula per paraula.",'Este aparato no tiene voz en esta lengua: el texto aparece a trozos unos segundos y lo escribes de memoria. Después se corrige palabra por palabra.','This device has no voice in this language: the text appears in chunks for a few seconds and you write it from memory. Then it is corrected word by word.'],
]);
const T=(m,t)=>t(m);const L1={cas:{'castellano':'castellano','english':'inglés'},eng:{'castellano':'Spanish','english':'English'}};
const R=(re,c,e)=>{if(c!=null)I.rx.cas.push([re,c]);if(e!=null)I.rx.eng.push([re,e])};
R(/^Nivell Plus \(afig (.+)\)$/,(m,t)=>`Nivel Plus (añade ${t(m[1])})`,(m,t)=>`Plus level (adds ${t(m[1])})`);
R(/^(\d+) per repassar i (\d+) de noves, tot en (\S+)\. Uns (\d+) minuts\.$/,'$1 para repasar y $2 nuevas, todo en castellano. Unos $4 minutos.','$1 to review and $2 new ones, all in English. About $4 minutes.');
R(/^(\d+) preguntes de (\S+), uns (\d+) minuts\.$/,'$1 preguntas de castellano, unos $3 minutos.','$1 English questions, about $3 minutes.');
R(/^Les meues errades \((\d+)\)$/,'Mis errores ($1)','My mistakes ($1)');
R(/^(\d+) de (\d+) sessions$/,'$1 de $2 sesiones','$1 of $2 sessions');
R(/^· 🏅 (\d+) medalles$/,'· 🏅 $1 medallas','· 🏅 $1 medals');
R(/^Tens (\d+) preguntes fallades per a repassar\. Quan les encertes, desapareixen de la llista\.$/,'Tienes $1 preguntas falladas para repasar. Cuando las aciertes, desaparecen de la lista.','You have $1 wrong questions to review. When you get them right, they disappear from the list.');
R(/^Falten (\d+) preguntes per arribar a 10\.$/,'Faltan $1 preguntas para llegar a 10.','$1 more questions to reach 10.');
R(/^Sobren (\d+) preguntes: n'han de ser 10\.$/,'Sobran $1 preguntas: tienen que ser 10.','$1 questions too many: there must be 10.');
R(/^(\d) models? · (sense solucions|solucions dins de l'examen|solucions en full a part)\. 6 preguntes d'1 punt, 2 de 0,5, comprensió lectora i expressió escrita \(1,5 cada una\)\.$/,(m)=>`${m[1]} ${m[1]==='1'?'modelo':'modelos'} · ${{'sense solucions':'sin soluciones',"solucions dins de l'examen":'soluciones dentro del examen','solucions en full a part':'soluciones en hoja aparte'}[m[2]]}. 6 preguntas de 1 punto, 2 de 0,5, comprensión lectora y expresión escrita (1,5 cada una).`,(m)=>`${m[1]} ${m[1]==='1'?'version':'versions'} · ${{'sense solucions':'no answers',"solucions dins de l'examen":'answers in the exam','solucions en full a part':'answers on a separate sheet'}[m[2]]}. 6 questions worth 1 point, 2 worth 0.5, reading comprehension and writing (1.5 each).`);
R(/^Temes de (.+)$/,'Temas de castellano','English topics');
R(/^(.+?) · (.+)\. Entra en un tema per a vore-ho tot: teoria, exercicis, lectura, dictat, fitxes, examen i resultats\. La barra mostra quantes preguntes ja domines\.$/,
 (m,t)=>`${m[1]} · ${m[2].split(' + ').map(t).join(' + ')}. Entra en un tema para verlo todo: teoría, ejercicios, lectura, dictado, fichas, examen y resultados. La barra muestra cuántas preguntas dominas ya.`,
 (m,t)=>`${m[1]} · ${m[2].split(' + ').map(t).join(' + ')}. Open a topic to see everything: theory, exercises, reading, dictation, worksheets, test and results. The bar shows how many questions you have mastered.`);
R(/^(.+) \((\d+)\)$/,(m,t)=>{const x=t(m[1]);return x!==m[1]?`${x} (${m[2]})`:null},(m,t)=>{const x=t(m[1]);return x!==m[1]?`${x} (${m[2]})`:null});
R(/^(\d+)% dominat$/,'$1 % dominado','$1% mastered');
R(/^(\d+) preguntes$/,'$1 preguntas','$1 questions');
R(/^(\d+) paraules$/,'$1 palabras','$1 words');
R(/^(\d+) de (\d+)$/,'$1 de $2','$1 of $2');
R(/^(\d+) de (\d+) correctes$/,'$1 de $2 correctas','$1 of $2 correct');
R(/^Este aparell no té veu en (\S+), així que el dictat es fa de memòria: veus la paraula o la frase uns segons, s'amaga i l'escrius\. Per a tindre veu: (.*)$/,
 'Este aparato no tiene voz en castellano, así que el dictado se hace de memoria: ves la palabra o la frase unos segundos, se esconde y la escribes. Para tener voz: en Windows, Configuración › Hora e idioma › Voz › Agregar voces; en Android, Configuración › Idioma › Texto a voz; o usa Chrome o Edge.',
 'This device has no English voice, so dictation is done from memory: you see the word or sentence for a few seconds, it hides and you write it. To get a voice: on Windows, Settings › Time & language › Speech › Add voices; on Android, Settings › Language › Text-to-speech; or use Chrome or Edge.');
R(/^L'ordinador diu una paraula o una frase i l'has d'escriure\. (\d+) paraules i (\d+) frases dels teus temes\.$/,'El ordenador dice una palabra o una frase y la tienes que escribir. $1 palabras y $2 frases de tus temas.','The computer says a word or a sentence and you have to write it. $1 words and $2 sentences from your topics.');
R(/^50 fitxes de (.+) per a (.+), ordenades per unitats i amb solucionari al final\.$/,'50 fichas de castellano para $2, ordenadas por unidades y con solucionario al final.','50 English worksheets for $2, in unit order, with the answers at the end.');
R(/^Domini de cada llengua per a (.+): una pregunta està dominada quan s'ha encertat almenys dues vegades seguides\.$/,'Dominio de cada lengua de $1: una pregunta está dominada cuando se ha acertado al menos dos veces seguidas.','How well $1 knows each language: a question is mastered after getting it right at least twice in a row.');
R(/^Esborra el progrés de (.+)$/,'Borra el progreso de $1','Delete $1\'s progress');
R(/^Esborra el perfil de (.+)$/,'Borra el perfil de $1','Delete $1\'s profile');
R(/^Segur que vols esborrar tot el progrés de (.+)\?$/,'¿Seguro que quieres borrar todo el progreso de $1?','Are you sure you want to delete all of $1\'s progress?');
R(/^Segur que vols esborrar el perfil de (.+) i tot el seu progrés\?$/,'¿Seguro que quieres borrar el perfil de $1 y todo su progreso?','Are you sure you want to delete $1\'s profile and all their progress?');
R(/^, pregunta (\d+) de (\d+) \(guardada el (\S+) a les (\S+)\)\.$/,', pregunta $1 de $2 (guardada el $3 a las $4).',', question $1 of $2 (saved on $3 at $4).');
R(/^Última actualització: (\S+) a les (\S+)$/,'Última actualización: $1 a las $2','Last update: $1 at $2');
R(/^(.+) \(sense acabar\)$/,(m,t)=>`${t(m[1])} (sin acabar)`,(m,t)=>`${t(m[1])} (not finished)`);
R(/^\(sense (.+): tots els tipus\)$/,(m,t)=>`(sin ${t(m[1].charAt(0).toUpperCase()+m[1].slice(1)).toLowerCase()}: todos los tipos)`,(m,t)=>`(no ${t(m[1].charAt(0).toUpperCase()+m[1].slice(1)).toLowerCase()}: all types)`);
R(/^(.+) \(frases\)$/,'$1 (frases)','$1 (sentences)');
R(/^Dictat (curt|mitjà|llarg|fàcil|mitjana|difícil)$/,(m)=>'Dictado '+{curt:'corto',mitjà:'medio',llarg:'largo',fàcil:'fácil',mitjana:'medio',difícil:'difícil'}[m[1]],(m)=>({curt:'Short',mitjà:'Medium',llarg:'Long',fàcil:'Easy',mitjana:'Medium',difícil:'Hard'}[m[1]])+' dictation');
R(/^Tema (\d+)$/,'Tema $1','Topic $1');
R(/^Tens (\d+) preguntes? fallades?: prem «Repetix les errades»\.$/,(m)=>m[1]==='1'?'Tienes 1 pregunta fallada: pulsa «Repite los errores».':`Tienes ${m[1]} preguntas falladas: pulsa «Repite los errores».`,(m)=>m[1]==='1'?'You have 1 wrong question: press «Repeat your mistakes».':`You have ${m[1]} wrong questions: press «Repeat your mistakes».`);
R(/^Tens 1 pregunta fallada: prem «Repetix les errades»\.$/,'Tienes 1 pregunta fallada: pulsa «Repite los errores».','You have 1 wrong question: press «Repeat your mistakes».');
R(/^Què faig ara\? (.+)$/,(m,t)=>'¿Qué hago ahora? '+t(m[1]),(m,t)=>'What do I do now? '+t(m[1]));
R(/^(\d+) (errada|errades)$/,(m)=>m[1]+(m[1]==='1'?' error':' errores'),(m)=>m[1]+(m[1]==='1'?' mistake':' mistakes'));
R(/^\((\d+) bé, (\d+) malament\)$/,'($1 bien, $2 mal)','($1 right, $2 wrong)');
R(/^Nova medalla 🏅: (.+)$/,'Nueva medalla 🏅: $1','New medal 🏅: $1');
R(/^((?:Perfecte|Molt bé|Bé|Cal)[^.!]*[.!](?:[^.!]*[.!])?) (Objectiu de la setmana aconseguit! 🎉|Nova medalla 🏅: .+)$/,(m,t)=>t(m[1])+' '+t(m[2]),(m,t)=>t(m[1])+' '+t(m[2]));
R(/^(\d+) preguntes de comprensió\.$/,'$1 preguntas de comprensión.','$1 comprehension questions.');
R(/^Grava't llegint el text\. Després escolta't( i compara amb la veu model)?\.$/,(m)=>'Grábate leyendo el texto. Después escúchate'+(m[1]?' y compara con la voz modelo':'')+'.',(m)=>'Record yourself reading the text. Then listen to yourself'+(m[1]?' and compare with the model voice':'')+'.');
R(/^Obri els dictats de (\S+)$/,'Abre los dictados de castellano','Open the English dictations');
R(/^Unitat:$/,'Unidad:','Unit:');
R(/^Tots els temes de (\S+) de (.+?)( \(amb el nivell Plus\))?\.$/,(m)=>`Todos los temas de castellano de ${m[2]}${m[3]?' (con el nivel Plus)':''}.`,(m)=>`All of ${m[2]}'s English topics${m[3]?' (with the Plus level)':''}.`);
R(/^Hi ha (\d+) exercicis que compleixen el que has triat(?:: en faràs (\d+))?\.$/,(m)=>`Hay ${m[1]} ejercicios que cumplen lo que has elegido${m[2]?`: harás ${m[2]}`:''}.`,(m)=>`There are ${m[1]} exercises that match your choice${m[2]?`: you will do ${m[2]}`:''}.`);
R(/^Dictats · (\S+) · (\S+) · (\S+)$/,(m,t)=>`Dictados · ${m[1]} · ${t(m[2])} · ${t(m[3])}`,(m,t)=>`Dictations · ${m[1]} · ${t(m[2])} · ${t(m[3])}`);
R(/^Dictat (curt|mitjà|llarg) · (.+)$/,(m)=>`Dictado ${{curt:'corto',mitjà:'medio',llarg:'largo'}[m[1]]} · ${m[2]}`,(m)=>`${{curt:'Short',mitjà:'Medium',llarg:'Long'}[m[1]]} dictation · ${m[2]}`);
R(/^Escolta cada tros i escriu-lo\. Hi ha (\d+) trossos\. Posa els punts, les comes i les majúscules\.$/,'Escucha cada trozo y escríbelo. Hay $1 trozos. Pon los puntos, las comas y las mayúsculas.','Listen to each chunk and write it. There are $1 chunks. Add full stops, commas and capital letters.');
R(/^Mira el tros uns segons: quan s'amague, escriu-lo\. Hi ha (\d+) trossos\.$/,'Mira el trozo unos segundos: cuando se esconda, escríbelo. Hay $1 trozos.','Look at the chunk for a few seconds: when it hides, write it. There are $1 chunks.');
R(/^(\d+)% de paraules ben escrites \((\d+) de (\d+)\)$/,'$1 % de palabras bien escritas ($2 de $3)','$1% of words spelt correctly ($2 of $3)');
R(/^(\d+) mal escrites · (\d+) d'accent · (\d+) que falten(?: · (\d+) que sobren)?\. Els signes de puntuació no compten\.$/,(m)=>`${m[1]} mal escritas · ${m[2]} de tilde · ${m[3]} que faltan${m[4]?` · ${m[4]} que sobran`:''}. Los signos de puntuación no cuentan.`,(m)=>`${m[1]} wrong · ${m[2]} accents or capitals · ${m[3]} missing${m[4]?` · ${m[4]} extra`:''}. Punctuation marks don't count.`);
R(/^(\d+) paraules(?: · intenta arribar almenys a 40)?$/,(m)=>`${m[1]} palabras`+(/intenta/.test(m[0])?' · intenta llegar al menos a 40':''),(m)=>`${m[1]} words`+(/intenta/.test(m[0])?' · try to write at least 40':''));
R(/^Has escrit (\d+) paraules i has comprovat (\d+) de (\d+) punts\. El text queda guardat en este aparell i a l'informe per a pares\.$/,'Has escrito $1 palabras y has comprobado $2 de $3 puntos. El texto queda guardado en este aparato y en el informe para padres.','You wrote $1 words and checked $2 of $3 points. The text is saved on this device and in the report for parents.');
R(/^(✓|⚠) (.+)$/,(m,t)=>{const x=t(m[2]);return x!==m[2]?m[1]+' '+x:null},(m,t)=>{const x=t(m[2]);return x!==m[2]?m[1]+' '+x:null});
R(/^Llargària: (\d+) paraules \(objectiu (\d+)\)\.$/,'Longitud: $1 palabras (objetivo $2).','Length: $1 words (target $2).');
R(/^Llargària: (\d+) paraules\. Intenta arribar a (\d+)\.$/,'Longitud: $1 palabras. Intenta llegar a $2.','Length: $1 words. Try to reach $2.');
R(/^(\d+) (oració no comença|oracions no comencen) amb majúscula\.$/,(m)=>m[1]==='1'?'1 oración no empieza con mayúscula.':`${m[1]} oraciones no empiezan con mayúscula.`,(m)=>m[1]==='1'?'1 sentence does not start with a capital letter.':`${m[1]} sentences do not start with a capital letter.`);
R(/^Has usat (\d+) connectors \((.*)\)\.$/,'Has usado $1 conectores ($2).','You used $1 linkers ($2).');
R(/^Només (\d+) connectors?(?: \((.*)\))?\. Prova d'afegir-ne: (.*)\.$/,(m)=>`Solo ${m[1]} ${m[1]==='1'?'conector':'conectores'}${m[2]?` (${m[2]})`:''}. Prueba a añadir: ${m[3]}.`,(m)=>`Only ${m[1]} ${m[1]==='1'?'linker':'linkers'}${m[2]?` (${m[2]})`:''}. Try adding: ${m[3]}.`);
R(/^Repetixes molt: (.*)\. Busca sinònims o pronoms\.$/,'Repites mucho: $1. Busca sinónimos o pronombres.','You repeat a lot: $1. Look for synonyms or pronouns.');
R(/^Teclat: 1-(\d+) classifica la paraula marcada, Retrocés desfà, Intro comprova\.$/,'Teclado: 1-$1 clasifica la palabra marcada, Retroceso deshace, Intro comprueba.','Keyboard: 1-$1 classifies the marked word, Backspace undoes, Enter checks.');
R(/^de (\d+)$/,'de $1','of $1');
R(/^Totes \((\d+)-(\d+)\)$/,'Todas ($1-$2)','All ($1-$2)');
R(/^· (\S+): (\d+) fitxes repartides entre (\d+) temes, en ordre d'unitats\. Mostrant de la (\d+) a la (\d+)\.( El solucionari va al final\.)?$/,(m)=>`· ${m[1]}: ${m[2]} fichas repartidas entre ${m[3]} temas, por orden de unidades. Se muestran de la ${m[4]} a la ${m[5]}.${m[6]?' El solucionario va al final.':''}`,(m)=>`· ${m[1]}: ${m[2]} worksheets across ${m[3]} topics, in unit order. Showing ${m[4]} to ${m[5]}.${m[6]?' The answer key is at the end.':''}`);
R(/^Buit (\d+)$/,'Hueco $1','Gap $1');
R(/^Teoria · (\S+) · (.+)$/,(m,t)=>`Teoría · ${m[1]} · ${t(m[2])}`,(m,t)=>`Theory · ${m[1]} · ${t(m[2])}`);
})();
