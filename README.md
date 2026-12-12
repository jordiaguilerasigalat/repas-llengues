# Repàs de llengües

Web per a repassar valencià, castellà i anglès (5è i 6è de primària, 1r i 2n d'ESO): sessió diària amb repetició espaiada, temes amb regla breu, lectures, exercicis d'escriure i ordenar, listening amb la veu del navegador i mode errades. Perfils separats per a cada germà, amb nivell Plus del curs següent.

Obri-ho ací: https://jordiaguilerasigalat.github.io/repas-llengues/

- `index.html`: l'aplicació.
- `data.js`: el banc d'exercicis (format explicat al principi del fitxer). Afig exercicis al final de cada tema perquè no es perda el progrés guardat.
- El progrés es guarda en el navegador de cada dispositiu.
- Quan canvies fitxers, actualitza la versió `V` de `sw.js` perquè les apps instal·lades es renoven.

## Fitxes per imprimir
`fitxes.html` genera 50 fitxes per alumne i llengua (ordenades per unitats) amb solucionari, a partir de `fitxes-data.js`. Els temes marcats amb `web` també apareixen a la web en el grup "Unitats". A `fitxes/` hi ha els PDF ja fets.

`examen.html` fa exàmens per imprimir de 10 punts (2 preguntes de 0,5, 6 d'1 punt amb apartats a-d, comprensió lectora i expressió escrita d'1,5), d'un tema (`u=id`) o mesclant temes (`t=id:n,id:n`, total 10), amb models A-D (`m`), llavor (`s`) i solucions sense, dins o a part (`sol=0|1|2`). Usa el mateix banc que les fitxes.

## Cada llengua en el seu idioma
La web està escrita en valencià. `i18n.js` canvia la interfície al castellà o a l'anglés segons la secció, i `i18n-eng.js` passa a l'anglés la teoria, les regles i les explicacions d'anglés. En anglés, el botó «En valencià» ho mostra tot en valencià (també els enunciats). Quan afiges contingut d'anglés, `node proves/falten-traduccions.js` (amb `python3 -m http.server 8765`) diu què falta traduir.
