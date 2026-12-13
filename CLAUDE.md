# Savona Rugby · Stagione 26/27 — istruzioni per Claude

Sito per Nen (Savona Rugby). Mostra calendario, risultati, classifica e video della **Serie B maschile 2026/27, girone 1**, più le stagioni passate di Savona. Rispondi sempre in **italiano**.

## Struttura
Tutto sta nel ramo `main`, che è anche il sito su GitHub Pages: stevegiobs.github.io/stagione-26-27. Non ci sono build.

| File | Cos'è |
|---|---|
| `dati/2026-27.js` | **unico file dei dati 2026/27**, letto da tutte e due le pagine: `const D26={T,G,VIDEO,RIS,CL_DOPO,CL,CART_FINO,CART,PUNTI_ORA,PUNTI,FORM}` |
| `index.html` | **sito pubblico**: solo la 2026/27, senza statistiche |
| `prova.html` | **versione di prova**, non pubblicata: stagioni passate, statistiche, cartellini e funzioni in test |
| `tools/fir-pdf.js` | estrattore di testo dai PDF FIR (vedi Fonti FIR) |

- Il vecchio ramo `prova` su GitHub è fermo all'8/12/2026 e non si usa più: non scriverci.
- Le **nuove funzioni** si fanno solo in `prova.html`. Quando Nen scrive **"pubblica"**, `prova.html` prende il posto di `index.html`.
- **Dati della 26/27**: video, risultati, classifica, distinte, cartellini e marcatori si modificano **solo** in `dati/2026-27.js`, con un commit solo.
- **Modifiche grafiche** chieste da Nen: si fanno in tutte e due le pagine.
- `prova.html` non è collegata da nessuna parte, ma è raggiungibile a stevegiobs.github.io/stagione-26-27/prova.html per chi conosce l'indirizzo.
- **Anteprima privata su Claude**: è l'artifact con slug `3c92025b-d963-419b-ab0c-aa22db3ac078`. Si ripubblica con `publish_files`, mode `patch`, con questi due file:
  - `index.html` ← `prova.html`
  - `dati/2026-27.js` ← `dati/2026-27.js`
- Routing con l'hash: `#classifica` (default), `#partite`, `#gN`, `#squadra-xxx`, `#statistiche`.
- **Come modificare**: piccole sostituzioni di testo, mai riscrivere un file intero. Dopo ogni modifica lancia `node --check dati/2026-27.js` e controlla gli `<script>` delle pagine.
- **Push**: `git -c push.negotiate=true push origin main`. Ogni commit finisce con la riga `Co-Authored-By: Claude …`.

### Dati della 2026/27 (`dati/2026-27.js`)
- **G**: `[data andata, ora, data ritorno, ora ritorno, [[casa,ospite],…]]`. Le giornate 1–9 sono l'andata, le 10–18 il ritorno, con casa e ospite invertiti.
- **RIS**: `"CASA-OSPITE":[punti casa, punti ospite, nota?]`. Rinviate o annullate: `[null,null,"nota"]`.
- **CL**: `[[sigla, punti ufficiali FIR bonus compresi, mete],…]` in ordine di classifica, con `CL_DOPO` = giornata a cui si riferisce. G/V/N/P/PF/PS li calcola la pagina da RIS.
- **FORM**: `{t:[15 titolari], p:[panchina]}`. Contano come presenza tutti quelli in distinta tranne i panchinari non entrati; l'ultima riga della distinta è la panchina.
  - `ne:[…]` (facoltativo) = giocatori in panchina che Nen dice non entrati in campo: **non contano come presenza** (deciso il 13/12/2026; per le partite precedenti Nen manderà lui le correzioni).
  - Un cartellino che Nen segnala prima del comunicato si mette subito in CART; il controllo del giovedì lo verifica senza aggiungerlo due volte.
- **CART**: `{"Nome Cognome":{g,r,nota}}`, con `CART_FINO` = giornata coperta.
  - Doppio giallo nella stessa partita = `{g:2}`, cioè 1 giallo + 1 rosso.
  - Escludi i dirigenti.
  - Non contare due volte il giallo ripetuto nella squalifica per somma di gialli.
- **PUNTI**: `{m,t,p}`, cioè mete, trasformazioni, punizioni; con `PUNTI_ORA`.
- `index.html` usa `T,G,VIDEO,RIS,CL_DOPO,CL` di `D26`. `prova.html` li rinomina in `T_A,G_A,VIDEO_A,RIS_A…` e li mette nell'oggetto stagione `S26`.

### Stagioni passate (solo `prova.html`)
- Gli oggetti stagione sono `S25` (25/26, Serie C Liguria), `S2425`, `S2324`, `S2223` (Serie B girone 1) e `S2122` (Serie C a fasi + play-off).
- Sono registrati in `SEASONS`; `setSeason()` li distribuisce nelle variabili globali.
- I cartellini delle stagioni passate sono in `CART_OLD` e la pagina Statistiche mostra solo i cartellini (`cardsOnly`).
- `S2122` ha alcuni campi in più:
  - `phased:true`; ogni giornata ha `t` (titolo) e `sep` (separatore della barra giornate);
  - `CLS` contiene una classifica per ogni fase: `rows:[sigla,pt,g,v,n,p,pf,ps,mete]`;
  - le chiavi delle partite ripetute hanno un suffisso, per esempio `"AMA-SAV#f"`, con `p[2]` nella partita; `mk(p)` costruisce la chiave.

