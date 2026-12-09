// Banc d'exercicis. Format (una línia per element):
// ## llengua|nivell|habilitat|id|Nom del tema     nivells: 5, 6 (primària) · E1, E2 (ESO)
// > Regla breu del tema
// m|pregunta|resposta correcta|incorrecta1;incorrecta2|explicació     (tria una opció; pregunta buida = "tria la paraula ben escrita")
// w|pregunta|resposta;alternativa|explicació                              (escriure)
// o|instrucció|frase correcta|explicació                                   (ordenar paraules)
// t|títol|text de lectura                                                  (les preguntes següents del tema es fan sobre el text)
// Per a afegir exercicis, afig línies AL FINAL de cada tema (així no es perd el progrés guardat).
window.BANC = `
## val|5|ort|accent|L'accent: agudes, planes i esdrúixoles
> La síl·laba tònica és la que sona més forta. Agudes (tònica l'última): porten accent si acaben en vocal, vocal + s, -en o -in (camió, cançó). Planes (tònica la penúltima): porten accent quan NO acaben així (fàcil, telèfon). Esdrúixoles: sempre porten accent (música, pàgina).
m||camió|camio;càmio;cámio|Camió és aguda i acaba en vocal: porta accent.
m||fàcil|facil;facíl;fácil|Fàcil és plana i acaba en -l: porta accent.
m||examen|exàmen;examén;exámen|Examen és plana acabada en -en: no porta accent.
m||pàgina|pagina;pagína;página|Pàgina és esdrúixola: sempre porta accent.
m||dimarts|dimàrts;dimárts;dímarts|Dimarts és aguda acabada en -ts: no porta accent.
m|"Cançó" és una paraula...|aguda|plana;esdrúixola;monosíl·laba|Can-çó: la tònica és l'última síl·laba.
m|"Telèfon" és una paraula...|plana|aguda;esdrúixola;monosíl·laba|Te-lè-fon: la tònica és la penúltima. És plana acabada en -n, per això porta accent.
m|"Màquina" és una paraula...|esdrúixola|plana;aguda;monosíl·laba|Mà-qui-na: la tònica és l'antepenúltima.
w|Escriu-la bé (amb accent si cal): sofa|sofà|Sofà és aguda acabada en vocal: porta accent.

## val|5|ort|bvgj|B/V i G/J/TG/TJ
> Algunes paraules porten v en valencià però b en castellà: cavall (caballo), govern (gobierno), advocat (abogado). El so de "j" davant de a, o, u s'escriu j (pujar, platja); davant de e, i, g (gent, girar). Després de vocal sovint s'escriu tj o tg: platja, rellotge, metge.
m||cavall|caball;caval;cabal|En valencià, cavall s'escriu amb v (en castellà, caballo amb b).
m||vaixell|baixell;vaixel;vaishell|Vaixell: v i ix.
m||rellotge|rellotje;relloje;rellotxe|Davant de e, després de vocal: tg.
m||platja|plaja;platga;plattja|Davant de a, després de vocal: tj.
m||metge|metje;mege;metxe|Davant de e, després de vocal: tg.
m||pujar|pugar;putjar;pujjar|Davant de a: j.
m||gent|jent;tgent;xent|Davant de e, a principi de paraula: g.
m||advocat|abogat;avocat;abocat|En valencià: advocat, amb dv.
m||govern|gobern;goverm;gobernn|Govern s'escriu amb v (en castellà, gobierno amb b).

## val|5|ort|sibil|S, SS, C, Ç i Z
> Entre vocals, el so suau s'escriu s (casa, rosa) i el so fort ss (passar, pissarra). El so fort davant de e, i pot ser c (cel, ciutat); davant de a, o, u, o a final de paraula, ç (plaça, cançó, braç). La z sona suau: zero, dotze.
m||pissarra|pisarra;pisara;pissara|Entre vocals, so fort: ss.
m||casa|cassa;caça;kasa|Entre vocals, so suau: una s.
m||plaça|plasa;plassa;plaza|Davant de a, so fort: ç.
m||braç|bras;brass;brac|A final de paraula, so fort: ç.
m||dotze|dosse;dose;dodze|El so suau de dotze s'escriu tz.
m||ciutat|siutat;ciudat;ciutad|Davant de i, so fort: c.

## val|5|gra|article|L'article, l'apostrofació i les contraccions
> El i la s'apostrofen davant de vocal o h: l'arbre, l'hora. La NO s'apostrofa davant de i, u àtones: la idea, la universitat. Contraccions: a + el = al, de + el = del, per + el = pel (i als, dels, pels).
m|___ arbre és molt alt.|L'|El;La;Lo|Davant de vocal: l'arbre.
m|És ___ hora de dinar.|l'|la;el;lo|Davant de h + vocal també s'apostrofa: l'hora.
m|___ idea és molt bona.|La|L';El;Lo|Davant de i àtona, la no s'apostrofa: la idea.
m|Anem ___ cinema.|al|a el;el;a l'|a + el = al.
m|Les bicis ___ xiquets són noves.|dels|de els;des;del|de + els = dels.
m|Passegem ___ parc.|pel|per el;per al;pels|per + el = pel.
o|Ordena la frase|L'àvia viu a l'altra banda del riu|

## val|5|gra|verb5|El verb: present, passat i futur
> Present: jo cante, tu cantes, ell canta, nosaltres cantem, vosaltres canteu, ells canten. Passat perifràstic: vaig cantar, vas cantar, va cantar... Futur: cantaré, cantaràs, cantarà...
m|Tu ___ molt bé. (cantar)|cantes|cantas;canta;cantis|En valencià, tu cantes (amb e).
m|Jo ___ a l'escola cada dia. (anar)|vaig|vac;va;vas|Jo vaig, tu vas, ell va.
m|Nosaltres ___ a futbol. (jugar)|juguem|jugem;jugam;jugüem|Davant de e posem u perquè la g sone com en "jugar": juguem.
m|Ahir jo ___ una pizza. (menjar)|vaig menjar|vaig a menjar;menge;menjaré|Passat perifràstic: vaig + infinitiu.
m|Demà nosaltres ___ a la platja. (anar)|anirem|anarem;aniríem;irem|Futur d'anar: anirem.
m|Ells ___ germans. (ser)|són|son;sóm;sou|Són (verb ser) porta accent.
m|Ella ___ una germana. (tindre)|té|te;tens;tenim|Jo tinc, tu tens, ella té.
w|Escriu el present de "parlar" amb nosaltres|parlem|Nosaltres parlem.

## val|5|voc|lexic5|Sinònims, antònims i famílies de paraules
> Sinònims: signifiquen el mateix (content, alegre). Antònims: signifiquen el contrari (alt, baix). Família de paraules: compartixen l'arrel (mar, mariner, marítim).
m|Contrari de "obrir"|tancar|empényer;girar;apagar|Són verbs. Obrir i tancar són antònims.
m|Contrari de "eixir"|entrar|tornar;quedar;córrer|Són verbs. Eixir i entrar són antònims.
m|Sinònim de "faena"|treball|descans;horari;viatge|Són noms. Faena i treball volen dir el mateix.
m|Sinònim de "xiquet"|infant|jove;alumne;nebot|Són noms. Xiquet i infant volen dir el mateix.
m|Quina NO és de la família de "mar"?|marró|mariner;marítim;marejar|Marró és un color: no ve de mar.
m|Quina NO és de la família de "pa"?|pare|panet;empanada;panera|Panet i empanada venen de pa.
m|Què vol dir "tindre son"?|voler dormir|tindre gana;estar malalt;estar avorrit|Tindre son vol dir tindre ganes de dormir.

## val|5|esc|trad5|Escriu en valencià
> Moltes paraules s'assemblen al castellà, però d'altres canvien molt. Fixa't bé en estes!
w|ventana|finestra|
w|silla|cadira|
w|perro|gos|
w|manzana|poma|
w|queso|formatge|
w|mariposa|papallona|
w|zanahoria|carlota;safanòria|
w|rodilla|genoll|
w|tijeras|tisores|
w|almohada|coixí|

## val|5|lec|lec5|Lectura: L'excursió a la muntanya
t|L'excursió a la muntanya|Divendres passat, la classe de 5è va anar d'excursió a la muntanya. Eixírem de l'escola a les nou del matí amb l'autobús. Quan arribàrem, la mestra ens va explicar que havíem de caminar per una senda estreta i no eixir del camí. A mitjan matí vam esmorzar al costat d'una font d'aigua fresca. Després, Pau va veure un esquirol que pujava per un pi i tots el miràrem en silenci perquè no s'espantara. A la vesprada tornàrem cansats, però molt contents.
m|Quin dia van anar d'excursió?|divendres|dissabte;dilluns;dijous|
m|On van esmorzar?|al costat d'una font|dins de l'autobús;dalt d'un pi;a la vora del riu|
m|Per què van mirar l'esquirol en silenci?|perquè no s'espantara|perquè dormia;perquè la mestra estava enfadada;perquè no el volien despertar|
m|Què vol dir "estreta" en el text?|que no és ampla|que és molt llarga;que fa pujada;que és perillosa|Estreta és el contrari d'ampla.
m|Com tornaren?|cansats però contents|tristos i avorrits;mullats per la pluja;contents però amb gana|

## val|6|gra|febles6|Els pronoms febles
> Els pronoms febles substituïxen paraules per no repetir-les. El llibre → el (el llegisc); la poma → la (la menge); els llibres → els; les pomes → les. Un lloc → hi (vaig al parc → hi vaig). Una quantitat → en (tinc dos germans → en tinc dos).
m|Tens el llibre? Sí, ___ tinc.|el|la;en;li|Llibre és masculí singular: el.
m|Vas a la piscina? Sí, ___ vaig.|hi|en;la;ho|Hi substituïx un lloc.
m|Quantes germanes tens? ___ tinc dues.|En|Les;Hi;N'|En substituïx una quantitat.
m|Compres les taronges? Sí, ___ compre.|les|els;la;en|Taronges és femení plural: les.
m|Mires la pel·lícula? Sí, ___ mire.|la|el;en;li|Pel·lícula és femení singular: la.
o|Ordena la frase|Demà en comprarem tres|

## val|6|gra|subjecte6|Subjecte i predicat
> El subjecte és qui fa l'acció o de qui es diu alguna cosa, i concorda en nombre amb el verb. El predicat és el que es diu del subjecte i té el verb com a nucli.
m|Subjecte de "Els xiquets juguen al pati"|Els xiquets|juguen;al pati;juguen al pati|El subjecte és qui fa l'acció i concorda amb el verb: els xiquets juguen.
m|Nucli del predicat de "La meua cosina canta molt bé"|canta|cosina;molt bé;la meua cosina|El nucli del predicat és el verb.
m|Subjecte de "Ahir va arribar el meu oncle"|el meu oncle|Ahir;va arribar;va arribar el meu oncle|El subjecte pot anar darrere del verb.
m|Quina oració té el subjecte en plural?|Les gavines volen sobre el mar.|La gavina vola sobre el mar.;El mar és blau.;El mar banya les roques.|El subjecte és «les gavines», en plural; per això el verb també va en plural: volen.
m|Els meus amics ___ al cine.|van|va;vaig;anem|Subjecte plural, verb plural.

## val|6|ort|dieresi6|Diftongs, hiats i dièresi
> La dièresi (¨) indica que dues vocals es pronuncien en síl·labes separades (ve-ï-na, ra-ïm) o que la u sona en gue, gui, que, qui (pingüí, aigües).
m||veïna|veina;vehina;veína|Ve-ï-na: la i fa síl·laba a part.
m||raïm|raim;rahim;raím|Ra-ïm: dues síl·labes separades.
m||pingüí|pingui;pingüi;pinguí|La u sona: porta dièresi. A més, és aguda acabada en vocal.
m||aigües|aigues;aigúes;aiguës|La u sona: porta dièresi.
m|Quantes síl·labes té "cuina"?|2|3;1;4|Cui-na: ui és un diftong.
m|Quantes síl·labes té "veïna"?|3|2;4;1|Ve-ï-na.

## val|6|voc|frases6|Frases fetes i paraules polisèmiques
> Les frases fetes no es poden entendre paraula per paraula: "ploure a bots i barrals" vol dir ploure molt. Una paraula polisèmica té diversos significats: fulla (d'arbre, de paper, de ganivet).
m|"Ploure a bots i barrals" vol dir...|ploure molt|ploure poc;fer sol;fer vent|És una frase feta: vol dir que plou amb molta força.
m|"Estar en la lluna" vol dir...|estar distret|estar cansat;estar trist;estar content|Qui està en la lluna no para atenció al que passa.
m|"Costar un ull de la cara" vol dir...|ser molt car|fer mal;ser molt barat;ser difícil|Es diu d'una cosa que val molts diners.
m|"Tindre la mosca darrere l'orella" vol dir...|sospitar alguna cosa|tindre por;estar cansat;tindre son|Vol dir sospitar o desconfiar que passa alguna cosa.
m|"Fer el ronser" vol dir...|no voler treballar|córrer molt;riure's de tot;parlar massa|Fer el ronser és fer el gandul, no voler fer faena.
m|En quina frase "fulla" és part d'un arbre?|Ha caigut una fulla del taronger.|Escriu en una fulla de paper.;La fulla del ganivet talla molt.;Gira la fulla i continua llegint.|La fulla del taronger és part de l'arbre; les altres són fulls de paper o la part que talla del ganivet.

## val|6|lec|lec6|Lectura: El far
t|El far|Al final del port hi ha un far blanc i roig. Fa molts anys, quan no hi havia GPS, la llum del far era l'única ajuda dels pescadors en les nits de tempesta. Cada vesprada, el faroner pujava els cent vint escalons per a encendre la llum. Hui el far funciona sol, però el poble l'ha convertit en un museu on els xiquets aprenen com es navegava abans.
m|Per a què servia el far?|per a guiar els pescadors de nit|per a pescar des de la roca;per a guardar les barques;per a vigilar la platja de dia|
m|Per què ja no cal el faroner?|perquè el far funciona sol|perquè el far s'ha trencat;perquè ja no hi ha barques;perquè ara el far és més menut|
m|Què és ara el far?|un museu|una escola;una casa;un restaurant|
m|Què vol dir "tempesta"?|temps amb vent i pluja forts|pluja fina i curta;vent suau i núvols;calor forta i sequera|Una tempesta és mal temps amb vent fort i pluja forta, de vegades amb trons.

## val|E1|gra|categories|Categories gramaticals
> Nom (casa), adjectiu (blau), determinant (el, este, dos), pronom (ella, ho), verb (córrer), adverbi (ràpidament, ací), preposició (a, de, amb), conjunció (i, però, perquè).
m|Quina categoria és "ràpidament"?|adverbi|adjectiu;verb;nom|Acaba en -ment i diu com es fa una cosa: és un adverbi.
m|Quina categoria és "amb"?|preposició|conjunció;adverbi;determinant|Amb és una preposició: uneix paraules (amb tu, amb pa).
m|Quina categoria és "però"?|conjunció|preposició;adverbi;pronom|Però és una conjunció: uneix dues oracions i expressa oposició.
m|En "Este llibre és meu", "este" és...|determinant|pronom;adjectiu;adverbi|Acompanya el nom llibre.
m|En "Ella ho sap", "ella" és...|pronom|determinant;nom;adjectiu|Ella substituïx el nom d'una persona: és un pronom personal.
m|En "la casa blanca", "blanca" és...|adjectiu|nom;adverbi;determinant|Blanca diu com és la casa: és un adjectiu.

## val|E1|ort|diacritic|L'accent diacrític
> Distingix paraules que s'escriuen igual: és (verb ser) / es (pronom); més (quantitat) / mes (de l'any); sí (afirmació) / si (condició); té (verb tindre) / te (pronom); són (verb ser) / son (ganes de dormir).
m|La meua germana ___ dos gats.|té|te;tens;tenen|Té, del verb tindre.
m|___ vens, avisa'm.|Si|Sí;Sé;Se|Si condicional: sense accent.
m|Vull un poc ___ de sopa.|més|mes;mé;mès|Més de quantitat.
m|El ___ de maig fa calor.|mes|més;mé;mès|Mes de l'any: sense accent.
m|Tinc molta ___ .|son|són;sons;sòn|Son (ganes de dormir): sense accent.
m|Ells ___ de Gandia.|són|son;sou;sóc|Són, del verb ser.
m|Ell ___ renta les mans.|es|és;ès;s'|Es pronom: sense accent.

## val|E1|ort|apostrof|L'apostrofació i les contraccions
> El i la s'apostrofen davant de vocal o h (l'arbre, l'hora). La no s'apostrofa davant de i, u àtones (la idea, la història), del prefix a- negatiu (la anormalitat) ni en "la una". Davant de i, u semiconsonants no s'apostrofa res (el iogurt, la iaia). De, me, te, se, ne també s'apostrofen (d'aigua, m'agrada).
m|___ universitat|la|l';el;lo|U àtona: la universitat.
m|___ ungla|l'|la;el;lo|U tònica: l'ungla.
m|___ història|la|l';el;lo|I àtona (his-tò-ri-a): la història.
m|___ illa|l'|la;el;lo|I tònica: l'illa.
m|___ iogurt|el|l';lo;la|I semiconsonant (sona com "y"): el iogurt.
m|___ iaia|la|l';el;lo|I semiconsonant: la iaia.
m|___ hivern|l'|el;la;lo|El masculí s'apostrofa sempre davant de vocal o h: l'hivern.
m|És ___ una del migdia.|la|l';les;el|"La una" (hora) no s'apostrofa.
m|___ anormalitat|la|l';el;lo|Davant del prefix negatiu a-, la no s'apostrofa.
m|___ ONU|l'|la;el;lo|Les sigles que es llegixen com una paraula s'apostrofen: l'ONU.
m|Un got ___ aigua|d'|de;del;dels|De s'apostrofa davant de vocal: d'aigua.
m|Un got ___ iogurt|de|d';del;dels|Davant de i semiconsonant no s'apostrofa: de iogurt.
m|___ agrada la música.|M'|Me;Em;Mi|Me s'apostrofa davant de vocal: m'agrada.
m|___ hi ha molts.|N'|En;Ne;Li|Ne s'apostrofa davant de vocal: n'hi ha.
m|Vaig ___ hort.|a l'|al;a el;al l'|Si l'article s'apostrofa, no hi ha contracció: a l'hort.
m|Vinc ___ institut.|de l'|del;d'el;de el|De + l'institut: no es contrau.
w|Escriu amb l'article (el o la) i apostrofa si cal: "humitat"|la humitat|U àtona: no s'apostrofa.
w|Escriu amb l'article (el o la) i apostrofa si cal: "hora"|l'hora|
w|Escriu amb l'article (el o la) i apostrofa si cal: "hiena"|la hiena|Hi + vocal sona com a consonant: la hiena.

## val|E1|voc|formacio|Formació de paraules
> El lexema és l'arrel (fruit-). Els prefixos van davant (des-fer, re-llegir) i els sufixos darrere (flor-ista, pan-et). Derivades: lexema + prefix o sufix. Compostes: dues paraules juntes (para-sol, grata-cel).
m|Quin és el lexema de "fruiteria"?|fruit|-eria;fruite;fruiter|El lexema és la part que porta el significat: fruit- (fruit, fruiter, fruiteria).
m|Quina paraula és composta?|gratacel|celeste;floreta;cel·lular|Grata + cel.
m|Quin prefix vol dir "tornar a fer"?|re-|des-;in-;pre-|Re-llegir, re-fer.
m|"Desordenat" té el prefix...|des-|de-;-at;ordenat|Des- és el prefix que vol dir el contrari: desordenat = no ordenat.
m|Quin sufix forma un ofici: "flor___"?|-ista|-et;-ós;-ada|Florista.
m|Quina paraula és derivada de "pa"?|panet|pare;pas;paper|Panet = pa + -et.

## val|E1|gra|verbE1|El verb: temps i modes
> Temps simples (cante, cantava, cantaré) i compostos (he cantat, havia cantat). Modes: indicatiu (fets reals), subjuntiu (desitjos, dubtes: que cante) i imperatiu (ordres: canta!).
m|"Havíem menjat" és un temps...|compost|simple;imperatiu;infinitiu|Porta l'auxiliar haver + participi: és un temps compost.
m|Quin mode és "Tanca la porta!"?|imperatiu|indicatiu;subjuntiu;infinitiu|Dona una ordre: és imperatiu.
m|"Vull que vinguen": "vinguen" està en...|subjuntiu|indicatiu;imperatiu;infinitiu|Després de «vull que» va el subjuntiu: que vinguen.
m|Imperfet de "cantar", nosaltres|cantàvem|cantavem;cantàbem;cantàvam|L'imperfet de la 1a conjugació es fa amb -ava-: cantàvem, amb v i accent.
m|Perfet de "escriure", jo|he escrit|he escrivit;vaig escriure;he escriut|"Vaig escriure" és passat perifràstic, no perfet.
w|Escriu el futur de "vindre" amb jo|vindré|Jo vindré.

## val|E1|lec|literari|Gèneres i recursos literaris
> Gèneres: narratiu (conta una història), líric (expressa sentiments, sovint en vers) i teatral (diàlegs per a representar). Recursos: comparació (amb "com"), metàfora (identifica sense "com"), personificació (qualitats humanes a coses) i hipèrbole (exageració).
m|"Els teus ulls són dos estels" és...|metàfora|comparació;hipèrbole;personificació|Identifica els ulls amb estels sense dir «com»: és una metàfora.
m|"Era alt com un pi" és...|comparació|metàfora;personificació;hipèrbole|Usa «com» per a comparar: és una comparació.
m|"La lluna somreia des del cel" és...|personificació|hipèrbole;comparació;metàfora|La lluna fa una cosa de persones (somriure): és una personificació.
m|"T'ho he dit un milió de vegades" és...|hipèrbole|metàfora;personificació;comparació|Exagera molt (un milió de vegades): és una hipèrbole.
m|Una obra feta de diàlegs per a representar és del gènere...|teatral|líric;narratiu;didàctic|Les obres en diàleg pensades per a representar-se són del gènere teatral (o dramàtic).
m|Un poema que expressa sentiments és del gènere...|líric|teatral;narratiu;didàctic|El gènere líric expressa sentiments, normalment en vers.

## val|E1|lec|lecE1|Lectura: La memòria dels arbres
t|La memòria dels arbres|Si mirem el tronc tallat d'un arbre, hi veurem uns cercles. Cada cercle correspon a un any de vida: per això, comptant-los, podem saber l'edat de l'arbre. Però els cercles diuen molt més. Quan un any ha plogut molt, el cercle és ample; quan hi ha hagut sequera, és estret. Així, els científics poden conéixer el clima de fa centenars d'anys sense cap termòmetre. Els arbres, en silenci, han anat escrivint la història del temps.
m|Què indica cada cercle del tronc?|un any de vida|una branca;una pluja;una estació de l'any|
m|Com és el cercle d'un any de sequera?|estret|ample;de color fosc;trencat|
m|Per què diu el text que els arbres "escriuen la història del temps"?|perquè guarden informació del clima passat|perquè tenen lletres gravades al tronc;perquè viuen molts pocs anys;perquè els científics hi escriuen dates|
m|Quin recurs hi ha en "Els arbres, en silenci, han anat escrivint"?|personificació|comparació;hipèrbole;metàfora|
m|Quina és la idea principal?|Els cercles dels arbres revelen l'edat i el clima passat.|Els arbres viuen molts anys i fan ombra.;Els científics usen termòmetres per al clima.;Les sequeres fan que molts arbres es moren.|

## val|E2|gra|complements|Complements del verb
> CD: rep directament l'acció (Menge una poma). CI: qui rep el benefici o el dany, amb "a" (Done un regal a la mare). Atribut: amb ser, estar, semblar (La casa és gran). CC: lloc, temps, manera... (Vaig al parc demà).
m|En "Escric una carta a l'àvia", "una carta" és...|CD|CI;CC;subjecte|«Una carta» és el que escric: complement directe.
m|En "Escric una carta a l'àvia", "a l'àvia" és...|CI|CD;atribut;CC|«A l'àvia» és la persona que rep la carta: complement indirecte.
m|En "La sopa està calenta", "calenta" és...|atribut|CD;CC;subjecte|Va amb el verb estar i diu com és el subjecte: és atribut.
m|En "Dinarem a casa", "a casa" és...|CC de lloc|CD;CI;CC de temps|Diu on dinarem: complement circumstancial de lloc.
m|En "Ho va fer amb molta cura", "amb molta cura" és...|CC de manera|CC de temps;CD;CC de lloc|Diu com ho va fer: complement circumstancial de manera.

## val|E2|gra|febles2|Pronoms febles: CD, CI, ho, en i hi
> CD masculí: el, els; femení: la, les; neutre (una oració, açò): ho. CI: li (singular), els (plural). En: CD indeterminat o complement amb "de". Hi: lloc i altres complements.
m|Escriuré a la meua cosina → ___ escriuré.|Li|La;L';Els|CI singular: li.
m|Sabies que plouria? No, no ___ sabia.|ho|el;la;en|Ho substituïx una oració.
m|Pense en les vacances → ___ pense.|Hi|En;Les;Ho|Pensar en: hi.
m|Vols pa? Sí, ___ vull.|en|el;hi;ho|Pa, sense determinant: en.
m|Telefonaré als meus pares → ___ telefonaré.|Els|Li;Les;Los|CI plural: els.
m|Compraré les entrades → ___ compraré.|Les|Els;En;La|CD femení plural: les.

## val|E2|gra|oracio2|Oració simple i composta
> Simple: un sol verb conjugat. Composta: dos o més verbs conjugats. Les coordinades s'unixen amb i, o, però, sinó... Copulatives (i, ni), disjuntives (o), adversatives (però, sinó).
m|Quina és una oració composta?|Vaig cridar però ningú no em va sentir.|Els xiquets juguen al pati.;Demà farà sol.;Els meus pares i jo anem al cine.|Té dos verbs conjugats (vaig cridar, va sentir) units per «però»: és composta. La de «Els meus pares i jo» té un sol verb.
m|"Estudia o juga": quin tipus de coordinació?|disjuntiva|copulativa;adversativa;explicativa|«O» presenta opcions: coordinació disjuntiva.
m|"Plou, però eixirem": quin tipus?|adversativa|copulativa;disjuntiva;explicativa|«Però» indica oposició: coordinació adversativa.
m|"Ni menja ni dorm": quin tipus?|copulativa|disjuntiva;adversativa;explicativa|«Ni... ni» suma dues negacions: coordinació copulativa.
m|Quants verbs conjugats té "Arribe, sope i me'n vaig a dormir"?|3|1;2;4|Arribe, sope i vaig (dormir és infinitiu).

## val|E2|lec|metrica2|Mètrica i rima
> Les síl·labes mètriques es compten fins a l'última síl·laba tònica del vers, i dues vocals en contacte entre paraules s'unixen (sinalefa). Rima consonant: coincidixen vocals i consonants des de l'última vocal tònica (camí, matí). Rima assonant: només les vocals (casa, mala).
m|"Camí" i "matí" fan rima...|consonant|assonant;no rimen;lliure|Coincidixen vocals i consonants des de la vocal tònica (-í): rima consonant.
m|"Casa" i "mala" fan rima...|assonant|consonant;no rimen;lliure|Només coincidixen les vocals: a-a.
m|Un poema de 14 versos és un...|sonet|romanç;haiku;quarteta|El sonet té 14 versos: dos quartets i dos tercets.
m|Què és un vers?|cada línia d'un poema|cada paràgraf;el títol;una estrofa sencera|El vers és cada línia d'un poema; un grup de versos és una estrofa.
m|Quantes síl·labes mètriques té "La nit és fosca i freda"?|6|7;8;5|La-nit-és-fos-ca i-fre: comptem fins a la tònica "fre" i unim "ca i".

## val|E2|lec|lecE2|Lectura: Més bicis, menys cotxes
t|Més bicis, menys cotxes|Moltes ciutats estan llevant carrils als cotxes per a fer carrils bici. Hi ha qui pensa que això complica la circulació, però les dades són clares: on hi ha més bicicletes, l'aire és més net i hi ha menys soroll. A més, anar en bici és un exercici diari que millora la salut. Per tant, apostar per la bicicleta no és una moda: és una inversió en el futur de tots.
m|Quin tipus de text és?|argumentatiu|narratiu;instructiu;descriptiu|Defén una opinió amb arguments: és un text argumentatiu.
m|Quina és la tesi (l'opinió principal)?|Cal apostar per la bicicleta a les ciutats.|Els cotxes contaminen menys del que diuen.;Les bicis són una moda que passarà.;Cal fer més aparcaments al centre.|
m|Quin connector introduïx la conclusió?|Per tant|A més;Però;En canvi|«Per tant» introduïx una conseqüència o conclusió.
m|Quin argument contrari esmenta?|que complica la circulació|que les bicis són cares;que fa massa calor;que les bicis són massa cares|

## cas|5|ort|acento|Acentuación: agudas, llanas y esdrújulas
> Agudas (tónica la última): llevan tilde si acaban en vocal, n o s (canción, sofá). Llanas (tónica la penúltima): llevan tilde si NO acaban en vocal, n o s (árbol, lápiz). Esdrújulas: siempre (música, pájaro).
m||canción|cancion;cánción;canciòn|Aguda acabada en n: lleva tilde.
m||árbol|arbol;arból;árbor|Llana acabada en l: lleva tilde.
m||examen|exámen;examén;exsamen|Llana acabada en n: no lleva tilde.
m||pájaro|pajaro;pajáro;pájáro|Esdrújula: siempre lleva tilde.
m||reloj|relój;réloj;relog|Aguda acabada en j: no lleva tilde.
m|"Lápiz" es una palabra...|llana|aguda;esdrújula;monosílaba|Lá-piz: la tónica es la penúltima.
w|Escribe con tilde si hace falta: cafe|café|Aguda acabada en vocal: lleva tilde.

## cas|5|ort|bvh|B/V, G/J y H
> Con b: verbos en -bir (escribir; excepto hervir, servir y vivir) y el imperfecto en -aba (cantaba). Con v: después de n (enviar) y adjetivos en -avo, -ivo (bravo, activo). Con h: palabras que empiezan por hie-, hue- (hielo, huevo).
m||escribir|escrivir;escrebir;escribír|Verbos en -bir con b.
m|Antes yo ___ en el parque. (jugar)|jugaba|jugava;jugó;juegaba|Imperfecto en -aba: con b.
m||enviar|embiar;enbiar;emviar|Después de n: v.
m||huevo|uevo;güevo;huebo|Las palabras que empiezan por hue- llevan h.
m||activo|actibo;aktivo;áctivo|Adjetivos en -ivo: con v.
m||jirafa|girafa;jiraffa;jiráfa;jiraffe|Jirafa s'escribe con j y con una sola f.
m||caballo|cavallo;cabayo;caballlo|En castellano con b (en valenciano, cavall con v).

## cas|5|gra|sustantivo|Sustantivo, adjetivo y determinante
> Sustantivo: nombra (perro). Adjetivo: dice cómo es (grande). Determinante: acompaña al sustantivo (el, este, mi, dos). Concuerdan en género y número.
m|Plural de "pez"|peces|pezes;pez;peses|La z cambia a c delante de e.
m|Femenino de "actor"|actriz|actora;actriza;actores|Actor hace el femenino en -triz: actriz.
m|En "mi perro marrón", "marrón" es...|adjetivo|sustantivo;determinante;pronombre|Marrón dice cómo es el perro: es un adjetivo.
m|En "estos libros", "estos" es...|determinante|adjetivo;sustantivo;pronombre|Estos acompaña al sustantivo libros: es un determinante demostrativo.
m|Superlativo de "grande"|grandísimo|más grande que;grandote;grandísimamente|El superlativo absoluto se forma con -ísimo: grandísimo.
m|Las casas ___|blancas|blanca;blancos;blanco|Concuerda en femenino plural.

## cas|5|gra|verbo5|El verbo: tiempos y conjugaciones
> Tres conjugaciones: -ar (cantar), -er (comer), -ir (vivir). Tiempos: presente (canto), pasado (canté, cantaba) y futuro (cantaré).
m|Tú ___ muy bien. (cantar)|cantas|cantes;canta;cantás|En castellano: tú cantas (con a).
m|Yo ___ tres hermanos. (tener)|tengo|teno;tiengo;tieno|Tener es irregular: yo tengo.
m|Ayer nosotros ___ un pastel. (hacer)|hicimos|hacimos;hizimos;hició|Hacer es irregular en pasado: hice, hiciste, hizo, hicimos (con c).
m|Mañana ___ . (llover)|lloverá|llovió;llueve;llovería|Mañana: futuro.
m|"Vivir" es de la conjugación...|tercera|primera;segunda;cuarta|Verbos en -ir: tercera.
m|"Comeremos" está en...|futuro|presente;pasado;condicional|Comeremos indica una acción que todavía no ha pasado: futuro.

## cas|5|voc|vocab5|Sinónimos, antónimos y familias
> Sinónimos: significan lo mismo (empezar, comenzar). Antónimos: lo contrario (subir, bajar). Familia de palabras: comparten la raíz (pan, panadero, panadería).
m|Contrario de "subir"|bajar|caer;saltar;parar|Son verbos. Subir y bajar son antónimos.
m|Sinónimo de "empezar"|comenzar|continuar;probar;preparar|Son verbos. Empezar y comenzar significan lo mismo.
m|Sinónimo de "veloz"|rápido|fuerte;largo;valiente|Son adjetivos. Veloz y rápido significan lo mismo.
m|¿Qué significa "madrugar"?|levantarse temprano|acostarse tarde;comer mucho temprano;dormir la siesta|Madrugar es levantarse muy temprano.
m|¿Cuál NO es de la familia de "pan"?|pantalón|panadero;panadería;panecillo|Pantalón empieza por pan- pero no tiene nada que ver con el pan.
m|Contrario de "generoso"|tacaño|tímido;serio;orgulloso|Son adjetivos. Generoso y tacaño son antónimos.

## cas|5|esc|trad5|Escribe en castellano
> Cuidado con las palabras que cambian mucho del valenciano al castellano.
w|finestra|ventana|
w|gos|perro|
w|ocell|pájaro|
w|dijous|jueves|
w|formatge|queso|
w|papallona|mariposa|
w|genoll|rodilla|
w|tisores|tijeras|
w|coixí|almohada|
w|granera|escoba|

## cas|5|lec|lec5|Lectura: La biblioteca de los martes
t|La biblioteca de los martes|Cada martes, Lucía acompaña a su abuelo a la biblioteca del barrio. Él lee el periódico mientras ella busca libros de aventuras. El último martes encontró un libro viejo con un mapa dibujado a mano en la última página. Junto al mapa había una nota: "Para quien sepa mirar". Lucía no sabe quién la escribió, pero ya ha decidido que el próximo martes seguirá la pista.
m|¿Con quién va Lucía a la biblioteca?|con su abuelo|con su madre;sola;con su hermano|
m|¿Qué encontró en el libro?|un mapa y una nota|una foto;dinero;una carta vieja|
m|¿Qué hará Lucía el próximo martes?|seguir la pista|devolver el libro;quedarse en casa;buscar otro libro|
m|¿Qué tipo de texto es?|narrativo|instructivo;poético;teatral|Cuenta una historia con personajes que pasa en un lugar y un tiempo: es un texto narrativo.

## cas|6|ort|diptongo|Diptongo, hiato y tilde
> Diptongo: dos vocales en la misma sílaba (cie-lo). Hiato: en sílabas distintas (po-e-ta). Si la vocal cerrada (i, u) es tónica y va junto a una abierta, hay hiato y lleva tilde: país, río, baúl.
m||país|pais;paìs;paíss|Pa-ís: hiato con i tónica.
m||río|rio;rió;ríó|Rí-o: hiato con i tónica.
m||baúl|baul;bául;baùl|Ba-úl: hiato con u tónica.
m|¿Cuántas sílabas tiene "ciudad"?|2|3;1;4|Ciu-dad.
m|"Poeta" tiene...|hiato|diptongo;triptongo;ninguno|Po-e-ta.
m|"Cuento" tiene...|diptongo|hiato;triptongo;ninguno|Cuen-to.

## cas|6|ort|diacritica|Tilde diacrítica
> él (pronombre) / el (artículo); tú / tu; mí / mi; sí / si; té (bebida) / te; más / mas; sé / se.
m|___ dijo que vendría.|Él|El;Ella;Le|Pronombre: con tilde.
m|¿Quieres un ___ con limón?|té|te;tens;tes|Bebida: con tilde.
m|Esto es para ___ .|mí|mi;me;mio|Pronombre: con tilde.
m|___ libro es azul.|Tu|Tú;Su;Tus|Posesivo: sin tilde.
m|Quiero ___ chocolate.|más|mas;mes;más de|Cantidad: con tilde.
m|No ___ dónde está.|sé|se;sabe;sabo|Verbo saber: con tilde.

## cas|6|gra|sujeto|Sujeto, predicado y pronombres
> Sujeto: quien realiza la acción; concuerda con el verbo. Predicado: lo que se dice del sujeto; su núcleo es el verbo. Pronombres personales: yo, tú, él, ella, nosotros, vosotros, ellos...
m|Sujeto de "Los niños juegan en el parque"|Los niños|juegan;en el parque;juegan en el parque|El sujeto es quien hace la acción y concuerda con el verbo: los niños juegan.
m|Sujeto de "Ayer llegó mi tía"|mi tía|Ayer;llegó;llegó mi tía|El sujeto puede ir detrás del verbo.
m|Núcleo del predicado de "Mi hermano canta muy bien"|canta|hermano;muy bien;mi hermano|El núcleo del predicado es el verbo: canta.
m|Pronombre para "Ana y yo" (lo dice una chica)|nosotras|ellas;vosotras;nosotros|Ana y yo, si quien habla es una chica: nosotras.
m|Mis amigos ___ al cine.|van|va;voy;vamos|Sujeto plural, verbo plural.

## cas|6|gra|compuestos|Tiempos compuestos y modos
> Compuestos: haber + participio (he comido, había comido). Modos: indicativo (hechos), subjuntivo (deseos: ojalá llueva) e imperativo (órdenes: ¡come!).
m|"Habíamos salido" es un tiempo...|compuesto|simple;imperativo;infinitivo|Lleva el auxiliar haber + participio: es un tiempo compuesto.
m|¿Qué modo es "¡Cierra la puerta!"?|imperativo|indicativo;subjuntivo;infinitivo|Da una orden: modo imperativo.
m|Ojalá ___ mañana. (venir, tú)|vengas|vienes;vendrás;vengues|Ojalá pide subjuntivo.
m|Participio de "escribir"|escrito|escribido;escribiendo;escribo|Escribir tiene un participio irregular: escrito.
m|Participio de "romper"|roto|rompido;rompiendo;rompió|Romper tiene un participio irregular: roto.
m|Si yo ___ alas, volaría. (tener)|tuviera|tendría;tengo;tenga|En las condicionales con «si» y condicional (volaría) va el pretérito imperfecto de subjuntivo: tuviera.

## cas|6|voc|homofonos|Homófonos y polisemia
> Homófonos: suenan igual pero se escriben distinto (ola/hola, vaca/baca, tubo/tuvo). Polisemia: una palabra con varios significados (banco).
m|Saltamos una ___ enorme en la playa.|ola|hola;hora;olla|Ola (del mar) sin h.
m|La ___ da leche.|vaca|baca;baya;vacca|Vaca (el animal) se escribe con v; baca es la del techo del coche.
m|El agua sale por el ___ .|tubo|tuvo;tuve;tuvió|Tuvo es del verbo tener.
m|Lo he ___ yo solo.|hecho|echo;echado;hechado|Hecho, del verbo hacer.
m|Mañana vamos a ___ en las elecciones.|votar|botar;volar;botear|Votar (dar el voto) con v.
m|¿En qué frase "banco" es para sentarse?|Me senté en un banco del parque.|Abrió una cuenta en el banco.;Vimos un banco de peces.;Hay un banco nuevo en mi calle.|El banco del parque es el asiento; los otros son el banco de dinero o un grupo de peces.

## cas|6|lec|lec6|Lectura: Los volcanes de Canarias
t|Los volcanes de Canarias|Las islas Canarias nacieron del fondo del océano gracias a erupciones volcánicas hace millones de años. Todavía hoy hay volcanes activos: en 2021, el volcán de La Palma estuvo en erupción casi tres meses y la lava llegó hasta el mar, creando nueva tierra. Los científicos vigilan los volcanes con aparatos que miden los temblores y los gases para avisar a la población a tiempo.
m|¿Cómo se formaron las islas Canarias?|por erupciones volcánicas|por un terremoto;por el hielo;por la lluvia y el viento|
m|¿Cuánto duró la erupción de La Palma de 2021?|casi tres meses|una semana;dos años;casi un año|
m|¿Para qué miden los científicos temblores y gases?|para avisar a la población|para hacer volcanes;para medir la lluvia;para buscar oro y minerales|
m|¿Qué tipo de texto es?|expositivo|narrativo;teatral;poético|Explica cómo es algo con datos (cómo se forman los volcanes): es un texto expositivo.

## cas|E1|gra|categorias|Categorías gramaticales
> Sustantivo, adjetivo, determinante, pronombre, verbo, adverbio (rápidamente, aquí), preposición (a, de, desde), conjunción (y, pero, porque) e interjección (¡ay!).
m|"Rápidamente" es...|adverbio|adjetivo;verbo;sustantivo|Termina en -mente y dice cómo se hace algo: es un adverbio.
m|"Pero" es...|conjunción|preposición;adverbio;pronombre|Pero une dos oraciones y expresa oposición: es una conjunción.
m|"Desde" es...|preposición|conjunción;adverbio;determinante|Desde es una preposición: une palabras (desde casa, desde ayer).
m|En "Ese coche es rojo", "ese" es...|determinante|pronombre;adjetivo;adverbio|Acompaña al sustantivo coche.
m|En "Quiero ese", "ese" es...|pronombre|determinante;adverbio;adjetivo|Va solo y sustituye al sustantivo.
m|"¡Ay!" es...|interjección|adverbio;conjunción;preposición|¡Ay! expresa un sentimiento de golpe: es una interjección.

## cas|E1|ort|interrog|Tilde en interrogativos y exclamativos
> Qué, quién, cuál, cómo, cuándo, dónde y cuánto llevan tilde en preguntas y exclamaciones, también indirectas (No sé dónde está). No la llevan como relativos o conjunciones (La casa donde vivo).
m|¿___ hora es?|Qué|Que;Cuál;Qúe|Qué interrogativo lleva tilde.
m|No sé ___ vendrá.|cuándo|cuando;cuánto;cuantó|Pregunta indirecta: con tilde.
m|La casa ___ vivo es grande.|donde|dónde;adonde;adónde|Relativo: sin tilde.
m|¡___ bonito!|Qué|Que;Cuán;Cuánto|Exclamación: con tilde.
m|Dime ___ te llamas.|cómo|como;cuál;cuándo|Pregunta indirecta: con tilde.
m|Lo haré ___ pueda.|cuando|cuándo;cuanto;cuánto|No es pregunta: sin tilde.

## cas|E1|voc|formacion|Formación de palabras
> Lexema (raíz) + morfemas. Prefijos delante (des-hacer, re-leer, in-capaz) y sufijos detrás (jardin-ero, pan-adería). Compuestas: dos palabras (saca-puntas).
m|Lexema de "panadería"|pan|-ería;panad;panadero|El lexema es la parte que lleva el significado: pan.
m|¿Cuál es compuesta?|sacapuntas|lapicero;cuaderno;cuadernillo|Saca + puntas.
m|Prefijo de "deshacer"|des-|de-;-er;hacer|Des- es un prefijo: deshacer = lo contrario de hacer.
m|"Releer" significa...|volver a leer|no leer;leer mucho;leer despacio|Re- significa repetición: releer = volver a leer.
m|Sufijo de profesión: "jardin___"|-ero|-ito;-oso;-ería|Jardinero.
m|El prefijo de "incapaz" significa...|negación|repetición;tamaño grande;lugar|In- significa negación: incapaz = no capaz.

## cas|E1|gra|verboE1|El verbo: persona, tiempo, modo y perífrasis
> Cada forma verbal indica persona, número, tiempo y modo. Perífrasis: dos verbos que funcionan como uno (voy a estudiar, tengo que salir).
m|"Cantábamos": persona y número|1.ª del plural|3.ª del plural;1.ª del singular;2.ª del plural|Cantábamos = nosotros: 1.ª persona del plural.
m|"Hayan comido" está en modo...|subjuntivo|indicativo;imperativo;infinitivo|Haya, hayas, hayan... es el modo subjuntivo.
m|"Voy a estudiar" es una...|perífrasis verbal|forma compuesta;oración compuesta;voz pasiva|Ir a + infinitivo es una perífrasis verbal: indica que algo va a pasar.
m|"Tengo que estudiar" expresa...|obligación|duda;pasado;posibilidad|Tener que + infinitivo expresa obligación.
m|Pretérito perfecto simple de "andar", yo|anduve|andé;andaba;andí|Andar es irregular en pasado: anduve.
m|Futuro de "poner", ellos|pondrán|ponerán;pondrían;pondán|Poner es irregular en futuro: pondré, pondrán.

## cas|E1|lec|figuras|Géneros y figuras literarias
> Géneros: narrativo, lírico y dramático. Figuras: metáfora (tus dientes son perlas), comparación o símil (fuerte como un roble), personificación (el viento susurraba) e hipérbole (me muero de hambre).
m|"Tus dientes son perlas" es...|metáfora|comparación;hipérbole;personificación|Identifica los dientes con perlas sin «como»: es una metáfora.
m|"Es fuerte como un roble" es...|comparación|metáfora;personificación;hipérbole|Usa «como» para comparar: es una comparación.
m|"El viento susurraba" es...|personificación|hipérbole;comparación;metáfora|El viento hace algo de personas (susurrar): personificación.
m|"Me muero de hambre" es...|hipérbole|metáfora;personificación;comparación|Exagera mucho: es una hipérbole.
m|La fábula y el cuento pertenecen al género...|narrativo|lírico;dramático;didáctico|La fábula y el cuento cuentan una historia: género narrativo.
m|Una obra en diálogos para representarse es del género...|dramático|lírico;narrativo;didáctico|Las obras en diálogo para representar son del género dramático (teatro).

## cas|E1|lec|lecE1|Lectura: El plástico que no se ve
t|El plástico que no se ve|Cuando una botella de plástico llega al mar, no desaparece: el sol y las olas la rompen poco a poco en trozos diminutos llamados microplásticos. Estos fragmentos son tan pequeños que los peces los confunden con comida. Así, el plástico entra en la cadena alimentaria y puede acabar en nuestro plato. Reducir el uso de plásticos de un solo uso es una de las formas más sencillas de frenar este problema.
m|¿Qué son los microplásticos?|trozos diminutos de plástico|peces muy pequeños;algas del fondo;bolsas de plástico enteras|
m|¿Por qué los comen los peces?|los confunden con comida|les gustan sus colores;están en el fondo del mar;los buscan para jugar|
m|¿Qué propone el texto?|reducir los plásticos de un solo uso|no comer pescado nunca más;limpiar las playas con máquinas;prohibir todos los plásticos|
m|¿Qué significa "diminutos"?|muy pequeños|muy brillantes;muy duros;muy oscuros|

## cas|E2|gra|complementos|Complementos del verbo
> CD: recibe la acción (Compré flores); se sustituye por lo, la, los, las. CI: recibe el beneficio (a mi madre); se sustituye por le, les. Atributo: con ser, estar, parecer. CC: lugar, tiempo, modo...
m|En "Compré flores a mi madre", "flores" es...|CD|CI;CC;sujeto|«Flores» es lo que compré: complemento directo.
m|En "Compré flores a mi madre", "a mi madre" es...|CI|CD;atributo;CC|«A mi madre» es quien recibe las flores: complemento indirecto.
m|En "Pedro está cansado", "cansado" es...|atributo|CD;CC;sujeto|Va con estar y dice cómo está el sujeto: atributo.
m|En "Llegó por la mañana", "por la mañana" es...|CC de tiempo|CC de lugar;CD;CI|Dice cuándo llegó: complemento circunstancial de tiempo.
m|Sustituye el CD "la carta": ___ escribí.|La|Le;Lo;Les|CD femenino: la.
m|Sustituye el CI "a Juan": ___ di un regalo.|Le|Lo;La;Les|CI: le.

## cas|E2|gra|oraciones|Oración simple y compuesta
> Simple: un verbo conjugado. Compuesta: dos o más. Coordinadas: copulativas (y, ni), disyuntivas (o) y adversativas (pero, sino).
m|¿Cuál es compuesta?|Llegué tarde y perdí el tren.|Mi abuelo vive en Alcoi.;Mañana hará frío.;Mis abuelos y yo vamos al cine.|Tiene dos verbos conjugados (llegué, perdí) unidos por «y»: es compuesta.
m|"Estudia o suspenderás" es coordinada...|disyuntiva|copulativa;adversativa;explicativa|«O» presenta opciones: coordinada disyuntiva.
m|"Quería ir, pero llovía" es coordinada...|adversativa|copulativa;disyuntiva;explicativa|«Pero» indica oposición: coordinada adversativa.
m|"Ni come ni deja comer" es coordinada...|copulativa|disyuntiva;adversativa;explicativa|«Ni... ni» suma dos negaciones: coordinada copulativa.
m|"¡Qué frío hace!" es una oración...|exclamativa|interrogativa;enunciativa;imperativa|Expresa una emoción y lleva signos de exclamación: exclamativa.

## cas|E2|lec|metrica|Métrica y rima
> Arte menor: hasta 8 sílabas; arte mayor: 9 o más. Si el verso acaba en aguda se suma una sílaba; en esdrújula se resta una. Rima consonante: coinciden vocales y consonantes desde la última vocal tónica (canción, corazón); asonante: solo las vocales (casa, llama).
m|Los versos de 9 o más sílabas son...|de arte mayor|de arte menor;libres;de arte menor libre|Los versos de 9 o más sílabas son de arte mayor; los de 8 o menos, de arte menor.
m|"Canción" y "corazón" riman en...|consonante|asonante;no riman;libre|Coinciden vocales y consonantes desde la tónica (-ón): rima consonante.
m|"Casa" y "llama" riman en...|asonante|consonante;no riman;libre|Solo coinciden las vocales: a-a.
m|Si el verso acaba en palabra aguda...|se suma una sílaba|se resta una sílaba;no cambia;se suman dos sílabas|Si acaba en aguda, se suma una sílaba al contar.
m|Si acaba en esdrújula...|se resta una sílaba|se suma una sílaba;no cambia;se restan dos sílabas|Si acaba en esdrújula, se resta una sílaba.
m|Un soneto tiene...|14 versos|8 versos;10 versos;12 versos|El soneto tiene 14 versos: dos cuartetos y dos tercetos.

## cas|E2|lec|lecE2|Lectura: ¿Deberes sí o no?
t|¿Deberes sí o no?|Cada año se repite el debate: ¿deben los alumnos hacer deberes en casa? Quienes los defienden dicen que ayudan a crear hábitos de estudio y a repasar lo aprendido. Sus críticos responden que quitan tiempo para jugar, leer o descansar, y que no todos los alumnos tienen a alguien que los ayude en casa. Quizá la solución no esté en eliminarlos, sino en que sean pocos, breves y útiles.
m|¿Qué tipo de texto es?|argumentativo|narrativo;descriptivo;expositivo|Defiende una opinión con argumentos: texto argumentativo.
m|¿Qué argumento usan quienes los defienden?|crean hábitos de estudio|quitan tiempo para jugar;son divertidos de hacer;ayudan a los padres|
m|¿Qué propone el autor al final?|deberes pocos, breves y útiles|eliminar todos los deberes;poner más deberes cada día;hacer los deberes en clase|
m|En el texto, "sus críticos" son...|las personas que están en contra|los profesores del colegio;los padres de los alumnos;los alumnos que los hacen|

## eng|5|gra|presents|Present simple vs present continuous
> Present simple per a hàbits: I play football on Mondays (amb he, she, it afegim -s: he plays). Present continuous per al que passa ara: am, is, are + -ing (I'm playing now).
m|He ___ football every day.|plays|play;playing;plaies|Present simple amb he: afegim -s.
m|Look! The baby ___ .|is sleeping|sleeps;sleep;is sleep|"Look!" vol dir ara: present continuous.
m|I ___ like spiders.|don't|doesn't;not;am not|Amb I: don't.
m|___ she live in Valencia?|Does|Do;Is;Are|Pregunta amb she: does.
m|They ___ TV right now.|are watching|watch;is watching;watching|"Right now": present continuous.
o|Order the sentence|My brother doesn't eat fish|
o|Order the sentence|We are playing in the park|

## eng|5|gra|thereis|There is / there are, some / any
> There is + singular, there are + plural. Some en frases afirmatives; any en negatives i preguntes.
m|There ___ two dogs in the garden.|are|is;be;am|Plural: there are.
m|There ___ a book on the table.|is|are;am;be|Singular: there is.
m|Are there ___ apples?|any|some;a;an|Pregunta: any.
m|There are ___ biscuits in the box.|some|any;a;an|Afirmativa: some.
m|There isn't ___ milk.|any|some;a;a lot|Negativa: any.

## eng|5|gra|canhave|Can and have got
> Can (saber, poder) no canvia mai: I can, she can. Have got: I have got, she has got (I've got, she's got).
m|She ___ swim very well.|can|cans;can to;is can|Can no porta -s ni to.
m|___ you ride a bike?|Can|Do can;Are;Does|Les preguntes amb can posen can davant: Can you...?
m|I ___ got two brothers.|have|has;am;is|Amb I: have got.
m|My cat ___ got green eyes.|has|have;is;does|Amb it: has got.
m|Have you got a pet? No, I ___ .|haven't|don't;hasn't;isn't|Resposta curta amb have got: No, I haven't.

## eng|5|voc|vocab5|Vocabulary: daily life
> Paraules del dia a dia: menjars, casa, roba, temps i rutines.
m|"esmorzar" en anglés|breakfast|lunch;dinner;snack|Esmorzar = breakfast. Lunch és el dinar i dinner el sopar.
m|"dormitori" en anglés|bedroom|bathroom;kitchen;living room|Dormitori = bedroom (bed = llit).
m|"samarreta" en anglés|T-shirt|trousers;shoes;jumper|Samarreta = T-shirt.
m|"núvol" en anglés|cloud|rain;sun;wind|Núvol = cloud.
m|"rentar-se les dents" en anglés|brush your teeth|wash your face;comb your hair;wash your hands|Rentar-se les dents = brush your teeth.
m|"dimecres" en anglés|Wednesday|Thursday;Tuesday;Monday|Dimecres = Wednesday (es pronuncia «uénsdei»).
m|"cama" en anglés|leg|arm;foot;hand|Cama = leg.

## eng|5|ort|spell5|Spelling
> Moltes paraules en anglés no s'escriuen com sonen. Escolta-les i fixa't en les lletres que no sonen.
m||friend|freind;frend;frient|Friend s'escriu amb ie: f-r-i-e-n-d.
m||because|becouse;becuase;becose|Because: b-e-c-a-u-s-e.
m||school|scool;shool;schol|School s'escriu amb sch: s-c-h-o-o-l.
m||beautiful|beatiful;beutiful;beautifull|Beautiful: b-e-a-u-t-i-f-u-l, amb una sola l al final.
m||yellow|yelow;yellou;yelloe|Yellow porta doble l i acaba en -ow.
m||teacher|ticher;teatcher;teacer|Teacher: t-e-a-c-h-e-r (teach + -er).

## eng|5|esc|write5|Write in English
> Escriu la paraula en anglés. Recorda: els dies de la setmana van en majúscula.
w|gat|cat|
w|cavall|horse|
w|llet|milk|
w|ou|egg|
w|dotze|twelve|
w|divendres|Friday|
w|finestra|window|
w|maduixa|strawberry|
w|granota|frog|

## eng|5|lec|lec5|Reading: My day
t|My day|Hi! I'm Tom and I'm eleven. I get up at half past seven every day. I have breakfast with my sister: we usually have cereal and orange juice. I go to school by bike. My favourite subject is science because we do experiments. After school, I play basketball on Tuesdays and Thursdays. Today is Saturday, so I'm not at school: I'm helping my dad in the garden!
m|How old is Tom?|eleven|seven;twelve;ten|
m|How does he go to school?|by bike|by bus;on foot;by car|
m|Why does he like science?|because they do experiments|because it is very easy;because his sister likes it;because the teacher is funny|
m|What is Tom doing today?|helping his dad in the garden|playing basketball with friends;going to school by bike;watching TV with his sister|

## eng|6|gra|pastsimple|Past simple
> Verbs regulars: -ed (played). Irregulars: go → went, have → had, see → saw, eat → ate, buy → bought. Negatives i preguntes amb did / didn't + infinitiu.
m|Yesterday I ___ to the park.|went|go;goed;goes|Go és irregular: went.
m|We ___ pizza last night.|ate|eated;eat;eaten|Eat és irregular: ate.
m|She ___ her homework yesterday.|did|done;does;do|Did és el passat de do.
m|___ you see the film?|Did|Do;Were;Does|Les preguntes en past simple es fan amb did.
m|I didn't ___ the bus.|catch|caught;catched;catches|Després de didn't: infinitiu.
m|They ___ football on Saturday.|played|plaied;play;plaid|Play acaba en vocal + y: només afegim -ed (played).
m|Past of "be" with "they"|were|was;been;be|El passat de be és was (I, he, she, it) i were (you, we, they).
w|Past of "buy"|bought|Buy → bought.
w|Past of "see"|saw|See → saw.

## eng|6|gra|goingto|Going to (plans)
> Per a plans i coses que veiem que passaran: am, is, are + going to + verb (I'm going to visit my grandma).
m|I ___ visit my grandma tomorrow.|am going to|going to;go to;will going to|Going to: subjecte + am/is/are + going to + verb. Amb I: am going to.
m|Look at those clouds! It ___ rain.|is going to|are going to;going;goes to|It + is going to. Els núvols indiquen que plourà.
m|What ___ you going to do?|are|is;do;does|Amb you: are you going to...?
m|She ___ going to study. (negativa)|isn't|aren't;don't;doesn't|She + is not = isn't going to.

## eng|6|gra|comparatives|Comparatives and superlatives
> Adjectius curts: -er / the -est (tall, taller, the tallest). Llargs: more / the most (more beautiful). Irregulars: good, better, the best; bad, worse, the worst.
m|My sister is ___ than me.|taller|more tall;tallest;the tallest|Comparem dues persones (than): comparatiu taller.
m|This is the ___ film ever!|best|goodest;better;most good|Good, better, the best.
m|An elephant is ___ than a mouse.|bigger|biger;more big;the biggest|Big doblega la g: bigger.
m|Maths is ___ than art.|more difficult|difficulter;most difficult;the most difficult|Adjectiu llarg: more.
m|It's the ___ day of the year.|hottest|hotest;most hot;hoter|Hot doblega la t: the hottest.

## eng|6|gra|muchmany|Much, many, a lot of
> Many amb coses que es compten (apples). Much amb coses que no es compten (water, time). A lot of amb totes dues.
m|How ___ apples are there?|many|much;lot;a lot|Apples es compten: many.
m|How ___ water do you drink?|much|many;lots;a lot|Water no es compta: much.
m|There isn't ___ time.|much|many;a;lots|Time no es compta: en negativa, much.
m|I have ___ friends.|a lot of|much;a lot;many of|A lot of va amb coses comptables i no comptables.

## eng|6|lec|lec6|Reading: A letter from camp
t|A letter from camp|Dear Mum and Dad, Camp is amazing! On Monday we went canoeing on the lake and I fell into the water, but it wasn't cold. Yesterday we walked to the top of a mountain and saw two eagles. The food is OK, but I miss your paella. Tomorrow we are going to make a fire and sing songs. See you on Sunday! Love, Leo.
m|What happened on Monday?|He fell into the lake.|He saw two eagles.;He made a fire.;He lost his torch.|
m|What did they see from the mountain?|two eagles|two bears;a lake;a big waterfall|
m|What is he going to do tomorrow?|make a fire and sing|go canoeing on the lake;go home with his parents;climb the mountain again|
m|What does he miss?|his parents' paella|his bed;his friends;his dog|

## eng|E1|gra|presentsE1|Present simple, continuous and adverbs of frequency
> Els adverbis de freqüència (always, usually, sometimes, never) van davant del verb principal però darrere de "be": I always walk / She is never late. Verbs com love, know, want no solen anar en continuous.
m|Choose the correct sentence|She always walks to school.|She walks always to school.;Always she walk to school.;She walk always to school.|Els adverbis de freqüència van davant del verb principal: She always walks.
m|Choose the correct sentence|He is never late.|He never is late.;Never he is late.;He is late never.|Amb el verb be, l'adverbi va darrere: He is never late.
m|What ___ you doing at the moment?|are|do;is;does|Present continuous: are + -ing.
m|I ___ this song.|love|am loving;loving;loves|Love no va en continuous.
m|Water ___ at 100 °C.|boils|is boiling;boil;boiling|Fets generals: present simple.
o|Order the question|How often do you go swimming|

## eng|E1|gra|pastE1|Past simple and there was / were
> There was + singular, there were + plural. Negatives: didn't + infinitiu (I didn't study).
m|There ___ a lot of people at the concert.|were|was;are;be|A lot of people és plural: there were.
m|There ___ a cat in the garden yesterday.|was|were;is;are|Singular en passat: there was.
m|Where ___ you go on holiday?|did|were;do;was|Preguntes en past simple amb did.
m|We ___ at home last night.|were|was;did;are|We + were (passat de be).
m|He ___ for the test. (not / study)|didn't study|didn't studied;not studied;don't study|Negativa en passat: didn't + infinitiu (study).
w|Past of "think"|thought|Think → thought.
w|Past of "write"|wrote|Write → wrote.

## eng|E1|gra|pronouns|Object pronouns and possessives
> Object: me, you, him, her, it, us, them. Possessius davant del nom: my, your, his, her, its, our, their. Sense nom: mine, yours, his, hers, ours, theirs.
m|This is Anna's bag. It's ___ .|hers|her;she;hers'|Possessiu sense nom darrere: hers (el d'ella).
m|Can you help ___ ? (a nosaltres)|us|we;our;ours|Pronom objecte de nosaltres: us.
m|I like ___ new haircut. (de tu)|your|yours;you;you're|Davant del nom, adjectiu possessiu: your.
m|That book is ___ . (meu)|mine|my;me;I|Sense nom darrere: mine (el meu).
m|The dog wagged ___ tail.|its|it's;his;her|It's vol dir "it is".

## eng|E1|voc|vocabE1|Vocabulary: jobs, feelings and adjectives
> Compte: bored (com et sents) / boring (com és una cosa). Igual: tired / tiring, excited / exciting.
m|"veterinari" en anglés|vet|waiter;firefighter;vetter|Veterinari = vet (veterinarian).
m|"avorrit" (com em sent)|bored|boring;tired;bore|Com em sent: bored (-ed). La cosa és boring (-ing).
m|The film was so ___ that I fell asleep.|boring|bored;excited;bore|La pel·lícula és avorrida: boring.
m|"orgullós" en anglés|proud|shy;angry;pride|Orgullós = proud.
m|"tímid" en anglés|shy|lazy;rude;quiet|Tímid = shy.
m|"cambrer" en anglés|waiter|chef;farmer;cook|Cambrer = waiter (cambrera, waitress).
m|Contrari de "noisy"|quiet|loud;busy;dirty|Noisy = sorollós; el contrari és quiet.

## eng|E1|lec|lecE1|Reading: Ada's garden
t|Ada's garden|Ada lives in a big city with very few trees. Last spring, she noticed that the roof of her school was empty and grey. She wrote a letter to the head teacher with a plan: students could grow vegetables there. At first, some teachers said it was impossible, but Ada collected 300 signatures. Now the roof is a green garden, and the school canteen uses the tomatoes and lettuces that the students grow.
m|What was the problem?|The school roof was empty and grey.|The school had no canteen.;Ada didn't like vegetables.;There was no money for books.|
m|What did Ada do first?|She wrote a letter to the head teacher.|She planted tomatoes and lettuce.;She bought a small garden.;She asked her parents for help.|
m|How did she convince the teachers?|She collected 300 signatures.|She cried.;She paid them.;She wrote a poem about the roof.|
m|Who uses the vegetables now?|the school canteen|a supermarket in the town;Ada's family at home;the teachers' lunches|

## eng|E2|gra|pastcont|Past simple vs past continuous
> Past continuous (was, were + -ing) per a una acció en marxa; past simple per a l'acció curta que la interromp: I was reading when the phone rang.
m|I ___ TV when the lights went out.|was watching|watched;were watching;watch|Acció llarga interrompuda: past continuous (was watching).
m|They ___ football when it started to rain.|were playing|was playing;played;play|Acció llarga en curs: were playing.
m|While she was cooking, the phone ___ .|rang|was ringing;ring;rings|Acció curta que interromp: past simple (rang).
m|What ___ you doing at 8 pm yesterday?|were|was;did;are|Amb you: were you doing...?

## eng|E2|gra|presperf|Present perfect
> Have, has + participi. Experiències (ever, never), accions recents (just, already, yet). For + temps que dura (for five years); since + moment d'inici (since 2020). Amb yesterday, last week... s'usa past simple.
m|Have you ___ been to London?|ever|never;yet;already|Have you ever...? pregunta si alguna vegada.
m|I've lived here ___ 2020.|since|for;from;during|Since + moment d'inici.
m|She has worked here ___ five years.|for|since;during;ago|For + durada.
m|I ___ my homework yet.|haven't finished|didn't finish;haven't finish;haven't finishing|Present perfect negatiu: haven't + participi.
m|He has just ___ .|arrived|arrive;arriving;arrives|Has just + participi: arrived.
m|Yesterday I ___ my grandmother.|visited|have visited;has visited;visit|Yesterday: past simple.

## eng|E2|gra|future|Will, going to and the first conditional
> Will per a prediccions i opinions (I think it will rain). Going to per a plans ja decidits. Primer condicional: if + present, will + verb (If it rains, we will stay at home).
m|If it rains, we ___ at home.|will stay|stay;would stay;stays|Primer condicional: if + present, will + verb.
m|If you study, you ___ pass.|will|would;are;did|Primer condicional: will + verb.
m|I think robots ___ do our homework one day.|will|are going;going to;is going|Opinió o predicció: will.
m|I've bought the tickets: we ___ see the match on Sunday.|are going to|will;go to;goes to|Pla ja decidit: going to.
m|If she ___ late, she'll miss the bus.|is|will be;was;would be|Després de "if": present.

## eng|E2|gra|modals|Modals: must, should, have to
> Must: obligació forta o norma. Mustn't: prohibició. Should: consell. Have to: obligació; don't have to: no cal.
m|You ___ wear a helmet on a bike. It's the law.|must|should;can;could|És la llei: obligació forta, must.
m|You look tired. You ___ go to bed.|should|mustn't;can't;must to|Consell: should.
m|You ___ run in the corridor. It's forbidden.|mustn't|don't have to;shouldn't to;can|Prohibició: mustn't.
m|Tomorrow is Sunday, so I ___ get up early.|don't have to|mustn't;haven't;don't must|No cal: don't have to.
m|She ___ to wear a uniform at school.|has|have;must;should|She + has to: és una obligació.

## eng|E2|gra|relatives|Relative pronouns
> Who (persones), which (coses), that (persones o coses), where (llocs), whose (de qui).
m|That's the boy ___ won the race.|who|which;where;whose|Per a persones: who.
m|This is the house ___ I was born.|where|which;who;whom|Per a llocs: where.
m|The phone ___ I bought is broken.|that|who;where;whose|Per a coses: that (o which).
m|I have a friend ___ mother is a pilot.|whose|who;which;whom|Whose indica possessió: la mare del meu amic.

## eng|E2|lec|lecE2|Reading: Screens before bed
t|Screens before bed|Many teenagers use their phones just before going to sleep. Scientists have found that the blue light from screens tells the brain that it is still daytime, so it produces less melatonin, the hormone that helps us sleep. As a result, people who use screens at night often fall asleep later and feel more tired the next day. Experts recommend switching off devices at least an hour before bed.
m|What does blue light tell the brain?|that it is still daytime|that it is time to sleep;that it is very cold;that it is a holiday|
m|What is melatonin?|a hormone that helps us sleep|a type of screen light;a kind of phone game;an exercise for the eyes|
m|What happens to people who use screens at night?|They fall asleep later.|They sleep more.;They wake up earlier.;They don't sleep at all.|
m|What do experts recommend?|switching off devices an hour before bed|using screens with less light;sleeping with the phone off;reading on a tablet in bed|
`;
