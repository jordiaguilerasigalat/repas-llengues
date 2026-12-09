# Executa: python3 proves/llengua-correcta.py (cal Playwright). Ha d'eixir 'problemes 0'.
# Prova: cada camí que tria exercicis només dona exercicis de la llengua triada
import http.server,functools,threading,re
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8791),functools.partial(Q,directory=__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))));threading.Thread(target=srv.serve_forever,daemon=True).start()
JS=r"""(()=>{const t=__t,S=t.S,bad=[];const VALW=/\b(Ordena les|Quina és la correcta|Escriu la paraula|Escriu-la|Tria el|Llig el text)\b/;const CASW=/\b(Ordena las|Cuál es la correcta|Escribe la palabra|Escríbela|Elige el|Lee el texto)\b/;const ENGW=/\b(Put the words|Which one is correct|Write the whole|Write it correctly|Choose the|Read the text)\b/;
 const chk=(path,l)=>{const q=t.Q();if(!q)return;for(const i of q.list){const il=i.tp.lang;const s=(i.ins||'')+' '+(i.q||'');
   if(il!==l)bad.push(path+' llengua '+il+': '+s.slice(0,60));
   if(l!=='val'&&VALW.test(s))bad.push(path+' instrucció en valencià: '+s.slice(0,60));if(l!=='cas'&&CASW.test(s))bad.push(path+' instrucció en castellà: '+s.slice(0,60));if(l!=='eng'&&ENGW.test(s))bad.push(path+' instrucció en anglés: '+s.slice(0,60))}};
 let n=0;
 for(const who of ['Marc','Emma'])for(const plus of [false,true])for(const l of ['val','cas','eng']){S.who=who;S.plus[who]=plus;S.lang=l;
  for(let k=0;k<4;k++){t.start('daily');chk(who+'/'+l+' sessió',l);n++}
  for(const tp of t.T.filter(x=>x.lang===l&&(x.lv===({Marc:'5',Emma:'E1'})[who]||plus&&x.lv===({Marc:'6',Emma:'E2'})[who]))){
   for(const kd of ['','m','f','w','cl','mt','o']){t.start('topic',tp.id,kd);chk(who+'/'+l+' tema '+tp.id+' '+kd,l);n++}
   if(tp.items.length>=8){t.start('exam',tp.id);chk(who+'/'+l+' examen '+tp.id,l);n++}
   if(tp.read){t.start('read',tp.id);chk(who+'/'+l+' lectura '+tp.id,l);n++}
   const st=t.S.p[who].it;tp.items.slice(0,3).forEach(i=>{st[i.id]={b:0,d:0,ok:0,ko:1,last:0}});t.start('terr',tp.id);chk(who+'/'+l+' errades tema '+tp.id,l);n++}
  t.start('err');chk(who+'/'+l+' errades',l);n++;
  for(const m of ['w','s']){t.start('dic',m);chk(who+'/'+l+' dictat '+m,l);n++}
 }
 return {n,bad:bad.slice(0,40),nb:bad.length}})()"""
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome') if __import__('os').path.exists('/usr/bin/google-chrome') else p.chromium.launch();pg=b.new_page(service_workers='block');errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8791/index.html#prova');pg.wait_for_timeout(700)
  r=pg.evaluate(JS);print('camins provats',r['n'],'problemes',r['nb']);print('\n'.join(r['bad']))
  # bank dictations: text language by user and lang
  print(pg.evaluate("(()=>{const o=[];for(const l of ['val','cas','eng']){__t.S.lang=l;document.querySelector('.tab[data-l='+l+']').click();}return 'ok'})()"))
  print('errs',errs)