## Flusso dei video (il più frequente)
Nen manda "casa vs ospite + link" (da WhatsApp).
1. Inserisci il link nella partita giusta di `VIDEO` in `dati/2026-27.js`. Se la stagione è un'altra, va nell'oggetto di quella stagione dentro `prova.html`.
   - **Prima controlla se la partita ha già dei video** (`grep '"CASA-OSPITE":\[{' dati/2026-27.js`). Se sì, **aggiungi** il nuovo link nello stesso array, mai una seconda chiave uguale (in JS l'ultima cancella la prima). Nen vuole tenere sempre tutti i bottoni, anche se i video arrivano in momenti diversi.
   - Se la partita passa da uno a più video, metti la squadra nella label di tutti (anche del primo) e, se non sai chi ha girato il nuovo, chiedilo.
2. Etichette dei bottoni:
   - **un solo link**: nessuna `label`, il bottone mostra solo la piattaforma ("YouTube", "Veo");
   - **più versioni**: Nen dice quale squadra ha girato il video e la label la riporta, per esempio `"Veo · Biella"`;
   - **tempi divisi**: `"1° tempo · Savona"` e `"2° tempo · Savona"`. La pagina li mette in griglia: 1° tempo a sinistra, 2° a destra, prima la riga della squadra di casa.
3. I link **SwissTransfer non si mettono**. I video privati (per esempio quelli della Pro Recco) non si aggiungono.
4. Controlla il titolo YouTube con oEmbed (`https://www.youtube.com/oembed?format=json&url=…`, con fetch dal browser sull'origine github.io). Se il titolo contraddice partita o stagione, chiedi.
5. Fai commit e push su main, ripubblica l'artifact, verifica, e rispondi solo **"ok"**. Fai domande solo se qualcosa è ambiguo.

## Fonti FIR
- **Risultati e classifica (Match Centre FIR)**: API JSON `https://www.federugby.it/matchcentre/firapi.php?action=dettagli&id=47420262027&session_id=2027` (Serie B 2026/27). In `result.fasi[0].gironi` → `Girone 1`: `comunicati[].tipi_incontro[].giornate[].partite[]` (`data`, `home_nome`, `guest_nome`, `punteggio` "casa:ospite", "-:-" = da giocare, `provvisorio` "P") e `classifica[]` (`squadra`, `punteggio`, `mete`). ID delle categorie: `…firapi.php?action=categorie&stag=20262027`. Si legge con WebFetch o dal browser sull'origine federugby.it. Usata dai controlli della domenica dal 13/12/2026.
- **Campo invertito**: se la FIR ha casa/ospite al contrario del calendario `G`, non cambiare `G`: chiave e punti nell'ordine del calendario, con nota `"Giocata a <città> (campo invertito)"`.
- **Serie B**: comunicati del Giudice Sportivo Nazionale, file PDF `COMBnnGS2026.2027.pdf`. Elenco: `https://www.federugby.it/wp-json/wp/v2/media?search=COMB&per_page=100`. Se ci sono più versioni dello stesso numero, usa la più recente.
- **Serie C Liguria**: `https://liguria.federugby.it/giudice-sportivo/serie-c/viewcategory/74-serie-c.html` (jDownloads). Il PDF si scarica cambiando `viewdownload` in `finish` nell'URL.
- **Notizie FIR**: `https://www.federugby.it/wp-json/wp/v2/posts?search=…`.
- **Estrazione del testo dai PDF**: usa `tools/fir-pdf.js`. Gira nel browser integrato, sullo stesso dominio del PDF, perché la shell non ha internet.

## Attività programmate (create l'8/12/2026)
- **Domenica 18:00**: risultati, solo se ci sono tutti.
- **Domenica 19:00**: inserisce i risultati parziali e avvisa Nen di quelli mancanti.
- **Giovedì 21:14**: comunicato ufficiale → verifica risultati, classifica e cartellini di Savona, tutto in `dati/2026-27.js`.

## Grafica
- Palette biancorossa come l'Instagram @rugbysavona:
  - `--pitch #7d1a1c` (bordeaux);
  - `--pitch2 #5e1014`;
  - `--acc #f6f1e7` (panna, per gli elementi selezionati);
  - `--hot #c8102e`.
- Titoli in DM Serif Display, resto del testo in Barlow.
- L'intestazione ha le linee di un campo da 120 m in proporzione (pallone morto, meta, 5, 22, 10, metà campo). Le linee 5 e 10 sono tratteggiate.
- Il bottone YouTube è rosso (`#ff0000`). La riga di Savona è bordeaux.
- Il pallino "in panchina" nelle statistiche resta giallo; titolare verde.
