# Base d’ortogra.fi

## Controls compartits

- Quan dos projectes ofereixen la mateixa funció, fes servir el mateix component i els estils de la base. Hi queden definits la tipografia, les dimensions, els espaiats i els estats del control.
- Defineix també a la base com funciona el control. En un ajust numèric, això inclou el tipus de control, la unitat, el valor per defecte, el mínim, el màxim, el pas, el valor que es mostra i el comportament en restablir-lo. Quan s’acordin, els projectes nous i les integracions els han de prendre de la base.
- Cada projecte decideix quins controls propis necessita i en quin ordre els ofereix. Si una activitat requereix valors diferents per a un control compartit, documenta el motiu i aplica la variant a través del mateix component.
- Munta `mountTooltips()` un cop per pàgina. Les etiquetes accessibles i les descripcions també alimenten l’ajuda visual. Fes servir `data-of-tooltip` per donar un text específic i `data-of-tooltip-trigger` per als botons dedicats a obrir una ajuda. La base fixa el retard, el tema, la col·locació i l’animació.

## Galeria i preferències

- La capçalera, el peu, la galeria i el maquetador comparteixen el límit d’amplada de `shell.css`. Mantén els marges laterals de la capçalera i del peu quan canvia la vista o apareix una barra de desplaçament.
- Mantén l’amplada mínima del pilot de Trama, `--of-card-min: 224px`, com a mida comuna de les targetes de catàleg. En pantalles més estretes la targeta pot ocupar tota l’amplada disponible. El contingut de cada projecte determina l’alçada.
- Desa el tema i l’idioma de la interfície per projecte. Recupera una tria desada vàlida abans de deduir cap valor inicial. A la primera visita, desa el tema clar o fosc del sistema i el primer idioma del navegador que l’eina admeti. Fes servir el català si no hi ha cap coincidència.
- Mantén el valor desat fins que l’usuari el canviï manualment. L’idioma dels materials es gestiona per separat. Quan migres una aplicació a la base, conserva les claus de preferències que ja fa servir.

## Maquetació i impressió

- Col·loca el format del full al lateral esquerre del maquetador amb l’amplada del filtre del catàleg. La vista prèvia ocupa el centre i els controls específics tenen espai propi.
- Fes servir `printFields` per mantenir l’ordre de la tipografia, el cos de lletra, l’interlineat i l’espaiat. A sota, agrupa els marges en l’ordre superior, dret, inferior i esquerre.
- Tota sortida A4 nova pren els marges de `print-controls.js`. Fes servir 15 mm per costat i un lliscador de 8 a 32 mm en passos d’1 mm. Un únic lliscador és vàlid quan el document aplica el mateix marge a tot el contorn. «Restableix els marges» torna els marges del material actiu a 15 mm i conserva la resta d’ajustos. El selector comparteix component i estils. La tria inicial i les tipografies disponibles són del projecte.
- Mantén el format i les claus dels ajustos desats. En afegir un control, aplica als maquetats antics el valor que ja feia servir el projecte. La vista prèvia i el document imprès comparteixen els valors de cada fitxa.
- Recupera els marges vàlids desats fora del rang actual. Aplica el rang compartit en editar el marge o restablir-lo. Conserva els valors implícits i l’esquema dels codis i plantilles històrics. Consulta [el criteri i l’inventari d’A4](A4.md).
- Situa el selector «Fitxa / Solucionari» a la capçalera de la vista prèvia, amb la bandera a la dreta dels controls. El zoom queda a la cantonada inferior dreta del visor. Situa l’acció d’imprimir al peu del lateral de format en escriptori i sota el visor en pantalles estretes.
- Posa la fletxa de retorn just abans del títol del material. Fes servir `previewBack` per compartir la icona i l’etiqueta emergent, visible en passar-hi el ratolí o en arribar-hi amb el teclat. L’etiqueta indica la destinació.
- Connecta la bandera al formulari de notificació del material obert. Si el visor mostra el solucionari, preselecciona la categoria corresponent. Mantén els avisos específics al costat de la pregunta o del reproductor, si escau.

## Àudio

- Al maquetador, situa Àudio al lateral dret. En pantalles estretes, dona-hi accés amb un control «Àudio» abans del visor.
- Ordena les accions de compartir, la seqüència de l’activitat, la velocitat de la locució, les opcions pròpies i la preescolta. Mostra cadascun dels grups quan l’activitat el necessita.
- Fes servir `mountAudioRate` per a la velocitat. Cada eina hi passa els valors que admet i els aplica al seu reproductor. Els temps d’espera s’expressen en segons reals o amb els perfils d’escriptura del dictat. La velocitat preserva el to de la veu i s’aplica al clip. En integrar el selector, conserva les velocitats vàlides dels enllaços i els ajustos desats.

## Mostres a /proves/

- Enllaça cada targeta amb el seu material fictici dins del pilot. Conserva el material i els ajustos pertinents en els enllaços entre la fitxa, el maquetador i l’escolta.
- Fes que les accions del recorregut es puguin provar dins de la mostra. Els avisos del pilot es confirmen localment.

## Preparació de versions

- Classifica l’impacte abans de triar el número. **Pedaç** per a correccions compatibles, ajustos visuals acotats o tandes ordinàries de materials. **Menor** per a una funció compatible nova o un canvi rellevant del flux d’ús. **Major** per a una incompatibilitat amb el contracte públic i per declarar la primera versió estable `1.0.0`. Documenta el motiu i la migració pertinent. En una sèrie `0.x` encara inestable, registra la incompatibilitat i puja la menor si encara s’està definint el contracte.
- Parteix de l’última versió publicada del component o de l’eina. Cada número té tres enters independents. Un canvi menor després de `1.9` és `1.10.0`. Un pedaç després de `1.9.9` és `1.9.10`. Les dues xifres històriques compten com si tinguessin un pedaç zero a l’hora de calcular la següent versió.
- Agrupa el treball a **Pendent de publicar** i aplica l’increment de més impacte del lot. En preparar una publicació, deixa constància en una frase del tipus de canvi i del motiu. Les dates del changelog són dates de publicació. Les versions de la base, de cada eina i dels seus formats tenen cicles independents.
- A la base, sincronitza `package.json`, `release.json`, `CHANGELOG.md` i l’etiqueta `vMAJOR.MENOR.PEDAÇ`. `node --test release-version.test.mjs` comprova les regles i `node sync.mjs` i `node preview.mjs` validen l’increment registrat abans de preparar els fitxers. A les eines, sincronitza el número visible i l’historial amb la publicació corresponent.
- Les entrades noves de l’historial s’ordenen per data descendent. Agrupa-les en **Compatibilitat**, **Novetats**, **Millores**, **Correccions** i **Materials**, amb només les categories que tenen contingut. Conserva les notes històriques i enllaça sempre al `CHANGELOG.md` complet.
