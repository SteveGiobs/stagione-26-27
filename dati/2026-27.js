// Dati Serie B 2026/27 girone 1 — UNICO file, letto da index.html (sito pubblico) e prova.html (versione di prova).
// Modifica solo qui risultati, video, classifica e statistiche della stagione 2026/27.
const D26={
// Sigle → nomi squadre
T:{IVR:"Ivrea Rugby Club",SAV:"Savona Rugby",BIE:"Biella Rugby Club",CER:"Rugby Cernusco",SMA:"Rugby San Mauro",VAR:"Rugby Varese",RHO:"Rugby Rho",CUS:"CUS Milano Rugby",PAR:"Rugby Parabiago",SON:"Rugby Sondrio"},
// Giornate di andata: [data andata, ora, data ritorno, ora ritorno, partite casa-ospite]. Ritorno = giornate 10-18 con casa/ospite invertiti
G:[
["2026-10-18","15:30","2027-01-31","14:30",[["IVR","SAV"],["BIE","CER"],["SMA","VAR"],["RHO","CUS"],["PAR","SON"]]],
["2026-10-25","14:30","2027-02-21","14:30",[["SON","IVR"],["SAV","BIE"],["CUS","SMA"],["VAR","RHO"],["CER","PAR"]]],
["2026-11-08","14:30","2027-02-28","14:30",[["RHO","IVR"],["BIE","SON"],["SMA","SAV"],["CUS","CER"],["PAR","VAR"]]],
["2026-11-15","14:30","2027-03-21","14:30",[["IVR","PAR"],["VAR","BIE"],["CER","SMA"],["SON","RHO"],["SAV","CUS"]]],
["2026-11-29","14:30","2027-04-04","15:30",[["BIE","IVR"],["SMA","SON"],["PAR","RHO"],["SAV","CER"],["CUS","VAR"]]],
["2026-12-06","14:30","2027-04-11","15:30",[["IVR","SMA"],["RHO","BIE"],["VAR","CER"],["PAR","SAV"],["SON","CUS"]]],
["2026-12-13","14:30","2027-04-18","15:30",[["CUS","IVR"],["BIE","PAR"],["SMA","RHO"],["CER","SON"],["SAV","VAR"]]],
["2027-01-17","14:30","2027-05-09","15:30",[["IVR","CER"],["BIE","CUS"],["PAR","SMA"],["RHO","SAV"],["SON","VAR"]]],
["2027-01-24","14:30","2027-05-16","15:30",[["VAR","IVR"],["SMA","BIE"],["CER","RHO"],["CUS","PAR"],["SAV","SON"]]]
],
// VIDEO: chiave "CASA-OSPITE". Un solo link: niente label. Più versioni: label "Veo · Squadra". Tempi: "1° tempo · Squadra"
VIDEO:{
"IVR-SAV":[{url:"https://youtu.be/fFhp1y3df5w",label:"1° tempo · Ivrea"},{url:"https://youtu.be/ewQURvYkvlI",label:"2° tempo · Ivrea"},{url:"https://youtu.be/UsdgbKrDDPc",label:"1° tempo · Savona"},{url:"https://youtu.be/NEv5yq80P0c",label:"2° tempo · Savona"}],
"RHO-CUS":[{url:"https://youtu.be/oSXHTLcW2dU"}],
"SAV-BIE":[{url:"https://youtu.be/n1qdyzOb-OY",label:"1° tempo · Savona"},{url:"https://youtu.be/OFnhe_k8ZBE",label:"2° tempo · Savona"},{url:"https://app.veo.co/matches/20261025-partita-25-ott-2026-va8d902d/",label:"Veo · Biella"}],
"BIE-CER":[{url:"https://app.veo.co/matches/20261018-partita-18-ott-2026-v1ff8d2f/"}],
"SMA-SAV":[{url:"https://youtu.be/Qe2Ei8-vnVI",label:"1° tempo · Savona"},{url:"https://youtu.be/1I4X2g_Djas",label:"2° tempo · Savona"}],
"PAR-SAV":[{url:"https://youtu.be/t4kLSt-Qfn8",label:"1° tempo · Savona"},{url:"https://youtu.be/4PKHfyjQKGk",label:"2° tempo · Savona"}],
"SMA-SON":[{url:"https://app.veo.co/matches/20261129-partita-29-nov-2026-v25019e7/"}],
"RHO-BIE":[{url:"https://app.veo.co/matches/20261206-partita-6-dic-2026-v85a7b4e/",label:"Veo · Biella"},{url:"https://youtu.be/6cS5p2Uu7JQ",label:"YouTube · Rho"}],
"BIE-IVR":[{url:"https://app.veo.co/matches/20261129-brc-vs-ivrea-2911-v20be274"}],
"VAR-BIE":[{url:"https://app.veo.co/matches/20261115-partita-15-nov-2026-v7ffd4dc/"}],
"BIE-SON":[{url:"https://app.veo.co/matches/20261108-sondrio-biella-v251edbb/",label:"Veo · Biella"}],
"CUS-SMA":[{url:"https://youtu.be/Hzgp4mFGruA"}],
"CER-PAR":[{url:"https://youtu.be/CAkPyS7WpHM"}],
"VAR-RHO":[{url:"https://youtu.be/Ecif-7YplKQ"}],
"RHO-IVR":[{url:"https://youtu.be/b2otiTFNAIg"}],
"CUS-CER":[{url:"https://youtu.be/pW1KVaxe0Ic"}],
"CER-SMA":[{url:"https://youtu.be/Y0aDt2eZ6H4"}],
"SAV-CUS":[{url:"https://youtu.be/KhXuBL_U0UE",label:"1° tempo"},{url:"https://youtu.be/q3iHoEHynXA",label:"2° tempo"}],
"IVR-PAR":[{url:"https://youtu.be/4-MjZHEMD3s",label:"1° tempo"},{url:"https://youtu.be/Ho2fFh9p7hw",label:"2° tempo"}],
"CUS-VAR":[{url:"https://youtu.be/7dRxRodvDig"}],
"SAV-CER":[{url:"https://youtu.be/3_lNoot6u6M"}],
"IVR-SMA":[{url:"https://www.youtube.com/watch?v=5GJf0DIP4Uc"}],
"VAR-CER":[{url:"https://app.veo.co/matches/20261206-seniores-vs-varese-vb17d8e3/"}],
"CER-SON":[{url:"https://app.veo.co/matches/20261213-seniores-vs-sondrio-v96dfe68/"}],
"SAV-VAR":[{url:"https://youtu.be/H76CAk8rba8",label:"1° tempo · Savona"},{url:"https://youtu.be/3A0B2tv3OZ8",label:"2° tempo · Savona"}],
"CUS-IVR":[{url:"https://www.youtube.com/watch?v=byf0l6eJoEg"}],
"SMA-RHO":[{url:"https://app.veo.co/matches/20261213-partita-13-dic-2026-v9378440/"}],
"BIE-PAR":[{url:"https://app.veo.co/matches/20261213-untitled-recording-2026-12-13_13-30-30-v18bc4ee"}]
},
// RISULTATI: "CASA-OSPITE" → [punti casa, punti ospite, nota?]; rinviate/annullate [null,null,"nota"]
RIS:{
"IVR-SAV":[33,15],"BIE-CER":[27,36],"SMA-VAR":[38,22],"RHO-CUS":[19,10],"PAR-SON":[28,0],
"SON-IVR":[5,35],"SAV-BIE":[29,13],"CUS-SMA":[30,22],"VAR-RHO":[20,15],"CER-PAR":[36,21],
"RHO-IVR":[21,31],"BIE-SON":[47,26,"Giocata a Sondrio (campo invertito)"],"SMA-SAV":[10,16],"CUS-CER":[17,26],"PAR-VAR":[45,14],
"IVR-PAR":[14,31],"VAR-BIE":[32,28],"CER-SMA":[54,31],"SON-RHO":[12,48],"SAV-CUS":[36,19],
"BIE-IVR":[20,25],"SMA-SON":[35,3],"PAR-RHO":[33,16],"SAV-CER":[18,19],"CUS-VAR":[24,28],
"IVR-SMA":[57,28],"RHO-BIE":[28,26],"VAR-CER":[15,29],"PAR-SAV":[45,0],"SON-CUS":[33,27],
"CUS-IVR":[17,73,"Giocata a Ivrea (campo invertito)"],"BIE-PAR":[14,13],"SMA-RHO":[19,34],"CER-SON":[101,7],"SAV-VAR":[22,12]
},
// Classifica ufficiale FIR dopo questa giornata
CL_DOPO:7,
// CLASSIFICA: [sigla, punti ufficiali bonus compresi, mete] in ordine; G/V/N/P/PF/PS calcolati da RIS
CL:[["CER",34,46],["IVR",30,41],["PAR",26,31],["RHO",19,24],["SAV",18,16],["VAR",14,23],["BIE",12,20],["SMA",12,26],["CUS",9,23],["SON",6,13]],
// Cartellini (comunicati Giudice Sportivo) aggiornati a questa giornata
CART_FINO:7,
// CART: cartellini di Savona per partita, {g gialli, r rossi, nota}. Doppio giallo = {g:2}
CART:{
"IVR-SAV":{"Daniel Schiappacasse":{g:1}},
"SAV-BIE":{"Andrea Di Murro":{g:1}},
"SMA-SAV":{"Leonardo Abbo":{g:1},"Marco Bernat":{g:1},"Samuele Pivari":{g:2,nota:"Doppio giallo = rosso: 1 giornata di squalifica"}},
"SAV-CUS":{"Diego Fazio":{g:1},"Filippo Rossi":{g:1}},
"SAV-CER":{"Guido Paoletti":{g:1}},
"PAR-SAV":{"Alessio Rossi":{g:1},"Samuele Pivari":{g:1},"Daniel Schiappacasse":{g:1}},
"SAV-VAR":{"Samuel Trentin":{g:1}}
},
// Fin dove sono caricati i marcatori
PUNTI_ORA:"tutte le giornate giocate (6ª: nessun punto), fino alla 7ª",
// PUNTI: marcatori di Savona, m mete (5), t trasformazioni (2), p punizioni (3)
PUNTI:{
"IVR-SAV":{"Giovanni Franceri":{m:1},"Marco Bernat":{m:1},"Filippo Serra":{t:1,p:1}},
"SAV-BIE":{"Marco Bernat":{m:1},"Filippo Rossi":{m:1},"Andrea Francioso":{m:1},"Emilio Boraschi":{t:1,p:4}},
"SMA-SAV":{"Filippo Rossi":{m:1},"Emilio Boraschi":{t:1,p:3}},
"SAV-CUS":{"Giovanni Franceri":{m:1},"Andrea Francioso":{m:1},"Filippo Rossi":{m:1},"Andi Shehu":{m:1},"Luca Enzi":{m:1},"Emilio Boraschi":{t:4,p:1}},
"SAV-CER":{"Diego Fazio":{m:1},"Daniel Schiappacasse":{m:1},"Emilio Boraschi":{t:1,p:2}},
"SAV-VAR":{"Giovanni Franceri":{m:2},"Samuele Pivari":{m:1},"Emilio Boraschi":{t:2,p:1}}
},
// FORM: distinte di Savona, t = titolari 1-15, p = panchina 16-22 (entrati o no)
FORM:{
"IVR-SAV":{t:["Alberto Baccino", "Andi Shehu", "Davide Franchello", "Diego Fazio", "Ramazan Ramaj", "Guido Paoletti", "Daniel Schiappacasse", "Samuele Pivari", "Marco Bernat", "Tommaso Rossi", "Filippo Serra", "Emilio Boraschi", "Filippo Rossi", "Isacco Raineri", "Giovanni Franceri"],
  p:["Luca Enzi", "Leonardo Abbo", "Mattia Giacobbe", "Pietro Inzaina", "Alessio Rossi", "Andrea Costantino", "Mattia Grassi"]},
"SAV-BIE":{t:["Alberto Baccino", "Andi Shehu", "Davide Franchello", "Diego Fazio", "Ramazan Ramaj", "Guido Paoletti", "Daniel Schiappacasse", "Samuele Pivari", "Marco Bernat", "Tommaso Rossi", "Isacco Raineri", "Emilio Boraschi", "Filippo Rossi", "Andrea Francioso", "Giovanni Franceri"],
  p:["Luca Enzi", "Leonardo Abbo", "Andrea Di Murro", "Alessio Rossi", "Andrea Costantino", "Samuel Trentin", "Filippo Serra"]},
"SMA-SAV":{t:["Alberto Baccino", "Andi Shehu", "Davide Franchello", "Diego Fazio", "Ramazan Ramaj", "Guido Paoletti", "Daniel Schiappacasse", "Samuele Pivari", "Marco Bernat", "Tommaso Rossi", "Isacco Raineri", "Emilio Boraschi", "Filippo Rossi", "Filippo Serra", "Giovanni Franceri"],
  p:["Luca Enzi", "Leonardo Abbo", "Andrea Di Murro", "Mattia Giacobbe", "Samuel Trentin", "Andrea Francioso", "Mattia Grassi"]},
"SAV-CUS":{t:["Leonardo Abbo", "Andi Shehu", "Davide Franchello", "Diego Fazio", "Ramazan Ramaj", "Pietro Inzaina", "Daniel Schiappacasse", "Guido Paoletti", "Marco Bernat", "Tommaso Rossi", "Filippo Serra", "Emilio Boraschi", "Filippo Rossi", "Andrea Francioso", "Giovanni Franceri"],
  p:["Luca Enzi", "Alberto Baccino", "Mattia Giacobbe", "Roberto Guida", "Samuel Trentin", "Alessio Rossi", "Mattia Grassi"]},
"PAR-SAV":{t:["Alberto Baccino", "Andi Shehu", "Davide Franchello", "Ramazan Ramaj", "Diego Fazio", "Samuele Pivari", "Daniel Schiappacasse", "Guido Paoletti", "Marco Bernat", "Tommaso Rossi", "Filippo Serra", "Emilio Boraschi", "Filippo Rossi", "Andrea Francioso", "Giovanni Franceri"],
  p:["Luca Enzi", "Leonardo Abbo", "Mattia Giacobbe", "Alessio Rossi", "Isacco Raineri", "Samuel Trentin", "Mattia Grassi"]},
"SAV-CER":{t:["Alberto Baccino", "Andi Shehu", "Davide Franchello", "Diego Fazio", "Ramazan Ramaj", "Guido Paoletti", "Daniel Schiappacasse", "Samuele Pivari", "Marco Bernat", "Tommaso Rossi", "Filippo Serra", "Emilio Boraschi", "Filippo Rossi", "Andrea Francioso", "Giovanni Franceri"],
  p:["Luca Enzi", "Leonardo Abbo", "Andrea Di Murro", "Antonio Maruca", "Samuel Trentin", "Mattia Grassi", "Pietro Inzaina"]},
"SAV-VAR":{t:["Alberto Baccino", "Andi Shehu", "Davide Franchello", "Diego Fazio", "Ramazan Ramaj", "Guido Paoletti", "Daniel Schiappacasse", "Samuele Pivari", "Marco Bernat", "Tommaso Rossi", "Mattia Grassi", "Emilio Boraschi", "Filippo Rossi", "Andrea Francioso", "Giovanni Franceri"],
  p:["Luca Enzi", "Mattia Giacobbe", "Leonardo Abbo", "Pietro Inzaina", "Samuel Trentin", "Isacco Raineri", "Filippo Serra"], ne:["Pietro Inzaina"]}
}
};
