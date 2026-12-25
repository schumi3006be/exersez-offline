// Italian language pack for Exersez (docs/specs/other-languages.md, Phase 4). DRAFT (LANG.draft): not offered on the
// site until a native speaker has checked it (item 27); scripts/build-site.js leaves it out unless --drafts is given.
// Item 19 built the language settings, the verb drill shape and the generated VERBS block; nouns, the curriculum,
// and the other content are items 20–24 (item 25 added the answer-checking rules).
// A plain script that sets one global, window.EXERSEZ_PACK; the VERBS block is rewritten by scripts/build-dict.js --lang it.
// Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). This pack includes material from Wiktionary
// contributors (via kaikki.org) and FrequencyWords (OpenSubtitles 2018), adapted; share changed copies under the same
// licence and keep these credits. The app's code is under the MIT licence (LICENSE).
window.EXERSEZ_PACK=(()=>{
// The definite article by rule (research note §1): lo / gli before s + consonant, z, gn, ps, pn, x, y and i + vowel;
// l' before a vowel or h (le stays le). With a preposition the article joins it: di + il = del, in + gli = negli.
const LO=/^(s[^aeiouàèéìòù]|z|gn|ps|pn|x|y|i[aeiouàèéìòù])/i, VOW=/^[aeiouàèéìòùh]/i, G={m:'masculine',f:'feminine'};
const PREPS={di:{stem:'de',en:'of'}, a:{stem:'a',en:'to'}, da:{stem:'da',en:'from'}, in:{stem:'ne',en:'in'}, su:{stem:'su',en:'on'}};
const ART_EX={dei:'gli'};                      // gli dei
function art(l,r,plural,prep){   // nField and lower are the app's (called when a drill runs)
  const g=plural&&nField(r,'gp')||nField(r,'g'), pls=nField(r,'pl').split('/'), w=lower(plural?pls[0]:l);
  const a=plural&&ART_EX[w]||(plural?(g==='f'?'le':LO.test(w)||VOW.test(w)?'gli':'i'):g==='f'?(VOW.test(w)?"l'":'la'):LO.test(w)?'lo':VOW.test(w)?"l'":'il');
  const head=prep?PREPS[prep].stem+(a==="l'"?"ll'":{il:'l',lo:'llo',la:'lla',i:'i',gli:'gli',le:'lle'}[a]):a;
  return (plural?pls:[l]).map(x=>head+(/'$/.test(head)?'':' ')+x).join('/');
}
const LANG={
  code:'it', name:'Italian', own:'Italiano', tts:'it-IT',
  credits:[                                     // About page (item 29): sources of this pack's content, all CC BY-SA 4.0, adapted
    {what:'Dictionary, noun and verb tables', who:'Wiktionary contributors, via kaikki.org (wiktextract)', url:'https://kaikki.org/dictionary/Italian/'},
    {what:'Word frequency list', who:'FrequencyWords by Hermit Dave (OpenSubtitles 2018)', url:'https://github.com/hermitdave/FrequencyWords'}],
  draft:true,                                  // not on the site yet (item 27: native check first)
  flagSvg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#009246" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#CE2B37" d="M2 0h1v2H2z"/></svg>',  // homepage and language list (item 34)
  special:'àèéìòù',                            // letters with accents: "typed with accents", "this is target-language text"
  fix:{},
  punct:'.,!?;:«»“”"()…',                      // ignored when answers are compared (the apostrophe is part of words: l', dell')
  join:"'",                                    // joins parts of one word (l'amico, c'è; tapping looks up both parts: item 25)
  fold:{},
  // Answer checking (item 25, rule set in docs/research-notes/italian_specific.md §3). Missing or wrong accents and
  // one-letter typos are accepted but pointed out (città → citta, perché → perchè), except:
  ending:2,                                    // the endings carry the grammar (parl-o / -a / -i)
  noTypo:/'/,                                  // no typo forgiveness in apostrophe words: un'amica / un amico, dell', c'è, dov'è
  slip:[],
  // accents that make another word: an error with its own verdict. The verb forms whose final accent is the ending
  // (parlerò, sarà, può, dà) are added from VERBS below.
  pairs:[['è','e'],['sì','si'],['là','la'],['lì','li'],['dà','da'],['né','ne'],['sé','se'],['tè','te'],['dì','di'],['papà','papa']],
  aposAccent:true,                             // e' for è, piu' for più, perche' for perché, pò for po': accepted, pointed out
  typoRealWord:true,                           // a double consonant that makes another word (capelli / cappelli, sete / sette): an error
  aposSpace:['qual'],                          // qual'è for qual è: an apostrophe for a space, pointed out only
  elided:{"l'":'il',"un'":'una',"c'":'ci',"d'":'di',"m'":'mi',"t'":'ti',"s'":'si',"v'":'vi',"n'":'ne',"po'":'poco',"dov'":'dove',
    "com'":'come',"quest'":'questo',"quell'":'quello',"anch'":'anche',"tutt'":'tutto',"senz'":'senza',"mezz'":'mezzo'},   // look-up of an elided part
  say:{sample:'Buongiorno, come stai?', greet:['Buongiorno','Buon pomeriggio','Buonasera'], writeHere:'Scrivi qui…',
    perfect:'Giornata perfetta!', done:'Finito per oggi!'},
  // Noun drill shape (item 20). No cases: the definite article, chosen by rule from the gender and the next letters,
  // and the articles joined to di / a / da / in / su. Row: gender, gloss, theme, plural, plural gender if it differs.
  nouns:{
    fields:['g','gloss','theme','pl','gp'],
    genders:{m:'masculine',f:'feminine'},
    cells:{
      sg:{cue:'singular, no article', row:'(no article)', en:'a {g}', rule:'noun-plural'},
      pl:{from:'pl', pl:true, cue:'plural, no article', row:'(no article)', en:'{p}', rule:'noun-plural'},
      def:{make:(l,r)=>art(l,r), cue:'the … (singular)', row:'the …', en:'the {g}', rule:'noun-art'},
      defpl:{make:(l,r)=>art(l,r,true), pl:true, cue:'the … (plural)', row:'the …', en:'the {p}', rule:'noun-art'},
      ...Object.fromEntries(Object.entries(PREPS).flatMap(([p,x])=>[
        [p,{make:(l,r)=>art(l,r,false,p), cue:`${p} + the … (singular)`, row:`${p} + the …`, en:`${x.en} the {g}`, rule:'noun-prep'}],
        [p+'pl',{make:(l,r)=>art(l,r,true,p), pl:true, cue:`${p} + the … (plural)`, row:`${p} + the …`, en:`${x.en} the {p}`, rule:'noun-prep'}]])),
    },
    table:[['sg','pl'],['def','defpl'],...Object.keys(PREPS).map(p=>[p,p+'pl'])], tableHead:['singular','plural'],
    tableItem:{cells:['pl','def','defpl','di','dipl'], mass:['def','di','in']},
    safe:['def','di'],
    strip:/^(?:(?:il|lo|la|i|gli|le|un|uno|una) |l'|un')/,   // articles before a saved word
    intro:'The article (il, lo, l\', la, i, gli, le), plurals and del, nella, sugli ….',
    focus:{
      '':{label:'Mixed', cells:['pl','def','defpl','di','dipl','a','apl','da','dapl','in','inpl','su','supl'], mix:['form','gap','table','form','gap','form','table','gap','form','gap']},
      art:{label:'The … (articles)', cells:['def','defpl'], mix:['form','gap','form','table','gap','form','gap','form','table','form'], ex:"lo studente, gli zii, l'amica", rules:['noun-art']},
      pl:{label:'Plurals', cells:['pl','defpl'], mix:['form','form','gap','form','gap','form','form','gap','form','form'], ex:'problemi, città, uova', rules:['noun-plural']},
      prep:{label:'Preposition + the …', cells:['di','dipl','a','apl','da','dapl','in','inpl','su','supl'], mix:['form','gap','form','gap','form','table','gap','form','gap','form'], ex:'del, nella, sugli', rules:['noun-prep']},
    },
    daily:['form','gap'], dailyTired:['form'],
    carriers:{
      pl:[['Ho visto due ___.','I saw two {p}.',''],['Ci sono tre ___ qui.','There are three {p} here.','']],
      def:[["Dov'è ___?",'Where is the {g}?',''],['Mi piace ___.','I like the {g}.','']],
      defpl:[['Dove sono ___?','Where are the {p}?',''],['Mi piacciono ___.','I like the {p}.','']],
      di:[['Parliamo ___.',"We're talking about the {g}.",'']], dipl:[['Parliamo ___.',"We're talking about the {p}.",'']],
      a:[['Penso spesso ___.','I often think about the {g}.','']], apl:[['Penso spesso ___.','I often think about the {p}.','']],
      da:[['Dipende ___.','It depends on the {g}.','']], dapl:[['Dipende ___.','It depends on the {p}.','']],
      in:[["C'è qualcosa di strano ___.",'There is something strange in the {g}.','']], inpl:[["C'è qualcosa di strano ___.",'There is something strange in the {p}.','']],
      su:[['Ho letto un articolo ___.','I read an article about the {g}.','']], supl:[['Ho letto un articolo ___.','I read an article about the {p}.','']],
    },
    // Why a typed form is wrong: the article for this noun's letters and gender ('' when nothing fits).
    hint(l,cell,ui){
      if(cell==='sg'||cell==='pl')return '';
      const want=lower(nounForms(l,cell)[0]), m=ui.match(/^(\S*?'|\S+ )/), got=m?m[1].trim():'';
      const r=nounRow(l), plural=/pl$/.test(cell), g=plural&&nField(r,'gp')||nField(r,'g'), w=plural?nField(r,'pl').split('/')[0]:l;
      const wa=(want.match(/^(\S*?'|\S+ )/)||[''])[0].trim();
      if(!got||got===wa)return '';
      const pc=cell.replace(/pl$/,''); if(PREPS[pc]&&!got.startsWith(PREPS[pc].stem))return '';   // another preposition
      if(/'$/.test(wa)&&(got===wa.slice(0,-1)+'o'||got===wa.slice(0,-1)+'a'))return `Before a vowel, lo and la drop their vowel: ${want}, not ${got} ${w}.`;
      if(plural&&g!==nField(r,'g'))return `${l} is ${G[nField(r,'g')]} in the singular but ${G[g]} in the plural: ${want}.`;
      if(LO.test(w))return `Before s + consonant, z, gn, ps, x and y the article is lo / gli: ${want}.`;
      if(VOW.test(w))return plural?(g==='f'?`Feminine plurals take le, even before a vowel: ${want}.`:`Before a vowel the masculine plural article is gli: ${want}.`):`Before a vowel the article is l': ${want}.`;
      return `${w} is ${G[g]}${plural?' plural':''}: ${want}.`;
    },
  },
  // Verb drill shape (item 7, Italian tenses item 19). Row layout from scripts/lang/it.js (verbRowNote).
  verbs:{
    fields:['w','en','aux','part','pres','impf','fut','cond','subj','imp'],
    lists:['pres','impf','fut','cond','subj','imp'],
    persons:['io','tu','lui / lei','noi','voi','loro'],
    inf:w=>w, infEn:g=>'to '+g,
    drillTop:150,
    aux:{pp:{avere:['ho','hai','ha','abbiamo','avete','hanno'], essere:['sono','sei','è','siamo','siete','sono']}},
    // With essere the participle agrees with the subject: andato (io, tu, lui), andati (noi, voi, loro).
    compound:(a,base,v,i)=>a+' '+(v.aux==='essere'&&i>=3?base.replace(/o$/,'i'):base),
    also:{andare:{imp:["va'"]}, fare:{imp:["fa'"]}, dare:{imp:["da'"]}, stare:{imp:["sta'"]}, dire:{imp:['dì']}},   // second standard forms
    tenses:{
      present:{label:'Presente', ex:'parlo', rule:'pres-forms', note:'e.g. "parlo"', forms:v=>v.pres,
        explain:v=>`io ${v.pres[0]}, lui/lei ${v.pres[2]}, loro ${v.pres[5]}.`},
      pp:{label:'Passato prossimo', ex:'ho parlato', rule:'past-pp', note:'avere or essere + participle, e.g. "ho parlato", "sono andato"',
        forms:v=>verbAux('pp',v,v.part),
        // feminine agreement with essere: andata, andate
        alt:v=>v.aux==='essere'?verbAux('pp',v,v.part).map((x,i)=>[x.replace(/[oi]$/,i<3?'a':'e')]):null,
        explain:v=>v.aux==='essere'?`essere + ${v.part}; the participle agrees with the subject (${v.part.replace(/o$/,'a')}, ${v.part.replace(/o$/,'i')}, ${v.part.replace(/o$/,'e')}).`:`avere + the participle ${v.part}.`},
      imperfect:{label:'Imperfetto', ex:'parlavo', rule:'past-imperf', note:'e.g. "parlavo"', forms:v=>v.impf,
        explain:v=>`io ${v.impf[0]}, noi ${v.impf[3]}, loro ${v.impf[5]}.`},
      future:{label:'Futuro semplice', ex:'parlerò', rule:'fut-forms', note:'e.g. "parlerò"', forms:v=>v.fut,
        explain:v=>`io ${v.fut[0]}, lui/lei ${v.fut[2]}: the accent is written on the last letter.`},
      cond:{label:'Condizionale presente', ex:'parlerei', rule:'cond-forms', note:'e.g. "parlerei"', forms:v=>v.cond,
        explain:v=>`Same stem as the future (${v.fut[0].slice(0,-1)}-): io ${v.cond[0]}, loro ${v.cond[5]}.`},
      subj:{label:'Congiuntivo presente', ex:'che parli', rule:'subj-forms', note:'with "che", e.g. "che parli"', prefix:'che ', forms:v=>v.subj.map(x=>'che '+x),
        explain:v=>`io, tu, lui/lei have the same form: che ${v.subj[0]}.`},
      imp:{label:'Imperativo', ex:'parla! non parlare!', rule:'imp-forms', persons:['tu!','voi!','tu, negative','voi, negative'],
        note:'forms in this order: tu positive ("parla"), voi positive ("parlate"), tu negative ("non parlare"), voi negative ("non parlate")',
        forms:v=>v.imp[0]&&v.imp[1]?[v.imp[0],v.imp[1],'non '+v.w,'non '+v.imp[1]]:null,
        explain:v=>`tu: ${v.imp[0]}; the negative tu form is non + the infinitive: non ${v.w}.`},
    },
  },
};

// Curriculum (item 21): groups, topics and rules A1–B1, each in level order. `lv` = CEFR level of the rule; unseen
// rules of a higher level are picked later (pickRules). Sheets: item 22; exercises and the rest of the content: items 23–24.
const GROUPS = [
  {name:'Nouns, numbers & adjectives', ids:['art','adj','num','comp']},
  {name:'Verbs', ids:['pres','modal','refl','piac','past','fut','imp','cond','subj']},
  {name:'Pronouns & determiners', ids:['pp','poss','dem','qw','neg','cine','rel']},
  {name:'Linking words', ids:['prep']},
];
const TOPICS = [   // Practice lists unseen topics in this order: by the level of their first rule
  {id:'art',  name:'Articles and plurals', ro:"il, lo, l', la, un, uno, del"},   // the noun drill's rules (item 20)
  {id:'pres', name:'Present tense',        ro:'il presente'},
  {id:'pp',   name:'Personal pronouns',    ro:'io, lo, gli, me, glielo'},
  {id:'adj',  name:'Adjectives',           ro:'rosso, rossa, rossi, rosse'},
  {id:'num',  name:'Numbers, dates & time', ro:'ventuno, alle otto, il primo maggio'},
  {id:'poss', name:'Possessives',          ro:'il mio, mia madre'},
  {id:'dem',  name:'questo / quello',      ro:'questo, quel, quello'},
  {id:'qw',   name:'Question words',       ro:'chi, dove, quanto, quale'},
  {id:'neg',  name:'Negation',             ro:'non, niente, nessuno, mai'},
  {id:'cine', name:'ci and ne',            ro:"c'è, ci vado, ne voglio due"},
  {id:'modal',name:'Modal verbs',          ro:'posso, voglio, devo, so'},
  {id:'refl', name:'Reflexive verbs & si', ro:'mi chiamo, si mangia'},
  {id:'piac', name:'piacere',              ro:'mi piace, mi piacciono'},
  {id:'prep', name:'Prepositions',         ro:'di, a, da, in, per'},
  {id:'past', name:'Past tenses',          ro:'ho parlato, parlavo'},
  {id:'fut',  name:'Future',               ro:'parlerò'},
  {id:'imp',  name:'Imperative',           ro:'parla! non parlare!'},
  {id:'cond', name:'Conditional',          ro:'vorrei, parlerei'},
  {id:'comp', name:'Comparison',           ro:'più alto di, il migliore'},
  {id:'rel',  name:'Relative pronouns',    ro:'che, cui, chi'},
  {id:'subj', name:'Subjunctive',          ro:'penso che sia'},
];
const R = (t,label,desc,lv)=>({t,label,desc,lv});
const RULES = {
  // Nouns, numbers & adjectives
  'noun-gender':R('art','Gender','-o masculine, -a feminine, -e either (il pane, la notte); il problema, la mano','A1'),
  'noun-plural':R('art','Plurals','libro → libri, casa → case, problema → problemi; invariable città, re, caffè, foto; uomo → uomini, uovo → le uova','A1'),
  'noun-art':R('art','The definite article',"il / i, lo / gli (before s + consonant, z, gn, ps, x, y), l' / gli before a vowel; la / le, l' before a vowel",'A1'),
  'art-indef':R('art','The indefinite article',"un libro, un amico, uno studente, una casa, un'amica (apostrophe only for feminine)",'A1'),
  'noun-prep':R('art','Preposition + article',"di, a, da, in, su join the article: del, allo, dall', nella, sugli, delle",'A2'),
  'art-partitive':R('art','some: del, dei, delle',"del pane, dell'acqua, dei libri, degli amici, delle mele",'A2'),
  'adj-agree':R('adj','Adjective agreement','rosso / rossa / rossi / rosse, grande / grandi; ragazzi e ragazze simpatici','A1'),
  'adj-plural':R('adj','Tricky adjective plurals','bianco → bianchi, simpatico → simpatici, lungo → lunghi; blu, rosa, viola never change','A2'),
  'adj-bello':R('adj','bello and buono before the noun',"bel ragazzo, bello zaino, bell'uomo, bei, begli, belle; buon libro, buono studente, buona sera, buon'amica",'A2'),
  'num-card':R('num','Numbers','uno … venti, ventuno, ventotto (vowel dropped), cento, mille, duemila','A1'),
  'num-time':R('num','Telling the time',"Che ore sono? Sono le tre. È l'una. È mezzogiorno. alle otto, alle otto e mezza",'A1'),
  'num-dates':R('num','Dates and days','il primo maggio, il 2 giugno, nel 2024; lunedì, il lunedì; months and days in lower case','A1'),
  'comp-more':R('comp','più / meno … di / che','Marco è più alto di Luca; più bello che utile; meno caro del treno','A2'),
  'comp-equal':R('comp','as … as','(tanto) … quanto, (così) … come: È alto come suo padre.','A2'),
  'comp-super':R('comp','The most, -issimo','il più alto della classe, la più bella; bellissimo, carissima','A2'),
  'comp-irreg':R('comp','migliore, meglio','migliore / peggiore (adjective) vs meglio / peggio (adverb); maggiore, minore','B1'),
  // Verbs
  'pres-forms':R('pres','Present tense','parlo, parli, parla, parliamo, parlate, parlano','A1'),
  'pres-essere':R('pres','essere and avere','sono, sei, è, siamo, siete, sono; ho, hai, ha, abbiamo, avete, hanno','A1'),
  'pres-avere':R('pres','avere where English uses "be"',"ho fame, ho freddo, ho ragione, ho vent'anni, ho bisogno di (not sono freddo)",'A1'),
  'pres-irreg':R('pres','Irregular present','vado, faccio, vengo, do, sto, esco, dico, bevo','A1'),
  'pres-isc':R('pres','Verbs with -isc-','capisco, finisci, preferisce, capiscono, but capiamo, capite','A1'),
  'pres-stare':R('pres','stare + gerund','sto mangiando, stai leggendo, stanno partendo (right now)','A2'),
  'pres-da':R('pres','Present + da for "have been"','Studio italiano da due anni. Abito qui da maggio.','A2'),
  'modal-forms':R('modal','potere, volere, dovere','posso, voglio, devo + infinitive: Posso entrare? Devo lavorare.','A1'),
  'modal-sapere':R('modal','sapere, potere, conoscere','So nuotare (skill) vs Posso nuotare (allowed); so che…, conosco Marco, conosco Roma','A2'),
  'refl-pres':R('refl','Reflexive verbs','mi chiamo, ti alzi, si veste, ci laviamo, vi sedete, si svegliano','A1'),
  'refl-past':R('refl','Reflexive verbs in the past','essere + agreement: mi sono alzato / alzata, ci siamo visti','A2'),
  'refl-si':R('refl','si impersonal and passive','Si mangia bene qui. Si vendono case. Come si dice…?','B1'),
  'piac-pres':R('piac','mi piace, mi piacciono','the liked thing is the subject: mi piace il caffè, mi piacciono i libri, mi piace leggere','A1'),
  'piac-who':R('piac','Who likes it','a Marco piace, gli piace, le piace, a me piace; Ti piaccio? mi manca, mi serve','A2'),
  'piac-past':R('piac','piacere in the past','essere + agreement: mi è piaciuto il film, mi è piaciuta la pizza, mi sono piaciuti','A2'),
  'past-pp':R('past','Passato prossimo','avere or essere + participle: ho parlato, sono andato / andata','A2'),
  'past-aux':R('past','avere or essere','essere for going, coming, staying and changing (andare, venire, restare, nascere, diventare); avere for most others','A2'),
  'past-agree':R('past','Agreement with essere','the participle agrees with the subject: Maria è partita, siamo arrivati, le ragazze sono uscite','A2'),
  'past-irreg':R('past','Irregular participles','fatto, detto, visto, preso, messo, scritto, letto, venuto, stato, aperto','A2'),
  'past-imperf':R('past','Imperfetto','parlavo, parlavi, parlava, parlavamo, parlavate, parlavano','A2'),
  'past-vs':R('past','Passato prossimo or imperfetto','one finished event vs background, habit, description: Leggevo quando è arrivato.','A2'),
  'past-obj':R('past','Agreement with lo, la, li, le',"L'ho vista. Li ho comprati. Le ho invitate. Ne ho mangiati due.",'B1'),
  'past-trap':R('past','Trapassato prossimo','avevo già mangiato, ero già uscito (before another past event)','B1'),
  'fut-forms':R('fut','Futuro semplice','parlerò, parlerai, parlerà, parleremo, parlerete, parleranno','A2'),
  'fut-irreg':R('fut','Irregular future','sarò, avrò, andrò, farò, verrò, vorrò, potrò, dovrò, berrò','A2'),
  'fut-prob':R('fut','Future for guesses and after quando','Sarà a casa. Avrà trent\'anni. Quando arriverò, ti chiamerò.','B1'),
  'imp-forms':R('imp','Imperativo','parla! parlate! non parlare! non parlate!','A2'),
  'imp-irreg':R('imp','Irregular imperatives',"va', fa', da', sta', di'; sii, abbi; vieni, esci",'A2'),
  'imp-pron':R('imp','Imperative with pronouns',"pronouns join it: dimmi, fallo, dammelo, alzati; non farlo / non lo fare",'B1'),
  'imp-lei':R('imp','Formal imperative (Lei)','venga, scusi, prenda, mi dica, si accomodi','B1'),
  'cond-polite':R('cond','vorrei and polite requests','vorrei, potrei, mi piacerebbe; Potrebbe aiutarmi? dovresti (advice)','A2'),
  'cond-forms':R('cond','Condizionale presente','parlerei, parleresti, parlerebbe, parleremmo, parlereste, parlerebbero','B1'),
  'cond-past':R('cond','Condizionale passato','avrei voluto, sarei venuto; Ha detto che sarebbe venuto (future in the past)','B1'),
  'subj-forms':R('subj','Congiuntivo presente','che parli, che parliamo, che parliate, che parlino','B1'),
  'subj-irreg':R('subj','Irregular congiuntivo','sia, abbia, vada, faccia, venga, possa, voglia, debba, sappia','B1'),
  'subj-opinion':R('subj','Opinion and doubt','penso che, credo che, mi sembra che, non sono sicuro che + congiuntivo','B1'),
  'subj-wish':R('subj','Wishes, feelings, necessity','voglio che, spero che, ho paura che, è importante che, bisogna che + congiuntivo','B1'),
  'subj-conj':R('subj','Conjunctions with the congiuntivo','benché, sebbene, prima che, affinché, a meno che, senza che','B1'),
  'subj-vs':R('subj','Congiuntivo or not','So che è vero / Penso che sia vero; same subject: Penso di venire (di + infinitive)','B1'),
  // Pronouns & determiners
  'pp-subj':R('pp','Subject pronouns','io, tu, lui, lei, noi, voi, loro (usually left out; used for emphasis)','A1'),
  'pp-lei':R('pp','Formal Lei','third person for "you": Come sta? Lei è italiano? La ringrazio.','A1'),
  'pp-dir':R('pp','Direct object pronouns','mi, ti, lo, la, ci, vi, li, le before the verb: Lo vedo. La conosco.','A2'),
  'pp-ind':R('pp','Indirect object pronouns','mi, ti, gli, le, ci, vi, gli: Gli telefono. Le scrivo.','A2'),
  'pp-strong':R('pp','Stressed pronouns','me, te, lui, lei, noi, voi, loro after prepositions and for emphasis: con me, per te, Chiamo te!','A2'),
  'pp-inf':R('pp','Pronouns with infinitives and modals','Voglio vederlo / Lo voglio vedere; È difficile capirla.','A2'),
  'pp-combined':R('pp','Combined pronouns','me lo, te la, ce li, ve le, glielo, gliela, gliene (Glielo do.)','B1'),
  'poss-art':R('poss','Possessive + article','il mio libro, la mia casa, i miei amici, le mie chiavi, il loro, la loro','A1'),
  'poss-family':R('poss','Family nouns','mia madre, mio fratello (no article in the singular), but le mie sorelle, la mia mamma, il loro padre','A1'),
  'poss-pron':R('poss','Possessives on their own','È mio. Il mio è rosso. un mio amico, a casa mia','A2'),
  'dem-questo':R('dem','questo','questo, questa, questi, queste; quest\'anno; Questo è mio.','A1'),
  'dem-quello':R('dem','quello',"like the article: quel libro, quello zaino, quell'albero, quei, quegli, quelle; on its own quello, quella",'A2'),
  'qw-basic':R('qw','Question words','chi, che cosa / cosa, dove, quando, come, perché, quale / qual è, quanto / quanti / quante','A1'),
  'qw-prep':R('qw','Questions with prepositions','di dove sei, con chi, a che ora, da quanto tempo, di chi è','A2'),
  'neg-non':R('neg','non','non before the verb and its pronouns: Non lo so. Non mi piace.','A1'),
  'neg-words':R('neg','niente, nessuno, mai','double negation: Non vedo nessuno. Non ho mai visto… Non c\'è niente. nessun libro, nessuna idea; non… più','A2'),
  'ci-ce':R('cine',"c'è, ci sono","c'è un problema, ci sono due bar; Che cosa c'è?",'A1'),
  'ci-place':R('cine','ci = there','Ci vado domani. Ci sono stato. Ci abito da anni.','A2'),
  'ne-quant':R('cine','ne = of it, of them','Ne voglio due. Quanti ne hai? Ne ho mangiati tre.','A2'),
  'ci-ne-idioms':R('cine','ci and ne in set phrases','ci vuole, ci metto un\'ora, ci penso io, ne parliamo, me ne vado, non ne posso più','B1'),
  'rel-che':R('rel','che','subject and object: il libro che leggo, la ragazza che parla','A2'),
  'rel-cui':R('rel','preposition + cui','la città in cui vivo, l\'amico con cui parlo, il motivo per cui','B1'),
  'rel-chi':R('rel','chi, quello che','Chi cerca trova. Non capisco quello che dici. Fa ciò che vuole.','B1'),
  // Linking words
  'prep-di-a':R('prep','di and a','Sono di Roma. Vado a Milano, a casa, a scuola; il libro di Marco','A1'),
  'prep-in':R('prep','in','countries, regions, rooms, transport: in Italia, in Toscana, in cucina, in treno','A1'),
  'prep-da':R('prep','da','from, at someone\'s, since: Vengo da Napoli. Vado dal medico. Abito qui da un anno.','A2'),
  'prep-time':R('prep','per, fra, fa','Ho lavorato per due ore. Parto fra due giorni. Sono arrivato due giorni fa.','A2'),
  'prep-verb':R('prep','Verbs + a / di','comincio a, provo a, continuo a; finisco di, cerco di, decido di + infinitive','B1'),
};
const SHEETS = {   // item 22: one cheat sheet per topic; German notes only in .de-box / .de-only (hidden unless P.german)
art:`
<h4>Gender</h4>
<p>Nouns in <b>-o</b> are mostly masculine, <b>-a</b> mostly feminine, <b>-e</b> either: <span class="ex">il libro, la casa, il pane, la notte</span>. Surprises: <span class="ex">il problema, il programma, il tema, la mano, la radio, la foto</span>.</p>
<h4>The definite article: "the"</h4>
<div class="tbl"><table>
<tr><th>next sound</th><th>m. sg</th><th>m. pl</th><th>f. sg</th><th>f. pl</th></tr>
<tr><td>consonant</td><td>il libro</td><td>i libri</td><td>la casa</td><td>le case</td></tr>
<tr><td>s + cons., z…</td><td>lo studente</td><td>gli studenti</td><td>la zia</td><td>le zie</td></tr>
<tr><td>vowel</td><td>l'amico</td><td>gli amici</td><td>l'amica</td><td>le amiche</td></tr>
</table></div>
<p><span class="ex">lo / gli</span> come before <b>s + consonant, z, gn, ps, x, y</b>: <span class="ex">lo zaino, lo gnocco, lo psicologo, lo yogurt</span>.</p>
<p>The article follows the <b>word right after it</b>: <span class="ex">lo studente</span> but <span class="ex">il nuovo studente</span>; <span class="ex">gli amici</span> but <span class="ex">i vecchi amici</span>.</p>
<h4>The indefinite article: "a"</h4>
<p class="ex">un libro, un amico, uno studente, uno zaino<br>una casa, un'amica</p>
<p>The apostrophe is only for feminine words: <span class="ex">un'amica</span> <em>(a female friend)</em>, <span class="ex">un amico</span> <em>(a male friend)</em>.</p>
<h4>Plurals</h4>
<p class="ex">libro → libri <em>(-o → -i)</em><br>casa → case <em>(-a → -e)</em><br>problema → problemi <em>(masculine -a → -i)</em><br>fiore → fiori, notte → notti <em>(-e → -i)</em></p>
<p>No change after an accent, after a consonant and in short forms: <span class="ex">la città → le città, il caffè, il bar, lo sport, la foto, il cinema</span>.</p>
<p>Spelling: <span class="ex">amica → amiche</span> (always), <span class="ex">gioco → giochi</span> but <span class="ex">amico → amici</span>. Irregular: <span class="ex">l'uomo → gli uomini, la mano → le mani, l'uovo → le uova, il braccio → le braccia</span> (these two become feminine).</p>
<h4>Preposition + article</h4>
<div class="tbl"><table>
<tr><th></th><th>il</th><th>lo</th><th>l'</th><th>la</th><th>i</th><th>gli</th><th>le</th></tr>
<tr><td>di</td><td>del</td><td>dello</td><td>dell'</td><td>della</td><td>dei</td><td>degli</td><td>delle</td></tr>
<tr><td>a</td><td>al</td><td>allo</td><td>all'</td><td>alla</td><td>ai</td><td>agli</td><td>alle</td></tr>
<tr><td>da</td><td>dal</td><td>dallo</td><td>dall'</td><td>dalla</td><td>dai</td><td>dagli</td><td>dalle</td></tr>
<tr><td>in</td><td>nel</td><td>nello</td><td>nell'</td><td>nella</td><td>nei</td><td>negli</td><td>nelle</td></tr>
<tr><td>su</td><td>sul</td><td>sullo</td><td>sull'</td><td>sulla</td><td>sui</td><td>sugli</td><td>sulle</td></tr>
</table></div>
<p class="ex">il libro del professore, vado al mare, vengo dalla stazione, nella borsa, sugli scaffali</p>
<p><span class="ex">con</span> and <span class="ex">per</span> stay apart: <span class="ex">con il treno, per la mamma</span>.</p>
<h4>"Some": del, dei, delle</h4>
<p class="ex">Vorrei del pane. <em>(some bread)</em> Bevo dell'acqua. Ho comprato dei libri, degli zaini, delle mele.</p>
<p>After <span class="ex">non</span> it usually drops: <span class="ex">Non ho pane.</span></p>
<h4>Traps</h4>
<p><span class="ex">lo amico</span> → <span class="ex">l'amico</span> · <span class="ex">un'amico</span> → <span class="ex">un amico</span> · <span class="ex">il studente</span> → <span class="ex">lo studente</span> · <span class="ex">i amici</span> → <span class="ex">gli amici</span></p>
<div class="de-box"><b>German link:</b> German neuters become masculine or feminine: das Buch → il libro, das Auto → la macchina. Many genders differ: il sole (die Sonne), la luna (der Mond), il latte (die Milch), il mare (das Meer). Italian articles have no cases: del / al do the work of des / dem.</div>`,

pres:`
<h4>Regular verbs</h4>
<div class="tbl"><table>
<tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th><th>capire</th></tr>
<tr><td>io</td><td>parlo</td><td>prendo</td><td>dormo</td><td>capisco</td></tr>
<tr><td>tu</td><td>parli</td><td>prendi</td><td>dormi</td><td>capisci</td></tr>
<tr><td>lui, lei</td><td>parla</td><td>prende</td><td>dorme</td><td>capisce</td></tr>
<tr><td>noi</td><td>parliamo</td><td>prendiamo</td><td>dormiamo</td><td>capiamo</td></tr>
<tr><td>voi</td><td>parlate</td><td>prendete</td><td>dormite</td><td>capite</td></tr>
<tr><td>loro</td><td>parlano</td><td>prendono</td><td>dormono</td><td>capiscono</td></tr>
</table></div>
<p><b>-isc-</b> verbs (capire, finire, preferire, pulire, spedire) add -isc- everywhere except noi and voi. Spelling: <span class="ex">cercare → cerchi, cerchiamo; pagare → paghi; mangiare → mangi</span> (one i).</p>
<h4>essere and avere</h4>
<div class="tbl"><table>
<tr><th></th><th>essere <em>be</em></th><th>avere <em>have</em></th></tr>
<tr><td>io</td><td>sono</td><td>ho</td></tr>
<tr><td>tu</td><td>sei</td><td>hai</td></tr>
<tr><td>lui, lei</td><td>è</td><td>ha</td></tr>
<tr><td>noi</td><td>siamo</td><td>abbiamo</td></tr>
<tr><td>voi</td><td>siete</td><td>avete</td></tr>
<tr><td>loro</td><td>sono</td><td>hanno</td></tr>
</table></div>
<p>Write the accent and the h: <span class="ex">è</span> <em>(is)</em> ≠ <span class="ex">e</span> <em>(and)</em>; <span class="ex">ha</span> <em>(has)</em> ≠ <span class="ex">a</span> <em>(to)</em>.</p>
<h4>avere where English says "be"</h4>
<p class="ex">ho fame, ho sete, ho freddo, ho caldo, ho sonno, ho fretta, ho paura, ho ragione, ho torto, ho trent'anni, ho bisogno di…</p>
<p>The weather uses fare: <span class="ex">Fa freddo.</span> <em>(It's cold.)</em></p>
<h4>Common irregular verbs</h4>
<div class="tbl"><table>
<tr><th></th><th>andare</th><th>fare</th><th>venire</th><th>uscire</th></tr>
<tr><td>io</td><td>vado</td><td>faccio</td><td>vengo</td><td>esco</td></tr>
<tr><td>tu</td><td>vai</td><td>fai</td><td>vieni</td><td>esci</td></tr>
<tr><td>lui, lei</td><td>va</td><td>fa</td><td>viene</td><td>esce</td></tr>
<tr><td>noi</td><td>andiamo</td><td>facciamo</td><td>veniamo</td><td>usciamo</td></tr>
<tr><td>voi</td><td>andate</td><td>fate</td><td>venite</td><td>uscite</td></tr>
<tr><td>loro</td><td>vanno</td><td>fanno</td><td>vengono</td><td>escono</td></tr>
</table></div>
<p class="ex">stare: sto, stai, sta, stiamo, state, stanno<br>dare: do, dai, dà, diamo, date, danno<br>dire: dico, dici, dice, diciamo, dite, dicono<br>bere: bevo, bevi, beve, beviamo, bevete, bevono</p>
<h4>Right now: stare + gerund</h4>
<p>-are → <b>-ando</b>, -ere / -ire → <b>-endo</b>: <span class="ex">Sto mangiando. Stai leggendo? Stanno dormendo.</span> Irregular: <span class="ex">facendo, dicendo, bevendo</span>. The plain present works too: <span class="ex">Che fai? — Leggo.</span></p>
<h4>Present + da: "have been … for / since"</h4>
<p class="ex">Studio italiano da due anni. <em>(I have been studying Italian for two years.)</em><br>Abito qui da maggio. <em>(I've lived here since May.)</em></p>
<p>Still going on → present tense, not the past.</p>
<h4>Traps</h4>
<p>Leave out the subject pronoun: <span class="ex">Parlo italiano</span>, not <span class="ex">Io parlo</span> each time. <span class="ex">sono freddo</span> → <span class="ex">ho freddo</span>.</p>
<div class="de-box"><b>German link:</b> present + da = present + seit, the same tense: Ich lerne seit zwei Jahren = Studio da due anni. stare + gerund ≈ gerade: Sto mangiando = Ich esse gerade.</div>`,

pp:`
<div class="tbl"><table>
<tr><th></th><th>subject</th><th>direct</th><th>indirect</th><th>stressed</th></tr>
<tr><td>I</td><td>io</td><td>mi</td><td>mi</td><td>me</td></tr>
<tr><td>you</td><td>tu</td><td>ti</td><td>ti</td><td>te</td></tr>
<tr><td>he</td><td>lui</td><td>lo</td><td>gli</td><td>lui</td></tr>
<tr><td>she</td><td>lei</td><td>la</td><td>le</td><td>lei</td></tr>
<tr><td>you formal</td><td>Lei</td><td>La</td><td>Le</td><td>Lei</td></tr>
<tr><td>we</td><td>noi</td><td>ci</td><td>ci</td><td>noi</td></tr>
<tr><td>you pl.</td><td>voi</td><td>vi</td><td>vi</td><td>voi</td></tr>
<tr><td>they</td><td>loro</td><td>li (m.), le (f.)</td><td>gli</td><td>loro</td></tr>
</table></div>
<h4>Subject pronouns</h4>
<p>The verb ending already shows the person, so leave them out: <span class="ex">Abito a Roma.</span> Use them for contrast: <span class="ex">Io lavoro, tu no.</span></p>
<h4>Object pronouns go before the verb</h4>
<p class="ex">Lo vedo. <em>(I see him / it.)</em> La conosco. Gli telefono. <em>(I phone him.)</em> Le scrivo. <em>(I write to her.)</em> Non ti capisco.</p>
<p><span class="ex">lo / la</span> → <span class="ex">l'</span> before a vowel or h: <span class="ex">L'ho visto.</span></p>
<p>With an infinitive they join the end, or go before the modal: <span class="ex">Voglio vederlo = Lo voglio vedere.</span> <span class="ex">È difficile capirla.</span></p>
<h4>Stressed pronouns</h4>
<p>After prepositions and for emphasis: <span class="ex">con me, per te, da lui, senza di loro. Chiamo te, non lui!</span></p>
<h4>Formal Lei</h4>
<p>"You" to strangers is <span class="ex">Lei</span> with the verb in the 3rd person: <span class="ex">Come sta? Lei è di qui? La ringrazio. Le telefono domani.</span> For several people, use <span class="ex">voi</span>.</p>
<h4>Two pronouns together</h4>
<p>Indirect first; mi, ti, ci, vi become <b>me, te, ce, ve</b>; gli and le become <b>glie-</b>, written together:</p>
<div class="tbl"><table>
<tr><th></th><th>+ lo</th><th>+ la</th><th>+ li</th><th>+ le</th><th>+ ne</th></tr>
<tr><td>mi</td><td>me lo</td><td>me la</td><td>me li</td><td>me le</td><td>me ne</td></tr>
<tr><td>ti</td><td>te lo</td><td>te la</td><td>te li</td><td>te le</td><td>te ne</td></tr>
<tr><td>gli, le</td><td>glielo</td><td>gliela</td><td>glieli</td><td>gliele</td><td>gliene</td></tr>
<tr><td>ci</td><td>ce lo</td><td>ce la</td><td>ce li</td><td>ce le</td><td>ce ne</td></tr>
<tr><td>vi</td><td>ve lo</td><td>ve la</td><td>ve li</td><td>ve le</td><td>ve ne</td></tr>
</table></div>
<p class="ex">Me lo dai? <em>(Will you give it to me?)</em> Glielo do domani. <em>(I'll give it to him / her tomorrow.)</em></p>
<h4>Traps</h4>
<p>"to her" is <span class="ex">le</span>, not <span class="ex">gli</span>. <span class="ex">Amo te</span> only for emphasis; normally <span class="ex">Ti amo</span>.</p>
<div class="de-box"><b>German link:</b> mi / ti cover mich and mir, dich and dir; only the 3rd person splits like German: lo = ihn, gli = ihm, la = sie, le = ihr. Lei ≈ Sie, but singular with a singular verb: Lei è = Sie sind.</div>`,

adj:`
<h4>Two kinds</h4>
<div class="tbl"><table>
<tr><th></th><th>m. sg</th><th>f. sg</th><th>m. pl</th><th>f. pl</th></tr>
<tr><td>-o</td><td>rosso</td><td>rossa</td><td>rossi</td><td>rosse</td></tr>
<tr><td>-e</td><td>grande</td><td>grande</td><td>grandi</td><td>grandi</td></tr>
</table></div>
<p class="ex">un libro rosso, una macchina rossa, i fiori rossi, le case grandi<br>La pizza è buona. I ragazzi sono stanchi.</p>
<p>A mixed group takes the masculine plural: <span class="ex">ragazzi e ragazze simpatici</span>.</p>
<h4>Where it goes</h4>
<p>Usually after the noun: <span class="ex">una casa nuova, il vino rosso</span>. Some short common ones often come first: <span class="ex">bello, buono, grande, piccolo, nuovo, vecchio, brutto</span>.</p>
<h4>Spelling in the plural</h4>
<p class="ex">bianco → bianchi, bianca → bianche<br>lungo → lunghi, lunga → lunghe<br>simpatico → simpatici, pratico → pratici</p>
<p>The -ca / -ga feminine always keeps the hard sound (-che, -ghe).</p>
<p>Never change: <span class="ex">blu, rosa, viola, beige</span>: <span class="ex">le scarpe blu, i fiori rosa</span>.</p>
<h4>bello and buono before the noun</h4>
<p><span class="ex">bello</span> takes the shape of the article:</p>
<div class="tbl"><table>
<tr><th>article</th><th>bello</th></tr>
<tr><td>il</td><td>bel ragazzo</td></tr>
<tr><td>lo</td><td>bello zaino</td></tr>
<tr><td>l'</td><td>bell'uomo</td></tr>
<tr><td>la</td><td>bella casa</td></tr>
<tr><td>i</td><td>bei ragazzi</td></tr>
<tr><td>gli</td><td>begli occhi</td></tr>
<tr><td>le</td><td>belle case</td></tr>
</table></div>
<p><span class="ex">buono</span> takes the shape of <span class="ex">un</span>: <span class="ex">buon libro, buono studente, buon amico, buona idea, buon'amica</span>; plural <span class="ex">buoni, buone</span>.</p>
<p>After the noun or the verb they are regular: <span class="ex">un ragazzo bello, Il libro è buono.</span></p>
<div class="de-box"><b>German link:</b> German adjectives change only before the noun (ein roter Wagen, but der Wagen ist rot). Italian adjectives always agree: La macchina è rossa.</div>`,

num:`
<h4>0–20</h4>
<p class="ex">zero, uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci, undici, dodici, tredici, quattordici, quindici, sedici, diciassette, diciotto, diciannove, venti</p>
<h4>Tens and more</h4>
<p class="ex">trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta, cento, mille</p>
<p>Tens drop their vowel before <b>uno</b> and <b>otto</b>: <span class="ex">ventuno, ventotto, trentuno</span>. <b>tre</b> takes an accent at the end: <span class="ex">ventitré</span>. Written as one word: <span class="ex">centoventicinque</span>.</p>
<p><span class="ex">cento</span> never changes: <span class="ex">duecento</span>. <span class="ex">mille → duemila</span>. <span class="ex">un milione, due milioni di euro</span>.</p>
<p>Ordinals: <span class="ex">primo, secondo, terzo, quarto, quinto, sesto, settimo, ottavo, nono, decimo</span>, then -esimo: <span class="ex">undicesimo, ventesimo</span>. They agree: <span class="ex">la prima volta</span>.</p>
<h4>Telling the time</h4>
<p class="ex">Che ore sono? / Che ora è? <em>(What time is it?)</em><br>Sono le tre. Sono le otto e mezza. Sono le due e un quarto. Sono le cinque meno un quarto. <em>(4:45)</em><br>È l'una. È mezzogiorno. È mezzanotte.</p>
<p>"At": <span class="ex">A che ora? — Alle otto. All'una. A mezzogiorno.</span></p>
<h4>Dates and days</h4>
<p class="ex">Oggi è lunedì. Il primo maggio. Il 2 giugno <em>(il due giugno)</em>. Sono nato nel 1990.</p>
<p>Only the 1st is an ordinal. Days and months take no capital: <span class="ex">lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica; gennaio … dicembre</span>.</p>
<p><span class="ex">lunedì</span> = on Monday (this one), <span class="ex">il lunedì</span> = on Mondays (every week).</p>
<h4>Traps</h4>
<p><span class="ex">Sono le una</span> → <span class="ex">È l'una</span> · <span class="ex">il uno maggio</span> → <span class="ex">il primo maggio</span> · <span class="ex">ventiuno</span> → <span class="ex">ventuno</span></p>
<div class="de-box"><b>German link:</b> halb drei is 2:30 = <i>le due e mezza</i>, not le tre e mezza. Numbers go in the English order: einundzwanzig = ventuno.</div>`,

poss:`
<div class="tbl"><table>
<tr><th></th><th>m. sg</th><th>f. sg</th><th>m. pl</th><th>f. pl</th></tr>
<tr><td>my</td><td>il mio</td><td>la mia</td><td>i miei</td><td>le mie</td></tr>
<tr><td>your</td><td>il tuo</td><td>la tua</td><td>i tuoi</td><td>le tue</td></tr>
<tr><td>his, her, Your</td><td>il suo</td><td>la sua</td><td>i suoi</td><td>le sue</td></tr>
<tr><td>our</td><td>il nostro</td><td>la nostra</td><td>i nostri</td><td>le nostre</td></tr>
<tr><td>your pl.</td><td>il vostro</td><td>la vostra</td><td>i vostri</td><td>le vostre</td></tr>
<tr><td>their</td><td>il loro</td><td>la loro</td><td>i loro</td><td>le loro</td></tr>
</table></div>
<p>Use the article: <span class="ex">il mio libro, la mia casa, i miei amici</span>. <span class="ex">loro</span> never changes.</p>
<h4>It agrees with the thing, not the owner</h4>
<p class="ex">la sua casa <em>(his house or her house)</em><br>il suo libro <em>(her book or his book)</em></p>
<h4>Family: no article in the singular</h4>
<p class="ex">mia madre, tuo padre, suo fratello, nostra zia</p>
<p>But with the article: plurals <span class="ex">(i miei fratelli)</span>, <span class="ex">loro</span> <span class="ex">(il loro padre)</span>, and pet names and diminutives <span class="ex">(la mia mamma, il mio papà, la mia sorellina)</span>.</p>
<h4>On its own</h4>
<p class="ex">Di chi è? — È mio. <em>(It's mine.)</em><br>Il mio è rosso. <em>(Mine is red.)</em><br>un mio amico <em>(a friend of mine)</em> · a casa mia <em>(at my place)</em></p>
<h4>Traps</h4>
<p><span class="ex">la mia madre</span> → <span class="ex">mia madre</span> · <span class="ex">mio libro</span> → <span class="ex">il mio libro</span> · Marco's sister: <span class="ex">sua sorella</span>, not <span class="ex">suo sorella</span>.</p>
<div class="de-box"><b>German link:</b> German picks sein or ihr by the owner; Italian picks suo or sua by the thing: sua madre = seine <i>or</i> ihre Mutter. And Italian adds the article: mein Buch = il mio libro.</div>`,

dem:`
<h4>questo: this</h4>
<div class="tbl"><table>
<tr><th>m. sg</th><th>f. sg</th><th>m. pl</th><th>f. pl</th></tr>
<tr><td>questo</td><td>questa</td><td>questi</td><td>queste</td></tr>
</table></div>
<p class="ex">questo libro, questa casa, questi ragazzi, queste chiavi<br>quest'anno, quest'estate <em>(before a vowel, singular)</em></p>
<p>On its own: <span class="ex">Questo è mio. Questa è Anna.</span> <em>(This is Anna.)</em></p>
<h4>quello: that</h4>
<p>Before a noun it takes the shape of the article:</p>
<div class="tbl"><table>
<tr><th>article</th><th>quello</th></tr>
<tr><td>il</td><td>quel libro</td></tr>
<tr><td>lo</td><td>quello zaino</td></tr>
<tr><td>l'</td><td>quell'albero, quell'amica</td></tr>
<tr><td>la</td><td>quella casa</td></tr>
<tr><td>i</td><td>quei libri</td></tr>
<tr><td>gli</td><td>quegli studenti</td></tr>
<tr><td>le</td><td>quelle case</td></tr>
</table></div>
<p>On its own: <span class="ex">quello, quella, quelli, quelle</span>: <span class="ex">Quale vuoi? — Quello.</span> <em>(That one.)</em> Never <span class="ex">quel</span> alone.</p>
<h4>Here and there</h4>
<p class="ex">qui / qua <em>(here)</em>, lì / là <em>(there)</em>: questo qui, quella lì</p>
<div class="de-box"><b>German link:</b> questo ≈ dieser / das hier, quello ≈ der da / jener. quel / quello change like the article, which German doesn't do.</div>`,

qw:`
<div class="tbl"><table>
<tr><th>English</th><th>Italian</th></tr>
<tr><td>who</td><td>chi</td></tr>
<tr><td>what</td><td>che cosa, cosa, che</td></tr>
<tr><td>where</td><td>dove</td></tr>
<tr><td>when</td><td>quando</td></tr>
<tr><td>how</td><td>come</td></tr>
<tr><td>why, because</td><td>perché</td></tr>
<tr><td>which, what</td><td>quale, quali</td></tr>
<tr><td>how much, many</td><td>quanto, -a, -i, -e</td></tr>
</table></div>
<p class="ex">Chi è? Che cosa fai? Dove abiti? Come stai? Perché ridi? — Perché sono felice. Qual è il tuo numero? Quanto costa? Quanti anni hai?</p>
<p><span class="ex">quanto</span> agrees with its noun: <span class="ex">Quante sorelle hai?</span> <span class="ex">qual è</span> has no apostrophe.</p>
<h4>Preposition first</h4>
<p class="ex">Di dove sei? <em>(Where are you from?)</em><br>Con chi esci? <em>(Who are you going out with?)</em><br>A che ora? Da quanto tempo? Di chi è? <em>(Whose is it?)</em></p>
<h4>Word order</h4>
<p>A yes/no question is just the sentence with a rising voice: <span class="ex">Parli italiano?</span> After a question word the subject usually follows the verb: <span class="ex">Dove abita Marco?</span></p>
<h4>Traps</h4>
<p>"What's your name?" = <span class="ex">Come ti chiami?</span> "What is it like?" = <span class="ex">Com'è?</span> "Where are you from?" = <span class="ex">Di dove sei?</span>, not <span class="ex">Dove sei da?</span></p>
<div class="de-box"><b>German link:</b> woher = di dove / da dove, welcher = quale, wie viel / wie viele = quanto / quanti. perché is both warum and weil.</div>`,

neg:`
<h4>non</h4>
<p><span class="ex">non</span> goes before the verb and before its pronouns:</p>
<p class="ex">Non parlo tedesco. Non lo so. Non mi piace. Non l'ho visto.</p>
<h4>Double negatives are correct</h4>
<div class="tbl"><table>
<tr><th>non …</th><th>means</th></tr>
<tr><td>niente, nulla</td><td>nothing</td></tr>
<tr><td>nessuno</td><td>nobody</td></tr>
<tr><td>mai</td><td>never</td></tr>
<tr><td>più</td><td>no longer</td></tr>
<tr><td>ancora</td><td>not yet</td></tr>
<tr><td>neanche, nemmeno</td><td>not even, neither</td></tr>
<tr><td>né … né</td><td>neither … nor</td></tr>
</table></div>
<p class="ex">Non c'è niente. Non vedo nessuno. Non sono mai stato a Roma. Non abito più qui. Non è ancora arrivato. Non lo so neanche io. Non bevo né vino né birra.</p>
<p>At the start of the sentence there is no <span class="ex">non</span>: <span class="ex">Nessuno lo sa. Niente è facile. Mai!</span></p>
<p>In the passato prossimo: <span class="ex">mai, più, ancora</span> sit before the participle, <span class="ex">niente, nessuno</span> after it: <span class="ex">Non ho mai visto… Non ho visto nessuno. Non ho mangiato niente.</span></p>
<h4>nessuno before a noun</h4>
<p>Singular only, shaped like <span class="ex">un</span>: <span class="ex">nessun libro, nessuno studente, nessuna idea, nessun'amica</span>.</p>
<div class="de-box"><b>German link:</b> German uses one negative word (Ich sehe niemanden); Italian needs non as well: Non vedo nessuno. nicht mehr = non … più, noch nie = non … mai, noch nicht = non … ancora.</div>`,

cine:`
<h4>c'è, ci sono: there is, there are</h4>
<p class="ex">C'è un bar qui vicino. Ci sono due bagni.<br>C'è Marco? <em>(Is Marco there?)</em> Che cosa c'è? <em>(What's the matter?)</em></p>
<p>Past: <span class="ex">c'era, c'erano</span> (description), <span class="ex">c'è stato, ci sono stati</span> (an event).</p>
<h4>ci = there</h4>
<p>Replaces a place already named (a, in + place):</p>
<p class="ex">Vai a Roma? — Sì, ci vado domani. Ci sono stato l'anno scorso. Ci abito da anni.</p>
<p>Also <span class="ex">a</span> + a thing: <span class="ex">Ci penso io.</span> <em>(I'll take care of it.)</em> <span class="ex">Non ci credo.</span></p>
<h4>ne = of it, of them</h4>
<p>Needed when you name a quantity without the noun:</p>
<p class="ex">Quanti caffè bevi? — Ne bevo tre. <em>(I drink three of them.)</em><br>Hai del pane? — Sì, ne ho. / No, non ne ho.</p>
<p>Also <span class="ex">di</span> + a thing: <span class="ex">Che ne pensi?</span> <em>(What do you think of it?)</em> <span class="ex">Ne parliamo domani.</span></p>
<p>In the past the participle agrees with what ne stands for: <span class="ex">Ne ho mangiati tre</span> (biscotti).</p>
<h4>Where they go</h4>
<p>Like other pronouns: before the verb, or joined to an infinitive: <span class="ex">Voglio andarci.</span> With another pronoun: <span class="ex">ce n'è uno, ce ne sono tre, me ne vado</span>.</p>
<h4>Set phrases</h4>
<p class="ex">Ci vuole un'ora. / Ci vogliono due ore. <em>(It takes an hour / two hours.)</em><br>Ci metto mezz'ora. <em>(It takes me half an hour.)</em><br>Ce l'ho. <em>(I've got it.)</em><br>Me ne vado. <em>(I'm leaving.)</em><br>Non ne posso più. <em>(I can't take it any more.)</em></p>
<h4>Traps</h4>
<p><span class="ex">Ho tre</span> → <span class="ex">Ne ho tre</span>. <span class="ex">Ci sono un problema</span> → <span class="ex">C'è un problema</span>.</p>
<div class="de-box"><b>German link:</b> ne ≈ davon (Ich will zwei davon = Ne voglio due); ci ≈ dort / dahin or daran (Ich denke daran = Ci penso). es gibt = c'è / ci sono, but Italian changes with the number.</div>`,

modal:`
<div class="tbl"><table>
<tr><th></th><th>potere</th><th>volere</th><th>dovere</th><th>sapere</th></tr>
<tr><td>io</td><td>posso</td><td>voglio</td><td>devo</td><td>so</td></tr>
<tr><td>tu</td><td>puoi</td><td>vuoi</td><td>devi</td><td>sai</td></tr>
<tr><td>lui, lei</td><td>può</td><td>vuole</td><td>deve</td><td>sa</td></tr>
<tr><td>noi</td><td>possiamo</td><td>vogliamo</td><td>dobbiamo</td><td>sappiamo</td></tr>
<tr><td>voi</td><td>potete</td><td>volete</td><td>dovete</td><td>sapete</td></tr>
<tr><td>loro</td><td>possono</td><td>vogliono</td><td>devono</td><td>sanno</td></tr>
</table></div>
<p>They take a plain infinitive, no <span class="ex">a</span> or <span class="ex">di</span>: <span class="ex">Posso entrare? Voglio partire. Devo lavorare.</span></p>
<h4>"Can" and "know": three verbs</h4>
<p><span class="ex">sapere</span>: a skill or a fact: <span class="ex">So nuotare. So che è vero. Non lo so.</span></p>
<p><span class="ex">potere</span>: able or allowed now: <span class="ex">Oggi non posso nuotare, ho mal di gola.</span></p>
<p><span class="ex">conoscere</span>: a person or a place: <span class="ex">Conosco Marco. Conosci Roma?</span></p>
<h4>Polite</h4>
<p><span class="ex">Voglio un caffè</span> sounds blunt; say <span class="ex">Vorrei un caffè</span> or <span class="ex">Posso avere un caffè?</span></p>
<h4>In the past</h4>
<p>The modal takes the auxiliary of the verb after it: <span class="ex">Ho dovuto lavorare</span> but <span class="ex">Sono dovuto partire</span>.</p>
<div class="de-box"><b>German link:</b> wissen = sapere and kennen = conoscere, the same split as German. können is potere or sapere: Ich kann schwimmen (a skill) = So nuotare. müssen and sollen are both dovere.</div>`,

refl:`
<h4>Present</h4>
<div class="tbl"><table>
<tr><th></th><th>alzarsi <em>get up</em></th><th>sedersi <em>sit down</em></th></tr>
<tr><td>io</td><td>mi alzo</td><td>mi siedo</td></tr>
<tr><td>tu</td><td>ti alzi</td><td>ti siedi</td></tr>
<tr><td>lui, lei</td><td>si alza</td><td>si siede</td></tr>
<tr><td>noi</td><td>ci alziamo</td><td>ci sediamo</td></tr>
<tr><td>voi</td><td>vi alzate</td><td>vi sedete</td></tr>
<tr><td>loro</td><td>si alzano</td><td>si siedono</td></tr>
</table></div>
<p class="ex">chiamarsi, svegliarsi, vestirsi, lavarsi, divertirsi, sentirsi, ricordarsi, sbagliarsi, preoccuparsi</p>
<p>Many are reflexive only in Italian: <span class="ex">Mi chiamo Anna.</span> <em>(My name is Anna.)</em> <span class="ex">Mi sveglio alle sette.</span> <em>(I wake up at seven.)</em></p>
<p>Body parts take the article, not a possessive: <span class="ex">Mi lavo le mani.</span></p>
<p>With an infinitive: <span class="ex">Devo alzarmi presto = Mi devo alzare presto.</span></p>
<h4>Past: always essere</h4>
<p class="ex">Mi sono alzato. <em>(Marco)</em> Mi sono alzata. <em>(Anna)</em><br>Ci siamo divertiti. Le ragazze si sono vestite.</p>
<p>Each other: <span class="ex">Ci vediamo domani. Si sono conosciuti a Roma.</span></p>
<h4>si: "one", "people"</h4>
<p class="ex">Si mangia bene qui. <em>(You eat well here.)</em> In Italia si parla italiano. Come si dice "spoon"?</p>
<p>With a thing the verb agrees with it: <span class="ex">Si vende una casa. Si vendono case. Si affittano camere.</span></p>
<h4>Traps</h4>
<p><span class="ex">Mi ho alzato</span> → <span class="ex">Mi sono alzato</span> · <span class="ex">Si vende case</span> → <span class="ex">Si vendono case</span></p>
<div class="de-box"><b>German link:</b> sich waschen = lavarsi, sich erinnern = ricordarsi, Ich wasche mir die Hände = Mi lavo le mani. But the past takes essere, not haben: Ich habe mich gesetzt = Mi sono seduto. man = si: Man isst hier gut = Si mangia bene qui.</div>`,

piac:`
<h4>The liked thing is the subject</h4>
<p class="ex">Mi piace il caffè. Mi piace leggere.<br>Mi piacciono i gatti. <em>(plural thing → piacciono)</em><br>Non mi piace. Ti piace?</p>
<h4>Who likes it</h4>
<div class="tbl"><table>
<tr><th>person</th><th>short</th><th>stressed</th></tr>
<tr><td>I</td><td>mi piace</td><td>a me piace</td></tr>
<tr><td>you</td><td>ti piace</td><td>a te piace</td></tr>
<tr><td>he</td><td>gli piace</td><td>a lui piace</td></tr>
<tr><td>she</td><td>le piace</td><td>a lei piace</td></tr>
<tr><td>you formal</td><td>Le piace</td><td>a Lei piace</td></tr>
<tr><td>we</td><td>ci piace</td><td>a noi piace</td></tr>
<tr><td>you pl.</td><td>vi piace</td><td>a voi piace</td></tr>
<tr><td>they</td><td>gli piace</td><td>a loro piace</td></tr>
</table></div>
<p class="ex">A Marco piace la pizza. Ai miei genitori piacciono i film gialli. A me piace, a te no.</p>
<p><span class="ex">Ti piaccio?</span> <em>(Do you like me?)</em> — piacere has all persons: piaccio, piaci, piace…</p>
<h4>In the past: essere</h4>
<p class="ex">Mi è piaciuto il film. Mi è piaciuta la pizza.<br>Mi sono piaciuti i libri. Mi sono piaciute le canzoni.</p>
<h4>Verbs that work the same way</h4>
<p class="ex">mi manca <em>(I miss)</em>: Mi manchi. <em>(I miss you.)</em><br>mi serve <em>(I need)</em>, mi interessa, mi sembra, mi dispiace, mi fa male la testa</p>
<h4>Traps</h4>
<p><span class="ex">Io piaccio la pizza</span> → <span class="ex">Mi piace la pizza</span> · <span class="ex">Mi piace i libri</span> → <span class="ex">Mi piacciono i libri</span> · <span class="ex">Gli piace</span> for "she likes" → <span class="ex">Le piace</span></p>
<div class="de-box"><b>German link:</b> piacere works like gefallen: Der Film gefällt mir = Mi piace il film; Die Bücher gefallen mir = Mi piacciono i libri; Du fehlst mir = Mi manchi. But the past takes essere: hat gefallen = è piaciuto.</div>`,

prep:`
<p><span class="ex">di</span>: of; where you are from (with essere); about: <span class="ex">il libro di Marco, Sono di Roma, una tazza di tè, parlare di</span></p>
<p><span class="ex">a</span>: to or in a town; set places; times: <span class="ex">Vado a Milano, Abito a Roma, a casa, a scuola, alle otto</span></p>
<p><span class="ex">in</span>: countries, regions, rooms, streets, transport, months: <span class="ex">in Italia, in Toscana, in cucina, in via Roma, in treno, in agosto</span></p>
<p><span class="ex">da</span>: from; to or at someone's place; since: <span class="ex">Vengo da Napoli, Vado dal medico, da Marco, da un anno</span></p>
<p><span class="ex">per</span>: for; through; in order to: <span class="ex">per te, per due ore, Passo per Roma, Studio per l'esame</span></p>
<p><span class="ex">fra / tra</span>: in (future time); between: <span class="ex">Parto fra due giorni. tra amici</span></p>
<p><span class="ex">con, su</span>: with; on, about: <span class="ex">con Anna, sul tavolo, un libro sulla Sicilia</span></p>
<p>With an article they join: <span class="ex">del, al, dal, nel, sul</span> (table on the Articles sheet).</p>
<h4>Time: per, da, fra, fa</h4>
<p class="ex">Ho lavorato per due ore. <em>(finished)</em><br>Lavoro qui da due anni. <em>(still going on)</em><br>Parto fra due giorni. <em>(in two days)</em><br>Sono arrivato due giorni fa. <em>(two days ago)</em></p>
<h4>Verb + a / di + infinitive</h4>
<p><b>+ a</b>: <span class="ex">cominciare a, continuare a, imparare a, provare a, riuscire a, aiutare a, andare a</span><br><b>+ di</b>: <span class="ex">finire di, cercare di, decidere di, smettere di, sperare di, dimenticare di, avere voglia di</span><br><b>nothing</b>: <span class="ex">volere, potere, dovere, sapere, preferire, piacere</span></p>
<p class="ex">Comincio a capire. Cerco di dormire. Vado a mangiare. Preferisco restare.</p>
<h4>Traps</h4>
<p><span class="ex">Vengo di Napoli</span> → <span class="ex">Vengo da Napoli</span> (but <span class="ex">Sono di Napoli</span>) · <span class="ex">a Italia</span> → <span class="ex">in Italia</span> · <span class="ex">Studio italiano per due anni</span> (still going on) → <span class="ex">da due anni</span></p>
<div class="de-box"><b>German link:</b> da with people = zu / bei: zum Arzt = dal medico, bei Marco = da Marco. seit = da, vor zwei Tagen = due giorni fa, in zwei Tagen = fra due giorni. nach Mailand = a Milano, but nach Italien = in Italia.</div>`,

past:`
<h4>Passato prossimo: avere / essere + participle</h4>
<p>Participles: -are → <b>-ato</b>, -ere → <b>-uto</b>, -ire → <b>-ito</b>: <span class="ex">parlato, venduto, dormito</span>.</p>
<p class="ex">Ho mangiato una pizza. Abbiamo dormito bene. Sono andato al mare.</p>
<h4>avere or essere?</h4>
<p><b>avere</b>: most verbs, and every verb with a direct object.</p>
<p><b>essere</b>: going, coming and staying (<span class="ex">andare, venire, arrivare, partire, uscire, entrare, tornare, restare, rimanere, stare</span>), changes (<span class="ex">nascere, morire, diventare</span>), <span class="ex">essere</span> itself, <span class="ex">piacere, succedere, costare</span> and every reflexive verb.</p>
<p>Some take both: <span class="ex">Ho finito il lavoro / Il film è finito. Ho cominciato / La lezione è cominciata.</span></p>
<h4>Agreement</h4>
<p>With <b>essere</b> the participle agrees with the subject:</p>
<p class="ex">Marco è partito. Maria è partita. Siamo arrivati. Le ragazze sono uscite.</p>
<p>With <b>avere</b> it agrees only with <span class="ex">lo, la, li, le, ne</span> before it:</p>
<p class="ex">L'ho vista. <em>(Anna)</em> Li ho comprati. Le ho invitate. Ne ho mangiati due.</p>
<h4>Irregular participles</h4>
<p class="ex">fare&nbsp;→&nbsp;fatto · dire&nbsp;→&nbsp;detto · vedere&nbsp;→&nbsp;visto · prendere&nbsp;→&nbsp;preso · mettere&nbsp;→&nbsp;messo · scrivere&nbsp;→&nbsp;scritto · leggere&nbsp;→&nbsp;letto · venire&nbsp;→&nbsp;venuto · essere&nbsp;→&nbsp;stato · aprire&nbsp;→&nbsp;aperto · chiudere&nbsp;→&nbsp;chiuso · bere&nbsp;→&nbsp;bevuto · rimanere&nbsp;→&nbsp;rimasto · nascere&nbsp;→&nbsp;nato · morire&nbsp;→&nbsp;morto · chiedere&nbsp;→&nbsp;chiesto · rispondere&nbsp;→&nbsp;risposto · scegliere&nbsp;→&nbsp;scelto · perdere&nbsp;→&nbsp;perso · decidere&nbsp;→&nbsp;deciso · vivere&nbsp;→&nbsp;vissuto</p>
<h4>Imperfetto</h4>
<div class="tbl"><table>
<tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th><th>essere</th></tr>
<tr><td>io</td><td>parlavo</td><td>prendevo</td><td>dormivo</td><td>ero</td></tr>
<tr><td>tu</td><td>parlavi</td><td>prendevi</td><td>dormivi</td><td>eri</td></tr>
<tr><td>lui, lei</td><td>parlava</td><td>prendeva</td><td>dormiva</td><td>era</td></tr>
<tr><td>noi</td><td>parlavamo</td><td>prendevamo</td><td>dormivamo</td><td>eravamo</td></tr>
<tr><td>voi</td><td>parlavate</td><td>prendevate</td><td>dormivate</td><td>eravate</td></tr>
<tr><td>loro</td><td>parlavano</td><td>prendevano</td><td>dormivano</td><td>erano</td></tr>
</table></div>
<p>Also <span class="ex">facevo, dicevo, bevevo</span>.</p>
<h4>Which one?</h4>
<p><b>Passato prossimo</b>: a finished event, how long, how often: <span class="ex">Ieri ho lavorato otto ore. Sono stato a Roma tre volte.</span></p>
<p><b>Imperfetto</b>: background, description, habit, something going on: <span class="ex">Da bambino giocavo a calcio. Era tardi e pioveva.</span></p>
<p class="ex">Leggevo quando è arrivato Marco. <em>(I was reading when Marco arrived.)</em></p>
<h4>Trapassato: before another past event</h4>
<p class="ex">Quando sono arrivato, il treno era già partito. Avevo già mangiato.</p>
<h4>Traps</h4>
<p><span class="ex">Ho andato</span> → <span class="ex">Sono andato</span> · <span class="ex">Sono mangiato</span> → <span class="ex">Ho mangiato</span> · <span class="ex">Maria è partito</span> → <span class="ex">Maria è partita</span></p>
<div class="de-box"><b>German link:</b> the haben / sein choice is familiar: ich bin gegangen = sono andato, ich bin geblieben = sono rimasto. Different: reflexives (ich habe mich gewaschen = mi sono lavato), gefallen (hat gefallen = è piaciuto), kosten (hat gekostet = è costato). German Perfekt vs Präteritum is mostly style; Italian passato prossimo vs imperfetto changes the meaning: Ich hatte keine Zeit = Non avevo tempo.</div>`,

fut:`
<h4>Forms</h4>
<div class="tbl"><table>
<tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th></tr>
<tr><td>io</td><td>parlerò</td><td>prenderò</td><td>dormirò</td></tr>
<tr><td>tu</td><td>parlerai</td><td>prenderai</td><td>dormirai</td></tr>
<tr><td>lui, lei</td><td>parlerà</td><td>prenderà</td><td>dormirà</td></tr>
<tr><td>noi</td><td>parleremo</td><td>prenderemo</td><td>dormiremo</td></tr>
<tr><td>voi</td><td>parlerete</td><td>prenderete</td><td>dormirete</td></tr>
<tr><td>loro</td><td>parleranno</td><td>prenderanno</td><td>dormiranno</td></tr>
</table></div>
<p>-are verbs change a to <b>e</b>: <span class="ex">parlerò</span>, not <span class="ex">parlarò</span>. Spelling: <span class="ex">cercherò, pagherò, mangerò, comincerò</span>.</p>
<p>The accent is the ending: <span class="ex">parlerò</span> <em>(I will speak)</em> needs it.</p>
<h4>Irregular</h4>
<p class="ex">essere&nbsp;→&nbsp;sarò · avere&nbsp;→&nbsp;avrò · andare&nbsp;→&nbsp;andrò · fare&nbsp;→&nbsp;farò · dare&nbsp;→&nbsp;darò · stare&nbsp;→&nbsp;starò · venire&nbsp;→&nbsp;verrò · volere&nbsp;→&nbsp;vorrò · bere&nbsp;→&nbsp;berrò · potere&nbsp;→&nbsp;potrò · dovere&nbsp;→&nbsp;dovrò · sapere&nbsp;→&nbsp;saprò · vedere&nbsp;→&nbsp;vedrò · vivere&nbsp;→&nbsp;vivrò · rimanere&nbsp;→&nbsp;rimarrò</p>
<h4>When to use it</h4>
<p>Plans are often in the present: <span class="ex">Domani parto.</span> The future is for predictions and promises: <span class="ex">Domani pioverà. Ti chiamerò.</span></p>
<p>Guesses about now: <span class="ex">Sarà a casa.</span> <em>(He's probably at home.)</em> <span class="ex">Avrà trent'anni.</span> <em>(She must be about thirty.)</em></p>
<p>After <span class="ex">quando</span> and <span class="ex">se</span> about the future: <span class="ex">Quando arriverò, ti chiamerò. Se avrò tempo, verrò.</span></p>
<div class="de-box"><b>German link:</b> as in German, the present often does: Morgen fahre ich = Domani parto. Sarà a casa = Er wird wohl zu Hause sein. After wenn German uses the present; Italian the future: Wenn ich ankomme = Quando arriverò.</div>`,

imp:`
<h4>Forms</h4>
<div class="tbl"><table>
<tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th><th>finire</th></tr>
<tr><td>tu</td><td>parla!</td><td>prendi!</td><td>dormi!</td><td>finisci!</td></tr>
<tr><td>noi</td><td>parliamo!</td><td>prendiamo!</td><td>dormiamo!</td><td>finiamo!</td></tr>
<tr><td>voi</td><td>parlate!</td><td>prendete!</td><td>dormite!</td><td>finite!</td></tr>
</table></div>
<p>Only the tu form of -are verbs differs from the present (<span class="ex">parla</span>, not <span class="ex">parli</span>).</p>
<h4>Don't…</h4>
<p>tu: <span class="ex">non</span> + infinitive: <span class="ex">Non parlare! Non preoccuparti!</span> noi, voi: <span class="ex">Non parlate!</span></p>
<h4>Irregular</h4>
<p class="ex">andare&nbsp;→&nbsp;va' / vai · fare&nbsp;→&nbsp;fa' / fai · dare&nbsp;→&nbsp;da' / dai · stare&nbsp;→&nbsp;sta' / stai · dire&nbsp;→&nbsp;di' · venire&nbsp;→&nbsp;vieni · uscire&nbsp;→&nbsp;esci · essere&nbsp;→&nbsp;sii, siate · avere&nbsp;→&nbsp;abbi, abbiate</p>
<h4>With pronouns</h4>
<p>Joined to the end of tu, noi, voi: <span class="ex">Alzati! Sedetevi! Andiamoci! Fallo! Dammelo!</span></p>
<p>After <span class="ex">va', fa', da', sta', di'</span> the consonant doubles (not with gli): <span class="ex">dimmi, fammi, dallo, vacci</span>, but <span class="ex">dagli</span>.</p>
<p>Negative: either place: <span class="ex">Non farlo! = Non lo fare!</span></p>
<h4>Formal (Lei)</h4>
<p>Uses the congiuntivo, with pronouns before it:</p>
<p class="ex">Venga! Prenda! Scusi! Mi dica. Si accomodi. Non si preoccupi.</p>
<h4>Traps</h4>
<p><span class="ex">Non parla!</span> means "he doesn't speak" → <span class="ex">Non parlare!</span> · <span class="ex">Dimi</span> → <span class="ex">Dimmi</span> · <span class="ex">Scusa</span> is for tu, <span class="ex">Scusi</span> for Lei.</p>
<div class="de-box"><b>German link:</b> Kommen Sie! = Venga! (no pronoun). Sprich nicht! = Non parlare! (infinitive). Setz dich! = Siediti!</div>`,

cond:`
<h4>Forms</h4>
<p>Same stem as the future + <b>-ei, -esti, -ebbe, -emmo, -este, -ebbero</b>:</p>
<div class="tbl"><table>
<tr><th></th><th>parlare</th><th>essere</th><th>volere</th></tr>
<tr><td>io</td><td>parlerei</td><td>sarei</td><td>vorrei</td></tr>
<tr><td>tu</td><td>parleresti</td><td>saresti</td><td>vorresti</td></tr>
<tr><td>lui, lei</td><td>parlerebbe</td><td>sarebbe</td><td>vorrebbe</td></tr>
<tr><td>noi</td><td>parleremmo</td><td>saremmo</td><td>vorremmo</td></tr>
<tr><td>voi</td><td>parlereste</td><td>sareste</td><td>vorreste</td></tr>
<tr><td>loro</td><td>parlerebbero</td><td>sarebbero</td><td>vorrebbero</td></tr>
</table></div>
<p class="ex">avrei, andrei, farei, verrei, potrei, dovrei, saprei, berrei</p>
<p>noi has <b>mm</b>: <span class="ex">parleremmo</span> <em>(we would speak)</em> ≠ <span class="ex">parleremo</span> <em>(we will speak)</em>.</p>
<h4>Polite requests, wishes, advice</h4>
<p class="ex">Vorrei un caffè. <em>(I'd like a coffee.)</em><br>Potrebbe aiutarmi? <em>(Could you help me?)</em><br>Mi piacerebbe venire. Dovresti dormire di più. <em>(You should…)</em></p>
<h4>Condizionale passato</h4>
<p><span class="ex">avrei / sarei</span> + participle: <span class="ex">Avrei voluto venire.</span> <em>(I would have liked to come.)</em> <span class="ex">Sarei venuto, ma ero malato.</span></p>
<p>"Would" after a past verb also takes it: <span class="ex">Ha detto che sarebbe venuto.</span> <em>(He said he would come.)</em></p>
<h4>Traps</h4>
<p><span class="ex">Ha detto che verrebbe</span> → <span class="ex">Ha detto che sarebbe venuto</span> · <span class="ex">Voglio</span> in a shop → <span class="ex">Vorrei</span></p>
<div class="de-box"><b>German link:</b> vorrei = ich möchte / hätte gern, potrebbe = könnten Sie, dovresti = du solltest. Er sagte, er würde kommen = Ha detto che sarebbe venuto: Italian needs the past form.</div>`,

comp:`
<h4>più / meno … di</h4>
<p>Before a noun, pronoun or number:</p>
<p class="ex">Marco è più alto di Luca. Roma è più grande di Milano.<br>Il treno è meno caro dell'aereo. Più di tre ore.</p>
<h4>più / meno … che</h4>
<p>Comparing two adjectives, verbs, or words after a preposition:</p>
<p class="ex">È più bello che utile. Mi piace più leggere che guardare la TV.<br>Fa più caldo a Roma che a Milano.</p>
<h4>as … as</h4>
<p class="ex">È alto come suo padre. (così … come)<br>È tanto simpatico quanto intelligente. (tanto … quanto)</p>
<h4>The most</h4>
<p class="ex">il più alto della classe · la città più bella d'Italia · i ragazzi meno stanchi</p>
<p>"in" after a superlative is <span class="ex">di</span>. Very: <b>-issimo</b>: <span class="ex">bellissimo, carissima, buonissimo, lunghissimo, facilissimo</span>.</p>
<h4>better, worse</h4>
<div class="tbl"><table>
<tr><th></th><th>adjective</th><th>adverb</th></tr>
<tr><td>better</td><td>migliore, il migliore</td><td>meglio</td></tr>
<tr><td>worse</td><td>peggiore, il peggiore</td><td>peggio</td></tr>
</table></div>
<p class="ex">Il film è migliore del libro. Canta meglio di me. Oggi sto meglio.</p>
<p>Also <span class="ex">maggiore</span> <em>(older)</em> and <span class="ex">minore</span> <em>(younger)</em>: <span class="ex">mio fratello maggiore</span>.</p>
<h4>Traps</h4>
<p><span class="ex">più meglio</span> → <span class="ex">meglio</span> · <span class="ex">più alto che Luca</span> → <span class="ex">più alto di Luca</span> · <span class="ex">Sto migliore</span> → <span class="ex">Sto meglio</span></p>
<div class="de-box"><b>German link:</b> als = di or che, so … wie = così … come. German has one "besser"; Italian has two: der bessere Film = il film migliore, er singt besser = canta meglio.</div>`,

rel:`
<h4>che: who, which, that</h4>
<p>For the subject and the direct object; never after a preposition:</p>
<p class="ex">il ragazzo che parla · il libro che leggo · la ragazza che ho conosciuto</p>
<p>It can't be left out: "the book I read" = <span class="ex">il libro che leggo</span>.</p>
<h4>preposition + cui</h4>
<p class="ex">la città in cui vivo · l'amico con cui parlo · la ragazza a cui scrivo<br>il film di cui parlavo · il motivo per cui</p>
<p><span class="ex">cui</span> never changes. <span class="ex">in cui</span> for a place = <span class="ex">dove</span>: <span class="ex">la città dove vivo</span>. Formal: <span class="ex">il quale, la quale, i quali, le quali</span> (<span class="ex">nella quale</span>).</p>
<h4>chi: whoever, people who</h4>
<p class="ex">Chi cerca trova. <em>(Whoever seeks finds.)</em> Chi vuole, può venire.</p>
<p>Singular verb.</p>
<h4>quello che, ciò che: what</h4>
<p class="ex">Non capisco quello che dici. Fa ciò che vuole. Tutto quello che ho.</p>
<h4>Traps</h4>
<p>The preposition goes at the front: <span class="ex">la ragazza che ho parlato con</span> → <span class="ex">la ragazza con cui ho parlato</span> · <span class="ex">il libro che ti ho parlato</span> → <span class="ex">il libro di cui ti ho parlato</span></p>
<div class="de-box"><b>German link:</b> German der / den / dem change with the case; Italian uses che for der and den, preposition + cui for mit dem, von dem. Wer sucht, der findet = Chi cerca trova. was = quello che: Ich verstehe nicht, was du sagst = Non capisco quello che dici.</div>`,

subj:`
<h4>Congiuntivo presente</h4>
<div class="tbl"><table>
<tr><th>che…</th><th>parlare</th><th>prendere</th><th>dormire</th><th>finire</th></tr>
<tr><td>io, tu, lui</td><td>parli</td><td>prenda</td><td>dorma</td><td>finisca</td></tr>
<tr><td>noi</td><td>parliamo</td><td>prendiamo</td><td>dormiamo</td><td>finiamo</td></tr>
<tr><td>voi</td><td>parliate</td><td>prendiate</td><td>dormiate</td><td>finiate</td></tr>
<tr><td>loro</td><td>parlino</td><td>prendano</td><td>dormano</td><td>finiscano</td></tr>
</table></div>
<p>-are verbs take <b>-i</b>, -ere and -ire take <b>-a</b>. The three singular forms are the same, so add a pronoun if needed: <span class="ex">che tu parli</span>.</p>
<h4>Irregular</h4>
<p class="ex">essere&nbsp;→&nbsp;sia, siamo, siate, siano<br>avere&nbsp;→&nbsp;abbia, abbiamo, abbiate, abbiano<br>andare&nbsp;→&nbsp;vada · fare&nbsp;→&nbsp;faccia · venire&nbsp;→&nbsp;venga · uscire&nbsp;→&nbsp;esca · potere&nbsp;→&nbsp;possa · volere&nbsp;→&nbsp;voglia · dovere&nbsp;→&nbsp;debba · sapere&nbsp;→&nbsp;sappia · dare&nbsp;→&nbsp;dia · stare&nbsp;→&nbsp;stia · dire&nbsp;→&nbsp;dica</p>
<h4>When: after che with…</h4>
<p><b>opinion, doubt:</b> <span class="ex">penso che, credo che, mi sembra che, non sono sicuro che, dubito che</span><br><b>wish, will:</b> <span class="ex">voglio che, spero che, preferisco che</span><br><b>feeling:</b> <span class="ex">sono contento che, ho paura che, mi dispiace che</span><br><b>necessity, possibility:</b> <span class="ex">è importante che, bisogna che, è meglio che, è possibile che</span></p>
<p class="ex">Penso che sia vero. Spero che tu stia bene. È importante che veniate.</p>
<p>After these conjunctions: <span class="ex">benché, sebbene</span> <em>(although)</em>, <span class="ex">prima che</span> <em>(before)</em>, <span class="ex">affinché</span> <em>(so that)</em>, <span class="ex">a meno che</span> <em>(unless)</em>, <span class="ex">senza che</span> <em>(without)</em>.</p>
<h4>When not</h4>
<p>Certainty takes the indicative: <span class="ex">So che è vero. Sono sicuro che viene.</span></p>
<p>Same subject in both parts → <span class="ex">di</span> + infinitive: <span class="ex">Penso di venire.</span> <em>(I think I'll come.)</em> <span class="ex">Spero di vederti. Prima di partire.</span></p>
<h4>Traps</h4>
<p><span class="ex">Penso che è vero</span> → <span class="ex">Penso che sia vero</span> · <span class="ex">Voglio che tu vieni</span> → <span class="ex">Voglio che tu venga</span> · <span class="ex">Spero che io possa</span> → <span class="ex">Spero di potere</span></p>
<div class="de-box"><b>German link:</b> Konjunktiv I and II don't show where the congiuntivo goes. Ich glaube, dass er krank ist (indicative) = Credo che sia malato (congiuntivo): the word before che decides.</div>`,
};
const VOCAB = [   // themes; the ids are the noun themes (NOUNS) and the word items' (FALLBACK_VOCAB)
  {id:'family',  name:'Family & relationships', ro:'la famiglia'},
  {id:'food',    name:'Food & restaurants',     ro:'il cibo'},
  {id:'shopping',name:'Shopping & money',       ro:'la spesa'},
  {id:'clothes', name:'Clothes',                ro:'i vestiti'},
  {id:'home',    name:'Home & renting',         ro:'la casa'},
  {id:'town',    name:'Town & directions',      ro:'la città'},
  {id:'travel',  name:'Travel & transport',     ro:'i viaggi'},
  {id:'health',  name:'Health & the doctor',    ro:'la salute'},
  {id:'weather', name:'Weather & seasons',      ro:'il tempo'},
  {id:'time',    name:'Time & appointments',    ro:'gli appuntamenti'},
  {id:'work',    name:'Work & the office',      ro:'il lavoro'},
  {id:'hobbies', name:'Hobbies & sport',        ro:'il tempo libero'},
  {id:'culture', name:'Italian culture & holidays', ro:'le feste'},
];
/* NOUNS:BEGIN — generated by scripts/build-nouns.js from data/it/nouns-core.txt; do not edit by hand.
   Noun forms from Wiktionary (https://en.wiktionary.org), via kaikki.org, adapted. Licence: CC BY-SA 4.0
   (https://creativecommons.org/licenses/by-sa/4.0/). Row: [gender, gloss, theme, pl, gp]. */
const NOUNS={"uomo":["m","man, person","family","uomini",""],
"donna":["f","woman","family","donne",""],
"bambino":["m","child, little boy","family","bambini",""],
"bambina":["f","little girl","family","bambine",""],
"ragazzo":["m","boy, young man","family","ragazzi",""],
"ragazza":["f","girl, young woman","family","ragazze",""],
"madre":["f","mother","family","madri",""],
"padre":["m","father","family","padri",""],
"mamma":["f","mum","family","mamme",""],
"papà":["m","dad","family","papà",""],
"genitore":["m","parent","family","genitori",""],
"figlio":["m","son","family","figli",""],
"figlia":["f","daughter","family","figlie",""],
"fratello":["m","brother","family","fratelli",""],
"sorella":["f","sister","family","sorelle",""],
"nonno":["m","grandfather","family","nonni",""],
"nonna":["f","grandmother","family","nonne",""],
"zio":["m","uncle","family","zii",""],
"zia":["f","aunt","family","zie",""],
"cugino":["m","cousin","family","cugini",""],
"cugina":["f","cousin (female)","family","cugine",""],
"nipote":["m","nephew, niece, grandchild","family","nipoti",""],
"marito":["m","husband","family","mariti",""],
"moglie":["f","wife","family","mogli",""],
"famiglia":["f","family","family","famiglie",""],
"amico":["m","friend","family","amici",""],
"amica":["f","friend (female)","family","amiche",""],
"fidanzato":["m","boyfriend, fiancé","family","fidanzati",""],
"fidanzata":["f","girlfriend, fiancée","family","fidanzate",""],
"vicino":["m","neighbour","family","vicini",""],
"gente":["f","people","family","genti",""],
"persona":["f","person","family","persone",""],
"signore":["m","gentleman, sir","family","signori",""],
"signora":["f","lady, madam","family","signore",""],
"re":["m","king","family","re",""],
"regina":["f","queen","family","regine",""],
"dio":["m","god","family","dei",""],
"nome":["m","name","family","nomi",""],
"compleanno":["m","birthday","family","compleanni",""],
"matrimonio":["m","wedding, marriage","family","matrimoni",""],
"cane":["m","dog","family","cani",""],
"gatto":["m","cat","family","gatti",""],
"animale":["m","animal","family","animali",""],
"cavallo":["m","horse","family","cavalli",""],
"uccello":["m","bird","family","uccelli",""],
"pesce":["m","fish","family","pesci",""],
"corpo":["m","body","health","corpi",""],
"testa":["f","head","health","teste",""],
"faccia":["f","face","health","facce",""],
"occhio":["m","eye","health","occhi",""],
"orecchio":["m","ear","health","orecchie","f"],
"naso":["m","nose","health","nasi",""],
"bocca":["f","mouth","health","bocche",""],
"dente":["m","tooth","health","denti",""],
"capello":["m","hair (one hair)","health","capelli",""],
"collo":["m","neck","health","colli",""],
"spalla":["f","shoulder","health","spalle",""],
"braccio":["m","arm","health","braccia","f"],
"mano":["f","hand","health","mani",""],
"dito":["m","finger","health","dita","f"],
"gamba":["f","leg","health","gambe",""],
"ginocchio":["m","knee","health","ginocchia","f"],
"piede":["m","foot","health","piedi",""],
"cuore":["m","heart","health","cuori",""],
"stomaco":["m","stomach","health","stomaci/stomachi",""],
"schiena":["f","back","health","schiene",""],
"pelle":["f","skin","health","pelli",""],
"sangue":["m","blood","health","sangui",""],
"osso":["m","bone","health","ossa","f"],
"labbro":["m","lip","health","labbra","f"],
"salute":["f","health","health","saluti",""],
"malattia":["f","illness","health","malattie",""],
"febbre":["f","fever","health","febbri",""],
"dolore":["m","pain","health","dolori",""],
"medico":["m","doctor","health","medici",""],
"dottore":["m","doctor","health","dottori",""],
"infermiera":["f","nurse","health","infermiere",""],
"ospedale":["m","hospital","health","ospedali",""],
"farmacia":["f","chemist's, pharmacy","health","farmacie",""],
"medicina":["f","medicine","health","medicine",""],
"ricetta":["f","prescription, recipe","health","ricette",""],
"sonno":["m","sleep","health","sonni",""],
"paura":["f","fear","health","paure",""],
"cibo":["m","food","food","cibi",""],
"pane":["m","bread","food","pani",""],
"acqua":["f","water","food","acque",""],
"latte":["m","milk","food","latti",""],
"caffè":["m","coffee","food","caffè",""],
"tè":["m","tea","food","tè",""],
"vino":["m","wine","food","vini",""],
"birra":["f","beer","food","birre",""],
"succo":["m","juice","food","succhi",""],
"uovo":["m","egg","food","uova","f"],
"formaggio":["m","cheese","food","formaggi",""],
"burro":["m","butter","food","burri",""],
"carne":["f","meat","food","carni",""],
"pollo":["m","chicken","food","polli",""],
"prosciutto":["m","ham","food","prosciutti",""],
"pasta":["f","pasta","food","paste",""],
"riso":["m","rice","food","risi",""],
"pizza":["f","pizza","food","pizze",""],
"panino":["m","sandwich, roll","food","panini",""],
"zuppa":["f","soup","food","zuppe",""],
"insalata":["f","salad","food","insalate",""],
"frutta":["f","fruit","food","frutte",""],
"mela":["f","apple","food","mele",""],
"arancia":["f","orange","food","arance",""],
"banana":["f","banana","food","banane",""],
"limone":["m","lemon","food","limoni",""],
"fragola":["f","strawberry","food","fragole",""],
"verdura":["f","vegetables","food","verdure",""],
"patata":["f","potato","food","patate",""],
"pomodoro":["m","tomato","food","pomodori/pomidoro/pomidori",""],
"cipolla":["f","onion","food","cipolle",""],
"zucchero":["m","sugar","food","zuccheri",""],
"sale":["m","salt","food","sali",""],
"olio":["m","oil","food","oli",""],
"dolce":["m","dessert, sweet","food","dolci",""],
"torta":["f","cake","food","torte",""],
"gelato":["m","ice cream","food","gelati",""],
"cioccolato":["m","chocolate","food","cioccolati",""],
"biscotto":["m","biscuit","food","biscotti",""],
"colazione":["f","breakfast","food","colazioni",""],
"pranzo":["m","lunch","food","pranzi",""],
"cena":["f","dinner","food","cene",""],
"pasto":["m","meal","food","pasti",""],
"ristorante":["m","restaurant","food","ristoranti",""],
"bar":["m","bar, café","food","bar",""],
"cameriere":["m","waiter","food","camerieri",""],
"menù":["m","menu","food","menù",""],
"conto":["m","bill","food","conti",""],
"bicchiere":["m","glass","food","bicchieri",""],
"bottiglia":["f","bottle","food","bottiglie",""],
"tazza":["f","cup","food","tazze",""],
"piatto":["m","plate, dish","food","piatti",""],
"forchetta":["f","fork","food","forchette",""],
"coltello":["m","knife","food","coltelli",""],
"cucchiaio":["m","spoon","food","cucchiai",""],
"casa":["f","house, home","home","case",""],
"appartamento":["m","flat, apartment","home","appartamenti",""],
"stanza":["f","room","home","stanze",""],
"camera":["f","bedroom, room","home","camere",""],
"cucina":["f","kitchen","home","cucine",""],
"bagno":["m","bathroom","home","bagni",""],
"salotto":["m","living room","home","salotti",""],
"porta":["f","door","home","porte",""],
"finestra":["f","window","home","finestre",""],
"muro":["m","wall","home","muri",""],
"pavimento":["m","floor","home","pavimenti",""],
"scala":["f","staircase, ladder","home","scale",""],
"piano":["m","floor, storey","home","piani",""],
"tetto":["m","roof","home","tetti",""],
"giardino":["m","garden","home","giardini",""],
"letto":["m","bed","home","letti",""],
"tavolo":["m","table","home","tavoli",""],
"sedia":["f","chair","home","sedie",""],
"divano":["m","sofa","home","divani",""],
"armadio":["m","wardrobe","home","armadi",""],
"specchio":["m","mirror","home","specchi",""],
"lampada":["f","lamp","home","lampade",""],
"frigorifero":["m","fridge","home","frigoriferi",""],
"forno":["m","oven","home","forni",""],
"chiave":["f","key","home","chiavi",""],
"luce":["f","light","home","luci",""],
"fuoco":["m","fire","home","fuochi/fuocora",""],
"doccia":["f","shower","home","docce",""],
"asciugamano":["m","towel","home","asciugamani",""],
"sapone":["m","soap","home","saponi",""],
"spazzolino":["m","toothbrush","home","spazzolini",""],
"orologio":["m","clock, watch","home","orologi",""],
"regalo":["m","present, gift","home","regali",""],
"scatola":["f","box","home","scatole",""],
"borsa":["f","bag, handbag","home","borse",""],
"zaino":["m","backpack","home","zaini",""],
"ombrello":["m","umbrella","home","ombrelli",""],
"cosa":["f","thing","home","cose",""],
"oggetto":["m","object","home","oggetti",""],
"vestito":["m","dress, suit","clothes","vestiti",""],
"camicia":["f","shirt","clothes","camicie",""],
"maglietta":["f","T-shirt","clothes","magliette",""],
"maglione":["m","jumper","clothes","maglioni",""],
"giacca":["f","jacket","clothes","giacche",""],
"cappotto":["m","coat","clothes","cappotti",""],
"gonna":["f","skirt","clothes","gonne",""],
"scarpa":["f","shoe","clothes","scarpe",""],
"calza":["f","sock","clothes","calze",""],
"cappello":["m","hat","clothes","cappelli",""],
"sciarpa":["f","scarf","clothes","sciarpe",""],
"guanto":["m","glove","clothes","guanti",""],
"anello":["m","ring","clothes","anelli",""],
"negozio":["m","shop","shopping","negozi",""],
"supermercato":["m","supermarket","shopping","supermercati",""],
"mercato":["m","market","shopping","mercati",""],
"prezzo":["m","price","shopping","prezzi",""],
"denaro":["m","money","shopping","denari",""],
"euro":["m","euro","shopping","euri",""],
"moneta":["f","coin","shopping","monete",""],
"carta":["f","paper, card","shopping","carte",""],
"cliente":["m","customer","shopping","clienti",""],
"taglia":["f","size (clothes)","shopping","taglie",""],
"sconto":["m","discount","shopping","sconti",""],
"scontrino":["m","receipt","shopping","scontrini",""],
"pacco":["m","parcel","shopping","pacchi",""],
"città":["f","town, city","town","città",""],
"paese":["m","country, village","town","paesi",""],
"villaggio":["m","village","town","villaggi",""],
"strada":["f","street, road","town","strade",""],
"via":["f","street","town","vie",""],
"piazza":["f","square","town","piazze",""],
"ponte":["m","bridge","town","ponti",""],
"chiesa":["f","church","town","chiese",""],
"museo":["m","museum","town","musei",""],
"teatro":["m","theatre","town","teatri",""],
"cinema":["m","cinema","town","cinema",""],
"banca":["f","bank","town","banche",""],
"posta":["f","post office, mail","town","poste",""],
"ufficio":["m","office","town","uffici",""],
"scuola":["f","school","town","scuole",""],
"università":["f","university","town","università",""],
"biblioteca":["f","library","town","biblioteche",""],
"parco":["m","park","town","parchi",""],
"albergo":["m","hotel","town","alberghi",""],
"hotel":["m","hotel","town","hotel",""],
"edificio":["m","building","town","edifici",""],
"palazzo":["m","building, palace","town","palazzi",""],
"centro":["m","centre","town","centri",""],
"quartiere":["m","district, neighbourhood","town","quartieri",""],
"angolo":["m","corner","town","angoli",""],
"polizia":["f","police","town","polizie",""],
"poliziotto":["m","police officer","town","poliziotti",""],
"semaforo":["m","traffic light","town","semafori",""],
"traffico":["m","traffic","town","traffici",""],
"mondo":["m","world","town","mondi",""],
"stato":["m","state","town","stati",""],
"governo":["m","government","town","governi",""],
"legge":["f","law","town","leggi",""],
"guerra":["f","war","town","guerre",""],
"pace":["f","peace","town","paci",""],
"viaggio":["m","journey, trip","travel","viaggi",""],
"vacanza":["f","holiday","travel","vacanze",""],
"treno":["m","train","travel","treni",""],
"stazione":["f","station","travel","stazioni",""],
"binario":["m","platform, track","travel","binari",""],
"autobus":["m","bus","travel","autobus",""],
"macchina":["f","car","travel","macchine",""],
"auto":["f","car","travel","auto",""],
"bicicletta":["f","bicycle","travel","biciclette",""],
"moto":["f","motorbike","travel","moto",""],
"aereo":["m","aeroplane","travel","aerei",""],
"aeroporto":["m","airport","travel","aeroporti",""],
"volo":["m","flight","travel","voli",""],
"nave":["f","ship","travel","navi",""],
"barca":["f","boat","travel","barche",""],
"porto":["m","harbour","travel","porti",""],
"biglietto":["m","ticket","travel","biglietti",""],
"valigia":["f","suitcase","travel","valigie/valige",""],
"passaporto":["m","passport","travel","passaporti",""],
"mappa":["f","map","travel","mappe",""],
"turista":["m","tourist","travel","turisti",""],
"straniero":["m","foreigner","travel","stranieri",""],
"lingua":["f","language, tongue","travel","lingue",""],
"mare":["m","sea","travel","mari",""],
"spiaggia":["f","beach","travel","spiagge",""],
"montagna":["f","mountain","travel","montagne",""],
"lago":["m","lake","travel","laghi",""],
"fiume":["m","river","travel","fiumi",""],
"isola":["f","island","travel","isole",""],
"campagna":["f","countryside","travel","campagne",""],
"bosco":["m","wood, forest","travel","boschi",""],
"albero":["m","tree","travel","alberi",""],
"fiore":["m","flower","travel","fiori",""],
"erba":["f","grass","travel","erbe",""],
"pietra":["f","stone","travel","pietre",""],
"terra":["f","earth, ground","travel","terre",""],
"nord":["m","north","travel","nord",""],
"sud":["m","south","travel","sud",""],
"tempo":["m","weather, time","weather","tempi",""],
"sole":["m","sun","weather","soli",""],
"pioggia":["f","rain","weather","piogge",""],
"neve":["f","snow","weather","nevi",""],
"vento":["m","wind","weather","venti",""],
"nuvola":["f","cloud","weather","nuvole",""],
"cielo":["m","sky","weather","cieli",""],
"temperatura":["f","temperature","weather","temperature",""],
"caldo":["m","heat","weather","caldi",""],
"freddo":["m","cold","weather","freddi",""],
"aria":["f","air","weather","arie",""],
"stella":["f","star","weather","stelle",""],
"luna":["f","moon","weather","lune",""],
"estate":["f","summer","weather","estati",""],
"inverno":["m","winter","weather","inverni",""],
"primavera":["f","spring","weather","primavere",""],
"autunno":["m","autumn","weather","autunni",""],
"stagione":["f","season","weather","stagioni",""],
"giorno":["m","day","time","giorni",""],
"notte":["f","night","time","notti",""],
"mattina":["f","morning","time","mattine",""],
"pomeriggio":["m","afternoon","time","pomeriggi",""],
"sera":["f","evening","time","sere",""],
"settimana":["f","week","time","settimane",""],
"mese":["m","month","time","mesi",""],
"anno":["m","year","time","anni",""],
"ora":["f","hour","time","ore",""],
"minuto":["m","minute","time","minuti",""],
"secondo":["m","second","time","secondi",""],
"momento":["m","moment","time","momenti",""],
"volta":["f","time (occasion)","time","volte",""],
"data":["f","date","time","date",""],
"fine":["f","end","time","fini",""],
"inizio":["m","beginning","time","inizi",""],
"passato":["m","past","time","passati",""],
"futuro":["m","future","time","futuri",""],
"domenica":["f","Sunday","time","domeniche",""],
"sabato":["m","Saturday","time","sabati",""],
"festa":["f","party, holiday","time","feste",""],
"appuntamento":["m","appointment, date","time","appuntamenti",""],
"ritardo":["m","delay","time","ritardi",""],
"lavoro":["m","work, job","work","lavori",""],
"capo":["m","boss, head","work","capi",""],
"collega":["m","colleague","work","colleghi",""],
"direttore":["m","director, manager","work","direttori",""],
"impiegato":["m","clerk, employee","work","impiegati",""],
"operaio":["m","worker","work","operai",""],
"avvocato":["m","lawyer","work","avvocati",""],
"giudice":["m","judge","work","giudici",""],
"insegnante":["m","teacher","work","insegnanti",""],
"professore":["m","teacher, professor","work","professori",""],
"studente":["m","student","work","studenti",""],
"studentessa":["f","student (female)","work","studentesse",""],
"scienziato":["m","scientist","work","scienziati",""],
"artista":["m","artist","work","artisti",""],
"giornalista":["m","journalist","work","giornalisti",""],
"cuoco":["m","cook","work","cuochi",""],
"autista":["m","driver","work","autisti",""],
"soldato":["m","soldier","work","soldati",""],
"problema":["m","problem","work","problemi",""],
"programma":["m","programme, plan","work","programmi",""],
"sistema":["m","system","work","sistemi",""],
"tema":["m","theme, essay","work","temi",""],
"idea":["f","idea","work","idee",""],
"progetto":["m","project","work","progetti",""],
"riunione":["f","meeting","work","riunioni",""],
"lettera":["f","letter","work","lettere",""],
"messaggio":["m","message","work","messaggi",""],
"telefono":["m","telephone","work","telefoni",""],
"cellulare":["m","mobile phone","work","cellulari",""],
"computer":["m","computer","work","computer",""],
"email":["m","email","work","email",""],
"foto":["f","photo","work","foto",""],
"libro":["m","book","work","libri",""],
"quaderno":["m","exercise book","work","quaderni",""],
"penna":["f","pen","work","penne",""],
"matita":["f","pencil","work","matite",""],
"pagina":["f","page","work","pagine",""],
"parola":["f","word","work","parole",""],
"frase":["f","sentence","work","frasi",""],
"domanda":["f","question","work","domande",""],
"risposta":["f","answer","work","risposte",""],
"errore":["m","mistake","work","errori",""],
"esame":["m","exam","work","esami",""],
"lezione":["f","lesson","work","lezioni",""],
"classe":["f","class","work","classi",""],
"esempio":["m","example","work","esempi",""],
"numero":["m","number","work","numeri",""],
"società":["f","company, society","work","società",""],
"azienda":["f","firm, company","work","aziende",""],
"fabbrica":["f","factory","work","fabbriche",""],
"stipendio":["m","salary","work","stipendi",""],
"affare":["m","deal, business","work","affari",""],
"contratto":["m","contract","work","contratti",""],
"musica":["f","music","culture","musiche",""],
"canzone":["f","song","culture","canzoni",""],
"film":["m","film","culture","film",""],
"storia":["f","story, history","culture","storie",""],
"racconto":["m","short story","culture","racconti",""],
"giornale":["m","newspaper","culture","giornali",""],
"rivista":["f","magazine","culture","riviste",""],
"notizia":["f","piece of news","culture","notizie",""],
"arte":["f","art","culture","arti",""],
"quadro":["m","painting","culture","quadri",""],
"attore":["m","actor","culture","attori",""],
"attrice":["f","actress","culture","attrici",""],
"cantante":["m","singer","culture","cantanti",""],
"spettacolo":["m","show","culture","spettacoli",""],
"gioco":["m","game","hobbies","giochi",""],
"sport":["m","sport","hobbies","sport",""],
"calcio":["m","football","hobbies","calci",""],
"squadra":["f","team","hobbies","squadre",""],
"partita":["f","match, game","hobbies","partite",""],
"palla":["f","ball","hobbies","palle",""],
"pallone":["m","football (ball)","hobbies","palloni",""],
"televisione":["f","television","hobbies","televisioni",""],
"radio":["f","radio","hobbies","radio",""],
"chitarra":["f","guitar","hobbies","chitarre",""],
"pianoforte":["m","piano","hobbies","pianoforti",""],
"ballo":["m","dance","hobbies","balli",""],
"corsa":["f","run, race","hobbies","corse",""],
"nuoto":["m","swimming","hobbies","nuoti",""],
"piscina":["f","swimming pool","hobbies","piscine",""],
"palestra":["f","gym","hobbies","palestre",""],
"giro":["m","tour, ride","hobbies","giri",""],
"passeggiata":["f","walk","hobbies","passeggiate",""],
"vita":["f","life","culture","vite",""],
"morte":["f","death","culture","morti",""],
"amore":["m","love","culture","amori",""],
"anima":["f","soul","culture","anime",""],
"verità":["f","truth","culture","verità",""],
"bugia":["f","lie","culture","bugie",""],
"pensiero":["m","thought","culture","pensieri",""],
"sogno":["m","dream","culture","sogni",""],
"ricordo":["m","memory","culture","ricordi",""],
"speranza":["f","hope","culture","speranze",""],
"fortuna":["f","luck","culture","fortune",""],
"felicità":["f","happiness","culture","felicità",""],
"libertà":["f","freedom","culture","libertà",""],
"sorpresa":["f","surprise","culture","sorprese",""],
"favore":["m","favour","culture","favori",""],
"aiuto":["m","help","culture","aiuti",""],
"consiglio":["m","advice","culture","consigli",""],
"motivo":["m","reason","culture","motivi",""],
"modo":["m","way, manner","culture","modi",""],
"parte":["f","part","culture","parti",""],
"posto":["m","place, seat","culture","posti",""],
"luogo":["m","place","culture","luoghi",""],
"lato":["m","side","culture","lati",""],
"mezzo":["m","middle, means","culture","mezzi",""],
"colore":["m","colour","culture","colori",""],
"voce":["f","voice","culture","voci",""],
"rumore":["m","noise","culture","rumori",""],
"silenzio":["m","silence","culture","silenzi",""],
"odore":["m","smell","culture","odori",""],
"crisi":["f","crisis","culture","crisi",""],
"analisi":["f","analysis","culture","analisi",""],
"gnocco":["m","dumpling (gnocchi)","food","gnocchi",""],
"yogurt":["m","yoghurt","food","yogurt",""],
"psicologo":["m","psychologist","work","psicologi",""]};
/* NOUNS:END */

/* VERBS:BEGIN */
// Generated by scripts/build-dict.js from Wiktionary (CC BY-SA 4.0) — do not edit.
// Row: infinitive | gloss | auxiliary (avere / essere, the first listed) | past participle | presente ×6 | imperfetto ×6 | futuro ×6 | condizionale ×6 | congiuntivo presente ×6 (without "che") | imperativo tu,voi
const VERBS=["essere|be|essere|stato|sono,sei,è,siamo,siete,sono|ero,eri,era,eravamo,eravate,erano|sarò,sarai,sarà,saremo,sarete,saranno|sarei,saresti,sarebbe,saremmo,sareste,sarebbero|sia,sia,sia,siamo,siate,siano|sii,siate",
"avere|have|avere|avuto|ho,hai,ha,abbiamo,avete,hanno|avevo,avevi,aveva,avevamo,avevate,avevano|avrò,avrai,avrà,avremo,avrete,avranno|avrei,avresti,avrebbe,avremmo,avreste,avrebbero|abbia,abbia,abbia,abbiamo,abbiate,abbiano|abbi,abbiate",
"andare|go|essere|andato|vado,vai,va,andiamo,andate,vanno|andavo,andavi,andava,andavamo,andavate,andavano|andrò,andrai,andrà,andremo,andrete,andranno|andrei,andresti,andrebbe,andremmo,andreste,andrebbero|vada,vada,vada,andiamo,andiate,vadano|vai,andate",
"fare|do|avere|fatto|faccio,fai,fa,facciamo,fate,fanno|facevo,facevi,faceva,facevamo,facevate,facevano|farò,farai,farà,faremo,farete,faranno|farei,faresti,farebbe,faremmo,fareste,farebbero|faccia,faccia,faccia,facciamo,facciate,facciano|fai,fate",
"potere|can, could; to be able to|avere|potuto|posso,puoi,può,possiamo,potete,possono|potevo,potevi,poteva,potevamo,potevate,potevano|potrò,potrai,potrà,potremo,potrete,potranno|potrei,potresti,potrebbe,potremmo,potreste,potrebbero|possa,possa,possa,possiamo,possiate,possano|-,-",
"volere|want|avere|voluto|voglio,vuoi,vuole,vogliamo,volete,vogliono|volevo,volevi,voleva,volevamo,volevate,volevano|vorrò,vorrai,vorrà,vorremo,vorrete,vorranno|vorrei,vorresti,vorrebbe,vorremmo,vorreste,vorrebbero|voglia,voglia,voglia,vogliamo,vogliate,vogliano|vogli,vogliate",
"stare|stay, remain|essere|stato|sto,stai,sta,stiamo,state,stanno|stavo,stavi,stava,stavamo,stavate,stavano|starò,starai,starà,staremo,starete,staranno|starei,staresti,starebbe,staremmo,stareste,starebbero|stia,stia,stia,stiamo,stiate,stiano|stai,state",
"dovere|owe|avere|dovuto|devo,devi,deve,dobbiamo,dovete,devono|dovevo,dovevi,doveva,dovevamo,dovevate,dovevano|dovrò,dovrai,dovrà,dovremo,dovrete,dovranno|dovrei,dovresti,dovrebbe,dovremmo,dovreste,dovrebbero|debba,debba,debba,dobbiamo,dobbiate,debbano|-,-",
"dire|utter with one's voice)|avere|detto|dico,dici,dice,diciamo,dite,dicono|dicevo,dicevi,diceva,dicevamo,dicevate,dicevano|dirò,dirai,dirà,diremo,direte,diranno|direi,diresti,direbbe,diremmo,direste,direbbero|dica,dica,dica,diciamo,diciate,dicano|di',dite",
"sapere|know (information)|avere|saputo|so,sai,sa,sappiamo,sapete,sanno|sapevo,sapevi,sapeva,sapevamo,sapevate,sapevano|saprò,saprai,saprà,sapremo,saprete,sapranno|saprei,sapresti,saprebbe,sapremmo,sapreste,saprebbero|sappia,sappia,sappia,sappiamo,sappiate,sappiano|sappi,sappiate",
"pensare|think|avere|pensato|penso,pensi,pensa,pensiamo,pensate,pensano|pensavo,pensavi,pensava,pensavamo,pensavate,pensavano|penserò,penserai,penserà,penseremo,penserete,penseranno|penserei,penseresti,penserebbe,penseremmo,pensereste,penserebbero|pensi,pensi,pensi,pensiamo,pensiate,pensino|pensa,pensate",
"vedere|see|avere|visto|vedo,vedi,vede,vediamo,vedete,vedono|vedevo,vedevi,vedeva,vedevamo,vedevate,vedevano|vedrò,vedrai,vedrà,vedremo,vedrete,vedranno|vedrei,vedresti,vedrebbe,vedremmo,vedreste,vedrebbero|veda,veda,veda,vediamo,vediate,vedano|vedi,vedete",
"venire|come|essere|venuto|vengo,vieni,viene,veniamo,venite,vengono|venivo,venivi,veniva,venivamo,venivate,venivano|verrò,verrai,verrà,verremo,verrete,verranno|verrei,verresti,verrebbe,verremmo,verreste,verrebbero|venga,venga,venga,veniamo,veniate,vengano|vieni,venite",
"parlare|talk, speak|avere|parlato|parlo,parli,parla,parliamo,parlate,parlano|parlavo,parlavi,parlava,parlavamo,parlavate,parlavano|parlerò,parlerai,parlerà,parleremo,parlerete,parleranno|parlerei,parleresti,parlerebbe,parleremmo,parlereste,parlerebbero|parli,parli,parli,parliamo,parliate,parlino|parla,parlate",
"sentire|feel|avere|sentito|sento,senti,sente,sentiamo,sentite,sentono|sentivo,sentivi,sentiva,sentivamo,sentivate,sentivano|sentirò,sentirai,sentirà,sentiremo,sentirete,sentiranno|sentirei,sentiresti,sentirebbe,sentiremmo,sentireste,sentirebbero|senta,senta,senta,sentiamo,sentiate,sentano|senti,sentite",
"lavorare|work; to labor|avere|lavorato|lavoro,lavori,lavora,lavoriamo,lavorate,lavorano|lavoravo,lavoravi,lavorava,lavoravamo,lavoravate,lavoravano|lavorerò,lavorerai,lavorerà,lavoreremo,lavorerete,lavoreranno|lavorerei,lavoreresti,lavorerebbe,lavoreremmo,lavorereste,lavorerebbero|lavori,lavori,lavori,lavoriamo,lavoriate,lavorino|lavora,lavorate",
"capire|understand|avere|capito|capisco,capisci,capisce,capiamo,capite,capiscono|capivo,capivi,capiva,capivamo,capivate,capivano|capirò,capirai,capirà,capiremo,capirete,capiranno|capirei,capiresti,capirebbe,capiremmo,capireste,capirebbero|capisca,capisca,capisca,capiamo,capiate,capiscano|capisci,capite",
"piacere|be pleasing to|essere|piaciuto|piaccio,piaci,piace,piacciamo,piacete,piacciono|piacevo,piacevi,piaceva,piacevamo,piacevate,piacevano|piacerò,piacerai,piacerà,piaceremo,piacerete,piaceranno|piacerei,piaceresti,piacerebbe,piaceremmo,piacereste,piacerebbero|piaccia,piaccia,piaccia,piacciamo,piacciate,piacciano|piaci,piacete",
"prendere|take, hold, pick up, get|avere|preso|prendo,prendi,prende,prendiamo,prendete,prendono|prendevo,prendevi,prendeva,prendevamo,prendevate,prendevano|prenderò,prenderai,prenderà,prenderemo,prenderete,prenderanno|prenderei,prenderesti,prenderebbe,prenderemmo,prendereste,prenderebbero|prenda,prenda,prenda,prendiamo,prendiate,prendano|prendi,prendete",
"aspettare|wait for, await, wait|avere|aspettato|aspetto,aspetti,aspetta,aspettiamo,aspettate,aspettano|aspettavo,aspettavi,aspettava,aspettavamo,aspettavate,aspettavano|aspetterò,aspetterai,aspetterà,aspetteremo,aspetterete,aspetteranno|aspetterei,aspetteresti,aspetterebbe,aspetteremmo,aspettereste,aspetterebbero|aspetti,aspetti,aspetti,aspettiamo,aspettiate,aspettino|aspetta,aspettate",
"sembrare|seem, look (like), appear|essere|sembrato|sembro,sembri,sembra,sembriamo,sembrate,sembrano|sembravo,sembravi,sembrava,sembravamo,sembravate,sembravano|sembrerò,sembrerai,sembrerà,sembreremo,sembrerete,sembreranno|sembrerei,sembreresti,sembrerebbe,sembreremmo,sembrereste,sembrerebbero|sembri,sembri,sembri,sembriamo,sembriate,sembrino|sembra,sembrate",
"lasciare|leave|avere|lasciato|lascio,lasci,lascia,lasciamo,lasciate,lasciano|lasciavo,lasciavi,lasciava,lasciavamo,lasciavate,lasciavano|lascerò,lascerai,lascerà,lasceremo,lascerete,lasceranno|lascerei,lasceresti,lascerebbe,lasceremmo,lascereste,lascerebbero|lasci,lasci,lasci,lasciamo,lasciate,lascino|lascia,lasciate",
"tornare|return, come back|essere|tornato|torno,torni,torna,torniamo,tornate,tornano|tornavo,tornavi,tornava,tornavamo,tornavate,tornavano|tornerò,tornerai,tornerà,torneremo,tornerete,torneranno|tornerei,torneresti,tornerebbe,torneremmo,tornereste,tornerebbero|torni,torni,torni,torniamo,torniate,tornino|torna,tornate",
"guardare|look at, watch, glance or gaze at|avere|guardato|guardo,guardi,guarda,guardiamo,guardate,guardano|guardavo,guardavi,guardava,guardavamo,guardavate,guardavano|guarderò,guarderai,guarderà,guarderemo,guarderete,guarderanno|guarderei,guarderesti,guarderebbe,guarderemmo,guardereste,guarderebbero|guardi,guardi,guardi,guardiamo,guardiate,guardino|guarda,guardate",
"cercare|look for|avere|cercato|cerco,cerchi,cerca,cerchiamo,cercate,cercano|cercavo,cercavi,cercava,cercavamo,cercavate,cercavano|cercherò,cercherai,cercherà,cercheremo,cercherete,cercheranno|cercherei,cercheresti,cercherebbe,cercheremmo,cerchereste,cercherebbero|cerchi,cerchi,cerchi,cerchiamo,cerchiate,cerchino|cerca,cercate",
"trovare|find|avere|trovato|trovo,trovi,trova,troviamo,trovate,trovano|trovavo,trovavi,trovava,trovavamo,trovavate,trovavano|troverò,troverai,troverà,troveremo,troverete,troveranno|troverei,troveresti,troverebbe,troveremmo,trovereste,troverebbero|trovi,trovi,trovi,troviamo,troviate,trovino|trova,trovate",
"chiamare|call|avere|chiamato|chiamo,chiami,chiama,chiamiamo,chiamate,chiamano|chiamavo,chiamavi,chiamava,chiamavamo,chiamavate,chiamavano|chiamerò,chiamerai,chiamerà,chiameremo,chiamerete,chiameranno|chiamerei,chiameresti,chiamerebbe,chiameremmo,chiamereste,chiamerebbero|chiami,chiami,chiami,chiamiamo,chiamiate,chiamino|chiama,chiamate",
"credere|believe|avere|creduto|credo,credi,crede,crediamo,credete,credono|credevo,credevi,credeva,credevamo,credevate,credevano|crederò,crederai,crederà,crederemo,crederete,crederanno|crederei,crederesti,crederebbe,crederemmo,credereste,crederebbero|creda,creda,creda,crediamo,crediate,credano|credi,credete",
"dispiacere|upset, displease|essere|dispiaciuto|dispiaccio,dispiaci,dispiace,dispiacciamo,dispiacete,dispiacciono|dispiacevo,dispiacevi,dispiaceva,dispiacevamo,dispiacevate,dispiacevano|dispiacerò,dispiacerai,dispiacerà,dispiaceremo,dispiacerete,dispiaceranno|dispiacerei,dispiaceresti,dispiacerebbe,dispiaceremmo,dispiacereste,dispiacerebbero|dispiaccia,dispiaccia,dispiaccia,dispiacciamo,dispiacciate,dispiacciano|dispiaci,dispiacete",
"chiedere|ask (for)|avere|chiesto|chiedo,chiedi,chiede,chiediamo,chiedete,chiedono|chiedevo,chiedevi,chiedeva,chiedevamo,chiedevate,chiedevano|chiederò,chiederai,chiederà,chiederemo,chiederete,chiederanno|chiederei,chiederesti,chiederebbe,chiederemmo,chiedereste,chiederebbero|chieda,chieda,chieda,chiediamo,chiediate,chiedano|chiedi,chiedete",
"tenere|hold|avere|tenuto|tengo,tieni,tiene,teniamo,tenete,tengono|tenevo,tenevi,teneva,tenevamo,tenevate,tenevano|terrò,terrai,terrà,terremo,terrete,terranno|terrei,terresti,terrebbe,terremmo,terreste,terrebbero|tenga,tenga,tenga,teniamo,teniate,tengano|tieni,tenete",
"aiutare|help, assist|avere|aiutato|aiuto,aiuti,aiuta,aiutiamo,aiutate,aiutano|aiutavo,aiutavi,aiutava,aiutavamo,aiutavate,aiutavano|aiuterò,aiuterai,aiuterà,aiuteremo,aiuterete,aiuteranno|aiuterei,aiuteresti,aiuterebbe,aiuteremmo,aiutereste,aiuterebbero|aiuti,aiuti,aiuti,aiutiamo,aiutiate,aiutino|aiuta,aiutate",
"riuscire|manage; to be able|essere|riuscito|riesco,riesci,riesce,riusciamo,riuscite,riescono|riuscivo,riuscivi,riusciva,riuscivamo,riuscivate,riuscivano|riuscirò,riuscirai,riuscirà,riusciremo,riuscirete,riusciranno|riuscirei,riusciresti,riuscirebbe,riusciremmo,riuscireste,riuscirebbero|riesca,riesca,riesca,riusciamo,riusciate,riescano|riesci,riuscite",
"succedere|take the place (of), succeed (in an office)|essere|successo|succedo,succedi,succede,succediamo,succedete,succedono|succedevo,succedevi,succedeva,succedevamo,succedevate,succedevano|succederò,succederai,succederà,succederemo,succederete,succederanno|succederei,succederesti,succederebbe,succederemmo,succedereste,succederebbero|succeda,succeda,succeda,succediamo,succediate,succedano|succedi,succedete",
"servire|serve (in all senses)|avere|servito|servo,servi,serve,serviamo,servite,servono|servivo,servivi,serviva,servivamo,servivate,servivano|servirò,servirai,servirà,serviremo,servirete,serviranno|servirei,serviresti,servirebbe,serviremmo,servireste,servirebbero|serva,serva,serva,serviamo,serviate,servano|servi,servite",
"conoscere|know (a person or place), meet (a person), to…|avere|conosciuto|conosco,conosci,conosce,conosciamo,conoscete,conoscono|conoscevo,conoscevi,conosceva,conoscevamo,conoscevate,conoscevano|conoscerò,conoscerai,conoscerà,conosceremo,conoscerete,conosceranno|conoscerei,conosceresti,conoscerebbe,conosceremmo,conoscereste,conoscerebbero|conosca,conosca,conosca,conosciamo,conosciate,conoscano|conosci,conoscete",
"entrare|enter, go in|essere|entrato|entro,entri,entra,entriamo,entrate,entrano|entravo,entravi,entrava,entravamo,entravate,entravano|entrerò,entrerai,entrerà,entreremo,entrerete,entreranno|entrerei,entreresti,entrerebbe,entreremmo,entrereste,entrerebbero|entri,entri,entri,entriamo,entriate,entrino|entra,entrate",
"arrivare|arrive, come, reach|essere|arrivato|arrivo,arrivi,arriva,arriviamo,arrivate,arrivano|arrivavo,arrivavi,arrivava,arrivavamo,arrivavate,arrivavano|arriverò,arriverai,arriverà,arriveremo,arriverete,arriveranno|arriverei,arriveresti,arriverebbe,arriveremmo,arrivereste,arriverebbero|arrivi,arrivi,arrivi,arriviamo,arriviate,arrivino|arriva,arrivate",
"dare|give|avere|dato|do,dai,dà,diamo,date,danno|davo,davi,dava,davamo,davate,davano|darò,darai,darà,daremo,darete,daranno|darei,daresti,darebbe,daremmo,dareste,darebbero|dia,dia,dia,diamo,diate,diano|dai,date",
"mettere|put, place, lay, set|avere|messo|metto,metti,mette,mettiamo,mettete,mettono|mettevo,mettevi,metteva,mettevamo,mettevate,mettevano|metterò,metterai,metterà,metteremo,metterete,metteranno|metterei,metteresti,metterebbe,metteremmo,mettereste,metterebbero|metta,metta,metta,mettiamo,mettiate,mettano|metti,mettete",
"uscire|go out, leave, exit|essere|uscito|esco,esci,esce,usciamo,uscite,escono|uscivo,uscivi,usciva,uscivamo,uscivate,uscivano|uscirò,uscirai,uscirà,usciremo,uscirete,usciranno|uscirei,usciresti,uscirebbe,usciremmo,uscireste,uscirebbero|esca,esca,esca,usciamo,usciate,escano|esci,uscite",
"passare|pass (all senses)|essere|passato|passo,passi,passa,passiamo,passate,passano|passavo,passavi,passava,passavamo,passavate,passavano|passerò,passerai,passerà,passeremo,passerete,passeranno|passerei,passeresti,passerebbe,passeremmo,passereste,passerebbero|passi,passi,passi,passiamo,passiate,passino|passa,passate",
"ricordare|remember, recall, recollect|avere|ricordato|ricordo,ricordi,ricorda,ricordiamo,ricordate,ricordano|ricordavo,ricordavi,ricordava,ricordavamo,ricordavate,ricordavano|ricorderò,ricorderai,ricorderà,ricorderemo,ricorderete,ricorderanno|ricorderei,ricorderesti,ricorderebbe,ricorderemmo,ricordereste,ricorderebbero|ricordi,ricordi,ricordi,ricordiamo,ricordiate,ricordino|ricorda,ricordate",
"portare|bring, fetch, take, carry|avere|portato|porto,porti,porta,portiamo,portate,portano|portavo,portavi,portava,portavamo,portavate,portavano|porterò,porterai,porterà,porteremo,porterete,porteranno|porterei,porteresti,porterebbe,porteremmo,portereste,porterebbero|porti,porti,porti,portiamo,portiate,portino|porta,portate",
"morire|die|essere|morto|muoio,muori,muore,moriamo,morite,muoiono|morivo,morivi,moriva,morivamo,morivate,morivano|morirò,morirai,morirà,moriremo,morirete,moriranno|morirei,moriresti,morirebbe,moriremmo,morireste,morirebbero|muoia,muoia,muoia,moriamo,moriate,muoiano|muori,morite",
"diventare|become, go (crazy, etc.), turn (red, blue, etc.)|essere|diventato|divento,diventi,diventa,diventiamo,diventate,diventano|diventavo,diventavi,diventava,diventavamo,diventavate,diventavano|diventerò,diventerai,diventerà,diventeremo,diventerete,diventeranno|diventerei,diventeresti,diventerebbe,diventeremmo,diventereste,diventerebbero|diventi,diventi,diventi,diventiamo,diventiate,diventino|diventa,diventate",
"amare|love, like|avere|amato|amo,ami,ama,amiamo,amate,amano|amavo,amavi,amava,amavamo,amavate,amavano|amerò,amerai,amerà,ameremo,amerete,ameranno|amerei,ameresti,amerebbe,ameremmo,amereste,amerebbero|ami,ami,ami,amiamo,amiate,amino|ama,amate",
"vivere|live; to be alive|avere|vissuto|vivo,vivi,vive,viviamo,vivete,vivono|vivevo,vivevi,viveva,vivevamo,vivevate,vivevano|vivrò,vivrai,vivrà,vivremo,vivrete,vivranno|vivrei,vivresti,vivrebbe,vivremmo,vivreste,vivrebbero|viva,viva,viva,viviamo,viviate,vivano|vivi,vivete",
"restare|stay, remain (in a location)|essere|restato|resto,resti,resta,restiamo,restate,restano|restavo,restavi,restava,restavamo,restavate,restavano|resterò,resterai,resterà,resteremo,resterete,resteranno|resterei,resteresti,resterebbe,resteremmo,restereste,resterebbero|resti,resti,resti,restiamo,restiate,restino|resta,restate",
"cambiare|exchange|avere|cambiato|cambio,cambi,cambia,cambiamo,cambiate,cambiano|cambiavo,cambiavi,cambiava,cambiavamo,cambiavate,cambiavano|cambierò,cambierai,cambierà,cambieremo,cambierete,cambieranno|cambierei,cambieresti,cambierebbe,cambieremmo,cambiereste,cambierebbero|cambi,cambi,cambi,cambiamo,cambiate,cambino|cambia,cambiate",
"rimanere|stay|essere|rimasto|rimango,rimani,rimane,rimaniamo,rimanete,rimangono|rimanevo,rimanevi,rimaneva,rimanevamo,rimanevate,rimanevano|rimarrò,rimarrai,rimarrà,rimarremo,rimarrete,rimarranno|rimarrei,rimarresti,rimarrebbe,rimarremmo,rimarreste,rimarrebbero|rimanga,rimanga,rimanga,rimaniamo,rimaniate,rimangano|rimani,rimanete",
"ascoltare|listen to|avere|ascoltato|ascolto,ascolti,ascolta,ascoltiamo,ascoltate,ascoltano|ascoltavo,ascoltavi,ascoltava,ascoltavamo,ascoltavate,ascoltavano|ascolterò,ascolterai,ascolterà,ascolteremo,ascolterete,ascolteranno|ascolterei,ascolteresti,ascolterebbe,ascolteremmo,ascoltereste,ascolterebbero|ascolti,ascolti,ascolti,ascoltiamo,ascoltiate,ascoltino|ascolta,ascoltate",
"girare|turn, stir, turn over|avere|girato|giro,giri,gira,giriamo,girate,girano|giravo,giravi,girava,giravamo,giravate,giravano|girerò,girerai,girerà,gireremo,girerete,gireranno|girerei,gireresti,girerebbe,gireremmo,girereste,girerebbero|giri,giri,giri,giriamo,giriate,girino|gira,girate",
"continuare|continue, keep on doing (an action)|avere|continuato|continuo,continui,continua,continuiamo,continuate,continuano|continuavo,continuavi,continuava,continuavamo,continuavate,continuavano|continuerò,continuerai,continuerà,continueremo,continuerete,continueranno|continuerei,continueresti,continuerebbe,continueremmo,continuereste,continuerebbero|continui,continui,continui,continuiamo,continuiate,continuino|continua,continuate",
"usare|use|avere|usato|uso,usi,usa,usiamo,usate,usano|usavo,usavi,usava,usavamo,usavate,usavano|userò,userai,userà,useremo,userete,useranno|userei,useresti,userebbe,useremmo,usereste,userebbero|usi,usi,usi,usiamo,usiate,usino|usa,usate",
"mangiare|eat|avere|mangiato|mangio,mangi,mangia,mangiamo,mangiate,mangiano|mangiavo,mangiavi,mangiava,mangiavamo,mangiavate,mangiavano|mangerò,mangerai,mangerà,mangeremo,mangerete,mangeranno|mangerei,mangeresti,mangerebbe,mangeremmo,mangereste,mangerebbero|mangi,mangi,mangi,mangiamo,mangiate,mangino|mangia,mangiate",
"iniziare|begin, set about|avere|iniziato|inizio,inizi,inizia,iniziamo,iniziate,iniziano|iniziavo,iniziavi,iniziava,iniziavamo,iniziavate,iniziavano|inizierò,inizierai,inizierà,inizieremo,inizierete,inizieranno|inizierei,inizieresti,inizierebbe,inizieremmo,iniziereste,inizierebbero|inizi,inizi,inizi,iniziamo,iniziate,inizino|inizia,iniziate",
"uccidere|kill|avere|ucciso|uccido,uccidi,uccide,uccidiamo,uccidete,uccidono|uccidevo,uccidevi,uccideva,uccidevamo,uccidevate,uccidevano|ucciderò,ucciderai,ucciderà,uccideremo,ucciderete,uccideranno|ucciderei,uccideresti,ucciderebbe,uccideremmo,uccidereste,ucciderebbero|uccida,uccida,uccida,uccidiamo,uccidiate,uccidano|uccidi,uccidete",
"fermare|stop, arrest|avere|fermato|fermo,fermi,ferma,fermiamo,fermate,fermano|fermavo,fermavi,fermava,fermavamo,fermavate,fermavano|fermerò,fermerai,fermerà,fermeremo,fermerete,fermeranno|fermerei,fermeresti,fermerebbe,fermeremmo,fermereste,fermerebbero|fermi,fermi,fermi,fermiamo,fermiate,fermino|ferma,fermate",
"perdere|lose|avere|perso|perdo,perdi,perde,perdiamo,perdete,perdono|perdevo,perdevi,perdeva,perdevamo,perdevate,perdevano|perderò,perderai,perderà,perderemo,perderete,perderanno|perderei,perderesti,perderebbe,perderemmo,perdereste,perderebbero|perda,perda,perda,perdiamo,perdiate,perdano|perdi,perdete",
"provare|try, try out, test|avere|provato|provo,provi,prova,proviamo,provate,provano|provavo,provavi,provava,provavamo,provavate,provavano|proverò,proverai,proverà,proveremo,proverete,proveranno|proverei,proveresti,proverebbe,proveremmo,provereste,proverebbero|provi,provi,provi,proviamo,proviate,provino|prova,provate",
"ultimare|finish, complete, finalize|avere|ultimato|ultimo,ultimi,ultima,ultimiamo,ultimate,ultimano|ultimavo,ultimavi,ultimava,ultimavamo,ultimavate,ultimavano|ultimerò,ultimerai,ultimerà,ultimeremo,ultimerete,ultimeranno|ultimerei,ultimeresti,ultimerebbe,ultimeremmo,ultimereste,ultimerebbero|ultimi,ultimi,ultimi,ultimiamo,ultimiate,ultimino|ultima,ultimate",
"sperare|hope|avere|sperato|spero,speri,spera,speriamo,sperate,sperano|speravo,speravi,sperava,speravamo,speravate,speravano|spererò,spererai,spererà,spereremo,spererete,spereranno|spererei,spereresti,spererebbe,spereremmo,sperereste,spererebbero|speri,speri,speri,speriamo,speriate,sperino|spera,sperate",
"incontrare|meet, come across, bump into, run into, find, encounter|avere|incontrato|incontro,incontri,incontra,incontriamo,incontrate,incontrano|incontravo,incontravi,incontrava,incontravamo,incontravate,incontravano|incontrerò,incontrerai,incontrerà,incontreremo,incontrerete,incontreranno|incontrerei,incontreresti,incontrerebbe,incontreremmo,incontrereste,incontrerebbero|incontri,incontri,incontri,incontriamo,incontriate,incontrino|incontra,incontrate",
"finire|finish|avere|finito|finisco,finisci,finisce,finiamo,finite,finiscono|finivo,finivi,finiva,finivamo,finivate,finivano|finirò,finirai,finirà,finiremo,finirete,finiranno|finirei,finiresti,finirebbe,finiremmo,finireste,finirebbero|finisca,finisca,finisca,finiamo,finiate,finiscano|finisci,finite",
"funzionare|function, work|avere|funzionato|funziono,funzioni,funziona,funzioniamo,funzionate,funzionano|funzionavo,funzionavi,funzionava,funzionavamo,funzionavate,funzionavano|funzionerò,funzionerai,funzionerà,funzioneremo,funzionerete,funzioneranno|funzionerei,funzioneresti,funzionerebbe,funzioneremmo,funzionereste,funzionerebbero|funzioni,funzioni,funzioni,funzioniamo,funzioniate,funzionino|funziona,funzionate",
"dormire|sleep|avere|dormito|dormo,dormi,dorme,dormiamo,dormite,dormono|dormivo,dormivi,dormiva,dormivamo,dormivate,dormivano|dormirò,dormirai,dormirà,dormiremo,dormirete,dormiranno|dormirei,dormiresti,dormirebbe,dormiremmo,dormireste,dormirebbero|dorma,dorma,dorma,dormiamo,dormiate,dormano|dormi,dormite",
"bere|drink|avere|bevuto|bevo,bevi,beve,beviamo,bevete,bevono|bevevo,bevevi,beveva,bevevamo,bevevate,bevevano|berrò,berrai,berrà,berremo,berrete,berranno|berrei,berresti,berrebbe,berremmo,berreste,berrebbero|beva,beva,beva,beviamo,beviate,bevano|bevi,bevete",
"significare|mean, signify|avere|significato|significo,significhi,significa,significhiamo,significate,significano|significavo,significavi,significava,significavamo,significavate,significavano|significherò,significherai,significherà,significheremo,significherete,significheranno|significherei,significheresti,significherebbe,significheremmo,significhereste,significherebbero|significhi,significhi,significhi,significhiamo,significhiate,significhino|significa,significate",
"rispondere|answer, reply, respond [with a ‘to’]|avere|risposto|rispondo,rispondi,risponde,rispondiamo,rispondete,rispondono|rispondevo,rispondevi,rispondeva,rispondevamo,rispondevate,rispondevano|risponderò,risponderai,risponderà,risponderemo,risponderete,risponderanno|risponderei,risponderesti,risponderebbe,risponderemmo,rispondereste,risponderebbero|risponda,risponda,risponda,rispondiamo,rispondiate,rispondano|rispondi,rispondete",
"giocare|play a game, for fun or as a pastime|avere|giocato|gioco,giochi,gioca,giochiamo,giocate,giocano|giocavo,giocavi,giocava,giocavamo,giocavate,giocavano|giocherò,giocherai,giocherà,giocheremo,giocherete,giocheranno|giocherei,giocheresti,giocherebbe,giocheremmo,giochereste,giocherebbero|giochi,giochi,giochi,giochiamo,giochiate,giochino|gioca,giocate",
"immaginare|imagine, picture, fancy, conceive|avere|immaginato|immagino,immagini,immagina,immaginiamo,immaginate,immaginano|immaginavo,immaginavi,immaginava,immaginavamo,immaginavate,immaginavano|immaginerò,immaginerai,immaginerà,immagineremo,immaginerete,immagineranno|immaginerei,immagineresti,immaginerebbe,immagineremmo,immaginereste,immaginerebbero|immagini,immagini,immagini,immaginiamo,immaginiate,immaginino|immagina,immaginate",
"importare|be important, matter|essere|importato|importo,importi,importa,importiamo,importate,importano|importavo,importavi,importava,importavamo,importavate,importavano|importerò,importerai,importerà,importeremo,importerete,importeranno|importerei,importeresti,importerebbe,importeremmo,importereste,importerebbero|importi,importi,importi,importiamo,importiate,importino|importa,importate",
"intendere|mean|avere|inteso|intendo,intendi,intende,intendiamo,intendete,intendono|intendevo,intendevi,intendeva,intendevamo,intendevate,intendevano|intenderò,intenderai,intenderà,intenderemo,intenderete,intenderanno|intenderei,intenderesti,intenderebbe,intenderemmo,intendereste,intenderebbero|intenda,intenda,intenda,intendiamo,intendiate,intendano|intendi,intendete",
"cominciare|begin, start, commence, set about|essere|cominciato|comincio,cominci,comincia,cominciamo,cominciate,cominciano|cominciavo,cominciavi,cominciava,cominciavamo,cominciavate,cominciavano|comincerò,comincerai,comincerà,cominceremo,comincerete,cominceranno|comincerei,cominceresti,comincerebbe,cominceremmo,comincereste,comincerebbero|cominci,cominci,cominci,cominciamo,cominciate,comincino|comincia,cominciate",
"ricevere|receive, get, have, be given, take|avere|ricevuto|ricevo,ricevi,riceve,riceviamo,ricevete,ricevono|ricevevo,ricevevi,riceveva,ricevevamo,ricevevate,ricevevano|riceverò,riceverai,riceverà,riceveremo,riceverete,riceveranno|riceverei,riceveresti,riceverebbe,riceveremmo,ricevereste,riceverebbero|riceva,riceva,riceva,riceviamo,riceviate,ricevano|ricevi,ricevete",
"parere|look, seem, appear|essere|parso|paio,pari,pare,paiamo,parete,paiono|parevo,parevi,pareva,parevamo,parevate,parevano|parrò,parrai,parrà,parremo,parrete,parranno|parrei,parresti,parrebbe,parremmo,parreste,parrebbero|paia,paia,paia,paiamo,paiate,paiano|-,-",
"suonare|play (an instrument)|avere|suonato|suono,suoni,suona,suoniamo,suonate,suonano|suonavo,suonavi,suonava,suonavamo,suonavate,suonavano|suonerò,suonerai,suonerà,suoneremo,suonerete,suoneranno|suonerei,suoneresti,suonerebbe,suoneremmo,suonereste,suonerebbero|suoni,suoni,suoni,suoniamo,suoniate,suonino|suona,suonate",
"salvare|save, rescue, retrieve, deliver|avere|salvato|salvo,salvi,salva,salviamo,salvate,salvano|salvavo,salvavi,salvava,salvavamo,salvavate,salvavano|salverò,salverai,salverà,salveremo,salverete,salveranno|salverei,salveresti,salverebbe,salveremmo,salvereste,salverebbero|salvi,salvi,salvi,salviamo,salviate,salvino|salva,salvate",
"controllare|check, verify, inspect, examine|avere|controllato|controllo,controlli,controlla,controlliamo,controllate,controllano|controllavo,controllavi,controllava,controllavamo,controllavate,controllavano|controllerò,controllerai,controllerà,controlleremo,controllerete,controlleranno|controllerei,controlleresti,controllerebbe,controlleremmo,controllereste,controllerebbero|controlli,controlli,controlli,controlliamo,controlliate,controllino|controlla,controllate",
"comprare|buy|avere|comprato|compro,compri,compra,compriamo,comprate,comprano|compravo,compravi,comprava,compravamo,compravate,compravano|comprerò,comprerai,comprerà,compreremo,comprerete,compreranno|comprerei,compreresti,comprerebbe,compreremmo,comprereste,comprerebbero|compri,compri,compri,compriamo,compriate,comprino|compra,comprate",
"aprire|open|avere|aperto|apro,apri,apre,apriamo,aprite,aprono|aprivo,aprivi,apriva,aprivamo,aprivate,aprivano|aprirò,aprirai,aprirà,apriremo,aprirete,apriranno|aprirei,apriresti,aprirebbe,apriremmo,aprireste,aprirebbero|apra,apra,apra,apriamo,apriate,aprano|apri,aprite",
"rendere|give back, return|avere|reso|rendo,rendi,rende,rendiamo,rendete,rendono|rendevo,rendevi,rendeva,rendevamo,rendevate,rendevano|renderò,renderai,renderà,renderemo,renderete,renderanno|renderei,renderesti,renderebbe,renderemmo,rendereste,renderebbero|renda,renda,renda,rendiamo,rendiate,rendano|rendi,rendete",
"chiudere|close, shut|avere|chiuso|chiudo,chiudi,chiude,chiudiamo,chiudete,chiudono|chiudevo,chiudevi,chiudeva,chiudevamo,chiudevate,chiudevano|chiuderò,chiuderai,chiuderà,chiuderemo,chiuderete,chiuderanno|chiuderei,chiuderesti,chiuderebbe,chiuderemmo,chiudereste,chiuderebbero|chiuda,chiuda,chiuda,chiudiamo,chiudiate,chiudano|chiudi,chiudete",
"tirare|pull, draw, tug, drag|avere|tirato|tiro,tiri,tira,tiriamo,tirate,tirano|tiravo,tiravi,tirava,tiravamo,tiravate,tiravano|tirerò,tirerai,tirerà,tireremo,tirerete,tireranno|tirerei,tireresti,tirerebbe,tireremmo,tirereste,tirerebbero|tiri,tiri,tiri,tiriamo,tiriate,tirino|tira,tirate",
"partire|depart; to leave; to set forth|essere|partito|parto,parti,parte,partiamo,partite,partono|partivo,partivi,partiva,partivamo,partivate,partivano|partirò,partirai,partirà,partiremo,partirete,partiranno|partirei,partiresti,partirebbe,partiremmo,partireste,partirebbero|parta,parta,parta,partiamo,partiate,partano|parti,partite",
"scoprire|uncover|avere|scoperto|scopro,scopri,scopre,scopriamo,scoprite,scoprono|scoprivo,scoprivi,scopriva,scoprivamo,scoprivate,scoprivano|scoprirò,scoprirai,scoprirà,scopriremo,scoprirete,scopriranno|scoprirei,scopriresti,scoprirebbe,scopriremmo,scoprireste,scoprirebbero|scopra,scopra,scopra,scopriamo,scopriate,scoprano|scopri,scoprite",
"scappare|run away, flee, escape, scarper or skedaddle|essere|scappato|scappo,scappi,scappa,scappiamo,scappate,scappano|scappavo,scappavi,scappava,scappavamo,scappavate,scappavano|scapperò,scapperai,scapperà,scapperemo,scapperete,scapperanno|scapperei,scapperesti,scapperebbe,scapperemmo,scappereste,scapperebbero|scappi,scappi,scappi,scappiamo,scappiate,scappino|scappa,scappate",
"mandare|send, forward, dispatch, transmit|avere|mandato|mando,mandi,manda,mandiamo,mandate,mandano|mandavo,mandavi,mandava,mandavamo,mandavate,mandavano|manderò,manderai,manderà,manderemo,manderete,manderanno|manderei,manderesti,manderebbe,manderemmo,mandereste,manderebbero|mandi,mandi,mandi,mandiamo,mandiate,mandino|manda,mandate",
"leggere|read|avere|letto|leggo,leggi,legge,leggiamo,leggete,leggono|leggevo,leggevi,leggeva,leggevamo,leggevate,leggevano|leggerò,leggerai,leggerà,leggeremo,leggerete,leggeranno|leggerei,leggeresti,leggerebbe,leggeremmo,leggereste,leggerebbero|legga,legga,legga,leggiamo,leggiate,leggano|leggi,leggete",
"pagare|pay|avere|pagato|pago,paghi,paga,paghiamo,pagate,pagano|pagavo,pagavi,pagava,pagavamo,pagavate,pagavano|pagherò,pagherai,pagherà,pagheremo,pagherete,pagheranno|pagherei,pagheresti,pagherebbe,pagheremmo,paghereste,pagherebbero|paghi,paghi,paghi,paghiamo,paghiate,paghino|paga,pagate",
"mostrare|show|avere|mostrato|mostro,mostri,mostra,mostriamo,mostrate,mostrano|mostravo,mostravi,mostrava,mostravamo,mostravate,mostravano|mostrerò,mostrerai,mostrerà,mostreremo,mostrerete,mostreranno|mostrerei,mostreresti,mostrerebbe,mostreremmo,mostrereste,mostrerebbero|mostri,mostri,mostri,mostriamo,mostriate,mostrino|mostra,mostrate",
"durare|last|essere|durato|duro,duri,dura,duriamo,durate,durano|duravo,duravi,durava,duravamo,duravate,duravano|durerò,durerai,durerà,dureremo,durerete,dureranno|durerei,dureresti,durerebbe,dureremmo,durereste,durerebbero|duri,duri,duri,duriamo,duriate,durino|dura,durate",
"scrivere|write|avere|scritto|scrivo,scrivi,scrive,scriviamo,scrivete,scrivono|scrivevo,scrivevi,scriveva,scrivevamo,scrivevate,scrivevano|scriverò,scriverai,scriverà,scriveremo,scriverete,scriveranno|scriverei,scriveresti,scriverebbe,scriveremmo,scrivereste,scriverebbero|scriva,scriva,scriva,scriviamo,scriviate,scrivano|scrivi,scrivete",
"seguire|follow, pursue|avere|seguito|seguo,segui,segue,seguiamo,seguite,seguono|seguivo,seguivi,seguiva,seguivamo,seguivate,seguivano|seguirò,seguirai,seguirà,seguiremo,seguirete,seguiranno|seguirei,seguiresti,seguirebbe,seguiremmo,seguireste,seguirebbero|segua,segua,segua,seguiamo,seguiate,seguano|segui,seguite",
"correre|run [auxiliary essere or avere] (see above)|essere|corso|corro,corri,corre,corriamo,correte,corrono|correvo,correvi,correva,correvamo,correvate,correvano|correrò,correrai,correrà,correremo,correrete,correranno|correrei,correresti,correrebbe,correremmo,correreste,correrebbero|corra,corra,corra,corriamo,corriate,corrano|corri,correte",
"imparare|learn|avere|imparato|imparo,impari,impara,impariamo,imparate,imparano|imparavo,imparavi,imparava,imparavamo,imparavate,imparavano|imparerò,imparerai,imparerà,impareremo,imparerete,impareranno|imparerei,impareresti,imparerebbe,impareremmo,imparereste,imparerebbero|impari,impari,impari,impariamo,impariate,imparino|impara,imparate",
"accettare|accept, admit|avere|accettato|accetto,accetti,accetta,accettiamo,accettate,accettano|accettavo,accettavi,accettava,accettavamo,accettavate,accettavano|accetterò,accetterai,accetterà,accetteremo,accetterete,accetteranno|accetterei,accetteresti,accetterebbe,accetteremmo,accettereste,accetterebbero|accetti,accetti,accetti,accettiamo,accettiate,accettino|accetta,accettate",
"presentare|present|avere|presentato|presento,presenti,presenta,presentiamo,presentate,presentano|presentavo,presentavi,presentava,presentavamo,presentavate,presentavano|presenterò,presenterai,presenterà,presenteremo,presenterete,presenteranno|presenterei,presenteresti,presenterebbe,presenteremmo,presentereste,presenterebbero|presenti,presenti,presenti,presentiamo,presentiate,presentino|presenta,presentate",
"smettere|stop or cease|avere|smesso|smetto,smetti,smette,smettiamo,smettete,smettono|smettevo,smettevi,smetteva,smettevamo,smettevate,smettevano|smetterò,smetterai,smetterà,smetteremo,smetterete,smetteranno|smetterei,smetteresti,smetterebbe,smetteremmo,smettereste,smetterebbero|smetta,smetta,smetta,smettiamo,smettiate,smettano|smetti,smettete",
"interessare|be interesting, be of interest, interest, to…|avere|interessato|interesso,interessi,interessa,interessiamo,interessate,interessano|interessavo,interessavi,interessava,interessavamo,interessavate,interessavano|interesserò,interesserai,interesserà,interesseremo,interesserete,interesseranno|interesserei,interesseresti,interesserebbe,interesseremmo,interessereste,interesserebbero|interessi,interessi,interessi,interessiamo,interessiate,interessino|interessa,interessate",
"vincere|win|avere|vinto|vinco,vinci,vince,vinciamo,vincete,vincono|vincevo,vincevi,vinceva,vincevamo,vincevate,vincevano|vincerò,vincerai,vincerà,vinceremo,vincerete,vinceranno|vincerei,vinceresti,vincerebbe,vinceremmo,vincereste,vincerebbero|vinca,vinca,vinca,vinciamo,vinciate,vincano|vinci,vincete",
"sparare|shoot, fire|avere|sparato|sparo,spari,spara,spariamo,sparate,sparano|sparavo,sparavi,sparava,sparavamo,sparavate,sparavano|sparerò,sparerai,sparerà,spareremo,sparerete,spareranno|sparerei,spareresti,sparerebbe,spareremmo,sparereste,sparerebbero|spari,spari,spari,spariamo,spariate,sparino|spara,sparate",
"adorare|love with one's entire heart and soul; regard with…|avere|adorato|adoro,adori,adora,adoriamo,adorate,adorano|adoravo,adoravi,adorava,adoravamo,adoravate,adoravano|adorerò,adorerai,adorerà,adoreremo,adorerete,adoreranno|adorerei,adoreresti,adorerebbe,adoreremmo,adorereste,adorerebbero|adori,adori,adori,adoriamo,adoriate,adorino|adora,adorate",
"esistere|exist, be|essere|esistito|esisto,esisti,esiste,esistiamo,esistete,esistono|esistevo,esistevi,esisteva,esistevamo,esistevate,esistevano|esisterò,esisterai,esisterà,esisteremo,esisterete,esisteranno|esisterei,esisteresti,esisterebbe,esisteremmo,esistereste,esisterebbero|esista,esista,esista,esistiamo,esistiate,esistano|esisti,esistete",
"preoccupare|worry, trouble, bother|avere|preoccupato|preoccupo,preoccupi,preoccupa,preoccupiamo,preoccupate,preoccupano|preoccupavo,preoccupavi,preoccupava,preoccupavamo,preoccupavate,preoccupavano|preoccuperò,preoccuperai,preoccuperà,preoccuperemo,preoccuperete,preoccuperanno|preoccuperei,preoccuperesti,preoccuperebbe,preoccuperemmo,preoccupereste,preoccuperebbero|preoccupi,preoccupi,preoccupi,preoccupiamo,preoccupiate,preoccupino|preoccupa,preoccupate",
"preferire|prefer|avere|preferito|preferisco,preferisci,preferisce,preferiamo,preferite,preferiscono|preferivo,preferivi,preferiva,preferivamo,preferivate,preferivano|preferirò,preferirai,preferirà,preferiremo,preferirete,preferiranno|preferirei,preferiresti,preferirebbe,preferiremmo,preferireste,preferirebbero|preferisca,preferisca,preferisca,preferiamo,preferiate,preferiscano|preferisci,preferite",
"scherzare|joke, kid, jest, be funny|avere|scherzato|scherzo,scherzi,scherza,scherziamo,scherzate,scherzano|scherzavo,scherzavi,scherzava,scherzavamo,scherzavate,scherzavano|scherzerò,scherzerai,scherzerà,scherzeremo,scherzerete,scherzeranno|scherzerei,scherzeresti,scherzerebbe,scherzeremmo,scherzereste,scherzerebbero|scherzi,scherzi,scherzi,scherziamo,scherziate,scherzino|scherza,scherzate",
"sparire|disappear|essere|sparito|sparisco,sparisci,sparisce,spariamo,sparite,spariscono|sparivo,sparivi,spariva,sparivamo,sparivate,sparivano|sparirò,sparirai,sparirà,spariremo,sparirete,spariranno|sparirei,spariresti,sparirebbe,spariremmo,sparireste,sparirebbero|sparisca,sparisca,sparisca,spariamo,spariate,spariscano|sparisci,sparite",
"saltare|jump, leap, spring|essere|saltato|salto,salti,salta,saltiamo,saltate,saltano|saltavo,saltavi,saltava,saltavamo,saltavate,saltavano|salterò,salterai,salterà,salteremo,salterete,salteranno|salterei,salteresti,salterebbe,salteremmo,saltereste,salterebbero|salti,salti,salti,saltiamo,saltiate,saltino|salta,saltate",
"volare|fly|avere|volato|volo,voli,vola,voliamo,volate,volano|volavo,volavi,volava,volavamo,volavate,volavano|volerò,volerai,volerà,voleremo,volerete,voleranno|volerei,voleresti,volerebbe,voleremmo,volereste,volerebbero|voli,voli,voli,voliamo,voliate,volino|vola,volate",
"spiegare|explain, elucidate, expound, show, account, understand|avere|spiegato|spiego,spieghi,spiega,spieghiamo,spiegate,spiegano|spiegavo,spiegavi,spiegava,spiegavamo,spiegavate,spiegavano|spiegherò,spiegherai,spiegherà,spiegheremo,spiegherete,spiegheranno|spiegherei,spiegheresti,spiegherebbe,spiegheremmo,spieghereste,spiegherebbero|spieghi,spieghi,spieghi,spieghiamo,spieghiate,spieghino|spiega,spiegate",
"scusare|excuse, forgive, pardon|avere|scusato|scuso,scusi,scusa,scusiamo,scusate,scusano|scusavo,scusavi,scusava,scusavamo,scusavate,scusavano|scuserò,scuserai,scuserà,scuseremo,scuserete,scuseranno|scuserei,scuseresti,scuserebbe,scuseremmo,scusereste,scuserebbero|scusi,scusi,scusi,scusiamo,scusiate,scusino|scusa,scusate",
"ottenere|obtain, achieve, gain (something desired)|avere|ottenuto|ottengo,ottieni,ottiene,otteniamo,ottenete,ottengono|ottenevo,ottenevi,otteneva,ottenevamo,ottenevate,ottenevano|otterrò,otterrai,otterrà,otterremo,otterrete,otterranno|otterrei,otterresti,otterrebbe,otterremmo,otterreste,otterrebbero|ottenga,ottenga,ottenga,otteniamo,otteniate,ottengano|ottieni,ottenete",
"attaccare|stick, attach, append|avere|attaccato|attacco,attacchi,attacca,attacchiamo,attaccate,attaccano|attaccavo,attaccavi,attaccava,attaccavamo,attaccavate,attaccavano|attaccherò,attaccherai,attaccherà,attaccheremo,attaccherete,attaccheranno|attaccherei,attaccheresti,attaccherebbe,attaccheremmo,attacchereste,attaccherebbero|attacchi,attacchi,attacchi,attacchiamo,attacchiate,attacchino|attacca,attaccate",
"permettere|allow, let, permit, authorize, entitle|avere|permesso|permetto,permetti,permette,permettiamo,permettete,permettono|permettevo,permettevi,permetteva,permettevamo,permettevate,permettevano|permetterò,permetterai,permetterà,permetteremo,permetterete,permetteranno|permetterei,permetteresti,permetterebbe,permetteremmo,permettereste,permetterebbero|permetta,permetta,permetta,permettiamo,permettiate,permettano|permetti,permettete",
"raccontare|tell, narrate, recount, relate|avere|raccontato|racconto,racconti,racconta,raccontiamo,raccontate,raccontano|raccontavo,raccontavi,raccontava,raccontavamo,raccontavate,raccontavano|racconterò,racconterai,racconterà,racconteremo,racconterete,racconteranno|racconterei,racconteresti,racconterebbe,racconteremmo,raccontereste,racconterebbero|racconti,racconti,racconti,raccontiamo,raccontiate,raccontino|racconta,raccontate",
"liberare|free, set free, release, liberate, deliver, rid|avere|liberato|libero,liberi,libera,liberiamo,liberate,liberano|liberavo,liberavi,liberava,liberavamo,liberavate,liberavano|libererò,libererai,libererà,libereremo,libererete,libereranno|libererei,libereresti,libererebbe,libereremmo,liberereste,libererebbero|liberi,liberi,liberi,liberiamo,liberiate,liberino|libera,liberate",
"togliere|take off, take away|avere|tolto|tolgo,togli,toglie,togliamo,togliete,tolgono|toglievo,toglievi,toglieva,toglievamo,toglievate,toglievano|toglierò,toglierai,toglierà,toglieremo,toglierete,toglieranno|toglierei,toglieresti,toglierebbe,toglieremmo,togliereste,toglierebbero|tolga,tolga,tolga,togliamo,togliate,tolgano|togli,togliete",
"occupare|occupy, take over, squat in|avere|occupato|occupo,occupi,occupa,occupiamo,occupate,occupano|occupavo,occupavi,occupava,occupavamo,occupavate,occupavano|occuperò,occuperai,occuperà,occuperemo,occuperete,occuperanno|occuperei,occuperesti,occuperebbe,occuperemmo,occupereste,occuperebbero|occupi,occupi,occupi,occupiamo,occupiate,occupino|occupa,occupate",
"offrire|offer, treat|avere|offerto|offro,offri,offre,offriamo,offrite,offrono|offrivo,offrivi,offriva,offrivamo,offrivate,offrivano|offrirò,offrirai,offrirà,offriremo,offrirete,offriranno|offrirei,offriresti,offrirebbe,offriremmo,offrireste,offrirebbero|offra,offra,offra,offriamo,offriate,offrano|offri,offrite",
"salire|go up, come up|essere|salito|salgo,sali,sale,saliamo,salite,salgono|salivo,salivi,saliva,salivamo,salivate,salivano|salirò,salirai,salirà,saliremo,salirete,saliranno|salirei,saliresti,salirebbe,saliremmo,salireste,salirebbero|salga,salga,salga,saliamo,saliate,salgano|sali,salite",
"piangere|weep, cry|avere|pianto|piango,piangi,piange,piangiamo,piangete,piangono|piangevo,piangevi,piangeva,piangevamo,piangevate,piangevano|piangerò,piangerai,piangerà,piangeremo,piangerete,piangeranno|piangerei,piangeresti,piangerebbe,piangeremmo,piangereste,piangerebbero|pianga,pianga,pianga,piangiamo,piangiate,piangano|piangi,piangete",
"decidere|decide (on), fix, arrange, determine|avere|deciso|decido,decidi,decide,decidiamo,decidete,decidono|decidevo,decidevi,decideva,decidevamo,decidevate,decidevano|deciderò,deciderai,deciderà,decideremo,deciderete,decideranno|deciderei,decideresti,deciderebbe,decideremmo,decidereste,deciderebbero|decida,decida,decida,decidiamo,decidiate,decidano|decidi,decidete",
"ridere|laugh|avere|riso|rido,ridi,ride,ridiamo,ridete,ridono|ridevo,ridevi,rideva,ridevamo,ridevate,ridevano|riderò,riderai,riderà,rideremo,riderete,rideranno|riderei,rideresti,riderebbe,rideremmo,ridereste,riderebbero|rida,rida,rida,ridiamo,ridiate,ridano|ridi,ridete",
"scendere|go (all the way) down, come (all the way) down (the…|essere|sceso|scendo,scendi,scende,scendiamo,scendete,scendono|scendevo,scendevi,scendeva,scendevamo,scendevate,scendevano|scenderò,scenderai,scenderà,scenderemo,scenderete,scenderanno|scenderei,scenderesti,scenderebbe,scenderemmo,scendereste,scenderebbero|scenda,scenda,scenda,scendiamo,scendiate,scendano|scendi,scendete",
"ritornare|return, go back|essere|ritornato|ritorno,ritorni,ritorna,ritorniamo,ritornate,ritornano|ritornavo,ritornavi,ritornava,ritornavamo,ritornavate,ritornavano|ritornerò,ritornerai,ritornerà,ritorneremo,ritornerete,ritorneranno|ritornerei,ritorneresti,ritornerebbe,ritorneremmo,ritornereste,ritornerebbero|ritorni,ritorni,ritorni,ritorniamo,ritorniate,ritornino|ritorna,ritornate",
"dimenticare|forget|avere|dimenticato|dimentico,dimentichi,dimentica,dimentichiamo,dimenticate,dimenticano|dimenticavo,dimenticavi,dimenticava,dimenticavamo,dimenticavate,dimenticavano|dimenticherò,dimenticherai,dimenticherà,dimenticheremo,dimenticherete,dimenticheranno|dimenticherei,dimenticheresti,dimenticherebbe,dimenticheremmo,dimentichereste,dimenticherebbero|dimentichi,dimentichi,dimentichi,dimentichiamo,dimentichiate,dimentichino|dimentica,dimenticate",
"guidare|guide, lead, show, escort|avere|guidato|guido,guidi,guida,guidiamo,guidate,guidano|guidavo,guidavi,guidava,guidavamo,guidavate,guidavano|guiderò,guiderai,guiderà,guideremo,guiderete,guideranno|guiderei,guideresti,guiderebbe,guideremmo,guidereste,guiderebbero|guidi,guidi,guidi,guidiamo,guidiate,guidino|guida,guidate",
"armare|arm|avere|armato|armo,armi,arma,armiamo,armate,armano|armavo,armavi,armava,armavamo,armavate,armavano|armerò,armerai,armerà,armeremo,armerete,armeranno|armerei,armeresti,armerebbe,armeremmo,armereste,armerebbero|armi,armi,armi,armiamo,armiate,armino|arma,armate",
"accadere|happen|essere|accaduto|-,-,accade,-,-,accadono|-,-,accadeva,-,-,accadevano|-,-,accadrà,-,-,accadranno|-,-,accadrebbe,-,-,accadrebbero|-,-,accada,-,-,accadano|-,-",
"scegliere|choose|avere|scelto|scelgo,scegli,sceglie,scegliamo,scegliete,scelgono|sceglievo,sceglievi,sceglieva,sceglievamo,sceglievate,sceglievano|sceglierò,sceglierai,sceglierà,sceglieremo,sceglierete,sceglieranno|sceglierei,sceglieresti,sceglierebbe,sceglieremmo,scegliereste,sceglierebbero|scelga,scelga,scelga,scegliamo,scegliate,scelgano|scegli,scegliete",
"preparare|prepare, make ready, get ready, arrange|avere|preparato|preparo,prepari,prepara,prepariamo,preparate,preparano|preparavo,preparavi,preparava,preparavamo,preparavate,preparavano|preparerò,preparerai,preparerà,prepareremo,preparerete,prepareranno|preparerei,prepareresti,preparerebbe,prepareremmo,preparereste,preparerebbero|prepari,prepari,prepari,prepariamo,prepariate,preparino|prepara,preparate",
"muovere|move|avere|mosso|muovo,muovi,muove,muoviamo,muovete,muovono|muovevo,muovevi,muoveva,muovevamo,muovevate,muovevano|muoverò,muoverai,muoverà,muoveremo,muoverete,muoveranno|muoverei,muoveresti,muoverebbe,muoveremmo,muovereste,muoverebbero|muova,muova,muova,muoviamo,muoviate,muovano|muovi,muovete",
"mancare|be lacking, be missing (of objects)|avere|mancato|manco,manchi,manca,manchiamo,mancate,mancano|mancavo,mancavi,mancava,mancavamo,mancavate,mancavano|mancherò,mancherai,mancherà,mancheremo,mancherete,mancheranno|mancherei,mancheresti,mancherebbe,mancheremmo,manchereste,mancherebbero|manchi,manchi,manchi,manchiamo,manchiate,manchino|manca,mancate",
"regalare|give something as a gift|avere|regalato|regalo,regali,regala,regaliamo,regalate,regalano|regalavo,regalavi,regalava,regalavamo,regalavate,regalavano|regalerò,regalerai,regalerà,regaleremo,regalerete,regaleranno|regalerei,regaleresti,regalerebbe,regaleremmo,regalereste,regalerebbero|regali,regali,regali,regaliamo,regaliate,regalino|regala,regalate",
"risolvere|solve|avere|risolto|risolvo,risolvi,risolve,risolviamo,risolvete,risolvono|risolvevo,risolvevi,risolveva,risolvevamo,risolvevate,risolvevano|risolverò,risolverai,risolverà,risolveremo,risolverete,risolveranno|risolverei,risolveresti,risolverebbe,risolveremmo,risolvereste,risolverebbero|risolva,risolva,risolva,risolviamo,risolviate,risolvano|risolvi,risolvete",
"spaventare|frighten, scare, spook|avere|spaventato|spavento,spaventi,spaventa,spaventiamo,spaventate,spaventano|spaventavo,spaventavi,spaventava,spaventavamo,spaventavate,spaventavano|spaventerò,spaventerai,spaventerà,spaventeremo,spaventerete,spaventeranno|spaventerei,spaventeresti,spaventerebbe,spaventeremmo,spaventereste,spaventerebbero|spaventi,spaventi,spaventi,spaventiamo,spaventiate,spaventino|spaventa,spaventate",
"giurare|swear, vow|avere|giurato|giuro,giuri,giura,giuriamo,giurate,giurano|giuravo,giuravi,giurava,giuravamo,giuravate,giuravano|giurerò,giurerai,giurerà,giureremo,giurerete,giureranno|giurerei,giureresti,giurerebbe,giureremmo,giurereste,giurerebbero|giuri,giuri,giuri,giuriamo,giuriate,giurino|giura,giurate",
"attraversare|cross, go through, span|avere|attraversato|attraverso,attraversi,attraversa,attraversiamo,attraversate,attraversano|attraversavo,attraversavi,attraversava,attraversavamo,attraversavate,attraversavano|attraverserò,attraverserai,attraverserà,attraverseremo,attraverserete,attraverseranno|attraverserei,attraverseresti,attraverserebbe,attraverseremmo,attraversereste,attraverserebbero|attraversi,attraversi,attraversi,attraversiamo,attraversiate,attraversino|attraversa,attraversate",
"combattere|fight; to combat|avere|combattuto|combatto,combatti,combatte,combattiamo,combattete,combattono|combattevo,combattevi,combatteva,combattevamo,combattevate,combattevano|combatterò,combatterai,combatterà,combatteremo,combatterete,combatteranno|combatterei,combatteresti,combatterebbe,combatteremmo,combattereste,combatterebbero|combatta,combatta,combatta,combattiamo,combattiate,combattano|combatti,combattete",
"mentire|lie (tell an untruth)|avere|mentito|mento,menti,mente,mentiamo,mentite,mentono|mentivo,mentivi,mentiva,mentivamo,mentivate,mentivano|mentirò,mentirai,mentirà,mentiremo,mentirete,mentiranno|mentirei,mentiresti,mentirebbe,mentiremmo,mentireste,mentirebbero|menta,menta,menta,mentiamo,mentiate,mentano|menti,mentite",
"buttare|throw, toss, fling, chuck, sling|avere|buttato|butto,butti,butta,buttiamo,buttate,buttano|buttavo,buttavi,buttava,buttavamo,buttavate,buttavano|butterò,butterai,butterà,butteremo,butterete,butteranno|butterei,butteresti,butterebbe,butteremmo,buttereste,butterebbero|butti,butti,butti,buttiamo,buttiate,buttino|butta,buttate",
"ringraziare|thank|avere|ringraziato|ringrazio,ringrazi,ringrazia,ringraziamo,ringraziate,ringraziano|ringraziavo,ringraziavi,ringraziava,ringraziavamo,ringraziavate,ringraziavano|ringrazierò,ringrazierai,ringrazierà,ringrazieremo,ringrazierete,ringrazieranno|ringrazierei,ringrazieresti,ringrazierebbe,ringrazieremmo,ringraziereste,ringrazierebbero|ringrazi,ringrazi,ringrazi,ringraziamo,ringraziate,ringrazino|ringrazia,ringraziate",
"scommettere|bet, wager|avere|scommesso|scommetto,scommetti,scommette,scommettiamo,scommettete,scommettono|scommettevo,scommettevi,scommetteva,scommettevamo,scommettevate,scommettevano|scommetterò,scommetterai,scommetterà,scommetteremo,scommetterete,scommetteranno|scommetterei,scommetteresti,scommetterebbe,scommetteremmo,scommettereste,scommetterebbero|scommetta,scommetta,scommetta,scommettiamo,scommettiate,scommettano|scommetti,scommettete",
"contare|count|avere|contato|conto,conti,conta,contiamo,contate,contano|contavo,contavi,contava,contavamo,contavate,contavano|conterò,conterai,conterà,conteremo,conterete,conteranno|conterei,conteresti,conterebbe,conteremmo,contereste,conterebbero|conti,conti,conti,contiamo,contiate,contino|conta,contate",
"sposare|cause (someone) to get married, give a spouse to…|avere|sposato|sposo,sposi,sposa,sposiamo,sposate,sposano|sposavo,sposavi,sposava,sposavamo,sposavate,sposavano|sposerò,sposerai,sposerà,sposeremo,sposerete,sposeranno|sposerei,sposeresti,sposerebbe,sposeremmo,sposereste,sposerebbero|sposi,sposi,sposi,sposiamo,sposiate,sposino|sposa,sposate",
"cantare|sing|avere|cantato|canto,canti,canta,cantiamo,cantate,cantano|cantavo,cantavi,cantava,cantavamo,cantavate,cantavano|canterò,canterai,canterà,canteremo,canterete,canteranno|canterei,canteresti,canterebbe,canteremmo,cantereste,canterebbero|canti,canti,canti,cantiamo,cantiate,cantino|canta,cantate",
"vendere|sell|avere|venduto|vendo,vendi,vende,vendiamo,vendete,vendono|vendevo,vendevi,vendeva,vendevamo,vendevate,vendevano|venderò,venderai,venderà,venderemo,venderete,venderanno|venderei,venderesti,venderebbe,venderemmo,vendereste,venderebbero|venda,venda,venda,vendiamo,vendiate,vendano|vendi,vendete",
"indossare|put on, don, wear|avere|indossato|indosso,indossi,indossa,indossiamo,indossate,indossano|indossavo,indossavi,indossava,indossavamo,indossavate,indossavano|indosserò,indosserai,indosserà,indosseremo,indosserete,indosseranno|indosserei,indosseresti,indosserebbe,indosseremmo,indossereste,indosserebbero|indossi,indossi,indossi,indossiamo,indossiate,indossino|indossa,indossate",
"nascondere|hide, conceal|avere|nascosto|nascondo,nascondi,nasconde,nascondiamo,nascondete,nascondono|nascondevo,nascondevi,nascondeva,nascondevamo,nascondevate,nascondevano|nasconderò,nasconderai,nasconderà,nasconderemo,nasconderete,nasconderanno|nasconderei,nasconderesti,nasconderebbe,nasconderemmo,nascondereste,nasconderebbero|nasconda,nasconda,nasconda,nascondiamo,nascondiate,nascondano|nascondi,nascondete",
"riguardare|concern, regard, be about, deal with, speak to|avere|riguardato|riguardo,riguardi,riguarda,riguardiamo,riguardate,riguardano|riguardavo,riguardavi,riguardava,riguardavamo,riguardavate,riguardavano|riguarderò,riguarderai,riguarderà,riguarderemo,riguarderete,riguarderanno|riguarderei,riguarderesti,riguarderebbe,riguarderemmo,riguardereste,riguarderebbero|riguardi,riguardi,riguardi,riguardiamo,riguardiate,riguardino|riguarda,riguardate",
"promettere|promise|avere|promesso|prometto,prometti,promette,promettiamo,promettete,promettono|promettevo,promettevi,prometteva,promettevamo,promettevate,promettevano|prometterò,prometterai,prometterà,prometteremo,prometterete,prometteranno|prometterei,prometteresti,prometterebbe,prometteremmo,promettereste,prometterebbero|prometta,prometta,prometta,promettiamo,promettiate,promettano|prometti,promettete",
"proteggere|shield or protect|avere|protetto|proteggo,proteggi,protegge,proteggiamo,proteggete,proteggono|proteggevo,proteggevi,proteggeva,proteggevamo,proteggevate,proteggevano|proteggerò,proteggerai,proteggerà,proteggeremo,proteggerete,proteggeranno|proteggerei,proteggeresti,proteggerebbe,proteggeremmo,proteggereste,proteggerebbero|protegga,protegga,protegga,proteggiamo,proteggiate,proteggano|proteggi,proteggete",
"costruire|build, construct|avere|costruito|costruisco,costruisci,costruisce,costruiamo,costruite,costruiscono|costruivo,costruivi,costruiva,costruivamo,costruivate,costruivano|costruirò,costruirai,costruirà,costruiremo,costruirete,costruiranno|costruirei,costruiresti,costruirebbe,costruiremmo,costruireste,costruirebbero|costruisca,costruisca,costruisca,costruiamo,costruiate,costruiscano|costruisci,costruite",
"odiare|hate, detest, loathe|avere|odiato|odio,odi,odia,odiamo,odiate,odiano|odiavo,odiavi,odiava,odiavamo,odiavate,odiavano|odierò,odierai,odierà,odieremo,odierete,odieranno|odierei,odieresti,odierebbe,odieremmo,odiereste,odierebbero|odi,odi,odi,odiamo,odiate,odino|odia,odiate",
"colpire|hit, strike, smite|avere|colpito|colpisco,colpisci,colpisce,colpiamo,colpite,colpiscono|colpivo,colpivi,colpiva,colpivamo,colpivate,colpivano|colpirò,colpirai,colpirà,colpiremo,colpirete,colpiranno|colpirei,colpiresti,colpirebbe,colpiremmo,colpireste,colpirebbero|colpisca,colpisca,colpisca,colpiamo,colpiate,colpiscano|colpisci,colpite",
"toccare|touch|avere|toccato|tocco,tocchi,tocca,tocchiamo,toccate,toccano|toccavo,toccavi,toccava,toccavamo,toccavate,toccavano|toccherò,toccherai,toccherà,toccheremo,toccherete,toccheranno|toccherei,toccheresti,toccherebbe,toccheremmo,tocchereste,toccherebbero|tocchi,tocchi,tocchi,tocchiamo,tocchiate,tocchino|tocca,toccate",
"camminare|walk, tread, travel, wander, stroll, to…|avere|camminato|cammino,cammini,cammina,camminiamo,camminate,camminano|camminavo,camminavi,camminava,camminavamo,camminavate,camminavano|camminerò,camminerai,camminerà,cammineremo,camminerete,cammineranno|camminerei,cammineresti,camminerebbe,cammineremmo,camminereste,camminerebbero|cammini,cammini,cammini,camminiamo,camminiate,camminino|cammina,camminate",
"cadere|fall|essere|caduto|cado,cadi,cade,cadiamo,cadete,cadono|cadevo,cadevi,cadeva,cadevamo,cadevate,cadevano|cadrò,cadrai,cadrà,cadremo,cadrete,cadranno|cadrei,cadresti,cadrebbe,cadremmo,cadreste,cadrebbero|cada,cada,cada,cadiamo,cadiate,cadano|cadi,cadete",
"raggiungere|reach, arrive at, get to, touch|avere|raggiunto|raggiungo,raggiungi,raggiunge,raggiungiamo,raggiungete,raggiungono|raggiungevo,raggiungevi,raggiungeva,raggiungevamo,raggiungevate,raggiungevano|raggiungerò,raggiungerai,raggiungerà,raggiungeremo,raggiungerete,raggiungeranno|raggiungerei,raggiungeresti,raggiungerebbe,raggiungeremmo,raggiungereste,raggiungerebbero|raggiunga,raggiunga,raggiunga,raggiungiamo,raggiungiate,raggiungano|raggiungi,raggiungete",
"puntare|push, lean, rest, plant, brace|avere|puntato|punto,punti,punta,puntiamo,puntate,puntano|puntavo,puntavi,puntava,puntavamo,puntavate,puntavano|punterò,punterai,punterà,punteremo,punterete,punteranno|punterei,punteresti,punterebbe,punteremmo,puntereste,punterebbero|punti,punti,punti,puntiamo,puntiate,puntino|punta,puntate",
"tagliare|cut, slash|avere|tagliato|taglio,tagli,taglia,tagliamo,tagliate,tagliano|tagliavo,tagliavi,tagliava,tagliavamo,tagliavate,tagliavano|taglierò,taglierai,taglierà,taglieremo,taglierete,taglieranno|taglierei,taglieresti,taglierebbe,taglieremmo,tagliereste,taglierebbero|tagli,tagli,tagli,tagliamo,tagliate,taglino|taglia,tagliate",
"insegnare|teach|avere|insegnato|insegno,insegni,insegna,insegniamo,insegnate,insegnano|insegnavo,insegnavi,insegnava,insegnavamo,insegnavate,insegnavano|insegnerò,insegnerai,insegnerà,insegneremo,insegnerete,insegneranno|insegnerei,insegneresti,insegnerebbe,insegneremmo,insegnereste,insegnerebbero|insegni,insegni,insegni,insegniamo,insegniate,insegnino|insegna,insegnate",
"sistemare|arrange, lay out, put, place, fit, set, tidy up|avere|sistemato|sistemo,sistemi,sistema,sistemiamo,sistemate,sistemano|sistemavo,sistemavi,sistemava,sistemavamo,sistemavate,sistemavano|sistemerò,sistemerai,sistemerà,sistemeremo,sistemerete,sistemeranno|sistemerei,sistemeresti,sistemerebbe,sistemeremmo,sistemereste,sistemerebbero|sistemi,sistemi,sistemi,sistemiamo,sistemiate,sistemino|sistema,sistemate",
"sognare|dream (of)|avere|sognato|sogno,sogni,sogna,sogniamo,sognate,sognano|sognavo,sognavi,sognava,sognavamo,sognavate,sognavano|sognerò,sognerai,sognerà,sogneremo,sognerete,sogneranno|sognerei,sogneresti,sognerebbe,sogneremmo,sognereste,sognerebbero|sogni,sogni,sogni,sogniamo,sogniate,sognino|sogna,sognate",
"meritare|deserve, merit|avere|meritato|merito,meriti,merita,meritiamo,meritate,meritano|meritavo,meritavi,meritava,meritavamo,meritavate,meritavano|meriterò,meriterai,meriterà,meriteremo,meriterete,meriteranno|meriterei,meriteresti,meriterebbe,meriteremmo,meritereste,meriterebbero|meriti,meriti,meriti,meritiamo,meritiate,meritino|merita,meritate",
"sedere|sit|essere|seduto|siedo,siedi,siede,sediamo,sedete,siedono|sedevo,sedevi,sedeva,sedevamo,sedevate,sedevano|siederò,siederai,siederà,siederemo,siederete,siederanno|siederei,siederesti,siederebbe,siederemmo,siedereste,siederebbero|sieda,sieda,sieda,sediamo,sediate,siedano|siedi,sedete",
"figliare|breed, give birth, bring forth, litter…|avere|figliato|figlio,figli,figlia,figliamo,figliate,figliano|figliavo,figliavi,figliava,figliavamo,figliavate,figliavano|figlierò,figlierai,figlierà,figlieremo,figlierete,figlieranno|figlierei,figlieresti,figlierebbe,figlieremmo,figliereste,figlierebbero|figli,figli,figli,figliamo,figliate,figlino|figlia,figliate",
"creare|create|avere|creato|creo,crei,crea,creiamo,create,creano|creavo,creavi,creava,creavamo,creavate,creavano|creerò,creerai,creerà,creeremo,creerete,creeranno|creerei,creeresti,creerebbe,creeremmo,creereste,creerebbero|crei,crei,crei,creiamo,creiate,creino|crea,create",
"notare|notice; note|avere|notato|noto,noti,nota,notiamo,notate,notano|notavo,notavi,notava,notavamo,notavate,notavano|noterò,noterai,noterà,noteremo,noterete,noteranno|noterei,noteresti,noterebbe,noteremmo,notereste,noterebbero|noti,noti,noti,notiamo,notiate,notino|nota,notate",
"sbagliare|make a mistake, be wrong|avere|sbagliato|sbaglio,sbagli,sbaglia,sbagliamo,sbagliate,sbagliano|sbagliavo,sbagliavi,sbagliava,sbagliavamo,sbagliavate,sbagliavano|sbaglierò,sbaglierai,sbaglierà,sbaglieremo,sbaglierete,sbaglieranno|sbaglierei,sbaglieresti,sbaglierebbe,sbaglieremmo,sbagliereste,sbaglierebbero|sbagli,sbagli,sbagli,sbagliamo,sbagliate,sbaglino|sbaglia,sbagliate",
"divertire|turn away, divert|avere|divertito|diverto,diverti,diverte,divertiamo,divertite,divertono|divertivo,divertivi,divertiva,divertivamo,divertivate,divertivano|divertirò,divertirai,divertirà,divertiremo,divertirete,divertiranno|divertirei,divertiresti,divertirebbe,divertiremmo,divertireste,divertirebbero|diverta,diverta,diverta,divertiamo,divertiate,divertano|diverti,divertite",
"urlare|scream, yell|avere|urlato|urlo,urli,urla,urliamo,urlate,urlano|urlavo,urlavi,urlava,urlavamo,urlavate,urlavano|urlerò,urlerai,urlerà,urleremo,urlerete,urleranno|urlerei,urleresti,urlerebbe,urleremmo,urlereste,urlerebbero|urli,urli,urli,urliamo,urliate,urlino|urla,urlate",
"minutare|draft (a contract etc.)|avere|minutato|minuto,minuti,minuta,minutiamo,minutate,minutano|minutavo,minutavi,minutava,minutavamo,minutavate,minutavano|minuterò,minuterai,minuterà,minuteremo,minuterete,minuteranno|minuterei,minuteresti,minuterebbe,minuteremmo,minutereste,minuterebbero|minuti,minuti,minuti,minutiamo,minutiate,minutino|minuta,minutate",
"comportare|entail; to imply; to spell; to require|avere|comportato|comporto,comporti,comporta,comportiamo,comportate,comportano|comportavo,comportavi,comportava,comportavamo,comportavate,comportavano|comporterò,comporterai,comporterà,comporteremo,comporterete,comporteranno|comporterei,comporteresti,comporterebbe,comporteremmo,comportereste,comporterebbero|comporti,comporti,comporti,comportiamo,comportiate,comportino|comporta,comportate",
"sospettare|suspect|avere|sospettato|sospetto,sospetti,sospetta,sospettiamo,sospettate,sospettano|sospettavo,sospettavi,sospettava,sospettavamo,sospettavate,sospettavano|sospetterò,sospetterai,sospetterà,sospetteremo,sospetterete,sospetteranno|sospetterei,sospetteresti,sospetterebbe,sospetteremmo,sospettereste,sospetterebbero|sospetti,sospetti,sospetti,sospettiamo,sospettiate,sospettino|sospetta,sospettate",
"riprendere|take (a means of transport) again|avere|ripreso|riprendo,riprendi,riprende,riprendiamo,riprendete,riprendono|riprendevo,riprendevi,riprendeva,riprendevamo,riprendevate,riprendevano|riprenderò,riprenderai,riprenderà,riprenderemo,riprenderete,riprenderanno|riprenderei,riprenderesti,riprenderebbe,riprenderemmo,riprendereste,riprenderebbero|riprenda,riprenda,riprenda,riprendiamo,riprendiate,riprendano|riprendi,riprendete",
"ballare|dance|avere|ballato|ballo,balli,balla,balliamo,ballate,ballano|ballavo,ballavi,ballava,ballavamo,ballavate,ballavano|ballerò,ballerai,ballerà,balleremo,ballerete,balleranno|ballerei,balleresti,ballerebbe,balleremmo,ballereste,ballerebbero|balli,balli,balli,balliamo,balliate,ballino|balla,ballate",
"firmare|sign (a document etc.)|avere|firmato|firmo,firmi,firma,firmiamo,firmate,firmano|firmavo,firmavi,firmava,firmavamo,firmavate,firmavano|firmerò,firmerai,firmerà,firmeremo,firmerete,firmeranno|firmerei,firmeresti,firmerebbe,firmeremmo,firmereste,firmerebbero|firmi,firmi,firmi,firmiamo,firmiate,firmino|firma,firmate",
"distruggere|destroy, wipe out or ruin|avere|distrutto|distruggo,distruggi,distrugge,distruggiamo,distruggete,distruggono|distruggevo,distruggevi,distruggeva,distruggevamo,distruggevate,distruggevano|distruggerò,distruggerai,distruggerà,distruggeremo,distruggerete,distruggeranno|distruggerei,distruggeresti,distruggerebbe,distruggeremmo,distruggereste,distruggerebbero|distrugga,distrugga,distrugga,distruggiamo,distruggiate,distruggano|distruggi,distruggete",
"rischiare|risk, jeopardize|avere|rischiato|rischio,rischi,rischia,rischiamo,rischiate,rischiano|rischiavo,rischiavi,rischiava,rischiavamo,rischiavate,rischiavano|rischierò,rischierai,rischierà,rischieremo,rischierete,rischieranno|rischierei,rischieresti,rischierebbe,rischieremmo,rischiereste,rischierebbero|rischi,rischi,rischi,rischiamo,rischiate,rischino|rischia,rischiate",
"mantenere|maintain, keep|avere|mantenuto|mantengo,mantieni,mantiene,manteniamo,mantenete,mantengono|mantenevo,mantenevi,manteneva,mantenevamo,mantenevate,mantenevano|manterrò,manterrai,manterrà,manterremo,manterrete,manterranno|manterrei,manterresti,manterrebbe,manterremmo,manterreste,manterrebbero|mantenga,mantenga,mantenga,manteniamo,manteniate,mantengano|mantieni,mantenete",
"svegliare|wake up, awaken|avere|svegliato|sveglio,svegli,sveglia,svegliamo,svegliate,svegliano|svegliavo,svegliavi,svegliava,svegliavamo,svegliavate,svegliavano|sveglierò,sveglierai,sveglierà,sveglieremo,sveglierete,sveglieranno|sveglierei,sveglieresti,sveglierebbe,sveglieremmo,svegliereste,sveglierebbero|svegli,svegli,svegli,svegliamo,svegliate,sveglino|sveglia,svegliate",
"trattare|treat, handle, deal with|avere|trattato|tratto,tratti,tratta,trattiamo,trattate,trattano|trattavo,trattavi,trattava,trattavamo,trattavate,trattavano|tratterò,tratterai,tratterà,tratteremo,tratterete,tratteranno|tratterei,tratteresti,tratterebbe,tratteremmo,trattereste,tratterebbero|tratti,tratti,tratti,trattiamo,trattiate,trattino|tratta,trattate",
"impazzire|go mad, go crazy|essere|impazzito|impazzisco,impazzisci,impazzisce,impazziamo,impazzite,impazziscono|impazzivo,impazzivi,impazziva,impazzivamo,impazzivate,impazzivano|impazzirò,impazzirai,impazzirà,impazziremo,impazzirete,impazziranno|impazzirei,impazziresti,impazzirebbe,impazziremmo,impazzireste,impazzirebbero|impazzisca,impazzisca,impazzisca,impazziamo,impazziate,impazziscano|impazzisci,impazzite",
"riportare|bring again, bring back, take back, carry back|avere|riportato|riporto,riporti,riporta,riportiamo,riportate,riportano|riportavo,riportavi,riportava,riportavamo,riportavate,riportavano|riporterò,riporterai,riporterà,riporteremo,riporterete,riporteranno|riporterei,riporteresti,riporterebbe,riporteremmo,riportereste,riporterebbero|riporti,riporti,riporti,riportiamo,riportiate,riportino|riporta,riportate",
"desiderare|wish, want, like, desire, long|avere|desiderato|desidero,desideri,desidera,desideriamo,desiderate,desiderano|desideravo,desideravi,desiderava,desideravamo,desideravate,desideravano|desidererò,desidererai,desidererà,desidereremo,desidererete,desidereranno|desidererei,desidereresti,desidererebbe,desidereremmo,desiderereste,desidererebbero|desideri,desideri,desideri,desideriamo,desideriate,desiderino|desidera,desiderate",
"migliorare|improve, ameliorate, better|avere|migliorato|miglioro,migliori,migliora,miglioriamo,migliorate,migliorano|miglioravo,miglioravi,migliorava,miglioravamo,miglioravate,miglioravano|migliorerò,migliorerai,migliorerà,miglioreremo,migliorerete,miglioreranno|migliorerei,miglioreresti,migliorerebbe,miglioreremmo,migliorereste,migliorerebbero|migliori,migliori,migliori,miglioriamo,miglioriate,migliorino|migliora,migliorate",
"trasferire|transfer, move, remove, shift|avere|trasferito|trasferisco,trasferisci,trasferisce,trasferiamo,trasferite,trasferiscono|trasferivo,trasferivi,trasferiva,trasferivamo,trasferivate,trasferivano|trasferirò,trasferirai,trasferirà,trasferiremo,trasferirete,trasferiranno|trasferirei,trasferiresti,trasferirebbe,trasferiremmo,trasferireste,trasferirebbero|trasferisca,trasferisca,trasferisca,trasferiamo,trasferiate,trasferiscano|trasferisci,trasferite",
"dimostrare|show, display, manifest, demonstrate, to…|avere|dimostrato|dimostro,dimostri,dimostra,dimostriamo,dimostrate,dimostrano|dimostravo,dimostravi,dimostrava,dimostravamo,dimostravate,dimostravano|dimostrerò,dimostrerai,dimostrerà,dimostreremo,dimostrerete,dimostreranno|dimostrerei,dimostreresti,dimostrerebbe,dimostreremmo,dimostrereste,dimostrerebbero|dimostri,dimostri,dimostri,dimostriamo,dimostriate,dimostrino|dimostra,dimostrate",
"guadagnare|earn (a salary, a wage, etc.)|avere|guadagnato|guadagno,guadagni,guadagna,guadagniamo,guadagnate,guadagnano|guadagnavo,guadagnavi,guadagnava,guadagnavamo,guadagnavate,guadagnavano|guadagnerò,guadagnerai,guadagnerà,guadagneremo,guadagnerete,guadagneranno|guadagnerei,guadagneresti,guadagnerebbe,guadagneremmo,guadagnereste,guadagnerebbero|guadagni,guadagni,guadagni,guadagniamo,guadagniate,guadagnino|guadagna,guadagnate",
"evitare|avoid, shy away from|avere|evitato|evito,eviti,evita,evitiamo,evitate,evitano|evitavo,evitavi,evitava,evitavamo,evitavate,evitavano|eviterò,eviterai,eviterà,eviteremo,eviterete,eviteranno|eviterei,eviteresti,eviterebbe,eviteremmo,evitereste,eviterebbero|eviti,eviti,eviti,evitiamo,evitiate,evitino|evita,evitate",
"rifiutare|be unwilling to accept or receive; to refuse…|avere|rifiutato|rifiuto,rifiuti,rifiuta,rifiutiamo,rifiutate,rifiutano|rifiutavo,rifiutavi,rifiutava,rifiutavamo,rifiutavate,rifiutavano|rifiuterò,rifiuterai,rifiuterà,rifiuteremo,rifiuterete,rifiuteranno|rifiuterei,rifiuteresti,rifiuterebbe,rifiuteremmo,rifiutereste,rifiuterebbero|rifiuti,rifiuti,rifiuti,rifiutiamo,rifiutiate,rifiutino|rifiuta,rifiutate",
"respirare|breathe|avere|respirato|respiro,respiri,respira,respiriamo,respirate,respirano|respiravo,respiravi,respirava,respiravamo,respiravate,respiravano|respirerò,respirerai,respirerà,respireremo,respirerete,respireranno|respirerei,respireresti,respirerebbe,respireremmo,respirereste,respirerebbero|respiri,respiri,respiri,respiriamo,respiriate,respirino|respira,respirate",
"ammettere|admit, accept, acknowledge|avere|ammesso|ammetto,ammetti,ammette,ammettiamo,ammettete,ammettono|ammettevo,ammettevi,ammetteva,ammettevamo,ammettevate,ammettevano|ammetterò,ammetterai,ammetterà,ammetteremo,ammetterete,ammetteranno|ammetterei,ammetteresti,ammetterebbe,ammetteremmo,ammettereste,ammetterebbero|ammetta,ammetta,ammetta,ammettiamo,ammettiate,ammettano|ammetti,ammettete",
"studiare|study|avere|studiato|studio,studi,studia,studiamo,studiate,studiano|studiavo,studiavi,studiava,studiavamo,studiavate,studiavano|studierò,studierai,studierà,studieremo,studierete,studieranno|studierei,studieresti,studierebbe,studieremmo,studiereste,studierebbero|studi,studi,studi,studiamo,studiate,studino|studia,studiate",
"alzare|lift (up), raise, heave|avere|alzato|alzo,alzi,alza,alziamo,alzate,alzano|alzavo,alzavi,alzava,alzavamo,alzavate,alzavano|alzerò,alzerai,alzerà,alzeremo,alzerete,alzeranno|alzerei,alzeresti,alzerebbe,alzeremmo,alzereste,alzerebbero|alzi,alzi,alzi,alziamo,alziate,alzino|alza,alzate",
"affrontare|face or confront|avere|affrontato|affronto,affronti,affronta,affrontiamo,affrontate,affrontano|affrontavo,affrontavi,affrontava,affrontavamo,affrontavate,affrontavano|affronterò,affronterai,affronterà,affronteremo,affronterete,affronteranno|affronterei,affronteresti,affronterebbe,affronteremmo,affrontereste,affronterebbero|affronti,affronti,affronti,affrontiamo,affrontiate,affrontino|affronta,affrontate",
"avvicinare|move near, move closer, bring near|avere|avvicinato|avvicino,avvicini,avvicina,avviciniamo,avvicinate,avvicinano|avvicinavo,avvicinavi,avvicinava,avvicinavamo,avvicinavate,avvicinavano|avvicinerò,avvicinerai,avvicinerà,avvicineremo,avvicinerete,avvicineranno|avvicinerei,avvicineresti,avvicinerebbe,avvicineremmo,avvicinereste,avvicinerebbero|avvicini,avvicini,avvicini,avviciniamo,avviciniate,avvicinino|avvicina,avvicinate",
"rubare|steal|avere|rubato|rubo,rubi,ruba,rubiamo,rubate,rubano|rubavo,rubavi,rubava,rubavamo,rubavate,rubavano|ruberò,ruberai,ruberà,ruberemo,ruberete,ruberanno|ruberei,ruberesti,ruberebbe,ruberemmo,rubereste,ruberebbero|rubi,rubi,rubi,rubiamo,rubiate,rubino|ruba,rubate",
"licenziare|dismiss (a guest, etc.)|avere|licenziato|licenzio,licenzi,licenzia,licenziamo,licenziate,licenziano|licenziavo,licenziavi,licenziava,licenziavamo,licenziavate,licenziavano|licenzierò,licenzierai,licenzierà,licenzieremo,licenzierete,licenzieranno|licenzierei,licenzieresti,licenzierebbe,licenzieremmo,licenziereste,licenzierebbero|licenzi,licenzi,licenzi,licenziamo,licenziate,licenzino|licenzia,licenziate",
"supporre|suppose|avere|supposto|suppongo,supponi,suppone,supponiamo,supponete,suppongono|supponevo,supponevi,supponeva,supponevamo,supponevate,supponevano|supporrò,supporrai,supporrà,supporremo,supporrete,supporranno|supporrei,supporresti,supporrebbe,supporremmo,supporreste,supporrebbero|supponga,supponga,supponga,supponiamo,supponiate,suppongano|supponi,supponete",
"crescere|grow, increase, expand|essere|cresciuto|cresco,cresci,cresce,cresciamo,crescete,crescono|crescevo,crescevi,cresceva,crescevamo,crescevate,crescevano|crescerò,crescerai,crescerà,cresceremo,crescerete,cresceranno|crescerei,cresceresti,crescerebbe,cresceremmo,crescereste,crescerebbero|cresca,cresca,cresca,cresciamo,cresciate,crescano|cresci,crescete",
"ripetere|repeat|avere|ripetuto|ripeto,ripeti,ripete,ripetiamo,ripetete,ripetono|ripetevo,ripetevi,ripeteva,ripetevamo,ripetevate,ripetevano|ripeterò,ripeterai,ripeterà,ripeteremo,ripeterete,ripeteranno|ripeterei,ripeteresti,ripeterebbe,ripeteremmo,ripetereste,ripeterebbero|ripeta,ripeta,ripeta,ripetiamo,ripetiate,ripetano|ripeti,ripetete",
"gestire|manage, run or administer|avere|gestito|gestisco,gestisci,gestisce,gestiamo,gestite,gestiscono|gestivo,gestivi,gestiva,gestivamo,gestivate,gestivano|gestirò,gestirai,gestirà,gestiremo,gestirete,gestiranno|gestirei,gestiresti,gestirebbe,gestiremmo,gestireste,gestirebbero|gestisca,gestisca,gestisca,gestiamo,gestiate,gestiscano|gestisci,gestite",
"calmare|calm, calm down|avere|calmato|calmo,calmi,calma,calmiamo,calmate,calmano|calmavo,calmavi,calmava,calmavamo,calmavate,calmavano|calmerò,calmerai,calmerà,calmeremo,calmerete,calmeranno|calmerei,calmeresti,calmerebbe,calmeremmo,calmereste,calmerebbero|calmi,calmi,calmi,calmiamo,calmiate,calmino|calma,calmate",
"indovinare|guess|avere|indovinato|indovino,indovini,indovina,indoviniamo,indovinate,indovinano|indovinavo,indovinavi,indovinava,indovinavamo,indovinavate,indovinavano|indovinerò,indovinerai,indovinerà,indovineremo,indovinerete,indovineranno|indovinerei,indovineresti,indovinerebbe,indovineremmo,indovinereste,indovinerebbero|indovini,indovini,indovini,indoviniamo,indoviniate,indovinino|indovina,indovinate",
"soffrire|suffer, feel, go through|avere|sofferto|soffro,soffri,soffre,soffriamo,soffrite,soffrono|soffrivo,soffrivi,soffriva,soffrivamo,soffrivate,soffrivano|soffrirò,soffrirai,soffrirà,soffriremo,soffrirete,soffriranno|soffrirei,soffriresti,soffrirebbe,soffriremmo,soffrireste,soffrirebbero|soffra,soffra,soffra,soffriamo,soffriate,soffrano|soffri,soffrite",
"perdonare|forgive, pardon, excuse|avere|perdonato|perdono,perdoni,perdona,perdoniamo,perdonate,perdonano|perdonavo,perdonavi,perdonava,perdonavamo,perdonavate,perdonavano|perdonerò,perdonerai,perdonerà,perdoneremo,perdonerete,perdoneranno|perdonerei,perdoneresti,perdonerebbe,perdoneremmo,perdonereste,perdonerebbero|perdoni,perdoni,perdoni,perdoniamo,perdoniate,perdonino|perdona,perdonate",
"considerare|consider, examine, weigh, contemplate|avere|considerato|considero,consideri,considera,consideriamo,considerate,considerano|consideravo,consideravi,considerava,consideravamo,consideravate,consideravano|considererò,considererai,considererà,considereremo,considererete,considereranno|considererei,considereresti,considererebbe,considereremmo,considerereste,considererebbero|consideri,consideri,consideri,consideriamo,consideriate,considerino|considera,considerate",
"documentare|document|avere|documentato|documento,documenti,documenta,documentiamo,documentate,documentano|documentavo,documentavi,documentava,documentavamo,documentavate,documentavano|documenterò,documenterai,documenterà,documenteremo,documenterete,documenteranno|documenterei,documenteresti,documenterebbe,documenteremmo,documentereste,documenterebbero|documenti,documenti,documenti,documentiamo,documentiate,documentino|documenta,documentate",
"contattare|contact, get in touch with, reach (to make…|avere|contattato|contatto,contatti,contatta,contattiamo,contattate,contattano|contattavo,contattavi,contattava,contattavamo,contattavate,contattavano|contatterò,contatterai,contatterà,contatteremo,contatterete,contatteranno|contatterei,contatteresti,contatterebbe,contatteremmo,contattereste,contatterebbero|contatti,contatti,contatti,contattiamo,contattiate,contattino|contatta,contattate",
"riconoscere|recognize|avere|riconosciuto|riconosco,riconosci,riconosce,riconosciamo,riconoscete,riconoscono|riconoscevo,riconoscevi,riconosceva,riconoscevamo,riconoscevate,riconoscevano|riconoscerò,riconoscerai,riconoscerà,riconosceremo,riconoscerete,riconosceranno|riconoscerei,riconosceresti,riconoscerebbe,riconosceremmo,riconoscereste,riconoscerebbero|riconosca,riconosca,riconosca,riconosciamo,riconosciate,riconoscano|riconosci,riconoscete",
"postare|post|avere|postato|posto,posti,posta,postiamo,postate,postano|postavo,postavi,postava,postavamo,postavate,postavano|posterò,posterai,posterà,posteremo,posterete,posteranno|posterei,posteresti,posterebbe,posteremmo,postereste,posterebbero|posti,posti,posti,postiamo,postiate,postino|posta,postate",
"pregare|pray|avere|pregato|prego,preghi,prega,preghiamo,pregate,pregano|pregavo,pregavi,pregava,pregavamo,pregavate,pregavano|pregherò,pregherai,pregherà,pregheremo,pregherete,pregheranno|pregherei,pregheresti,pregherebbe,pregheremmo,preghereste,pregherebbero|preghi,preghi,preghi,preghiamo,preghiate,preghino|prega,pregate",
"costringere|force, compel, constrain, oblige (someone to…|avere|costretto|costringo,costringi,costringe,costringiamo,costringete,costringono|costringevo,costringevi,costringeva,costringevamo,costringevate,costringevano|costringerò,costringerai,costringerà,costringeremo,costringerete,costringeranno|costringerei,costringeresti,costringerebbe,costringeremmo,costringereste,costringerebbero|costringa,costringa,costringa,costringiamo,costringiate,costringano|costringi,costringete",
"baciare|kiss|avere|baciato|bacio,baci,bacia,baciamo,baciate,baciano|baciavo,baciavi,baciava,baciavamo,baciavate,baciavano|bacerò,bacerai,bacerà,baceremo,bacerete,baceranno|bacerei,baceresti,bacerebbe,baceremmo,bacereste,bacerebbero|baci,baci,baci,baciamo,baciate,bacino|bacia,baciate",
"battere|beat, strike, hit|avere|battuto|batto,batti,batte,battiamo,battete,battono|battevo,battevi,batteva,battevamo,battevate,battevano|batterò,batterai,batterà,batteremo,batterete,batteranno|batterei,batteresti,batterebbe,batteremmo,battereste,batterebbero|batta,batta,batta,battiamo,battiate,battano|batti,battete",
"apprezzare|appreciate, esteem, value|avere|apprezzato|apprezzo,apprezzi,apprezza,apprezziamo,apprezzate,apprezzano|apprezzavo,apprezzavi,apprezzava,apprezzavamo,apprezzavate,apprezzavano|apprezzerò,apprezzerai,apprezzerà,apprezzeremo,apprezzerete,apprezzeranno|apprezzerei,apprezzeresti,apprezzerebbe,apprezzeremmo,apprezzereste,apprezzerebbero|apprezzi,apprezzi,apprezzi,apprezziamo,apprezziate,apprezzino|apprezza,apprezzate",
"appartenere|belong [with a ‘to’]|essere|appartenuto|appartengo,appartieni,appartiene,apparteniamo,appartenete,appartengono|appartenevo,appartenevi,apparteneva,appartenevamo,appartenevate,appartenevano|apparterrò,apparterrai,apparterrà,apparterremo,apparterrete,apparterranno|apparterrei,apparterresti,apparterrebbe,apparterremmo,apparterreste,apparterrebbero|appartenga,appartenga,appartenga,apparteniamo,apparteniate,appartengano|appartieni,appartenete",
"salutare|welcome, greet, salute|avere|salutato|saluto,saluti,saluta,salutiamo,salutate,salutano|salutavo,salutavi,salutava,salutavamo,salutavate,salutavano|saluterò,saluterai,saluterà,saluteremo,saluterete,saluteranno|saluterei,saluteresti,saluterebbe,saluteremmo,salutereste,saluterebbero|saluti,saluti,saluti,salutiamo,salutiate,salutino|saluta,salutate",
"litigare|quarrel, fight, argue [with con ‘with someone’]|avere|litigato|litigo,litighi,litiga,litighiamo,litigate,litigano|litigavo,litigavi,litigava,litigavamo,litigavate,litigavano|litigherò,litigherai,litigherà,litigheremo,litigherete,litigheranno|litigherei,litigheresti,litigherebbe,litigheremmo,litighereste,litigherebbero|litighi,litighi,litighi,litighiamo,litighiate,litighino|litiga,litigate",
"fuggire|escape, run away, scurry away|essere|fuggito|fuggo,fuggi,fugge,fuggiamo,fuggite,fuggono|fuggivo,fuggivi,fuggiva,fuggivamo,fuggivate,fuggivano|fuggirò,fuggirai,fuggirà,fuggiremo,fuggirete,fuggiranno|fuggirei,fuggiresti,fuggirebbe,fuggiremmo,fuggireste,fuggirebbero|fugga,fugga,fugga,fuggiamo,fuggiate,fuggano|fuggi,fuggite",
"rompere|break|avere|rotto|rompo,rompi,rompe,rompiamo,rompete,rompono|rompevo,rompevi,rompeva,rompevamo,rompevate,rompevano|romperò,romperai,romperà,romperemo,romperete,romperanno|romperei,romperesti,romperebbe,romperemmo,rompereste,romperebbero|rompa,rompa,rompa,rompiamo,rompiate,rompano|rompi,rompete",
"dipendere|depend (on something), be up to (someone), hang…|essere|dipeso|dipendo,dipendi,dipende,dipendiamo,dipendete,dipendono|dipendevo,dipendevi,dipendeva,dipendevamo,dipendevate,dipendevano|dipenderò,dipenderai,dipenderà,dipenderemo,dipenderete,dipenderanno|dipenderei,dipenderesti,dipenderebbe,dipenderemmo,dipendereste,dipenderebbero|dipenda,dipenda,dipenda,dipendiamo,dipendiate,dipendano|dipendi,dipendete",
"sopportare|bear, sustain, carry, take, withstand|avere|sopportato|sopporto,sopporti,sopporta,sopportiamo,sopportate,sopportano|sopportavo,sopportavi,sopportava,sopportavamo,sopportavate,sopportavano|sopporterò,sopporterai,sopporterà,sopporteremo,sopporterete,sopporteranno|sopporterei,sopporteresti,sopporterebbe,sopporteremmo,sopportereste,sopporterebbero|sopporti,sopporti,sopporti,sopportiamo,sopportiate,sopportino|sopporta,sopportate",
"viaggiare|travel, journey|avere|viaggiato|viaggio,viaggi,viaggia,viaggiamo,viaggiate,viaggiano|viaggiavo,viaggiavi,viaggiava,viaggiavamo,viaggiavate,viaggiavano|viaggerò,viaggerai,viaggerà,viaggeremo,viaggerete,viaggeranno|viaggerei,viaggeresti,viaggerebbe,viaggeremmo,viaggereste,viaggerebbero|viaggi,viaggi,viaggi,viaggiamo,viaggiate,viaggino|viaggia,viaggiate",
"bruciare|burn|avere|bruciato|brucio,bruci,brucia,bruciamo,bruciate,bruciano|bruciavo,bruciavi,bruciava,bruciavamo,bruciavate,bruciavano|brucerò,brucerai,brucerà,bruceremo,brucerete,bruceranno|brucerei,bruceresti,brucerebbe,bruceremmo,brucereste,brucerebbero|bruci,bruci,bruci,bruciamo,bruciate,brucino|brucia,bruciate",
"beccare|peck|avere|beccato|becco,becchi,becca,becchiamo,beccate,beccano|beccavo,beccavi,beccava,beccavamo,beccavate,beccavano|beccherò,beccherai,beccherà,beccheremo,beccherete,beccheranno|beccherei,beccheresti,beccherebbe,beccheremmo,becchereste,beccherebbero|becchi,becchi,becchi,becchiamo,becchiate,becchino|becca,beccate",
"valere|be worth|essere|valso|valgo,vali,vale,valiamo,valete,valgono|valevo,valevi,valeva,valevamo,valevate,valevano|varrò,varrai,varrà,varremo,varrete,varranno|varrei,varresti,varrebbe,varremmo,varreste,varrebbero|valga,valga,valga,valiamo,valiate,valgano|vali,valete",
"invitare|invite|avere|invitato|invito,inviti,invita,invitiamo,invitate,invitano|invitavo,invitavi,invitava,invitavamo,invitavate,invitavano|inviterò,inviterai,inviterà,inviteremo,inviterete,inviteranno|inviterei,inviteresti,inviterebbe,inviteremmo,invitereste,inviterebbero|inviti,inviti,inviti,invitiamo,invitiate,invitino|invita,invitate",
"fidare|entrust (something to someone); see affidare|avere|fidato|fido,fidi,fida,fidiamo,fidate,fidano|fidavo,fidavi,fidava,fidavamo,fidavate,fidavano|fiderò,fiderai,fiderà,fideremo,fiderete,fideranno|fiderei,fideresti,fiderebbe,fideremmo,fidereste,fiderebbero|fidi,fidi,fidi,fidiamo,fidiate,fidino|fida,fidate",
"assicurare|assure, guarantee|avere|assicurato|assicuro,assicuri,assicura,assicuriamo,assicurate,assicurano|assicuravo,assicuravi,assicurava,assicuravamo,assicuravate,assicuravano|assicurerò,assicurerai,assicurerà,assicureremo,assicurerete,assicureranno|assicurerei,assicureresti,assicurerebbe,assicureremmo,assicurereste,assicurerebbero|assicuri,assicuri,assicuri,assicuriamo,assicuriate,assicurino|assicura,assicurate",
"sopravvivere|survive|essere|sopravvissuto|sopravvivo,sopravvivi,sopravvive,sopravviviamo,sopravvivete,sopravvivono|sopravvivevo,sopravvivevi,sopravviveva,sopravvivevamo,sopravvivevate,sopravvivevano|sopravvivrò,sopravvivrai,sopravvivrà,sopravvivremo,sopravvivrete,sopravvivranno|sopravvivrei,sopravvivresti,sopravvivrebbe,sopravvivremmo,sopravvivreste,sopravvivrebbero|sopravviva,sopravviva,sopravviva,sopravviviamo,sopravviviate,sopravvivano|sopravvivi,sopravvivete",
"bastare|be enough|essere|bastato|basto,basti,basta,bastiamo,bastate,bastano|bastavo,bastavi,bastava,bastavamo,bastavate,bastavano|basterò,basterai,basterà,basteremo,basterete,basteranno|basterei,basteresti,basterebbe,basteremmo,bastereste,basterebbero|basti,basti,basti,bastiamo,bastiate,bastino|basta,bastate",
"rivedere|see again, meet again|avere|rivisto|rivedo,rivedi,rivede,rivediamo,rivedete,rivedono|rivedevo,rivedevi,rivedeva,rivedevamo,rivedevate,rivedevano|rivedrò,rivedrai,rivedrà,rivedremo,rivedrete,rivedranno|rivedrei,rivedresti,rivedrebbe,rivedremmo,rivedreste,rivedrebbero|riveda,riveda,riveda,rivediamo,rivediate,rivedano|rivedi,rivedete",
"gridare|shout or cry|avere|gridato|grido,gridi,grida,gridiamo,gridate,gridano|gridavo,gridavi,gridava,gridavamo,gridavate,gridavano|griderò,griderai,griderà,grideremo,griderete,grideranno|griderei,grideresti,griderebbe,grideremmo,gridereste,griderebbero|gridi,gridi,gridi,gridiamo,gridiate,gridino|grida,gridate",
"cavare|take out, pull out, or extract forcefully|avere|cavato|cavo,cavi,cava,caviamo,cavate,cavano|cavavo,cavavi,cavava,cavavamo,cavavate,cavavano|caverò,caverai,caverà,caveremo,caverete,caveranno|caverei,caveresti,caverebbe,caveremmo,cavereste,caverebbero|cavi,cavi,cavi,caviamo,caviate,cavino|cava,cavate",
"ammazzare|kill, murder|avere|ammazzato|ammazzo,ammazzi,ammazza,ammazziamo,ammazzate,ammazzano|ammazzavo,ammazzavi,ammazzava,ammazzavamo,ammazzavate,ammazzavano|ammazzerò,ammazzerai,ammazzerà,ammazzeremo,ammazzerete,ammazzeranno|ammazzerei,ammazzeresti,ammazzerebbe,ammazzeremmo,ammazzereste,ammazzerebbero|ammazzi,ammazzi,ammazzi,ammazziamo,ammazziate,ammazzino|ammazza,ammazzate",
"lanciare|throw; to sling; to launch|avere|lanciato|lancio,lanci,lancia,lanciamo,lanciate,lanciano|lanciavo,lanciavi,lanciava,lanciavamo,lanciavate,lanciavano|lancerò,lancerai,lancerà,lanceremo,lancerete,lanceranno|lancerei,lanceresti,lancerebbe,lanceremmo,lancereste,lancerebbero|lanci,lanci,lanci,lanciamo,lanciate,lancino|lancia,lanciate",
"resistere|resist|avere|resistito|resisto,resisti,resiste,resistiamo,resistete,resistono|resistevo,resistevi,resisteva,resistevamo,resistevate,resistevano|resisterò,resisterai,resisterà,resisteremo,resisterete,resisteranno|resisterei,resisteresti,resisterebbe,resisteremmo,resistereste,resisterebbero|resista,resista,resista,resistiamo,resistiate,resistano|resisti,resistete",
"ordinare|order|avere|ordinato|ordino,ordini,ordina,ordiniamo,ordinate,ordinano|ordinavo,ordinavi,ordinava,ordinavamo,ordinavate,ordinavano|ordinerò,ordinerai,ordinerà,ordineremo,ordinerete,ordineranno|ordinerei,ordineresti,ordinerebbe,ordineremmo,ordinereste,ordinerebbero|ordini,ordini,ordini,ordiniamo,ordiniate,ordinino|ordina,ordinate",
"discutere|discuss, debate, moot, question|avere|discusso|discuto,discuti,discute,discutiamo,discutete,discutono|discutevo,discutevi,discuteva,discutevamo,discutevate,discutevano|discuterò,discuterai,discuterà,discuteremo,discuterete,discuteranno|discuterei,discuteresti,discuterebbe,discuteremmo,discutereste,discuterebbero|discuta,discuta,discuta,discutiamo,discutiate,discutano|discuti,discutete",
"fumare|smoke|avere|fumato|fumo,fumi,fuma,fumiamo,fumate,fumano|fumavo,fumavi,fumava,fumavamo,fumavate,fumavano|fumerò,fumerai,fumerà,fumeremo,fumerete,fumeranno|fumerei,fumeresti,fumerebbe,fumeremmo,fumereste,fumerebbero|fumi,fumi,fumi,fumiamo,fumiate,fumino|fuma,fumate",
"telefonare|telephone, call, make a phone call [with a ‘to’]|avere|telefonato|telefono,telefoni,telefona,telefoniamo,telefonate,telefonano|telefonavo,telefonavi,telefonava,telefonavamo,telefonavate,telefonavano|telefonerò,telefonerai,telefonerà,telefoneremo,telefonerete,telefoneranno|telefonerei,telefoneresti,telefonerebbe,telefoneremmo,telefonereste,telefonerebbero|telefoni,telefoni,telefoni,telefoniamo,telefoniate,telefonino|telefona,telefonate",
"rovinare|ruin, wreck, spoil, botch|avere|rovinato|rovino,rovini,rovina,roviniamo,rovinate,rovinano|rovinavo,rovinavi,rovinava,rovinavamo,rovinavate,rovinavano|rovinerò,rovinerai,rovinerà,rovineremo,rovinerete,rovineranno|rovinerei,rovineresti,rovinerebbe,rovineremmo,rovinereste,rovinerebbero|rovini,rovini,rovini,roviniamo,roviniate,rovinino|rovina,rovinate",
"pulire|clean|avere|pulito|pulisco,pulisci,pulisce,puliamo,pulite,puliscono|pulivo,pulivi,puliva,pulivamo,pulivate,pulivano|pulirò,pulirai,pulirà,puliremo,pulirete,puliranno|pulirei,puliresti,pulirebbe,puliremmo,pulireste,pulirebbero|pulisca,pulisca,pulisca,puliamo,puliate,puliscano|pulisci,pulite",
"temere|fear|avere|temuto|temo,temi,teme,temiamo,temete,temono|temevo,temevi,temeva,temevamo,temevate,temevano|temerò,temerai,temerà,temeremo,temerete,temeranno|temerei,temeresti,temerebbe,temeremmo,temereste,temerebbero|tema,tema,tema,temiamo,temiate,temano|temi,temete",
"gettare|throw, fling, toss|avere|gettato|getto,getti,getta,gettiamo,gettate,gettano|gettavo,gettavi,gettava,gettavamo,gettavate,gettavano|getterò,getterai,getterà,getteremo,getterete,getteranno|getterei,getteresti,getterebbe,getteremmo,gettereste,getterebbero|getti,getti,getti,gettiamo,gettiate,gettino|getta,gettate",
"fingere|pretend; to feign; to dissemble|avere|finto|fingo,fingi,finge,fingiamo,fingete,fingono|fingevo,fingevi,fingeva,fingevamo,fingevate,fingevano|fingerò,fingerai,fingerà,fingeremo,fingerete,fingeranno|fingerei,fingeresti,fingerebbe,fingeremmo,fingereste,fingerebbero|finga,finga,finga,fingiamo,fingiate,fingano|fingi,fingete",
"agire|act or operate|avere|agito|agisco,agisci,agisce,agiamo,agite,agiscono|agivo,agivi,agiva,agivamo,agivate,agivano|agirò,agirai,agirà,agiremo,agirete,agiranno|agirei,agiresti,agirebbe,agiremmo,agireste,agirebbero|agisca,agisca,agisca,agiamo,agiate,agiscano|agisci,agite",
"organizzare|organize, arrange, set up|avere|organizzato|organizzo,organizzi,organizza,organizziamo,organizzate,organizzano|organizzavo,organizzavi,organizzava,organizzavamo,organizzavate,organizzavano|organizzerò,organizzerai,organizzerà,organizzeremo,organizzerete,organizzeranno|organizzerei,organizzeresti,organizzerebbe,organizzeremmo,organizzereste,organizzerebbero|organizzi,organizzi,organizzi,organizziamo,organizziate,organizzino|organizza,organizzate",
"spendere|spend (money)|avere|speso|spendo,spendi,spende,spendiamo,spendete,spendono|spendevo,spendevi,spendeva,spendevamo,spendevate,spendevano|spenderò,spenderai,spenderà,spenderemo,spenderete,spenderanno|spenderei,spenderesti,spenderebbe,spenderemmo,spendereste,spenderebbero|spenda,spenda,spenda,spendiamo,spendiate,spendano|spendi,spendete",
"tradurre|translate|avere|tradotto|traduco,traduci,traduce,traduciamo,traducete,traducono|traducevo,traducevi,traduceva,traducevamo,traducevate,traducevano|tradurrò,tradurrai,tradurrà,tradurremo,tradurrete,tradurranno|tradurrei,tradurresti,tradurrebbe,tradurremmo,tradurreste,tradurrebbero|traduca,traduca,traduca,traduciamo,traduciate,traducano|traduci,traducete",
"riferire|wound again|avere|riferito|riferisco,riferisci,riferisce,riferiamo,riferite,riferiscono|riferivo,riferivi,riferiva,riferivamo,riferivate,riferivano|riferirò,riferirai,riferirà,riferiremo,riferirete,riferiranno|riferirei,riferiresti,riferirebbe,riferiremmo,riferireste,riferirebbero|riferisca,riferisca,riferisca,riferiamo,riferiate,riferiscano|riferisci,riferite",
"procedere|proceed, advance, go forward|essere|proceduto|procedo,procedi,procede,procediamo,procedete,procedono|procedevo,procedevi,procedeva,procedevamo,procedevate,procedevano|procederò,procederai,procederà,procederemo,procederete,procederanno|procederei,procederesti,procederebbe,procederemmo,procedereste,procederebbero|proceda,proceda,proceda,procediamo,procediate,procedano|procedi,procedete",
"abitare|live, reside|avere|abitato|abito,abiti,abita,abitiamo,abitate,abitano|abitavo,abitavi,abitava,abitavamo,abitavate,abitavano|abiterò,abiterai,abiterà,abiteremo,abiterete,abiteranno|abiterei,abiteresti,abiterebbe,abiteremmo,abitereste,abiterebbero|abiti,abiti,abiti,abitiamo,abitiate,abitino|abita,abitate",
"augurare|practice as an augur|avere|augurato|auguro,auguri,augura,auguriamo,augurate,augurano|auguravo,auguravi,augurava,auguravamo,auguravate,auguravano|augurerò,augurerai,augurerà,augureremo,augurerete,augureranno|augurerei,augureresti,augurerebbe,augureremmo,augurereste,augurerebbero|auguri,auguri,auguri,auguriamo,auguriate,augurino|augura,augurate",
"votare|vote [with per ‘for’; or with a favore di ‘in favor…|avere|votato|voto,voti,vota,votiamo,votate,votano|votavo,votavi,votava,votavamo,votavate,votavano|voterò,voterai,voterà,voteremo,voterete,voteranno|voterei,voteresti,voterebbe,voteremmo,votereste,voterebbero|voti,voti,voti,votiamo,votiate,votino|vota,votate",
"possedere|possess, have, own|avere|posseduto|possiedo,possiedi,possiede,possediamo,possedete,possiedono|possedevo,possedevi,possedeva,possedevamo,possedevate,possedevano|possiederò,possiederai,possiederà,possiederemo,possiederete,possiederanno|possiederei,possiederesti,possiederebbe,possiederemmo,possiedereste,possiederebbero|possieda,possieda,possieda,possediamo,possediate,possiedano|possiedi,possedete",
"esplodere|fire (of a weapon)|essere|esploso|esplodo,esplodi,esplode,esplodiamo,esplodete,esplodono|esplodevo,esplodevi,esplodeva,esplodevamo,esplodevate,esplodevano|esploderò,esploderai,esploderà,esploderemo,esploderete,esploderanno|esploderei,esploderesti,esploderebbe,esploderemmo,esplodereste,esploderebbero|esploda,esploda,esploda,esplodiamo,esplodiate,esplodano|esplodi,esplodete",
"sorridere|smile, grin|avere|sorriso|sorrido,sorridi,sorride,sorridiamo,sorridete,sorridono|sorridevo,sorridevi,sorrideva,sorridevamo,sorridevate,sorridevano|sorriderò,sorriderai,sorriderà,sorrideremo,sorriderete,sorrideranno|sorriderei,sorrideresti,sorriderebbe,sorrideremmo,sorridereste,sorriderebbero|sorrida,sorrida,sorrida,sorridiamo,sorridiate,sorridano|sorridi,sorridete",
"bravare|be arrogant or defiant|avere|bravato|bravo,bravi,brava,braviamo,bravate,bravano|bravavo,bravavi,bravava,bravavamo,bravavate,bravavano|braverò,braverai,braverà,braveremo,braverete,braveranno|braverei,braveresti,braverebbe,braveremmo,bravereste,braverebbero|bravi,bravi,bravi,braviamo,braviate,bravino|brava,bravate",
"segnare|mark, mark out, or tick|avere|segnato|segno,segni,segna,segniamo,segnate,segnano|segnavo,segnavi,segnava,segnavamo,segnavate,segnavano|segnerò,segnerai,segnerà,segneremo,segnerete,segneranno|segnerei,segneresti,segnerebbe,segneremmo,segnereste,segnerebbero|segni,segni,segni,segniamo,segniate,segnino|segna,segnate",
"spingere|push, press|avere|spinto|spingo,spingi,spinge,spingiamo,spingete,spingono|spingevo,spingevi,spingeva,spingevamo,spingevate,spingevano|spingerò,spingerai,spingerà,spingeremo,spingerete,spingeranno|spingerei,spingeresti,spingerebbe,spingeremmo,spingereste,spingerebbero|spinga,spinga,spinga,spingiamo,spingiate,spingano|spingi,spingete",
"rimettere|remit, hand, deliver, submit, refer, entrust|avere|rimesso|rimetto,rimetti,rimette,rimettiamo,rimettete,rimettono|rimettevo,rimettevi,rimetteva,rimettevamo,rimettevate,rimettevano|rimetterò,rimetterai,rimetterà,rimetteremo,rimetterete,rimetteranno|rimetterei,rimetteresti,rimetterebbe,rimetteremmo,rimettereste,rimetterebbero|rimetta,rimetta,rimetta,rimettiamo,rimettiate,rimettano|rimetti,rimettete",
"superare|exceed|avere|superato|supero,superi,supera,superiamo,superate,superano|superavo,superavi,superava,superavamo,superavate,superavano|supererò,supererai,supererà,supereremo,supererete,supereranno|supererei,supereresti,supererebbe,supereremmo,superereste,supererebbero|superi,superi,superi,superiamo,superiate,superino|supera,superate",
"ricominciare|begin again, start again, recommence, resume|avere|ricominciato|ricomincio,ricominci,ricomincia,ricominciamo,ricominciate,ricominciano|ricominciavo,ricominciavi,ricominciava,ricominciavamo,ricominciavate,ricominciavano|ricomincerò,ricomincerai,ricomincerà,ricominceremo,ricomincerete,ricominceranno|ricomincerei,ricominceresti,ricomincerebbe,ricominceremmo,ricomincereste,ricomincerebbero|ricominci,ricominci,ricominci,ricominciamo,ricominciate,ricomincino|ricomincia,ricominciate",
"coprire|cover|avere|coperto|copro,copri,copre,copriamo,coprite,coprono|coprivo,coprivi,copriva,coprivamo,coprivate,coprivano|coprirò,coprirai,coprirà,copriremo,coprirete,copriranno|coprirei,copriresti,coprirebbe,copriremmo,coprireste,coprirebbero|copra,copra,copra,copriamo,copriate,coprano|copri,coprite",
"spegnere|turn off|avere|spento|spengo,spegni,spegne,spegniamo,spegnete,spengono|spegnevo,spegnevi,spegneva,spegnevamo,spegnevate,spegnevano|spegnerò,spegnerai,spegnerà,spegneremo,spegnerete,spegneranno|spegnerei,spegneresti,spegnerebbe,spegneremmo,spegnereste,spegnerebbero|spenga,spenga,spenga,spegniamo,spegniate,spengano|spegni,spegnete",
"puzzare|smell (bad) or stink|avere|puzzato|puzzo,puzzi,puzza,puzziamo,puzzate,puzzano|puzzavo,puzzavi,puzzava,puzzavamo,puzzavate,puzzavano|puzzerò,puzzerai,puzzerà,puzzeremo,puzzerete,puzzeranno|puzzerei,puzzeresti,puzzerebbe,puzzeremmo,puzzereste,puzzerebbero|puzzi,puzzi,puzzi,puzziamo,puzziate,puzzino|puzza,puzzate",
"abbassare|lower|avere|abbassato|abbasso,abbassi,abbassa,abbassiamo,abbassate,abbassano|abbassavo,abbassavi,abbassava,abbassavamo,abbassavate,abbassavano|abbasserò,abbasserai,abbasserà,abbasseremo,abbasserete,abbasseranno|abbasserei,abbasseresti,abbasserebbe,abbasseremmo,abbassereste,abbasserebbero|abbassi,abbassi,abbassi,abbassiamo,abbassiate,abbassino|abbassa,abbassate",
"accompagnare|go with, come with, accompany, escort|avere|accompagnato|accompagno,accompagni,accompagna,accompagniamo,accompagnate,accompagnano|accompagnavo,accompagnavi,accompagnava,accompagnavamo,accompagnavate,accompagnavano|accompagnerò,accompagnerai,accompagnerà,accompagneremo,accompagnerete,accompagneranno|accompagnerei,accompagneresti,accompagnerebbe,accompagneremmo,accompagnereste,accompagnerebbero|accompagni,accompagni,accompagni,accompagniamo,accompagniate,accompagnino|accompagna,accompagnate",
"sottotitolare|subtitle|avere|sottotitolato|sottotitolo,sottotitoli,sottotitola,sottotitoliamo,sottotitolate,sottotitolano|sottotitolavo,sottotitolavi,sottotitolava,sottotitolavamo,sottotitolavate,sottotitolavano|sottotitolerò,sottotitolerai,sottotitolerà,sottotitoleremo,sottotitolerete,sottotitoleranno|sottotitolerei,sottotitoleresti,sottotitolerebbe,sottotitoleremmo,sottotitolereste,sottotitolerebbero|sottotitoli,sottotitoli,sottotitoli,sottotitoliamo,sottotitoliate,sottotitolino|sottotitola,sottotitolate",
"confermare|confirm|avere|confermato|confermo,confermi,conferma,confermiamo,confermate,confermano|confermavo,confermavi,confermava,confermavamo,confermavate,confermavano|confermerò,confermerai,confermerà,confermeremo,confermerete,confermeranno|confermerei,confermeresti,confermerebbe,confermeremmo,confermereste,confermerebbero|confermi,confermi,confermi,confermiamo,confermiate,confermino|conferma,confermate",
"abbandonare|abandon (to leave behind)|avere|abbandonato|abbandono,abbandoni,abbandona,abbandoniamo,abbandonate,abbandonano|abbandonavo,abbandonavi,abbandonava,abbandonavamo,abbandonavate,abbandonavano|abbandonerò,abbandonerai,abbandonerà,abbandoneremo,abbandonerete,abbandoneranno|abbandonerei,abbandoneresti,abbandonerebbe,abbandoneremmo,abbandonereste,abbandonerebbero|abbandoni,abbandoni,abbandoni,abbandoniamo,abbandoniate,abbandonino|abbandona,abbandonate",
"arrestare|halt, stop, check, staunch|avere|arrestato|arresto,arresti,arresta,arrestiamo,arrestate,arrestano|arrestavo,arrestavi,arrestava,arrestavamo,arrestavate,arrestavano|arresterò,arresterai,arresterà,arresteremo,arresterete,arresteranno|arresterei,arresteresti,arresterebbe,arresteremmo,arrestereste,arresterebbero|arresti,arresti,arresti,arrestiamo,arrestiate,arrestino|arresta,arrestate",
"festeggiare|celebrate|avere|festeggiato|festeggio,festeggi,festeggia,festeggiamo,festeggiate,festeggiano|festeggiavo,festeggiavi,festeggiava,festeggiavamo,festeggiavate,festeggiavano|festeggerò,festeggerai,festeggerà,festeggeremo,festeggerete,festeggeranno|festeggerei,festeggeresti,festeggerebbe,festeggeremmo,festeggereste,festeggerebbero|festeggi,festeggi,festeggi,festeggiamo,festeggiate,festeggino|festeggia,festeggiate",
"spostare|move, shift|avere|spostato|sposto,sposti,sposta,spostiamo,spostate,spostano|spostavo,spostavi,spostava,spostavamo,spostavate,spostavano|sposterò,sposterai,sposterà,sposteremo,sposterete,sposteranno|sposterei,sposteresti,sposterebbe,sposteremmo,spostereste,sposterebbero|sposti,sposti,sposti,spostiamo,spostiate,spostino|sposta,spostate",
"picchiare|beat, hit, thrash, hammer|avere|picchiato|picchio,picchi,picchia,picchiamo,picchiate,picchiano|picchiavo,picchiavi,picchiava,picchiavamo,picchiavate,picchiavano|picchierò,picchierai,picchierà,picchieremo,picchierete,picchieranno|picchierei,picchieresti,picchierebbe,picchieremmo,picchiereste,picchierebbero|picchi,picchi,picchi,picchiamo,picchiate,picchino|picchia,picchiate",
"catturare|capture, catch|avere|catturato|catturo,catturi,cattura,catturiamo,catturate,catturano|catturavo,catturavi,catturava,catturavamo,catturavate,catturavano|catturerò,catturerai,catturerà,cattureremo,catturerete,cattureranno|catturerei,cattureresti,catturerebbe,cattureremmo,catturereste,catturerebbero|catturi,catturi,catturi,catturiamo,catturiate,catturino|cattura,catturate",
"suggerire|suggest, hint, propose, advise|avere|suggerito|suggerisco,suggerisci,suggerisce,suggeriamo,suggerite,suggeriscono|suggerivo,suggerivi,suggeriva,suggerivamo,suggerivate,suggerivano|suggerirò,suggerirai,suggerirà,suggeriremo,suggerirete,suggeriranno|suggerirei,suggeriresti,suggerirebbe,suggeriremmo,suggerireste,suggerirebbero|suggerisca,suggerisca,suggerisca,suggeriamo,suggeriate,suggeriscano|suggerisci,suggerite",
"partecipare|take part in, participate in, share|avere|partecipato|partecipo,partecipi,partecipa,partecipiamo,partecipate,partecipano|partecipavo,partecipavi,partecipava,partecipavamo,partecipavate,partecipavano|parteciperò,parteciperai,parteciperà,parteciperemo,parteciperete,parteciperanno|parteciperei,parteciperesti,parteciperebbe,parteciperemmo,partecipereste,parteciperebbero|partecipi,partecipi,partecipi,partecipiamo,partecipiate,partecipino|partecipa,partecipate",
"assassinare|murder, kill, assassinate, massacre|avere|assassinato|assassino,assassini,assassina,assassiniamo,assassinate,assassinano|assassinavo,assassinavi,assassinava,assassinavamo,assassinavate,assassinavano|assassinerò,assassinerai,assassinerà,assassineremo,assassinerete,assassineranno|assassinerei,assassineresti,assassinerebbe,assassineremmo,assassinereste,assassinerebbero|assassini,assassini,assassini,assassiniamo,assassiniate,assassinino|assassina,assassinate",
"accendere|light, set alight, ignite, kindle|avere|acceso|accendo,accendi,accende,accendiamo,accendete,accendono|accendevo,accendevi,accendeva,accendevamo,accendevate,accendevano|accenderò,accenderai,accenderà,accenderemo,accenderete,accenderanno|accenderei,accenderesti,accenderebbe,accenderemmo,accendereste,accenderebbero|accenda,accenda,accenda,accendiamo,accendiate,accendano|accendi,accendete",
"tentare|try, attempt|avere|tentato|tento,tenti,tenta,tentiamo,tentate,tentano|tentavo,tentavi,tentava,tentavamo,tentavate,tentavano|tenterò,tenterai,tenterà,tenteremo,tenterete,tenteranno|tenterei,tenteresti,tenterebbe,tenteremmo,tentereste,tenterebbero|tenti,tenti,tenti,tentiamo,tentiate,tentino|tenta,tentate",
"scopare|sweep, brush|avere|scopato|scopo,scopi,scopa,scopiamo,scopate,scopano|scopavo,scopavi,scopava,scopavamo,scopavate,scopavano|scoperò,scoperai,scoperà,scoperemo,scoperete,scoperanno|scoperei,scoperesti,scoperebbe,scoperemmo,scopereste,scoperebbero|scopi,scopi,scopi,scopiamo,scopiate,scopino|scopa,scopate",
"risparmiare|save, save up, put by, economize, scrimp|avere|risparmiato|risparmio,risparmi,risparmia,risparmiamo,risparmiate,risparmiano|risparmiavo,risparmiavi,risparmiava,risparmiavamo,risparmiavate,risparmiavano|risparmierò,risparmierai,risparmierà,risparmieremo,risparmierete,risparmieranno|risparmierei,risparmieresti,risparmierebbe,risparmieremmo,risparmiereste,risparmierebbero|risparmi,risparmi,risparmi,risparmiamo,risparmiate,risparmino|risparmia,risparmiate",
"riposare|rest|avere|riposato|riposo,riposi,riposa,riposiamo,riposate,riposano|riposavo,riposavi,riposava,riposavamo,riposavate,riposavano|riposerò,riposerai,riposerà,riposeremo,riposerete,riposeranno|riposerei,riposeresti,riposerebbe,riposeremmo,riposereste,riposerebbero|riposi,riposi,riposi,riposiamo,riposiate,riposino|riposa,riposate",
"rinunciare|renounce, give up, abandon, forgo|avere|rinunciato|rinuncio,rinunci,rinuncia,rinunciamo,rinunciate,rinunciano|rinunciavo,rinunciavi,rinunciava,rinunciavamo,rinunciavate,rinunciavano|rinuncerò,rinuncerai,rinuncerà,rinunceremo,rinuncerete,rinunceranno|rinuncerei,rinunceresti,rinuncerebbe,rinunceremmo,rinuncereste,rinuncerebbero|rinunci,rinunci,rinunci,rinunciamo,rinunciate,rinuncino|rinuncia,rinunciate",
"cacciare|hunt, prey on (of animals)|avere|cacciato|caccio,cacci,caccia,cacciamo,cacciate,cacciano|cacciavo,cacciavi,cacciava,cacciavamo,cacciavate,cacciavano|caccerò,caccerai,caccerà,cacceremo,caccerete,cacceranno|caccerei,cacceresti,caccerebbe,cacceremmo,caccereste,caccerebbero|cacci,cacci,cacci,cacciamo,cacciate,caccino|caccia,cacciate",
"ospitare|put up or accommodate someone|avere|ospitato|ospito,ospiti,ospita,ospitiamo,ospitate,ospitano|ospitavo,ospitavi,ospitava,ospitavamo,ospitavate,ospitavano|ospiterò,ospiterai,ospiterà,ospiteremo,ospiterete,ospiteranno|ospiterei,ospiteresti,ospiterebbe,ospiteremmo,ospitereste,ospiterebbero|ospiti,ospiti,ospiti,ospitiamo,ospitiate,ospitino|ospita,ospitate",
"premere|press|avere|premuto|premo,premi,preme,premiamo,premete,premono|premevo,premevi,premeva,premevamo,premevate,premevano|premerò,premerai,premerà,premeremo,premerete,premeranno|premerei,premeresti,premerebbe,premeremmo,premereste,premerebbero|prema,prema,prema,premiamo,premiate,premano|premi,premete",
"recuperare|recover, regain, retrieve, recuperate, get back…|avere|recuperato|recupero,recuperi,recupera,recuperiamo,recuperate,recuperano|recuperavo,recuperavi,recuperava,recuperavamo,recuperavate,recuperavano|recupererò,recupererai,recupererà,recupereremo,recupererete,recupereranno|recupererei,recupereresti,recupererebbe,recupereremmo,recuperereste,recupererebbero|recuperi,recuperi,recuperi,recuperiamo,recuperiate,recuperino|recupera,recuperate",
"raccogliere|pick up, glean|avere|raccolto|raccolgo,raccogli,raccoglie,raccogliamo,raccogliete,raccolgono|raccoglievo,raccoglievi,raccoglieva,raccoglievamo,raccoglievate,raccoglievano|raccoglierò,raccoglierai,raccoglierà,raccoglieremo,raccoglierete,raccoglieranno|raccoglierei,raccoglieresti,raccoglierebbe,raccoglieremmo,raccogliereste,raccoglierebbero|raccolga,raccolga,raccolga,raccogliamo,raccogliate,raccolgano|raccogli,raccogliete",
"peggiorare|worsen (make worse)|avere|peggiorato|peggioro,peggiori,peggiora,peggioriamo,peggiorate,peggiorano|peggioravo,peggioravi,peggiorava,peggioravamo,peggioravate,peggioravano|peggiorerò,peggiorerai,peggiorerà,peggioreremo,peggiorerete,peggioreranno|peggiorerei,peggioreresti,peggiorerebbe,peggioreremmo,peggiorereste,peggiorerebbero|peggiori,peggiori,peggiori,peggioriamo,peggioriate,peggiorino|peggiora,peggiorate",
"lottare|fight|avere|lottato|lotto,lotti,lotta,lottiamo,lottate,lottano|lottavo,lottavi,lottava,lottavamo,lottavate,lottavano|lotterò,lotterai,lotterà,lotteremo,lotterete,lotteranno|lotterei,lotteresti,lotterebbe,lotteremmo,lottereste,lotterebbero|lotti,lotti,lotti,lottiamo,lottiate,lottino|lotta,lottate",
"condividere|share|avere|condiviso|condivido,condividi,condivide,condividiamo,condividete,condividono|condividevo,condividevi,condivideva,condividevamo,condividevate,condividevano|condividerò,condividerai,condividerà,condivideremo,condividerete,condivideranno|condividerei,condivideresti,condividerebbe,condivideremmo,condividereste,condividerebbero|condivida,condivida,condivida,condividiamo,condividiate,condividano|condividi,condividete",
"progettare|plan, make plans for|avere|progettato|progetto,progetti,progetta,progettiamo,progettate,progettano|progettavo,progettavi,progettava,progettavamo,progettavate,progettavano|progetterò,progetterai,progetterà,progetteremo,progetterete,progetteranno|progetterei,progetteresti,progetterebbe,progetteremmo,progettereste,progetterebbero|progetti,progetti,progetti,progettiamo,progettiate,progettino|progetta,progettate",
"allontanare|move away, pull away, push away|avere|allontanato|allontano,allontani,allontana,allontaniamo,allontanate,allontanano|allontanavo,allontanavi,allontanava,allontanavamo,allontanavate,allontanavano|allontanerò,allontanerai,allontanerà,allontaneremo,allontanerete,allontaneranno|allontanerei,allontaneresti,allontanerebbe,allontaneremmo,allontanereste,allontanerebbero|allontani,allontani,allontani,allontaniamo,allontaniate,allontanino|allontana,allontanate",
"mollare|let go, get off|avere|mollato|mollo,molli,molla,molliamo,mollate,mollano|mollavo,mollavi,mollava,mollavamo,mollavate,mollavano|mollerò,mollerai,mollerà,molleremo,mollerete,molleranno|mollerei,molleresti,mollerebbe,molleremmo,mollereste,mollerebbero|molli,molli,molli,molliamo,molliate,mollino|molla,mollate",
"ritrovare|find again, find|avere|ritrovato|ritrovo,ritrovi,ritrova,ritroviamo,ritrovate,ritrovano|ritrovavo,ritrovavi,ritrovava,ritrovavamo,ritrovavate,ritrovavano|ritroverò,ritroverai,ritroverà,ritroveremo,ritroverete,ritroveranno|ritroverei,ritroveresti,ritroverebbe,ritroveremmo,ritrovereste,ritroverebbero|ritrovi,ritrovi,ritrovi,ritroviamo,ritroviate,ritrovino|ritrova,ritrovate",
"rappresentare|be, constitute, represent, account for, symbolize, mean|avere|rappresentato|rappresento,rappresenti,rappresenta,rappresentiamo,rappresentate,rappresentano|rappresentavo,rappresentavi,rappresentava,rappresentavamo,rappresentavate,rappresentavano|rappresenterò,rappresenterai,rappresenterà,rappresenteremo,rappresenterete,rappresenteranno|rappresenterei,rappresenteresti,rappresenterebbe,rappresenteremmo,rappresentereste,rappresenterebbero|rappresenti,rappresenti,rappresenti,rappresentiamo,rappresentiate,rappresentino|rappresenta,rappresentate",
"costare|cost|essere|costato|costo,costi,costa,costiamo,costate,costano|costavo,costavi,costava,costavamo,costavate,costavano|costerò,costerai,costerà,costeremo,costerete,costeranno|costerei,costeresti,costerebbe,costeremmo,costereste,costerebbero|costi,costi,costi,costiamo,costiate,costino|costa,costate",
"minacciare|threaten, menace|avere|minacciato|minaccio,minacci,minaccia,minacciamo,minacciate,minacciano|minacciavo,minacciavi,minacciava,minacciavamo,minacciavate,minacciavano|minaccerò,minaccerai,minaccerà,minacceremo,minaccerete,minacceranno|minaccerei,minacceresti,minaccerebbe,minacceremmo,minaccereste,minaccerebbero|minacci,minacci,minacci,minacciamo,minacciate,minaccino|minaccia,minacciate",
"osare|dare, venture, used with the infinitive (sometimes…|avere|osato|oso,osi,osa,osiamo,osate,osano|osavo,osavi,osava,osavamo,osavate,osavano|oserò,oserai,oserà,oseremo,oserete,oseranno|oserei,oseresti,oserebbe,oseremmo,osereste,oserebbero|osi,osi,osi,osiamo,osiate,osino|osa,osate",
"riempire|fill, fill up|avere|riempito|riempio,riempi,riempie,riempiamo,riempite,riempiono|riempivo,riempivi,riempiva,riempivamo,riempivate,riempivano|riempirò,riempirai,riempirà,riempiremo,riempirete,riempiranno|riempirei,riempiresti,riempirebbe,riempiremmo,riempireste,riempirebbero|riempia,riempia,riempia,riempiamo,riempiate,riempiano|riempi,riempite",
"sostenere|support, hold up, prop, carry the weight of|avere|sostenuto|sostengo,sostieni,sostiene,sosteniamo,sostenete,sostengono|sostenevo,sostenevi,sosteneva,sostenevamo,sostenevate,sostenevano|sosterrò,sosterrai,sosterrà,sosterremo,sosterrete,sosterranno|sosterrei,sosterresti,sosterrebbe,sosterremmo,sosterreste,sosterrebbero|sostenga,sostenga,sostenga,sosteniamo,sosteniate,sostengano|sostieni,sostenete",
"rivelare|reveal, disclose, let out, make known, tell|avere|rivelato|rivelo,riveli,rivela,riveliamo,rivelate,rivelano|rivelavo,rivelavi,rivelava,rivelavamo,rivelavate,rivelavano|rivelerò,rivelerai,rivelerà,riveleremo,rivelerete,riveleranno|rivelerei,riveleresti,rivelerebbe,riveleremmo,rivelereste,rivelerebbero|riveli,riveli,riveli,riveliamo,riveliate,rivelino|rivela,rivelate",
"rispettare|respect, honour/honor|avere|rispettato|rispetto,rispetti,rispetta,rispettiamo,rispettate,rispettano|rispettavo,rispettavi,rispettava,rispettavamo,rispettavate,rispettavano|rispetterò,rispetterai,rispetterà,rispetteremo,rispetterete,rispetteranno|rispetterei,rispetteresti,rispetterebbe,rispetteremmo,rispettereste,rispetterebbero|rispetti,rispetti,rispetti,rispettiamo,rispettiate,rispettino|rispetta,rispettate",
"eliminare|eliminate|avere|eliminato|elimino,elimini,elimina,eliminiamo,eliminate,eliminano|eliminavo,eliminavi,eliminava,eliminavamo,eliminavate,eliminavano|eliminerò,eliminerai,eliminerà,elimineremo,eliminerete,elimineranno|eliminerei,elimineresti,eliminerebbe,elimineremmo,eliminereste,eliminerebbero|elimini,elimini,elimini,eliminiamo,eliminiate,eliminino|elimina,eliminate",
"russare|snore|avere|russato|russo,russi,russa,russiamo,russate,russano|russavo,russavi,russava,russavamo,russavate,russavano|russerò,russerai,russerà,russeremo,russerete,russeranno|russerei,russeresti,russerebbe,russeremmo,russereste,russerebbero|russi,russi,russi,russiamo,russiate,russino|russa,russate",
"sorprendere|surprise, catch unaware|avere|sorpreso|sorprendo,sorprendi,sorprende,sorprendiamo,sorprendete,sorprendono|sorprendevo,sorprendevi,sorprendeva,sorprendevamo,sorprendevate,sorprendevano|sorprenderò,sorprenderai,sorprenderà,sorprenderemo,sorprenderete,sorprenderanno|sorprenderei,sorprenderesti,sorprenderebbe,sorprenderemmo,sorprendereste,sorprenderebbero|sorprenda,sorprenda,sorprenda,sorprendiamo,sorprendiate,sorprendano|sorprendi,sorprendete",
"insistere|insist on something; to harp on|avere|insistito|insisto,insisti,insiste,insistiamo,insistete,insistono|insistevo,insistevi,insisteva,insistevamo,insistevate,insistevano|insisterò,insisterai,insisterà,insisteremo,insisterete,insisteranno|insisterei,insisteresti,insisterebbe,insisteremmo,insistereste,insisterebbero|insista,insista,insista,insistiamo,insistiate,insistano|insisti,insistete",
"identificare|identify|avere|identificato|identifico,identifichi,identifica,identifichiamo,identificate,identificano|identificavo,identificavi,identificava,identificavamo,identificavate,identificavano|identificherò,identificherai,identificherà,identificheremo,identificherete,identificheranno|identificherei,identificheresti,identificherebbe,identificheremmo,identifichereste,identificherebbero|identifichi,identifichi,identifichi,identifichiamo,identifichiate,identifichino|identifica,identificate",
"disturbare|disturb, bother, trouble, inconvenience|avere|disturbato|disturbo,disturbi,disturba,disturbiamo,disturbate,disturbano|disturbavo,disturbavi,disturbava,disturbavamo,disturbavate,disturbavano|disturberò,disturberai,disturberà,disturberemo,disturberete,disturberanno|disturberei,disturberesti,disturberebbe,disturberemmo,disturbereste,disturberebbero|disturbi,disturbi,disturbi,disturbiamo,disturbiate,disturbino|disturba,disturbate",
"arrabbiare|have rabies; to be rabid|essere|arrabbiato|arrabbio,arrabbi,arrabbia,arrabbiamo,arrabbiate,arrabbiano|arrabbiavo,arrabbiavi,arrabbiava,arrabbiavamo,arrabbiavate,arrabbiavano|arrabbierò,arrabbierai,arrabbierà,arrabbieremo,arrabbierete,arrabbieranno|arrabbierei,arrabbieresti,arrabbierebbe,arrabbieremmo,arrabbiereste,arrabbierebbero|arrabbi,arrabbi,arrabbi,arrabbiamo,arrabbiate,arrabbino|arrabbia,arrabbiate",
"cucinare|cook|avere|cucinato|cucino,cucini,cucina,cuciniamo,cucinate,cucinano|cucinavo,cucinavi,cucinava,cucinavamo,cucinavate,cucinavano|cucinerò,cucinerai,cucinerà,cucineremo,cucinerete,cucineranno|cucinerei,cucineresti,cucinerebbe,cucineremmo,cucinereste,cucinerebbero|cucini,cucini,cucini,cuciniamo,cuciniate,cucinino|cucina,cucinate",
"convincere|convince, persuade, argue, satisfy|avere|convinto|convinco,convinci,convince,convinciamo,convincete,convincono|convincevo,convincevi,convinceva,convincevamo,convincevate,convincevano|convincerò,convincerai,convincerà,convinceremo,convincerete,convinceranno|convincerei,convinceresti,convincerebbe,convinceremmo,convincereste,convincerebbero|convinca,convinca,convinca,convinciamo,convinciate,convincano|convinci,convincete",
"richiamare|call again, call back, recall|avere|richiamato|richiamo,richiami,richiama,richiamiamo,richiamate,richiamano|richiamavo,richiamavi,richiamava,richiamavamo,richiamavate,richiamavano|richiamerò,richiamerai,richiamerà,richiameremo,richiamerete,richiameranno|richiamerei,richiameresti,richiamerebbe,richiameremmo,richiamereste,richiamerebbero|richiami,richiami,richiami,richiamiamo,richiamiate,richiamino|richiama,richiamate",
"richiedere|ask for, demand, apply for|avere|richiesto|richiedo,richiedi,richiede,richiediamo,richiedete,richiedono|richiedevo,richiedevi,richiedeva,richiedevamo,richiedevate,richiedevano|richiederò,richiederai,richiederà,richiederemo,richiederete,richiederanno|richiederei,richiederesti,richiederebbe,richiederemmo,richiedereste,richiederebbero|richieda,richieda,richieda,richiediamo,richiediate,richiedano|richiedi,richiedete",
"frequentare|frequent, go regularly to, patronize|avere|frequentato|frequento,frequenti,frequenta,frequentiamo,frequentate,frequentano|frequentavo,frequentavi,frequentava,frequentavamo,frequentavate,frequentavano|frequenterò,frequenterai,frequenterà,frequenteremo,frequenterete,frequenteranno|frequenterei,frequenteresti,frequenterebbe,frequenteremmo,frequentereste,frequenterebbero|frequenti,frequenti,frequenti,frequentiamo,frequentiate,frequentino|frequenta,frequentate",
"pubblicare|publish|avere|pubblicato|pubblico,pubblichi,pubblica,pubblichiamo,pubblicate,pubblicano|pubblicavo,pubblicavi,pubblicava,pubblicavamo,pubblicavate,pubblicavano|pubblicherò,pubblicherai,pubblicherà,pubblicheremo,pubblicherete,pubblicheranno|pubblicherei,pubblicheresti,pubblicherebbe,pubblicheremmo,pubblichereste,pubblicherebbero|pubblichi,pubblichi,pubblichi,pubblichiamo,pubblichiate,pubblichino|pubblica,pubblicate",
"aumentare|increase, raise, augment, boost|avere|aumentato|aumento,aumenti,aumenta,aumentiamo,aumentate,aumentano|aumentavo,aumentavi,aumentava,aumentavamo,aumentavate,aumentavano|aumenterò,aumenterai,aumenterà,aumenteremo,aumenterete,aumenteranno|aumenterei,aumenteresti,aumenterebbe,aumenteremmo,aumentereste,aumenterebbero|aumenti,aumenti,aumenti,aumentiamo,aumentiate,aumentino|aumenta,aumentate",
"trasformare|change, transform, convert, turn|avere|trasformato|trasformo,trasformi,trasforma,trasformiamo,trasformate,trasformano|trasformavo,trasformavi,trasformava,trasformavamo,trasformavate,trasformavano|trasformerò,trasformerai,trasformerà,trasformeremo,trasformerete,trasformeranno|trasformerei,trasformeresti,trasformerebbe,trasformeremmo,trasformereste,trasformerebbero|trasformi,trasformi,trasformi,trasformiamo,trasformiate,trasformino|trasforma,trasformate",
"assumere|take on, assume|avere|assunto|assumo,assumi,assume,assumiamo,assumete,assumono|assumevo,assumevi,assumeva,assumevamo,assumevate,assumevano|assumerò,assumerai,assumerà,assumeremo,assumerete,assumeranno|assumerei,assumeresti,assumerebbe,assumeremmo,assumereste,assumerebbero|assuma,assuma,assuma,assumiamo,assumiate,assumano|assumi,assumete",
"concedere|award, bestow|avere|concesso|concedo,concedi,concede,concediamo,concedete,concedono|concedevo,concedevi,concedeva,concedevamo,concedevate,concedevano|concederò,concederai,concederà,concederemo,concederete,concederanno|concederei,concederesti,concederebbe,concederemmo,concedereste,concederebbero|conceda,conceda,conceda,concediamo,concediate,concedano|concedi,concedete",
"registrare|register, record, note|avere|registrato|registro,registri,registra,registriamo,registrate,registrano|registravo,registravi,registrava,registravamo,registravate,registravano|registrerò,registrerai,registrerà,registreremo,registrerete,registreranno|registrerei,registreresti,registrerebbe,registreremmo,registrereste,registrerebbero|registri,registri,registri,registriamo,registriate,registrino|registra,registrate",
"testimoniare|testify|avere|testimoniato|testimonio,testimoni,testimonia,testimoniamo,testimoniate,testimoniano|testimoniavo,testimoniavi,testimoniava,testimoniavamo,testimoniavate,testimoniavano|testimonierò,testimonierai,testimonierà,testimonieremo,testimonierete,testimonieranno|testimonierei,testimonieresti,testimonierebbe,testimonieremmo,testimoniereste,testimonierebbero|testimoni,testimoni,testimoni,testimoniamo,testimoniate,testimonino|testimonia,testimoniate",
"rientrare|reenter; to go back (in)|essere|rientrato|rientro,rientri,rientra,rientriamo,rientrate,rientrano|rientravo,rientravi,rientrava,rientravamo,rientravate,rientravano|rientrerò,rientrerai,rientrerà,rientreremo,rientrerete,rientreranno|rientrerei,rientreresti,rientrerebbe,rientreremmo,rientrereste,rientrerebbero|rientri,rientri,rientri,rientriamo,rientriate,rientrino|rientra,rientrate",
"aggiungere|add, append|avere|aggiunto|aggiungo,aggiungi,aggiunge,aggiungiamo,aggiungete,aggiungono|aggiungevo,aggiungevi,aggiungeva,aggiungevamo,aggiungevate,aggiungevano|aggiungerò,aggiungerai,aggiungerà,aggiungeremo,aggiungerete,aggiungeranno|aggiungerei,aggiungeresti,aggiungerebbe,aggiungeremmo,aggiungereste,aggiungerebbero|aggiunga,aggiunga,aggiunga,aggiungiamo,aggiungiate,aggiungano|aggiungi,aggiungete",
"difendere|defend|avere|difeso|difendo,difendi,difende,difendiamo,difendete,difendono|difendevo,difendevi,difendeva,difendevamo,difendevate,difendevano|difenderò,difenderai,difenderà,difenderemo,difenderete,difenderanno|difenderei,difenderesti,difenderebbe,difenderemmo,difendereste,difenderebbero|difenda,difenda,difenda,difendiamo,difendiate,difendano|difendi,difendete",
"messaggiare|text, text message, SMS or message|avere|messaggiato|messaggio,messaggi,messaggia,messaggiamo,messaggiate,messaggiano|messaggiavo,messaggiavi,messaggiava,messaggiavamo,messaggiavate,messaggiavano|messaggerò,messaggerai,messaggerà,messaggeremo,messaggerete,messaggeranno|messaggerei,messaggeresti,messaggerebbe,messaggeremmo,messaggereste,messaggerebbero|messaggi,messaggi,messaggi,messaggiamo,messaggiate,messaggino|messaggia,messaggiate",
"rilasciare|issue (a document)|avere|rilasciato|rilascio,rilasci,rilascia,rilasciamo,rilasciate,rilasciano|rilasciavo,rilasciavi,rilasciava,rilasciavamo,rilasciavate,rilasciavano|rilascerò,rilascerai,rilascerà,rilasceremo,rilascerete,rilasceranno|rilascerei,rilasceresti,rilascerebbe,rilasceremmo,rilascereste,rilascerebbero|rilasci,rilasci,rilasci,rilasciamo,rilasciate,rilascino|rilascia,rilasciate",
"ritirare|retract, draw back, pull back, take back, withdraw…|avere|ritirato|ritiro,ritiri,ritira,ritiriamo,ritirate,ritirano|ritiravo,ritiravi,ritirava,ritiravamo,ritiravate,ritiravano|ritirerò,ritirerai,ritirerà,ritireremo,ritirerete,ritireranno|ritirerei,ritireresti,ritirerebbe,ritireremmo,ritirereste,ritirerebbero|ritiri,ritiri,ritiri,ritiriamo,ritiriate,ritirino|ritira,ritirate",
"sprecare|waste|avere|sprecato|spreco,sprechi,spreca,sprechiamo,sprecate,sprecano|sprecavo,sprecavi,sprecava,sprecavamo,sprecavate,sprecavano|sprecherò,sprecherai,sprecherà,sprecheremo,sprecherete,sprecheranno|sprecherei,sprecheresti,sprecherebbe,sprecheremmo,sprechereste,sprecherebbero|sprechi,sprechi,sprechi,sprechiamo,sprechiate,sprechino|spreca,sprecate",
"collegare|connect, join together, link, link up|avere|collegato|collego,colleghi,collega,colleghiamo,collegate,collegano|collegavo,collegavi,collegava,collegavamo,collegavate,collegavano|collegherò,collegherai,collegherà,collegheremo,collegherete,collegheranno|collegherei,collegheresti,collegherebbe,collegheremmo,colleghereste,collegherebbero|colleghi,colleghi,colleghi,colleghiamo,colleghiate,colleghino|collega,collegate",
"osservare|observe, watch, study, examine|avere|osservato|osservo,osservi,osserva,osserviamo,osservate,osservano|osservavo,osservavi,osservava,osservavamo,osservavate,osservavano|osserverò,osserverai,osserverà,osserveremo,osserverete,osserveranno|osserverei,osserveresti,osserverebbe,osserveremmo,osservereste,osserverebbero|osservi,osservi,osservi,osserviamo,osserviate,osservino|osserva,osservate",
"guarire|recover, get well, get over|essere|guarito|guarisco,guarisci,guarisce,guariamo,guarite,guariscono|guarivo,guarivi,guariva,guarivamo,guarivate,guarivano|guarirò,guarirai,guarirà,guariremo,guarirete,guariranno|guarirei,guariresti,guarirebbe,guariremmo,guarireste,guarirebbero|guarisca,guarisca,guarisca,guariamo,guariate,guariscano|guarisci,guarite",
"lavare|wash|avere|lavato|lavo,lavi,lava,laviamo,lavate,lavano|lavavo,lavavi,lavava,lavavamo,lavavate,lavavano|laverò,laverai,laverà,laveremo,laverete,laveranno|laverei,laveresti,laverebbe,laveremmo,lavereste,laverebbero|lavi,lavi,lavi,laviamo,laviate,lavino|lava,lavate",
"consegnare|give, hand, hand over, hand out|avere|consegnato|consegno,consegni,consegna,consegniamo,consegnate,consegnano|consegnavo,consegnavi,consegnava,consegnavamo,consegnavate,consegnavano|consegnerò,consegnerai,consegnerà,consegneremo,consegnerete,consegneranno|consegnerei,consegneresti,consegnerebbe,consegneremmo,consegnereste,consegnerebbero|consegni,consegni,consegni,consegniamo,consegniate,consegnino|consegna,consegnate",
"produrre|produce, yield, bear, generate|avere|prodotto|produco,produci,produce,produciamo,producete,producono|producevo,producevi,produceva,producevamo,producevate,producevano|produrrò,produrrai,produrrà,produrremo,produrrete,produrranno|produrrei,produrresti,produrrebbe,produrremmo,produrreste,produrrebbero|produca,produca,produca,produciamo,produciate,producano|produci,producete",
"nascere|be born|essere|nato|nasco,nasci,nasce,nasciamo,nascete,nascono|nascevo,nascevi,nasceva,nascevamo,nascevate,nascevano|nascerò,nascerai,nascerà,nasceremo,nascerete,nasceranno|nascerei,nasceresti,nascerebbe,nasceremmo,nascereste,nascerebbero|nasca,nasca,nasca,nasciamo,nasciate,nascano|nasci,nascete",
"ritenere|think, believe, consider|avere|ritenuto|ritengo,ritieni,ritiene,riteniamo,ritenete,ritengono|ritenevo,ritenevi,riteneva,ritenevamo,ritenevate,ritenevano|riterrò,riterrai,riterrà,riterremo,riterrete,riterranno|riterrei,riterresti,riterrebbe,riterremmo,riterreste,riterrebbero|ritenga,ritenga,ritenga,riteniamo,riteniate,ritengano|ritieni,ritenete",
"indagare|investigate, scrutinize something|avere|indagato|indago,indaghi,indaga,indaghiamo,indagate,indagano|indagavo,indagavi,indagava,indagavamo,indagavate,indagavano|indagherò,indagherai,indagherà,indagheremo,indagherete,indagheranno|indagherei,indagheresti,indagherebbe,indagheremmo,indaghereste,indagherebbero|indaghi,indaghi,indaghi,indaghiamo,indaghiate,indaghino|indaga,indagate",
"cancellare|delete, rub out|avere|cancellato|cancello,cancelli,cancella,cancelliamo,cancellate,cancellano|cancellavo,cancellavi,cancellava,cancellavamo,cancellavate,cancellavano|cancellerò,cancellerai,cancellerà,cancelleremo,cancellerete,cancelleranno|cancellerei,cancelleresti,cancellerebbe,cancelleremmo,cancellereste,cancellerebbero|cancelli,cancelli,cancelli,cancelliamo,cancelliate,cancellino|cancella,cancellate",
"scaricare|unload, discharge, empty, unburden|avere|scaricato|scarico,scarichi,scarica,scarichiamo,scaricate,scaricano|scaricavo,scaricavi,scaricava,scaricavamo,scaricavate,scaricavano|scaricherò,scaricherai,scaricherà,scaricheremo,scaricherete,scaricheranno|scaricherei,scaricheresti,scaricherebbe,scaricheremmo,scarichereste,scaricherebbero|scarichi,scarichi,scarichi,scarichiamo,scarichiate,scarichino|scarica,scaricate",
"confessare|confess, admit, own up|avere|confessato|confesso,confessi,confessa,confessiamo,confessate,confessano|confessavo,confessavi,confessava,confessavamo,confessavate,confessavano|confesserò,confesserai,confesserà,confesseremo,confesserete,confesseranno|confesserei,confesseresti,confesserebbe,confesseremmo,confessereste,confesserebbero|confessi,confessi,confessi,confessiamo,confessiate,confessino|confessa,confessate",
"unire|unite, put together|avere|unito|unisco,unisci,unisce,uniamo,unite,uniscono|univo,univi,univa,univamo,univate,univano|unirò,unirai,unirà,uniremo,unirete,uniranno|unirei,uniresti,unirebbe,uniremmo,unireste,unirebbero|unisca,unisca,unisca,uniamo,uniate,uniscano|unisci,unite",
"disegnare|draw, outline, trace|avere|disegnato|disegno,disegni,disegna,disegniamo,disegnate,disegnano|disegnavo,disegnavi,disegnava,disegnavamo,disegnavate,disegnavano|disegnerò,disegnerai,disegnerà,disegneremo,disegnerete,disegneranno|disegnerei,disegneresti,disegnerebbe,disegneremmo,disegnereste,disegnerebbero|disegni,disegni,disegni,disegniamo,disegniate,disegnino|disegna,disegnate",
"dirigere|address (a letter etc.)|avere|diretto|dirigo,dirigi,dirige,dirigiamo,dirigete,dirigono|dirigevo,dirigevi,dirigeva,dirigevamo,dirigevate,dirigevano|dirigerò,dirigerai,dirigerà,dirigeremo,dirigerete,dirigeranno|dirigerei,dirigeresti,dirigerebbe,dirigeremmo,dirigereste,dirigerebbero|diriga,diriga,diriga,dirigiamo,dirigiate,dirigano|dirigi,dirigete",
"restituire|return, give back, hand back, send back, refund, repay|avere|restituito|restituisco,restituisci,restituisce,restituiamo,restituite,restituiscono|restituivo,restituivi,restituiva,restituivamo,restituivate,restituivano|restituirò,restituirai,restituirà,restituiremo,restituirete,restituiranno|restituirei,restituiresti,restituirebbe,restituiremmo,restituireste,restituirebbero|restituisca,restituisca,restituisca,restituiamo,restituiate,restituiscano|restituisci,restituite",
"condurre|lead, guide, escort|avere|condotto|conduco,conduci,conduce,conduciamo,conducete,conducono|conducevo,conducevi,conduceva,conducevamo,conducevate,conducevano|condurrò,condurrai,condurrà,condurremo,condurrete,condurranno|condurrei,condurresti,condurrebbe,condurremmo,condurreste,condurrebbero|conduca,conduca,conduca,conduciamo,conduciate,conducano|conduci,conducete",
"comprendere|comprise, include, encompass|avere|compreso|comprendo,comprendi,comprende,comprendiamo,comprendete,comprendono|comprendevo,comprendevi,comprendeva,comprendevamo,comprendevate,comprendevano|comprenderò,comprenderai,comprenderà,comprenderemo,comprenderete,comprenderanno|comprenderei,comprenderesti,comprenderebbe,comprenderemmo,comprendereste,comprenderebbero|comprenda,comprenda,comprenda,comprendiamo,comprendiate,comprendano|comprendi,comprendete",
"ferire|wound, injure, hurt|avere|ferito|ferisco,ferisci,ferisce,feriamo,ferite,feriscono|ferivo,ferivi,feriva,ferivamo,ferivate,ferivano|ferirò,ferirai,ferirà,feriremo,ferirete,feriranno|ferirei,feriresti,ferirebbe,feriremmo,ferireste,ferirebbero|ferisca,ferisca,ferisca,feriamo,feriate,feriscano|ferisci,ferite",
"dividere|divide, split|avere|diviso|divido,dividi,divide,dividiamo,dividete,dividono|dividevo,dividevi,divideva,dividevamo,dividevate,dividevano|dividerò,dividerai,dividerà,divideremo,dividerete,divideranno|dividerei,divideresti,dividerebbe,divideremmo,dividereste,dividerebbero|divida,divida,divida,dividiamo,dividiate,dividano|dividi,dividete",
"scattare|be released suddenly; to spring back or click open or…|essere|scattato|scatto,scatti,scatta,scattiamo,scattate,scattano|scattavo,scattavi,scattava,scattavamo,scattavate,scattavano|scatterò,scatterai,scatterà,scatteremo,scatterete,scatteranno|scatterei,scatteresti,scatterebbe,scatteremmo,scattereste,scatterebbero|scatti,scatti,scatti,scattiamo,scattiate,scattino|scatta,scattate",
"trattenere|hold (someone) (back); to restrain; to harness…|avere|trattenuto|trattengo,trattieni,trattiene,tratteniamo,trattenete,trattengono|trattenevo,trattenevi,tratteneva,trattenevamo,trattenevate,trattenevano|tratterrò,tratterrai,tratterrà,tratterremo,tratterrete,tratterranno|tratterrei,tratterresti,tratterrebbe,tratterremmo,tratterreste,tratterrebbero|trattenga,trattenga,trattenga,tratteniamo,tratteniate,trattengano|trattieni,trattenete",
"attendere|wait for, await|avere|atteso|attendo,attendi,attende,attendiamo,attendete,attendono|attendevo,attendevi,attendeva,attendevamo,attendevate,attendevano|attenderò,attenderai,attenderà,attenderemo,attenderete,attenderanno|attenderei,attenderesti,attenderebbe,attenderemmo,attendereste,attenderebbero|attenda,attenda,attenda,attendiamo,attendiate,attendano|attendi,attendete",
"sfuggire|evade, dodge|avere|sfuggito|sfuggo,sfuggi,sfugge,sfuggiamo,sfuggite,sfuggono|sfuggivo,sfuggivi,sfuggiva,sfuggivamo,sfuggivate,sfuggivano|sfuggirò,sfuggirai,sfuggirà,sfuggiremo,sfuggirete,sfuggiranno|sfuggirei,sfuggiresti,sfuggirebbe,sfuggiremmo,sfuggireste,sfuggirebbero|sfugga,sfugga,sfugga,sfuggiamo,sfuggiate,sfuggano|sfuggi,sfuggite",
"levare|take, take away, take off, move away, remove|avere|levato|levo,levi,leva,leviamo,levate,levano|levavo,levavi,levava,levavamo,levavate,levavano|leverò,leverai,leverà,leveremo,leverete,leveranno|leverei,leveresti,leverebbe,leveremmo,levereste,leverebbero|levi,levi,levi,leviamo,leviate,levino|leva,levate",
"reagire|react|avere|reagito|reagisco,reagisci,reagisce,reagiamo,reagite,reagiscono|reagivo,reagivi,reagiva,reagivamo,reagivate,reagivano|reagirò,reagirai,reagirà,reagiremo,reagirete,reagiranno|reagirei,reagiresti,reagirebbe,reagiremmo,reagireste,reagirebbero|reagisca,reagisca,reagisca,reagiamo,reagiate,reagiscano|reagisci,reagite",
"giudicare|judge|avere|giudicato|giudico,giudichi,giudica,giudichiamo,giudicate,giudicano|giudicavo,giudicavi,giudicava,giudicavamo,giudicavate,giudicavano|giudicherò,giudicherai,giudicherà,giudicheremo,giudicherete,giudicheranno|giudicherei,giudicheresti,giudicherebbe,giudicheremmo,giudichereste,giudicherebbero|giudichi,giudichi,giudichi,giudichiamo,giudichiate,giudichino|giudica,giudicate",
"dichiarare|declare, announce, proclaim, state, assert|avere|dichiarato|dichiaro,dichiari,dichiara,dichiariamo,dichiarate,dichiarano|dichiaravo,dichiaravi,dichiarava,dichiaravamo,dichiaravate,dichiaravano|dichiarerò,dichiarerai,dichiarerà,dichiareremo,dichiarerete,dichiareranno|dichiarerei,dichiareresti,dichiarerebbe,dichiareremmo,dichiarereste,dichiarerebbero|dichiari,dichiari,dichiari,dichiariamo,dichiariate,dichiarino|dichiara,dichiarate",
"investire|invest|avere|investito|investo,investi,investe,investiamo,investite,investono|investivo,investivi,investiva,investivamo,investivate,investivano|investirò,investirai,investirà,investiremo,investirete,investiranno|investirei,investiresti,investirebbe,investiremmo,investireste,investirebbero|investa,investa,investa,investiamo,investiate,investano|investi,investite",
"prestare|lend|avere|prestato|presto,presti,presta,prestiamo,prestate,prestano|prestavo,prestavi,prestava,prestavamo,prestavate,prestavano|presterò,presterai,presterà,presteremo,presterete,presteranno|presterei,presteresti,presterebbe,presteremmo,prestereste,presterebbero|presti,presti,presti,prestiamo,prestiate,prestino|presta,prestate",
"scambiare|exchange, swap, switch, bandy|avere|scambiato|scambio,scambi,scambia,scambiamo,scambiate,scambiano|scambiavo,scambiavi,scambiava,scambiavamo,scambiavate,scambiavano|scambierò,scambierai,scambierà,scambieremo,scambierete,scambieranno|scambierei,scambieresti,scambierebbe,scambieremmo,scambiereste,scambierebbero|scambi,scambi,scambi,scambiamo,scambiate,scambino|scambia,scambiate",
"tacere|be silent, keep quiet|avere|taciuto|taccio,taci,tace,tacciamo,tacete,tacciono|tacevo,tacevi,taceva,tacevamo,tacevate,tacevano|tacerò,tacerai,tacerà,taceremo,tacerete,taceranno|tacerei,taceresti,tacerebbe,taceremmo,tacereste,tacerebbero|taccia,taccia,taccia,tacciamo,tacciate,tacciano|taci,tacete",
"assomigliare|compare|avere|assomigliato|assomiglio,assomigli,assomiglia,assomigliamo,assomigliate,assomigliano|assomigliavo,assomigliavi,assomigliava,assomigliavamo,assomigliavate,assomigliavano|assomiglierò,assomiglierai,assomiglierà,assomiglieremo,assomiglierete,assomiglieranno|assomiglierei,assomiglieresti,assomiglierebbe,assomiglieremmo,assomigliereste,assomiglierebbero|assomigli,assomigli,assomigli,assomigliamo,assomigliate,assomiglino|assomiglia,assomigliate",
"inseguire|pursue, chase after|avere|inseguito|inseguo,insegui,insegue,inseguiamo,inseguite,inseguono|inseguivo,inseguivi,inseguiva,inseguivamo,inseguivate,inseguivano|inseguirò,inseguirai,inseguirà,inseguiremo,inseguirete,inseguiranno|inseguirei,inseguiresti,inseguirebbe,inseguiremmo,inseguireste,inseguirebbero|insegua,insegua,insegua,inseguiamo,inseguiate,inseguano|insegui,inseguite",
"scavare|dig|avere|scavato|scavo,scavi,scava,scaviamo,scavate,scavano|scavavo,scavavi,scavava,scavavamo,scavavate,scavavano|scaverò,scaverai,scaverà,scaveremo,scaverete,scaveranno|scaverei,scaveresti,scaverebbe,scaveremmo,scavereste,scaverebbero|scavi,scavi,scavi,scaviamo,scaviate,scavino|scava,scavate",
"trascinare|drag, pull, trail, tug|avere|trascinato|trascino,trascini,trascina,trasciniamo,trascinate,trascinano|trascinavo,trascinavi,trascinava,trascinavamo,trascinavate,trascinavano|trascinerò,trascinerai,trascinerà,trascineremo,trascinerete,trascineranno|trascinerei,trascineresti,trascinerebbe,trascineremmo,trascinereste,trascinerebbero|trascini,trascini,trascini,trasciniamo,trasciniate,trascinino|trascina,trascinate",
"impedire|prevent, prohibit, hamper, hinder, to…|avere|impedito|impedisco,impedisci,impedisce,impediamo,impedite,impediscono|impedivo,impedivi,impediva,impedivamo,impedivate,impedivano|impedirò,impedirai,impedirà,impediremo,impedirete,impediranno|impedirei,impediresti,impedirebbe,impediremmo,impedireste,impedirebbero|impedisca,impedisca,impedisca,impediamo,impediate,impediscano|impedisci,impedite",
"capitare|happen|essere|capitato|capito,capiti,capita,capitiamo,capitate,capitano|capitavo,capitavi,capitava,capitavamo,capitavate,capitavano|capiterò,capiterai,capiterà,capiteremo,capiterete,capiteranno|capiterei,capiteresti,capiterebbe,capiteremmo,capitereste,capiterebbero|capiti,capiti,capiti,capitiamo,capitiate,capitino|capita,capitate",
"ingannare|deceive, take in, mislead, hoodwink|avere|ingannato|inganno,inganni,inganna,inganniamo,ingannate,ingannano|ingannavo,ingannavi,ingannava,ingannavamo,ingannavate,ingannavano|ingannerò,ingannerai,ingannerà,inganneremo,ingannerete,inganneranno|ingannerei,inganneresti,ingannerebbe,inganneremmo,ingannereste,ingannerebbero|inganni,inganni,inganni,inganniamo,inganniate,ingannino|inganna,ingannate",
"sollevare|raise, lift, put up, rear, stir up, bring up, stand up|avere|sollevato|sollevo,sollevi,solleva,solleviamo,sollevate,sollevano|sollevavo,sollevavi,sollevava,sollevavamo,sollevavate,sollevavano|solleverò,solleverai,solleverà,solleveremo,solleverete,solleveranno|solleverei,solleveresti,solleverebbe,solleveremmo,sollevereste,solleverebbero|sollevi,sollevi,sollevi,solleviamo,solleviate,sollevino|solleva,sollevate",
"attivare|activate|avere|attivato|attivo,attivi,attiva,attiviamo,attivate,attivano|attivavo,attivavi,attivava,attivavamo,attivavate,attivavano|attiverò,attiverai,attiverà,attiveremo,attiverete,attiveranno|attiverei,attiveresti,attiverebbe,attiveremmo,attivereste,attiverebbero|attivi,attivi,attivi,attiviamo,attiviate,attivino|attiva,attivate",
"stronzare|fraudulently devalue (currency)|avere|stronzato|stronzo,stronzi,stronza,stronziamo,stronzate,stronzano|stronzavo,stronzavi,stronzava,stronzavamo,stronzavate,stronzavano|stronzerò,stronzerai,stronzerà,stronzeremo,stronzerete,stronzeranno|stronzerei,stronzeresti,stronzerebbe,stronzeremmo,stronzereste,stronzerebbero|stronzi,stronzi,stronzi,stronziamo,stronziate,stronzino|stronza,stronzate",
"donare|give as a gift|avere|donato|dono,doni,dona,doniamo,donate,donano|donavo,donavi,donava,donavamo,donavate,donavano|donerò,donerai,donerà,doneremo,donerete,doneranno|donerei,doneresti,donerebbe,doneremmo,donereste,donerebbero|doni,doni,doni,doniamo,doniate,donino|dona,donate",
"tradire|betray|avere|tradito|tradisco,tradisci,tradisce,tradiamo,tradite,tradiscono|tradivo,tradivi,tradiva,tradivamo,tradivate,tradivano|tradirò,tradirai,tradirà,tradiremo,tradirete,tradiranno|tradirei,tradiresti,tradirebbe,tradiremmo,tradireste,tradirebbero|tradisca,tradisca,tradisca,tradiamo,tradiate,tradiscano|tradisci,tradite",
"apparire|appear|essere|apparso|appaio,appari,appare,appariamo,apparite,appaiono|apparivo,apparivi,appariva,apparivamo,apparivate,apparivano|apparirò,apparirai,apparirà,appariremo,apparirete,appariranno|apparirei,appariresti,apparirebbe,appariremmo,apparireste,apparirebbero|appaia,appaia,appaia,appariamo,appariate,appaiano|appari,apparite",
"completare|finish, complete, conclude|avere|completato|completo,completi,completa,completiamo,completate,completano|completavo,completavi,completava,completavamo,completavate,completavano|completerò,completerai,completerà,completeremo,completerete,completeranno|completerei,completeresti,completerebbe,completeremmo,completereste,completerebbero|completi,completi,completi,completiamo,completiate,completino|completa,completate",
"indicare|point out, point to|avere|indicato|indico,indichi,indica,indichiamo,indicate,indicano|indicavo,indicavi,indicava,indicavamo,indicavate,indicavano|indicherò,indicherai,indicherà,indicheremo,indicherete,indicheranno|indicherei,indicheresti,indicherebbe,indicheremmo,indichereste,indicherebbero|indichi,indichi,indichi,indichiamo,indichiate,indichino|indica,indicate",
"inviare|send out, dispatch, forward, ship|avere|inviato|invio,invii,invia,inviamo,inviate,inviano|inviavo,inviavi,inviava,inviavamo,inviavate,inviavano|invierò,invierai,invierà,invieremo,invierete,invieranno|invierei,invieresti,invierebbe,invieremmo,inviereste,invierebbero|invii,invii,invii,inviamo,inviate,inviino|invia,inviate",
"avvertire|inform, tell, notify|avere|avvertito|avverto,avverti,avverte,avvertiamo,avvertite,avvertono|avvertivo,avvertivi,avvertiva,avvertivamo,avvertivate,avvertivano|avvertirò,avvertirai,avvertirà,avvertiremo,avvertirete,avvertiranno|avvertirei,avvertiresti,avvertirebbe,avvertiremmo,avvertireste,avvertirebbero|avverta,avverta,avverta,avvertiamo,avvertiate,avvertano|avverti,avvertite",
"fottere|fuck|avere|fottuto|fotto,fotti,fotte,fottiamo,fottete,fottono|fottevo,fottevi,fotteva,fottevamo,fottevate,fottevano|fotterò,fotterai,fotterà,fotteremo,fotterete,fotteranno|fotterei,fotteresti,fotterebbe,fotteremmo,fottereste,fotterebbero|fotta,fotta,fotta,fottiamo,fottiate,fottano|fotti,fottete",
"attirare|attract, hook|avere|attirato|attiro,attiri,attira,attiriamo,attirate,attirano|attiravo,attiravi,attirava,attiravamo,attiravate,attiravano|attirerò,attirerai,attirerà,attireremo,attirerete,attireranno|attirerei,attireresti,attirerebbe,attireremmo,attirereste,attirerebbero|attiri,attiri,attiri,attiriamo,attiriate,attirino|attira,attirate",
"chiavare|lock (with a key)|avere|chiavato|chiavo,chiavi,chiava,chiaviamo,chiavate,chiavano|chiavavo,chiavavi,chiavava,chiavavamo,chiavavate,chiavavano|chiaverò,chiaverai,chiaverà,chiaveremo,chiaverete,chiaveranno|chiaverei,chiaveresti,chiaverebbe,chiaveremmo,chiavereste,chiaverebbero|chiavi,chiavi,chiavi,chiaviamo,chiaviate,chiavino|chiava,chiavate",
"contenere|contain|avere|contenuto|contengo,contieni,contiene,conteniamo,contenete,contengono|contenevo,contenevi,conteneva,contenevamo,contenevate,contenevano|conterrò,conterrai,conterrà,conterremo,conterrete,conterranno|conterrei,conterresti,conterrebbe,conterremmo,conterreste,conterrebbero|contenga,contenga,contenga,conteniamo,conteniate,contengano|contieni,contenete",
"provocare|cause (an incident, etc.)|avere|provocato|provoco,provochi,provoca,provochiamo,provocate,provocano|provocavo,provocavi,provocava,provocavamo,provocavate,provocavano|provocherò,provocherai,provocherà,provocheremo,provocherete,provocheranno|provocherei,provocheresti,provocherebbe,provocheremmo,provochereste,provocherebbero|provochi,provochi,provochi,provochiamo,provochiate,provochino|provoca,provocate",
"violentare|rape, violate, do violence to|avere|violentato|violento,violenti,violenta,violentiamo,violentate,violentano|violentavo,violentavi,violentava,violentavamo,violentavate,violentavano|violenterò,violenterai,violenterà,violenteremo,violenterete,violenteranno|violenterei,violenteresti,violenterebbe,violenteremmo,violentereste,violenterebbero|violenti,violenti,violenti,violentiamo,violentiate,violentino|violenta,violentate",
"vomitare|vomit, throw up|avere|vomitato|vomito,vomiti,vomita,vomitiamo,vomitate,vomitano|vomitavo,vomitavi,vomitava,vomitavamo,vomitavate,vomitavano|vomiterò,vomiterai,vomiterà,vomiteremo,vomiterete,vomiteranno|vomiterei,vomiteresti,vomiterebbe,vomiteremmo,vomitereste,vomiterebbero|vomiti,vomiti,vomiti,vomitiamo,vomitiate,vomitino|vomita,vomitate",
"rallentare|slow, slow down|avere|rallentato|rallento,rallenti,rallenta,rallentiamo,rallentate,rallentano|rallentavo,rallentavi,rallentava,rallentavamo,rallentavate,rallentavano|rallenterò,rallenterai,rallenterà,rallenteremo,rallenterete,rallenteranno|rallenterei,rallenteresti,rallenterebbe,rallenteremmo,rallentereste,rallenterebbero|rallenti,rallenti,rallenti,rallentiamo,rallentiate,rallentino|rallenta,rallentate",
"circondare|surround, encircle, enclose|avere|circondato|circondo,circondi,circonda,circondiamo,circondate,circondano|circondavo,circondavi,circondava,circondavamo,circondavate,circondavano|circonderò,circonderai,circonderà,circonderemo,circonderete,circonderanno|circonderei,circonderesti,circonderebbe,circonderemmo,circondereste,circonderebbero|circondi,circondi,circondi,circondiamo,circondiate,circondino|circonda,circondate",
"bloccare|block, block up, block off|avere|bloccato|blocco,blocchi,blocca,blocchiamo,bloccate,bloccano|bloccavo,bloccavi,bloccava,bloccavamo,bloccavate,bloccavano|bloccherò,bloccherai,bloccherà,bloccheremo,bloccherete,bloccheranno|bloccherei,bloccheresti,bloccherebbe,bloccheremmo,blocchereste,bloccherebbero|blocchi,blocchi,blocchi,blocchiamo,blocchiate,blocchino|blocca,bloccate",
"consigliare|advise, counsel (someone)|avere|consigliato|consiglio,consigli,consiglia,consigliamo,consigliate,consigliano|consigliavo,consigliavi,consigliava,consigliavamo,consigliavate,consigliavano|consiglierò,consiglierai,consiglierà,consiglieremo,consiglierete,consiglieranno|consiglierei,consiglieresti,consiglierebbe,consiglieremmo,consigliereste,consiglierebbero|consigli,consigli,consigli,consigliamo,consigliate,consiglino|consiglia,consigliate",
"voltare|turn|avere|voltato|volto,volti,volta,voltiamo,voltate,voltano|voltavo,voltavi,voltava,voltavamo,voltavate,voltavano|volterò,volterai,volterà,volteremo,volterete,volteranno|volterei,volteresti,volterebbe,volteremmo,voltereste,volterebbero|volti,volti,volti,voltiamo,voltiate,voltino|volta,voltate",
"interrompere|break off, cut off, break up, interrupt, stop, break|avere|interrotto|interrompo,interrompi,interrompe,interrompiamo,interrompete,interrompono|interrompevo,interrompevi,interrompeva,interrompevamo,interrompevate,interrompevano|interromperò,interromperai,interromperà,interromperemo,interromperete,interromperanno|interromperei,interromperesti,interromperebbe,interromperemmo,interrompereste,interromperebbero|interrompa,interrompa,interrompa,interrompiamo,interrompiate,interrompano|interrompi,interrompete",
"strappare|remove violently, snatch|avere|strappato|strappo,strappi,strappa,strappiamo,strappate,strappano|strappavo,strappavi,strappava,strappavamo,strappavate,strappavano|strapperò,strapperai,strapperà,strapperemo,strapperete,strapperanno|strapperei,strapperesti,strapperebbe,strapperemmo,strappereste,strapperebbero|strappi,strappi,strappi,strappiamo,strappiate,strappino|strappa,strappate"];
/* VERBS:END */
// a verb form whose final accent is the ending (parlerò / parlero, sarà / sara, può / puo): missing it is an error
for(const f of new Set(VERBS.flatMap(r=>r.split('|').slice(4).join(',').split(','))))
  if(/[àèéìòù]$/.test(f)) LANG.pairs.push([f, f.normalize('NFD').replace(/[\u0300\u0301]$/,'').normalize('NFC')]);

// Exercise bank (item 23, offline step 4): ~10 built-in items per rule, used when no AI writes fresh ones.
// Shorthand, expanded into the engine's item shape: Fi gap, Ch multiple choice (first option is the answer),
// Ti tiles (the sentence's words plus distractors), Tr translate. Answer patterns: (optional words) and {either|or},
// every expansion accepted; the first (optional words left out, first choice) is the key shown.
const X=(p,cap)=>{ const m=p.match(/\{([^{}]*)\}|\(([^()]*)\)/);
  if(!m){ const s=p.replace(/\s+/g,' ').replace(/\s([.,!?])/g,'$1').trim(); return [cap?s.replace(/^./,c=>c.toUpperCase()):s] }
  const alts=m[1]!=null?m[1].split('|'):['',m[2]];
  return [...new Set(alts.flatMap(a=>X(p.slice(0,m.index)+a+p.slice(m.index+m[0].length),cap)))] };
const rs=r=>r.split(' ');
// the full sentence: an elided answer joins the next vowel (l'acqua; but di' la verità), a first word gets its capital
const fill=(p,a)=>p.replace(/___( (?=[aeiouàèéìòùh]))?/i,(m,sp)=>/'$/.test(a)?a:a+(sp||'')).replace(/^./,c=>c.toUpperCase());
const Fi=(r,ins,p,a,en,hint,ex)=>{ const answers=X(a); return {type:'gap',rules:rs(r),instruction:ins,prompt:p,en,ro:fill(p,answers[0]),answers,hint,explain:ex} };
const Ch=(r,ins,p,o,en,hint,ex)=>{ const options=o.split('|'); return {type:'mc',rules:rs(r),instruction:ins,prompt:p,en,ro:p.includes('___')?fill(p,options[0]):options[0],options,answers:[options[0]],hint,explain:ex} };
const Ti=(r,en,ro,extra,hint,ex,alt)=>({type:'tiles',rules:rs(r),instruction:'Build the Italian sentence',prompt:en,en,ro,
  tiles:ro.replace(/[.,!?;:]/g,'').split(/\s+/).concat(extra?extra.split(' '):[]),answers:[ro].concat(alt?X(alt,1):[]),hint,explain:ex});
const Tr=(r,en,a,hint,ex)=>{ const answers=X(a,1); return {type:'translate',rules:rs(r),instruction:'Translate into Italian',prompt:en,en,ro:answers[0],answers,hint,explain:ex} };
const FALLBACK = [
// — Nouns, numbers & adjectives —
Ch(`noun-gender`,`Choose the article`,`___ notte è lunga.`,`La|Il|Lo|L'`,`The night is long.`,`Nouns in -e can be either gender.`,`notte is feminine: la notte.`),
Ch(`noun-gender`,`Choose the article`,`___ problema è serio.`,`Il|La|Lo|L'`,`The problem is serious.`,`Many nouns in -ma come from Greek.`,`problema is masculine although it ends in -a: il problema, i problemi.`),
Ch(`noun-gender`,`Choose the article`,`___ mano è fredda.`,`La|Il|Lo|Le`,`The hand is cold.`,`An exception to -o = masculine.`,`mano is feminine: la mano, le mani.`),
Ch(`noun-gender`,`Choose the article`,`È ___ foto bellissima.`,`una|un|uno|un'`,`It's a really beautiful photo.`,`foto is short for fotografia.`,`Short forms keep the gender of the full word: la fotografia → la foto, una foto.`),
Ch(`noun-gender`,`Choose the article`,`___ radio è rotta.`,`La|Il|Lo|L'`,`The radio is broken.`,`Look at the adjective rotta.`,`radio is feminine (la radio, le radio): rotta agrees with it.`),
Fi(`noun-gender`,`Fill in "fresco" (fresh) in the right form`,`Il pane è ___.`,`fresco`,`The bread is fresh.`,`pane: -e, but which gender?`,`pane is masculine: il pane fresco.`),
Fi(`noun-gender`,`Fill in "lungo" (long) in the right form`,`La lezione è ___.`,`lunga`,`The lesson is long.`,`Nouns in -ione are feminine.`,`lezione is feminine, like most nouns in -ione: la lezione lunga.`),
Fi(`noun-gender`,`Fill in "giallo" (yellow) in the right form`,`Il fiore è ___.`,`giallo`,`The flower is yellow.`,`fiore: -e, masculine.`,`fiore is masculine: il fiore giallo.`),
Fi(`noun-gender`,`Fill in "nuovo" (new) in the right form`,`La chiave è ___.`,`nuova`,`The key is new.`,`chiave: -e, feminine.`,`chiave is feminine: la chiave nuova.`),
Tr(`noun-gender`,`The sea is calm today.`,`{Il mare è calmo oggi.|Oggi il mare è calmo.}`,`mare: -e, masculine.`,`mare is masculine: il mare, calmo.`),

Ch(`noun-plural`,`Choose the plural`,`Ho comprato due ___.`,`libri|libre|libros|libro`,`I bought two books.`,`Masculine -o → ?`,`Masculine -o becomes -i: libro → libri.`),
Ch(`noun-plural`,`Choose the plural`,`Le ___ sono in centro.`,`case|casi|casas|casa`,`The houses are in the centre.`,`Feminine -a → ?`,`Feminine -a becomes -e: casa → case.`),
Ch(`noun-plural`,`Choose the plural`,`Abbiamo tre ___.`,`problemi|probleme|problema|problemas`,`We have three problems.`,`problema is masculine.`,`Masculine -ma nouns take -i: problema → problemi.`),
Ch(`noun-plural`,`Choose the plural`,`Ci sono molte ___ in Italia.`,`città|citte|cittè|cittài`,`There are many cities in Italy.`,`A word ending in an accent.`,`Nouns with a final accent don't change: la città → le città.`),
Fi(`noun-plural`,`Fill in the plural of "uomo"`,`Due ___ parlano al bar.`,`uomini`,`Two men are talking at the bar.`,`An irregular plural.`,`uomo → uomini is irregular.`),
Fi(`noun-plural`,`Fill in the plural of "uovo"`,`Compro sei ___.`,`uova`,`I'm buying six eggs.`,`It turns feminine in the plural.`,`l'uovo → le uova: masculine singular, feminine plural in -a.`),
Fi(`noun-plural`,`Fill in the plural of "notte"`,`Sono rimasto tre ___.`,`notti`,`I stayed three nights.`,`-e → ?`,`Nouns in -e take -i in the plural, whatever their gender: notte → notti.`),
Fi(`noun-plural`,`Fill in the plural of "caffè"`,`Due ___, per favore.`,`caffè`,`Two coffees, please.`,`A final accent.`,`Words with a final accent don't change: un caffè, due caffè.`),
Fi(`noun-plural`,`Fill in the plural of "foto"`,`Ho fatto molte ___.`,`foto`,`I took a lot of photos.`,`A short form.`,`Short forms don't change: la foto → le foto (also la moto, la radio).`),
Tr(`noun-plural`,`The sports bars are closed.`,`I bar sportivi sono chiusi.`,`bar ends in a consonant.`,`Words ending in a consonant don't change: il bar → i bar.`),

Ch(`noun-art`,`Choose the article`,`___ studente è simpatico.`,`Lo|Il|L'|La`,`The student is nice.`,`s + consonant.`,`Before s + consonant, z, gn, ps: lo (plural gli): lo studente.`),
Ch(`noun-art`,`Choose the article`,`___ amico di Marco è qui.`,`L'|Il|Lo|La`,`Marco's friend is here.`,`A vowel follows.`,`Before a vowel, lo and la become l': l'amico.`),
Ch(`noun-art`,`Choose the article`,`Dove sono ___ zaini?`,`gli|i|le|lo`,`Where are the rucksacks?`,`zaino: z-.`,`lo zaino → gli zaini.`),
Ch(`noun-art`,`Choose the article`,`___ ragazze sono al mare.`,`Le|La|I|Gli`,`The girls are at the seaside.`,`Feminine plural.`,`Feminine plural is always le: le ragazze, le amiche.`),
Fi(`noun-art`,`Fill in the definite article`,`___ zio di Anna abita a Roma.`,`lo`,`Anna's uncle lives in Rome.`,`zio starts with z.`,`Before z: lo zio, gli zii.`),
Fi(`noun-art`,`Fill in the definite article`,`___ amici arrivano stasera.`,`gli`,`The friends are arriving tonight.`,`Plural of l'amico.`,`l'amico → gli amici: gli before a vowel too.`),
Fi(`noun-art`,`Fill in the definite article`,`Mi passi ___ acqua?`,`l'`,`Can you pass me the water?`,`Feminine, but a vowel follows.`,`la + acqua → l'acqua.`),
Fi(`noun-art`,`Fill in the definite article`,`___ libri sono sul tavolo.`,`i`,`The books are on the table.`,`il libro → ?`,`il → i in the plural: i libri.`),
Fi(`noun-art`,`Fill in the definite article`,`___ psicologo è bravo.`,`lo`,`The psychologist is good.`,`ps-.`,`Before ps: lo psicologo.`),
Ti(`noun-art`,`The children are in the garden.`,`I bambini sono nel giardino.`,`gli lo in`,`il bambino → ?`,`il bambino → i bambini.`,`I bambini sono in giardino.`),

Ch(`art-indef`,`Choose the article`,`Ho ___ amica a Napoli.`,`un'|un|una|uno`,`I have a (female) friend in Naples.`,`Feminine, before a vowel.`,`una + amica → un'amica, with an apostrophe.`),
Ch(`art-indef`,`Choose the article`,`C'è ___ amico alla porta.`,`un|un'|uno|una`,`There's a friend at the door.`,`Masculine, before a vowel.`,`Masculine before a vowel: un amico, no apostrophe.`),
Ch(`art-indef`,`Choose the article`,`Cerco ___ zaino nuovo.`,`uno|un|una|un'`,`I'm looking for a new rucksack.`,`z-.`,`Before z, s + consonant, gn, ps: uno zaino.`),
Ch(`art-indef`,`Choose the article`,`Vorrei ___ pizza margherita.`,`una|un|uno|un'`,`I'd like a margherita pizza.`,`Feminine, consonant.`,`Feminine before a consonant: una pizza.`),
Fi(`art-indef`,`Fill in the indefinite article`,`Lavoro in ___ ufficio.`,`un`,`I work in an office.`,`ufficio is masculine.`,`Masculine before a vowel: un ufficio (no apostrophe).`),
Fi(`art-indef`,`Fill in the indefinite article`,`È ___ studentessa brava.`,`una`,`She's a good student.`,`Feminine, s + consonant.`,`Feminine is always una (un' before a vowel): una studentessa.`),
Fi(`art-indef`,`Fill in the indefinite article`,`Ho ___ idea!`,`un'`,`I have an idea!`,`idea is feminine.`,`Feminine before a vowel: un'idea.`),
Fi(`art-indef`,`Fill in the indefinite article`,`Abbiamo ___ specchio grande.`,`uno`,`We have a big mirror.`,`s + consonant.`,`Before s + consonant: uno specchio.`),
Tr(`art-indef`,`I have a dog and a cat.`,`{Ho|Io ho} un cane e un gatto.`,`Both masculine.`,`un cane, un gatto: un before most masculine nouns.`),
Tr(`art-indef`,`She is a teacher.`,`{È|Lei è} {un'insegnante|una professoressa|una maestra}.`,`insegnante: feminine here.`,`Feminine before a vowel: un'insegnante.`),

Ch(`noun-prep`,`Choose the right form`,`Vado ___ stazione.`,`alla|a la|al|allo`,`I'm going to the station.`,`a + la.`,`a + la join: alla stazione.`),
Ch(`noun-prep`,`Choose the right form`,`Il libro è ___ tavolo.`,`sul|su il|sullo|sulla`,`The book is on the table.`,`su + il.`,`su + il → sul.`),
Ch(`noun-prep`,`Choose the right form`,`Arrivo ___ aeroporto alle sei.`,`all'|al|alla|a l'`,`I arrive at the airport at six.`,`a + l'.`,`a + l' → all'aeroporto.`),
Ch(`noun-prep`,`Choose the right form`,`Le chiavi sono ___ borsa.`,`nella|in la|nel|dentro`,`The keys are in the bag.`,`in + la.`,`in + la → nella.`),
Fi(`noun-prep`,`Fill in di + the article`,`La macchina ___ professore è rossa.`,`del`,`The teacher's car is red.`,`di + il.`,`di + il → del.`),
Fi(`noun-prep`,`Fill in da + the article`,`Torno ___ ufficio alle sette.`,`dall'`,`I come back from the office at seven.`,`da + l'.`,`da + l' → dall'ufficio.`),
Fi(`noun-prep`,`Fill in di + the article`,`Il colore ___ scarpe è bello.`,`delle`,`The colour of the shoes is nice.`,`di + le.`,`di + le → delle.`),
Fi(`noun-prep`,`Fill in in + the article`,`Gli studenti sono ___ aule.`,`nelle`,`The students are in the classrooms.`,`in + le.`,`in + le → nelle.`),
Fi(`noun-prep`,`Fill in su + the article`,`Ci sono molti libri ___ scaffali.`,`sugli`,`There are many books on the shelves.`,`su + gli.`,`su + gli → sugli.`),
Ti(`noun-prep`,`I'm going to the cinema with Luca's friends.`,`Vado al cinema con gli amici di Luca.`,`a il dei`,`a + il joins.`,`a + il → al; con usually stays apart from the article.`),

Ch(`art-partitive`,`Choose "some"`,`Compro ___ pane.`,`del|dello|della|dei`,`I'm buying some bread.`,`pane: il pane.`,`di + il → del: del pane.`),
Ch(`art-partitive`,`Choose "some"`,`Vuoi ___ acqua?`,`dell'|della|del|dello`,`Do you want some water?`,`l'acqua.`,`di + l' → dell'acqua.`),
Ch(`art-partitive`,`Choose "some"`,`Ho invitato ___ amici.`,`degli|dei|delle|dell'`,`I invited some friends.`,`gli amici.`,`di + gli → degli amici.`),
Ch(`art-partitive`,`Choose "some"`,`Abbiamo comprato ___ mele.`,`delle|degli|dei|della`,`We bought some apples.`,`le mele.`,`di + le → delle mele.`),
Fi(`art-partitive`,`Fill in "some"`,`Ci sono ___ problemi.`,`dei`,`There are some problems.`,`i problemi.`,`di + i → dei problemi.`),
Fi(`art-partitive`,`Fill in "some"`,`Metti ___ zucchero nel caffè?`,`dello`,`Do you put some sugar in your coffee?`,`lo zucchero.`,`di + lo → dello zucchero.`),
Fi(`art-partitive`,`Fill in "some"`,`Bevo ___ vino rosso.`,`del`,`I drink some red wine.`,`il vino.`,`di + il → del vino.`),
Fi(`art-partitive`,`Fill in "some"`,`Ho visto ___ studenti in biblioteca.`,`degli`,`I saw some students in the library.`,`gli studenti.`,`di + gli → degli studenti.`),
Tr(`art-partitive`,`I'd like some cheese, please.`,`Vorrei {del formaggio|un po' di formaggio}, per favore.`,`il formaggio.`,`del formaggio = some cheese (un po' di also works).`),
Tr(`art-partitive`,`We need some eggs.`,`{Ci servono {delle|alcune} uova|Abbiamo bisogno di (alcune) uova}.`,`le uova.`,`di + le → delle uova.`),

Ch(`adj-agree`,`Choose the adjective`,`La casa è ___.`,`piccola|piccolo|piccoli|piccole`,`The house is small.`,`casa: feminine singular.`,`piccola agrees with la casa.`),
Ch(`adj-agree`,`Choose the adjective`,`I ragazzi sono ___.`,`stanchi|stanco|stanche|stanca`,`The boys are tired.`,`Masculine plural.`,`Masculine plural -i: stanchi (stanco keeps its hard c).`),
Ch(`adj-agree`,`Choose the adjective`,`Le borse sono ___.`,`nere|neri|nera|nero`,`The bags are black.`,`Feminine plural.`,`Feminine plural -e: nere.`),
Ch(`adj-agree`,`Choose the adjective`,`Ragazzi e ragazze sono ___.`,`simpatici|simpatiche|simpatico|simpatica`,`The boys and girls are nice.`,`A mixed group.`,`A mixed group takes the masculine plural: simpatici.`),
Fi(`adj-agree`,`Fill in "grande" (big) in the right form`,`Le città sono ___.`,`grandi`,`The cities are big.`,`-e adjectives have two forms.`,`grande has one singular (grande) and one plural (grandi) for both genders.`),
Fi(`adj-agree`,`Fill in "italiano" in the right form`,`Mia madre è ___.`,`italiana`,`My mother is Italian.`,`Feminine singular.`,`italiano → italiana for a woman.`),
Fi(`adj-agree`,`Fill in "rosso" (red) in the right form`,`Ho comprato due vestiti ___.`,`rossi`,`I bought two red dresses.`,`vestito is masculine.`,`Masculine plural: vestiti rossi. The adjective goes after the noun.`),
Fi(`adj-agree`,`Fill in "felice" (happy) in the right form`,`Siamo molto ___.`,`felici`,`We are very happy.`,`Plural of -e.`,`felice → felici, for men and women.`),
Ti(`adj-agree`,`The new shoes are expensive.`,`Le scarpe nuove sono care.`,`nuovi cari`,`scarpa is feminine.`,`Feminine plural: scarpe nuove, care.`),
Tr(`adj-agree`,`The windows are open.`,`Le finestre sono aperte.`,`finestra: feminine.`,`Feminine plural: aperte.`),

Ch(`adj-plural`,`Choose the plural`,`Ho due gatti ___.`,`bianchi|bianci|bianche|bianco`,`I have two white cats.`,`Keep the hard sound.`,`bianco → bianchi: h keeps the hard c.`),
Ch(`adj-plural`,`Choose the plural`,`I miei colleghi sono ___.`,`simpatici|simpatichi|simpatice|simpatico`,`My colleagues are nice.`,`Stress before -ico.`,`simpatico → simpatici (soft c), but simpatiche in the feminine.`),
Ch(`adj-plural`,`Choose the plural`,`Ho comprato due maglioni ___.`,`blu|blui|bli|blue`,`I bought two blue jumpers.`,`Some colours never change.`,`blu, rosa, viola and beige never change.`),
Ch(`adj-plural`,`Choose the plural`,`Le strade sono ___.`,`lunghe|lunge|lunghi|lunga`,`The roads are long.`,`Keep the hard g.`,`lunga → lunghe: h keeps the hard g.`),
Fi(`adj-plural`,`Fill in "rosa" (pink) in the right form`,`Ha due vestiti ___.`,`rosa`,`She has two pink dresses.`,`Does rosa change?`,`rosa never changes: vestiti rosa.`),
Fi(`adj-plural`,`Fill in "lungo" (long) in the right form`,`Ha i capelli ___.`,`lunghi`,`She has long hair.`,`Masculine plural.`,`lungo → lunghi.`),
Fi(`adj-plural`,`Fill in "antico" (old) in the right form`,`Sono palazzi molto ___.`,`antichi`,`They are very old buildings.`,`Like bianco.`,`antico → antichi (hard c kept).`),
Fi(`adj-plural`,`Fill in "simpatico" (nice) in the right form`,`Le tue amiche sono ___.`,`simpatiche`,`Your friends are nice.`,`Feminine plural.`,`Feminine plural keeps the hard c: simpatiche.`),
Fi(`adj-plural`,`Fill in "viola" (purple) in the right form`,`Ho comprato dei fiori ___.`,`viola`,`I bought some purple flowers.`,`A colour that is also a flower.`,`viola never changes.`),
Tr(`adj-plural`,`The streets are white and long.`,`Le strade sono bianche e lunghe.`,`Both keep the hard sound.`,`bianche, lunghe: h keeps c and g hard.`),

Ch(`adj-bello`,`Choose the form of bello`,`Che ___ ragazzo!`,`bel|bello|bell'|bei`,`What a handsome boy!`,`Like the article il.`,`bello changes like the article: il ragazzo → bel ragazzo.`),
Ch(`adj-bello`,`Choose the form of bello`,`Che ___ zaino!`,`bello|bel|bell'|begli`,`What a nice rucksack!`,`Like lo.`,`lo zaino → bello zaino.`),
Ch(`adj-bello`,`Choose the form of bello`,`Firenze ha dei ___ musei.`,`bei|begli|belli|bel`,`Florence has some beautiful museums.`,`Like i.`,`i musei → bei musei.`),
Ch(`adj-bello`,`Choose the form of buono`,`È un ___ libro.`,`buon|buono|buon'|bel`,`It's a good book.`,`Like the indefinite article.`,`buono changes like un / uno: un libro → un buon libro.`),
Fi(`adj-bello`,`Fill in "bello" in the right form`,`È un ___ uomo.`,`bell'`,`He's a handsome man.`,`Like l'.`,`l'uomo → bell'uomo.`),
Fi(`adj-bello`,`Fill in "bello" in the right form`,`Hai dei ___ occhi.`,`begli`,`You have beautiful eyes.`,`Like gli.`,`gli occhi → begli occhi.`),
Fi(`adj-bello`,`Fill in "buono" in the right form`,`___ sera a tutti!`,`Buona`,`Good evening, everyone!`,`sera is feminine.`,`Feminine: buona sera (also buonasera).`),
Fi(`adj-bello`,`Fill in "buono" in the right form`,`È uno ___ studente.`,`buono`,`He's a good student.`,`Like uno.`,`uno studente → un buono studente; after uno the form is buono.`),
Fi(`adj-bello`,`Fill in "buono" in the right form`,`È una ___ amica.`,`buon'`,`She's a good friend.`,`Like un'.`,`un'amica → una buon'amica (buona amica is also common).`),
Tr(`adj-bello`,`What a beautiful day!`,`Che bella giornata!`,`giornata is feminine.`,`Feminine: bella giornata.`),

Ch(`num-card`,`Choose the number`,`Ho ___ anni.`,`ventotto|ventiotto|vent'otto|venti otto`,`I am 28.`,`20 + 8.`,`venti drops its i before otto: ventotto.`),
Ch(`num-card`,`Choose the number`,`Ci sono ___ studenti.`,`ventuno|ventiuno|venti uno|ventuna`,`There are 21 students.`,`20 + 1.`,`venti + uno → ventuno.`),
Ch(`num-card`,`Choose the number`,`Costa ___ euro.`,`duemila|duemille|due mille|duemilla`,`It costs 2,000 euros.`,`mille in the plural.`,`mille → -mila from two thousand on: duemila.`),
Ch(`num-card`,`Choose the number`,`Abito al numero ___.`,`trentatré|trentatre|trentitré|trenta tre`,`I live at number 33.`,`tre at the end of a compound.`,`At the end of a compound, tre takes an accent: trentatré.`),
Fi(`num-card`,`Write the number in words: 17`,`Mio figlio ha ___ anni.`,`diciassette`,`My son is 17.`,`dici + …`,`17 = diciassette.`),
Fi(`num-card`,`Write the number in words: 100`,`Ci sono ___ persone.`,`cento`,`There are a hundred people.`,`No "one" in front.`,`100 = cento (not uncento).`),
Fi(`num-card`,`Write the number in words: 48`,`Il mio vicino ha ___ anni.`,`quarantotto`,`My neighbour is 48.`,`40 + 8.`,`quaranta + otto → quarantotto.`),
Fi(`num-card`,`Write the number in words: 15`,`Ci vediamo fra ___ minuti.`,`quindici`,`See you in 15 minutes.`,`quin…`,`15 = quindici.`),
Fi(`num-card`,`Write the number in words: 1000`,`Ho ___ cose da fare.`,`mille`,`I have a thousand things to do.`,`Singular form.`,`1000 = mille; 2000 = duemila.`),
Tr(`num-card`,`I have two brothers and three sisters.`,`{Ho|Io ho} due fratelli e tre sorelle.`,`due, tre.`,`Numbers go before the noun, as in English.`),

Ch(`num-time`,`Choose the right form`,`Che ore sono? ___ le tre.`,`Sono|È|Ci sono|Ha`,`What time is it? It's three.`,`Plural hours.`,`Sono le tre: plural, because ore is plural.`),
Ch(`num-time`,`Choose the right form`,`___ l'una.`,`È|Sono|Ha|C'è`,`It's one o'clock.`,`One hour.`,`È l'una: singular for one o'clock (and È mezzogiorno, È mezzanotte).`),
Ch(`num-time`,`Choose the right form`,`Il film comincia ___ otto.`,`alle|a|alla|le`,`The film starts at eight.`,`at + le.`,`at + hour: alle otto (a + le).`),
Ch(`num-time`,`Choose the right form`,`Ci vediamo ___ mezzogiorno.`,`a|alle|al|alla`,`See you at midday.`,`No article with mezzogiorno.`,`a mezzogiorno, a mezzanotte: no article.`),
Fi(`num-time`,`Fill in "at" + the hour`,`Pranzo ___ una.`,`all'`,`I have lunch at one.`,`l'una.`,`a + l' → all'una.`),
Fi(`num-time`,`Fill in the missing word`,`Sono le otto e ___.`,`{mezza|mezzo|trenta}`,`It's half past eight.`,`half`,`e mezza (or e mezzo, e trenta) = half past.`),
Fi(`num-time`,`Fill in the missing word`,`Sono le sei e un ___.`,`quarto`,`It's a quarter past six.`,`a quarter`,`e un quarto = quarter past; meno un quarto = quarter to.`),
Fi(`num-time`,`Fill in the missing word`,`Sono le nove ___ dieci.`,`meno`,`It's ten to nine.`,`minus`,`meno = to: le nove meno dieci = 8:50.`),
Tr(`num-time`,`It's two o'clock.`,`Sono le due.`,`Plural.`,`Every hour but one uses sono le: Sono le due.`),
Ti(`num-time`,`The shop opens at nine.`,`Il negozio apre alle nove.`,`a le sono`,`a + le.`,`alle nove = at nine.`),

Ch(`num-dates`,`Choose the right form`,`Il mio compleanno è il ___ maggio.`,`primo|uno|primo di|1°`,`My birthday is on the 1st of May.`,`The first day is special.`,`The first of the month is il primo; other days use the plain number: il due maggio.`),
Ch(`num-dates`,`Choose the right form`,`Sono nato ___ 1990.`,`nel|in|nell'|al`,`I was born in 1990.`,`in + il anno.`,`Years take nel: nel 1990.`),
Ch(`num-dates`,`Choose the right form`,`Ci vediamo ___.`,`lunedì|il lunedì|al lunedì|nel lunedì`,`See you on Monday (this Monday).`,`One Monday.`,`For one particular day, no article: Ci vediamo lunedì. "il lunedì" = every Monday.`),
Ch(`num-dates`,`Choose the right form`,`___ domenica vado in chiesa.`,`La|Nella|Alla|In`,`On Sundays I go to church.`,`Every Sunday.`,`la domenica = every Sunday (a habit).`),
Fi(`num-dates`,`Fill in the month (August)`,`In ___ fa molto caldo.`,`agosto`,`In August it's very hot.`,`Lower case.`,`Months are written in lower case: agosto.`),
Fi(`num-dates`,`Fill in the article`,`Oggi è ___ due giugno.`,`il`,`Today is the 2nd of June.`,`Dates take the article.`,`Dates take il: il due giugno.`),
Fi(`num-dates`,`Fill in the day (Friday)`,`Il mercato è ___.`,`venerdì`,`The market is on Friday.`,`With an accent.`,`venerdì, with the accent; days in lower case.`),
Fi(`num-dates`,`Fill in the article`,`Il negozio è chiuso ___ sabato.`,`il`,`The shop is closed on Saturdays.`,`Every Saturday.`,`il sabato = on Saturdays.`),
Tr(`num-dates`,`Today is the first of March.`,`Oggi è il primo marzo.`,`il primo.`,`The first of the month: il primo.`),
Ti(`num-dates`,`I was born on the 3rd of July.`,`Sono nato il tre luglio.`,`nel al nata`,`Lower case month.`,`il tre luglio: article, number, month in lower case.`,`Sono nata il tre luglio.`),

Ch(`comp-more`,`Choose the right word`,`Marco è più alto ___ Luca.`,`di|che|come|del`,`Marco is taller than Luca.`,`Two people compared.`,`Comparing two people or things with one adjective: più … di.`),
Ch(`comp-more`,`Choose the right word`,`È più bello ___ utile.`,`che|di|del|come`,`It's more beautiful than useful.`,`Two adjectives.`,`Two adjectives for the same thing: più … che.`),
Ch(`comp-more`,`Choose the right word`,`Il treno è meno caro ___ aereo.`,`dell'|di|che|del`,`The train is cheaper than the plane.`,`di + l'aereo.`,`di joins the article: dell'aereo.`),
Ch(`comp-more`,`Choose the right word`,`Mi piace più leggere ___ guardare la TV.`,`che|di|del|come`,`I prefer reading to watching TV.`,`Two verbs.`,`Two infinitives: più … che.`),
Fi(`comp-more`,`Fill in "than"`,`Roma è più grande ___ Firenze.`,`di`,`Rome is bigger than Florence.`,`Before a name.`,`più … di before a noun or name.`),
Fi(`comp-more`,`Fill in "than"`,`Ci sono più turisti ___ abitanti.`,`che`,`There are more tourists than inhabitants.`,`Two nouns compared in quantity.`,`Quantities of two nouns: più … che.`),
Fi(`comp-more`,`Fill in "than"`,`Sei più giovane ___ me.`,`di`,`You are younger than me.`,`Before a pronoun.`,`più … di + me / te.`),
Fi(`comp-more`,`Fill in "than"`,`Oggi fa meno freddo ___ ieri.`,`di`,`It's less cold today than yesterday.`,`ieri.`,`meno … di ieri.`),
Tr(`comp-more`,`My sister is taller than me.`,`Mia sorella è più alta di me.`,`più … di`,`più alta di me.`),
Ti(`comp-more`,`Milan is more expensive than Naples.`,`Milano è più cara di Napoli.`,`che caro`,`City names are feminine.`,`più cara di: a city is feminine.`),

Ch(`comp-equal`,`Choose the right word`,`È alto ___ suo padre.`,`come|di|che|più`,`He is as tall as his father.`,`as … as`,`(così) … come or (tanto) … quanto.`),
Ch(`comp-equal`,`Choose the right word`,`Lavoro tanto ___ te.`,`quanto|di|che|così`,`I work as much as you.`,`tanto … ?`,`tanto … quanto.`),
Ch(`comp-equal`,`Choose the right word`,`Lei è ___ brava come sua sorella.`,`così|tanto come|più|meno`,`She is as good as her sister.`,`così … come`,`così … come (così can be left out).`),
Fi(`comp-equal`,`Fill in "as"`,`Questo vino è buono ___ quello.`,`{come|quanto}`,`This wine is as good as that one.`,`as … as`,`buono come / quanto quello.`),
Fi(`comp-equal`,`Fill in "as"`,`Non sono stanco ___ ieri.`,`{come|quanto}`,`I'm not as tired as yesterday.`,`as … as`,`stanco come / quanto ieri.`),
Fi(`comp-equal`,`Fill in the missing word`,`Ho tanti libri ___ te.`,`quanti`,`I have as many books as you.`,`tanti … ?`,`With nouns, quanto agrees: tanti libri quanti te.`),
Fi(`comp-equal`,`Fill in the missing word`,`Il film è ___ interessante come il libro.`,`{così|tanto}`,`The film is as interesting as the book.`,`così … come`,`così … come (or tanto … quanto).`),
Ch(`comp-equal`,`Choose the right word`,`Mangia ___ pasta quanto me.`,`tanta|tanto|tante|così`,`She eats as much pasta as me.`,`pasta: feminine.`,`tanto agrees with the noun: tanta pasta.`),
Tr(`comp-equal`,`Luca is as tall as me.`,`Luca è {(così) alto come|(tanto) alto quanto} me.`,`così … come`,`(così) alto come me or (tanto) alto quanto me.`),
Tr(`comp-equal`,`The train is as fast as the car.`,`Il treno è {(così) veloce come|(tanto) veloce quanto} la macchina.`,`così … come`,`(così) veloce come or (tanto) veloce quanto.`),

Ch(`comp-super`,`Choose the superlative`,`È ___ ragazzo più alto della classe.`,`il|lo|più|molto`,`He is the tallest boy in the class.`,`the most = article + più.`,`il più alto: the article before più (here before the noun).`),
Ch(`comp-super`,`Choose the right word`,`È la città più bella ___ mondo.`,`del|di|in|nel`,`It's the most beautiful city in the world.`,`of the …`,`"in" after a superlative is di (+ article): della città.`),
Ch(`comp-super`,`Choose the right form`,`Il film è ___.`,`bellissimo|bellissima|molto bellissimo|più bellissimo`,`The film is really beautiful.`,`-issimo agrees.`,`bello → bellissimo; never with molto.`),
Ch(`comp-super`,`Choose the right form`,`Questa borsa è ___.`,`carissima|carissimo|più cara|carissime`,`This bag is very expensive.`,`borsa: feminine.`,`cara → carissima.`),
Fi(`comp-super`,`Fill in "-issimo" of "stanco" (tired)`,`Sono ___ oggi.`,`{stanchissimo|stanchissima}`,`I'm extremely tired today.`,`Keep the hard c.`,`stanco → stanchissimo (h keeps the c hard).`),
Fi(`comp-super`,`Fill in "-issimo" of "buono"`,`La pizza è ___.`,`buonissima`,`The pizza is really good.`,`Feminine.`,`buona → buonissima (also ottima).`),
Fi(`comp-super`,`Fill in the missing word`,`È il ristorante più caro ___ Roma.`,`di`,`It's the most expensive restaurant in Rome.`,`in = ?`,`After a superlative, "in" + a city is di: di Roma.`),
Fi(`comp-super`,`Fill in the article`,`Anna è ___ più giovane della famiglia.`,`la`,`Anna is the youngest in the family.`,`Feminine.`,`la più giovane.`),
Tr(`comp-super`,`It's the most beautiful city in Italy.`,`È la città più bella {d'Italia|dell'Italia}.`,`in Italy = d'Italia.`,`Superlative: la città più bella + di.`),
Ti(`comp-super`,`This is the longest street in the city.`,`Questa è la strada più lunga della città.`,`in lungo`,`of the city.`,`la strada più lunga della città.`),

Ch(`comp-irreg`,`Choose the right word`,`Questo vino è ___ di quello.`,`migliore|meglio|più buono di|bene`,`This wine is better than that one.`,`Adjective (describes the wine).`,`migliore is the adjective: un vino migliore. (più buono is also heard.)`),
Ch(`comp-irreg`,`Choose the right word`,`Oggi sto ___.`,`meglio|migliore|più bene|buono`,`Today I feel better.`,`After a verb.`,`meglio is the adverb (= better, from bene): sto meglio.`),
Ch(`comp-irreg`,`Choose the right word`,`Il tempo è ___ di ieri.`,`peggiore|peggio|più male|cattivo`,`The weather is worse than yesterday.`,`Adjective.`,`peggiore is the adjective: il tempo è peggiore. (È peggio is also heard.)`),
Ch(`comp-irreg`,`Choose the right word`,`Canta ___ di me.`,`peggio|peggiore|più male|male`,`She sings worse than me.`,`After a verb.`,`peggio is the adverb (from male).`),
Fi(`comp-irreg`,`Fill in "better"`,`È il ___ ristorante della città.`,`migliore`,`It's the best restaurant in the city.`,`Adjective + article = best.`,`il migliore = the best.`),
Fi(`comp-irreg`,`Fill in "better"`,`Parli italiano ___ di me.`,`meglio`,`You speak Italian better than me.`,`How you speak = adverb.`,`meglio (adverb): parli meglio.`),
Fi(`comp-irreg`,`Fill in "older"`,`Mio fratello ___ abita a Milano.`,`maggiore`,`My older brother lives in Milan.`,`For siblings.`,`maggiore = older (siblings), minore = younger.`),
Fi(`comp-irreg`,`Fill in "younger"`,`La sorella ___ studia ancora.`,`minore`,`The younger sister is still studying.`,`For siblings.`,`minore = younger.`),
Tr(`comp-irreg`,`It's better to leave early.`,`È meglio partire presto.`,`After è, before an infinitive.`,`È meglio + infinitive = It's better to …`),
Tr(`comp-irreg`,`This is the best pizza in Naples.`,`Questa è la {pizza migliore|migliore pizza} di Napoli.`,`la migliore.`,`la pizza migliore (or la migliore pizza) di Napoli.`),
// — Verbs: present, modals, reflexives, piacere —
Fi(`pres-forms`,`Fill in "parlare" (present)`,`Noi ___ italiano.`,`parliamo`,`We speak Italian.`,`noi: -iamo.`,`parlare: parlo, parli, parla, parliamo, parlate, parlano.`),
Fi(`pres-forms`,`Fill in "abitare" (present)`,`Dove ___ tu?`,`abiti`,`Where do you live?`,`tu: -i.`,`tu always ends in -i: abiti.`),
Fi(`pres-forms`,`Fill in "prendere" (present)`,`Loro ___ il treno.`,`prendono`,`They take the train.`,`-ere, loro.`,`-ere verbs: prendo, prendi, prende, prendiamo, prendete, prendono.`),
Fi(`pres-forms`,`Fill in "dormire" (present)`,`Il bambino ___ poco.`,`dorme`,`The child sleeps little.`,`-ire, lui.`,`-ire verbs: dormo, dormi, dorme, dormiamo, dormite, dormono.`),
Fi(`pres-forms`,`Fill in "lavorare" (present)`,`Voi ___ troppo!`,`lavorate`,`You work too much!`,`voi: -ate.`,`voi: lavorate.`),
Ch(`pres-forms`,`Choose the right form`,`Io ___ la TV la sera.`,`guardo|guarda|guardi|guardano`,`I watch TV in the evening.`,`io: -o.`,`io always ends in -o: guardo.`),
Ch(`pres-forms`,`Choose the right form`,`Marco ___ molti libri.`,`legge|leggo|leggi|leggiamo`,`Marco reads a lot of books.`,`lui: -e.`,`leggere, lui: legge.`),
Ch(`pres-forms`,`Choose the right form`,`I miei genitori ___ a Bologna.`,`vivono|vivano|vive|viviamo`,`My parents live in Bologna.`,`loro, -ere.`,`-ere verbs: loro vivono (-ano is for -are verbs).`),
Ti(`pres-forms`,`We eat at eight in the evening.`,`Mangiamo alle otto di sera.`,`mangiano la noi`,`noi: -iamo.`,`noi mangiamo: the pronoun is usually left out.`,`Noi mangiamo alle otto di sera.`),
Tr(`pres-forms`,`Do you speak English?`,`{Parli|Tu parli|Parla|Lei parla|Parlate|Voi parlate} inglese?`,`A question is just intonation.`,`No "do" in Italian questions: Parli inglese?`),

Fi(`pres-essere`,`Fill in "essere" (present)`,`Noi ___ di Milano.`,`siamo`,`We are from Milan.`,`noi`,`essere: sono, sei, è, siamo, siete, sono.`),
Fi(`pres-essere`,`Fill in "avere" (present)`,`Loro ___ una casa al mare.`,`hanno`,`They have a house by the sea.`,`With h.`,`avere: ho, hai, ha, abbiamo, avete, hanno (h is silent).`),
Fi(`pres-essere`,`Fill in "essere" (present)`,`Marta ___ molto gentile.`,`è`,`Marta is very kind.`,`With an accent.`,`è (is) has an accent; e = and.`),
Fi(`pres-essere`,`Fill in "avere" (present)`,`Tu ___ un fratello?`,`hai`,`Do you have a brother?`,`tu`,`avere, tu: hai.`),
Fi(`pres-essere`,`Fill in "avere" (present)`,`Paolo ___ due figli.`,`ha`,`Paolo has two children.`,`With h.`,`ha (has) ≠ a (to).`),
Ch(`pres-essere`,`Choose the right form`,`Voi ___ stanchi?`,`siete|sono|siamo|avete`,`Are you tired?`,`voi`,`voi siete.`),
Ch(`pres-essere`,`Choose the right form`,`Noi ___ una macchina nuova.`,`abbiamo|avete|siamo|hanno`,`We have a new car.`,`noi`,`noi abbiamo.`),
Ch(`pres-essere`,`Choose the right form`,`Io ___ italiano.`,`sono|ho|è|siamo`,`I am Italian.`,`To be.`,`io sono.`),
Ti(`pres-essere`,`My sister is a doctor.`,`Mia sorella è medico.`,`ha e`,`è with an accent.`,`è = is. Professions often have no article after essere.`),
Tr(`pres-essere`,`We have a cat.`,`{Abbiamo|Noi abbiamo} un gatto.`,`noi`,`noi abbiamo.`),

Ch(`pres-avere`,`Choose the right form`,`___ fame!`,`Ho|Sono|Faccio|Sto`,`I'm hungry!`,`Italians "have" hunger.`,`avere fame = to be hungry.`),
Ch(`pres-avere`,`Choose the right form`,`Hai ___?`,`freddo|fredda|il freddo|freddi`,`Are you cold?`,`A noun, not an adjective.`,`avere freddo: freddo is a noun here and doesn't change.`),
Ch(`pres-avere`,`Choose the right form`,`Quanti anni ___?`,`hai|sei|fai|stai`,`How old are you?`,`Italians "have" years.`,`avere … anni: Quanti anni hai?`),
Fi(`pres-avere`,`Fill in "avere" (present)`,`Tu ___ ragione.`,`hai`,`You're right.`,`To "have" reason.`,`avere ragione = to be right; avere torto = to be wrong.`),
Fi(`pres-avere`,`Fill in "avere" (present)`,`I bambini ___ sonno.`,`hanno`,`The children are sleepy.`,`loro`,`avere sonno = to be sleepy.`),
Fi(`pres-avere`,`Fill in the missing word`,`Ho ___ di un caffè.`,`bisogno`,`I need a coffee.`,`To have need of.`,`avere bisogno di = to need.`),
Fi(`pres-avere`,`Fill in "avere" (present)`,`Mia nonna ___ novant'anni.`,`ha`,`My grandmother is ninety.`,`lei`,`Age: avere … anni.`),
Fi(`pres-avere`,`Fill in the missing word`,`Ho ___ dei cani.`,`paura`,`I'm afraid of dogs.`,`fear`,`avere paura di = to be afraid of.`),
Tr(`pres-avere`,`I'm thirsty.`,`{Ho|Io ho} sete.`,`Not sono.`,`avere sete = to be thirsty.`),
Tr(`pres-avere`,`I'm 30 years old.`,`{Ho|Io ho} {trent'anni|trenta anni|30 anni}.`,`avere + years.`,`Ho trent'anni: avere, and the word anni is needed.`),

Fi(`pres-irreg`,`Fill in "andare" (present)`,`Domani ___ a Roma.`,`vado`,`Tomorrow I'm going to Rome.`,`io, irregular.`,`andare: vado, vai, va, andiamo, andate, vanno.`),
Fi(`pres-irreg`,`Fill in "fare" (present)`,`Che cosa ___ stasera?`,`{fai|fate}`,`What are you doing tonight?`,`tu`,`fare: faccio, fai, fa, facciamo, fate, fanno.`),
Fi(`pres-irreg`,`Fill in "venire" (present)`,`Anche loro ___ alla festa.`,`vengono`,`They're coming to the party too.`,`loro`,`venire: vengo, vieni, viene, veniamo, venite, vengono.`),
Fi(`pres-irreg`,`Fill in "uscire" (present)`,`Il sabato ___ con gli amici.`,`esco`,`On Saturdays I go out with friends.`,`io`,`uscire: esco, esci, esce, usciamo, uscite, escono.`),
Fi(`pres-irreg`,`Fill in "bere" (present)`,`Noi ___ solo acqua.`,`beviamo`,`We only drink water.`,`From bevere.`,`bere: bevo, bevi, beve, beviamo, bevete, bevono.`),
Ch(`pres-irreg`,`Choose the right form`,`Come ___? Bene, grazie.`,`stai|stei|sti|stari`,`How are you? Fine, thanks.`,`stare, tu.`,`stare: sto, stai, sta, stiamo, state, stanno.`),
Ch(`pres-irreg`,`Choose the right form`,`Che cosa ___ tu?`,`dici|dichi|dice|dite`,`What are you saying?`,`dire, tu.`,`dire: dico, dici, dice, diciamo, dite, dicono.`),
Ch(`pres-irreg`,`Choose the right form`,`Ti ___ il mio numero.`,`do|dò|da|dà`,`I'll give you my number.`,`dare, io.`,`dare: do, dai, dà, diamo, date, danno; only dà (gives) has an accent.`),
Ti(`pres-irreg`,`They go to the cinema on Sundays.`,`La domenica vanno al cinema.`,`vado va`,`andare, loro.`,`loro vanno.`,`Vanno al cinema la domenica.`),
Tr(`pres-irreg`,`I'm doing my homework.`,`{Faccio|Io faccio|Sto facendo} i compiti.`,`fare, io.`,`fare i compiti: Faccio i compiti.`),

Fi(`pres-isc`,`Fill in "capire" (present)`,`Non ___ la domanda.`,`capisco`,`I don't understand the question.`,`-isc-`,`capire: capisco, capisci, capisce, capiamo, capite, capiscono.`),
Fi(`pres-isc`,`Fill in "finire" (present)`,`A che ora ___ il lavoro?`,`{finisci|finisce|finite}`,`What time do you finish work?`,`tu`,`finire, tu: finisci (-isc- in io, tu, lui, loro).`),
Fi(`pres-isc`,`Fill in "preferire" (present)`,`Mia madre ___ il tè.`,`preferisce`,`My mother prefers tea.`,`lei`,`preferire, lei: preferisce.`),
Fi(`pres-isc`,`Fill in "capire" (present)`,`Noi ___ tutto.`,`capiamo`,`We understand everything.`,`noi: no -isc-.`,`noi and voi have no -isc-: capiamo, capite.`),
Fi(`pres-isc`,`Fill in "pulire" (present)`,`I ragazzi ___ la cucina.`,`puliscono`,`The boys clean the kitchen.`,`loro`,`pulire, loro: puliscono.`),
Ch(`pres-isc`,`Choose the right form`,`Voi ___ l'italiano?`,`capite|capiscete|capiscite|capiscono`,`Do you understand Italian?`,`voi`,`voi: capite (no -isc-).`),
Ch(`pres-isc`,`Choose the right form`,`Io ___ il caffè senza zucchero.`,`preferisco|prefero|preferischo|preferiamo`,`I prefer coffee without sugar.`,`-isc- + o`,`preferire, io: preferisco.`),
Ch(`pres-isc`,`Choose the right form`,`La lezione ___ alle sei.`,`finisce|fine|finise|finiscono`,`The lesson finishes at six.`,`lei`,`finire, lei: finisce.`),
Ti(`pres-isc`,`I don't understand why.`,`Non capisco perché.`,`capiamo capo`,`-isc-`,`capisco.`),
Tr(`pres-isc`,`They prefer the sea.`,`{Preferiscono|Loro preferiscono} il mare.`,`loro`,`preferiscono.`),

Fi(`pres-stare`,`Fill in "stare" + gerund of "mangiare"`,`Non posso parlare, ___.`,`sto mangiando`,`I can't talk, I'm eating.`,`stare + -ando.`,`stare + gerund for right now: sto mangiando.`),
Fi(`pres-stare`,`Fill in "stare" + gerund of "leggere"`,`Che cosa ___?`,`stai leggendo`,`What are you reading?`,`tu, -endo.`,`-ere/-ire verbs: -endo: stai leggendo.`),
Fi(`pres-stare`,`Fill in "stare" + gerund of "partire"`,`Il treno ___.`,`sta partendo`,`The train is leaving.`,`-ire: -endo.`,`partire → partendo.`),
Fi(`pres-stare`,`Fill in "stare" + gerund of "fare"`,`Cosa ___ voi?`,`state facendo`,`What are you doing?`,`From facere.`,`fare → facendo.`),
Fi(`pres-stare`,`Fill in "stare" + gerund of "dormire"`,`Fai piano, i bambini ___.`,`stanno dormendo`,`Be quiet, the children are sleeping.`,`loro`,`stanno dormendo.`),
Ch(`pres-stare`,`Choose the right form`,`Aspetta, ___ arrivando!`,`sto|sono|ho|vado`,`Wait, I'm coming!`,`stare`,`stare + gerund: sto arrivando.`),
Ch(`pres-stare`,`Choose the gerund`,`Mia madre sta ___ la cena.`,`preparando|preparendo|preparato|preparare`,`My mother is making dinner.`,`-are → ?`,`-are → -ando: preparando.`),
Ch(`pres-stare`,`Choose the gerund`,`Che cosa stai ___?`,`dicendo|dirando|dicando|diciendo`,`What are you saying?`,`From dicere.`,`dire → dicendo.`),
Ti(`pres-stare`,`We are watching a film.`,`Stiamo guardando un film.`,`guardato siamo`,`stare + -ando.`,`stiamo guardando.`),
Tr(`pres-stare`,`It's raining.`,`{Sta piovendo|Piove}.`,`stare + piovere.`,`Sta piovendo (or just Piove).`),

Fi(`pres-da`,`Fill in the missing word`,`Studio italiano ___ due anni.`,`da`,`I've been studying Italian for two years.`,`since / for (still going on)`,`present + da: an action that started in the past and is still going on.`),
Fi(`pres-da`,`Fill in "abitare" (present)`,`___ a Torino da maggio.`,`Abito`,`I've lived in Turin since May.`,`Present, not past.`,`Italian uses the present for "have been doing since": Abito qui da maggio.`),
Fi(`pres-da`,`Fill in "conoscere" (present)`,`Ci ___ da vent'anni.`,`conosciamo`,`We've known each other for twenty years.`,`Present.`,`Ci conosciamo da vent'anni: present + da.`),
Fi(`pres-da`,`Fill in "aspettare" (present)`,`Ti ___ da un'ora!`,`aspetto`,`I've been waiting for you for an hour!`,`Present.`,`present + da: Ti aspetto da un'ora.`),
Ch(`pres-da`,`Choose the right form`,`Lavoro qui ___ 2019.`,`dal|da|per|fa`,`I've worked here since 2019.`,`da + il.`,`da + a year: dal 2019.`),
Ch(`pres-da`,`Choose the right form`,`Da quanto tempo ___ il pianoforte?`,`suoni|hai suonato|suonavi|suonerai`,`How long have you been playing the piano?`,`Still going on.`,`Da quanto tempo + present.`),
Ch(`pres-da`,`Choose the right form`,`Non lo vedo ___ settimane.`,`da|per|fa|fra`,`I haven't seen him for weeks.`,`Still true now.`,`da + time: still true now.`),
Fi(`pres-da`,`Fill in "essere" (present)`,`___ sposati da dieci anni.`,`Siamo`,`We've been married for ten years.`,`Present.`,`Siamo sposati da dieci anni.`),
Tr(`pres-da`,`I've lived here for three years.`,`{Abito|Vivo|Io abito|Io vivo} qui da tre anni.`,`Present + da.`,`Abito qui da tre anni (not "ho abitato").`),
Tr(`pres-da`,`How long have you been waiting?`,`Da quanto tempo {aspetti|aspetta|aspettate}?`,`Da quanto tempo + present.`,`Da quanto tempo aspetti?`),

Fi(`modal-forms`,`Fill in "potere" (present)`,`___ entrare?`,`Posso`,`May I come in?`,`io`,`potere: posso, puoi, può, possiamo, potete, possono.`),
Fi(`modal-forms`,`Fill in "volere" (present)`,`Che cosa ___ mangiare?`,`{vuoi|volete|vuole}`,`What do you want to eat?`,`tu`,`volere: voglio, vuoi, vuole, vogliamo, volete, vogliono.`),
Fi(`modal-forms`,`Fill in "dovere" (present)`,`Domani ___ lavorare.`,`devo`,`Tomorrow I have to work.`,`io`,`dovere: devo, devi, deve, dobbiamo, dovete, devono.`),
Fi(`modal-forms`,`Fill in "potere" (present)`,`Lui non ___ venire.`,`può`,`He can't come.`,`With an accent.`,`lui può (accent on the o).`),
Fi(`modal-forms`,`Fill in "volere" (present)`,`I bambini ___ un gelato.`,`vogliono`,`The children want an ice cream.`,`loro`,`loro vogliono.`),
Ch(`modal-forms`,`Choose the right form`,`Noi ___ partire presto.`,`dobbiamo|doviamo|devono|dovete`,`We have to leave early.`,`noi`,`dovere, noi: dobbiamo.`),
Ch(`modal-forms`,`Choose the right form`,`___ aiutarmi, per favore?`,`Puoi|Poi|Può|Possi`,`Can you help me, please?`,`tu`,`potere, tu: puoi (poi = then).`),
Ch(`modal-forms`,`Choose the right form`,`Voglio ___ in Sicilia.`,`andare|vado|andato|a andare`,`I want to go to Sicily.`,`Modal + ?`,`Modals take the plain infinitive: voglio andare.`),
Ti(`modal-forms`,`You have to try this cake.`,`Devi provare questa torta.`,`a provi`,`dovere + infinitive.`,`Devi provare: no preposition after a modal.`),
Tr(`modal-forms`,`Can I pay by card?`,`{Posso pagare con la carta|Posso pagare con carta|Si può pagare con la carta}?`,`potere + infinitive.`,`Posso pagare con la carta?`),

Ch(`modal-sapere`,`Choose the right verb`,`___ nuotare.`,`So|Posso|Conosco|Devo`,`I can swim (I know how).`,`A skill.`,`A skill you've learned: sapere + infinitive.`),
Ch(`modal-sapere`,`Choose the right verb`,`Non ___ Roma.`,`conosco|so|posso|sapo`,`I don't know Rome.`,`A place.`,`People and places: conoscere.`),
Ch(`modal-sapere`,`Choose the right verb`,`___ dov'è la stazione?`,`Sai|Conosci|Puoi|Sei`,`Do you know where the station is?`,`A fact.`,`Facts and information: sapere.`),
Ch(`modal-sapere`,`Choose the right verb`,`Oggi non ___ uscire, sono malato.`,`posso|so|conosco|devo`,`I can't go out today, I'm ill.`,`Not a skill: it isn't possible.`,`Possible / allowed: potere.`),
Fi(`modal-sapere`,`Fill in "conoscere" (present)`,`___ mio fratello?`,`{Conosci|Conosce|Conoscete}`,`Do you know my brother?`,`A person.`,`People: conoscere.`),
Fi(`modal-sapere`,`Fill in "sapere" (present)`,`Non lo ___.`,`so`,`I don't know.`,`io`,`sapere: so, sai, sa, sappiamo, sapete, sanno.`),
Fi(`modal-sapere`,`Fill in "sapere" (present)`,`Loro ___ cucinare benissimo.`,`sanno`,`They can cook really well.`,`A skill, loro.`,`loro sanno.`),
Fi(`modal-sapere`,`Fill in "sapere" (present)`,`Noi non ___ che cosa fare.`,`sappiamo`,`We don't know what to do.`,`noi`,`noi sappiamo.`),
Tr(`modal-sapere`,`Do you know Marco?`,`{Conosci|Conosce|Conoscete} Marco?`,`A person.`,`Conosci Marco? (conoscere for people).`),
Tr(`modal-sapere`,`I can't drive.`,`Non so guidare.`,`A skill you don't have.`,`Non so guidare = I never learned. Non posso guidare = I'm not allowed / able now.`),

Fi(`refl-pres`,`Fill in "chiamarsi" (present)`,`Come ti ___?`,`chiami`,`What's your name?`,`tu`,`chiamarsi: mi chiamo, ti chiami, si chiama …`),
Fi(`refl-pres`,`Fill in "alzarsi" (present)`,`La mattina mi ___ alle sette.`,`alzo`,`In the morning I get up at seven.`,`io`,`mi alzo.`),
Fi(`refl-pres`,`Fill in the reflexive pronoun`,`Noi ___ laviamo le mani.`,`ci`,`We wash our hands.`,`noi`,`mi, ti, si, ci, vi, si: ci laviamo.`),
Fi(`refl-pres`,`Fill in the reflexive pronoun`,`I bambini ___ svegliano presto.`,`si`,`The children wake up early.`,`loro`,`loro: si svegliano.`),
Fi(`refl-pres`,`Fill in "sedersi" (present)`,`Prego, ___ pure qui.`,`{si sieda|siediti|sedetevi}`,`Please, do sit here.`,`An invitation.`,`sedersi: si sieda (Lei), siediti (tu), sedetevi (voi).`),
Ch(`refl-pres`,`Choose the right form`,`Lei ___ veste sempre di nero.`,`si|se|ci|lei`,`She always dresses in black.`,`lei`,`lei si veste.`),
Ch(`refl-pres`,`Choose the right form`,`Voi ___ annoiate?`,`vi|ci|si|ti`,`Are you bored?`,`voi`,`voi: vi annoiate.`),
Ch(`refl-pres`,`Choose the right form`,`Mi ___ Paolo.`,`chiamo|chiama|chiami|chiamano`,`My name is Paolo.`,`io`,`mi chiamo.`),
Ti(`refl-pres`,`I fall asleep late.`,`Mi addormento tardi.`,`si me`,`addormentarsi.`,`mi addormento = I fall asleep.`),
Tr(`refl-pres`,`We get up at six.`,`Ci alziamo alle sei.`,`alzarsi, noi.`,`ci alziamo.`),

Fi(`refl-past`,`Fill in "alzarsi" (passato prossimo)`,`Stamattina mi ___ tardi.`,`{sono alzato|sono alzata}`,`This morning I got up late.`,`essere + participle.`,`Reflexives use essere: mi sono alzato / alzata.`),
Fi(`refl-past`,`Fill in "divertirsi" (passato prossimo)`,`Ci ___ molto alla festa.`,`{siamo divertiti|siamo divertite}`,`We had a lot of fun at the party.`,`noi`,`ci siamo divertiti / divertite.`),
Fi(`refl-past`,`Fill in "svegliarsi" (passato prossimo)`,`Maria si ___ alle sei.`,`è svegliata`,`Maria woke up at six.`,`Agreement with Maria.`,`si è svegliata: feminine.`),
Fi(`refl-past`,`Fill in "vedersi" (passato prossimo)`,`Ci ___ ieri in centro.`,`{siamo visti|siamo viste}`,`We saw each other yesterday in town.`,`Each other.`,`ci siamo visti.`),
Fi(`refl-past`,`Fill in "sposarsi" (passato prossimo)`,`I miei amici si ___ a giugno.`,`sono sposati`,`My friends got married in June.`,`loro`,`si sono sposati.`),
Ch(`refl-past`,`Choose the right form`,`Anna si ___ vestita in fretta.`,`è|ha|sono|era stata`,`Anna got dressed in a hurry.`,`Auxiliary?`,`Reflexive verbs always take essere: si è vestita.`),
Ch(`refl-past`,`Choose the right form`,`Le ragazze si sono ___.`,`truccate|truccato|truccati|truccata`,`The girls put on make-up.`,`Feminine plural.`,`Agreement with the subject: truccate.`),
Ch(`refl-past`,`Choose the right form`,`Ti sei ___, Marco?`,`lavato|lavata|lavati|lavate`,`Did you wash, Marco?`,`Marco.`,`Masculine singular: lavato.`),
Ti(`refl-past`,`She fell asleep on the sofa.`,`Si è addormentata sul divano.`,`ha addormentato`,`essere + agreement.`,`si è addormentata.`),
Tr(`refl-past`,`I got lost in Venice.`,`Mi sono {perso|persa} a Venezia.`,`perdersi.`,`Mi sono perso / persa: essere + agreement.`),

Ch(`refl-si`,`Choose the right form`,`In questo ristorante ___ bene.`,`si mangia|si mangiano|mangia|ci mangia`,`You eat well in this restaurant.`,`People in general.`,`si + 3rd person singular = one / people: si mangia.`),
Ch(`refl-si`,`Choose the right form`,`___ case.`,`Si vendono|Si vende|Vendono si|Si venduto`,`Houses for sale.`,`case is plural.`,`With a plural noun, the verb is plural: si vendono case.`),
Ch(`refl-si`,`Choose the right form`,`Come ___ "thank you" in italiano?`,`si dice|si dicono|dice|ci dice`,`How do you say "thank you" in Italian?`,`One says.`,`Come si dice …? = How does one say …?`),
Fi(`refl-si`,`Fill in "si" + "parlare"`,`In Svizzera ___ quattro lingue.`,`si parlano`,`In Switzerland four languages are spoken.`,`Plural noun.`,`si parlano + plural noun.`),
Fi(`refl-si`,`Fill in "si" + "potere"`,`Qui non ___ fumare.`,`si può`,`You can't smoke here.`,`si + può + infinitive.`,`si può + infinitive.`),
Fi(`refl-si`,`Fill in "si" + "vedere"`,`Dalla terrazza ___ il mare.`,`si vede`,`You can see the sea from the terrace.`,`il mare: singular.`,`si vede il mare.`),
Fi(`refl-si`,`Fill in "si" + "usare"`,`In Italia ___ molto l'olio d'oliva.`,`si usa`,`In Italy olive oil is used a lot.`,`Singular noun.`,`si usa + singular noun.`),
Fi(`refl-si`,`Fill in "si" + "trovare"`,`Qui ___ buoni prodotti.`,`si trovano`,`Good products can be found here.`,`Plural noun.`,`si trovano + plural.`),
Ti(`refl-si`,`You can't park here.`,`Qui non si può parcheggiare.`,`puoi ci`,`si può.`,`non si può + infinitive.`,`Non si può parcheggiare qui.`),
Tr(`refl-si`,`Italian is spoken here.`,`{Qui si parla italiano|Si parla italiano qui}.`,`si parla.`,`Si parla italiano: si + 3rd person.`),

Ch(`piac-pres`,`Choose the right form`,`Mi ___ il caffè.`,`piace|piacciono|piaccio|piaci`,`I like coffee.`,`What is liked = the subject.`,`il caffè is singular: mi piace.`),
Ch(`piac-pres`,`Choose the right form`,`Mi ___ i libri gialli.`,`piacciono|piace|piaciono|piacono`,`I like crime novels.`,`Plural thing.`,`i libri is plural: mi piacciono.`),
Ch(`piac-pres`,`Choose the right form`,`Ti ___ ballare?`,`piace|piacciono|piaci|piaccio`,`Do you like dancing?`,`An infinitive.`,`An infinitive counts as singular: ti piace ballare.`),
Ch(`piac-pres`,`Choose the right form`,`___ piace la pizza.`,`Mi|Io|Me|Mio`,`I like pizza.`,`To me.`,`mi piace = it pleases me (not "io piace").`),
Fi(`piac-pres`,`Fill in "piacere" (present)`,`Ci ___ molto le montagne.`,`piacciono`,`We really like the mountains.`,`le montagne: plural.`,`ci piacciono + plural.`),
Fi(`piac-pres`,`Fill in "piacere" (present)`,`Non mi ___ il freddo.`,`piace`,`I don't like the cold.`,`Singular.`,`non mi piace + singular.`),
Fi(`piac-pres`,`Fill in "piacere" (present)`,`Vi ___ cucinare?`,`piace`,`Do you like cooking?`,`Infinitive.`,`vi piace + infinitive.`),
Fi(`piac-pres`,`Fill in "piacere" (present)`,`Mi ___ gli animali.`,`piacciono`,`I like animals.`,`Plural.`,`mi piacciono gli animali.`),
Ti(`piac-pres`,`I like Italian films.`,`Mi piacciono i film italiani.`,`piace io`,`i film: plural.`,`mi piacciono + plural.`),
Tr(`piac-pres`,`Do you like the sea?`,`{Ti piace|Le piace|Vi piace} il mare?`,`Singular thing.`,`Ti piace il mare?`),

Ch(`piac-who`,`Choose the right form`,`A Marco ___ il calcio.`,`piace|piacciono|gli piace|piace a lui`,`Marco likes football.`,`a + person.`,`a Marco piace: the person takes a.`),
Ch(`piac-who`,`Choose the right pronoun`,`Ad Anna? Sì, ___ piace molto.`,`le|gli|la|lei`,`Anna? Yes, she likes it a lot.`,`To her.`,`to her = le: le piace.`),
Ch(`piac-who`,`Choose the right pronoun`,`A Luca? No, non ___ piacciono i cani.`,`gli|le|lo|lui`,`Luca? No, he doesn't like dogs.`,`To him.`,`to him = gli: gli piacciono.`),
Ch(`piac-who`,`Choose the right form`,`___ piace, ma a lui no.`,`A me|Me|Io|Mi a me`,`I like it, but he doesn't.`,`Emphasis.`,`For contrast: a me piace (stressed pronoun).`),
Fi(`piac-who`,`Fill in "mancare" (present)`,`Mi ___ molto la mia famiglia.`,`manca`,`I miss my family a lot.`,`Works like piacere.`,`mi manca = I miss (it is missing to me).`),
Fi(`piac-who`,`Fill in the pronoun (to them)`,`Ai bambini? ___ piace il gelato.`,`Gli`,`The children? They like ice cream.`,`to them`,`to them: gli (or a loro).`),
Fi(`piac-who`,`Fill in "servire" (present)`,`Ti ___ qualcosa?`,`serve`,`Do you need anything?`,`Like piacere.`,`mi serve = I need (it serves me).`),
Fi(`piac-who`,`Fill in "piacere" (present)`,`Tu mi ___ molto.`,`piaci`,`I like you a lot.`,`tu is the subject.`,`You are what is liked: tu mi piaci.`),
Tr(`piac-who`,`My father likes jazz.`,`A mio padre piace il jazz.`,`a + person.`,`A mio padre piace …`),
Tr(`piac-who`,`I miss you.`,`{Mi manchi|Mi manca|Mi mancate}.`,`Like piacere.`,`Mi manchi = you are missing to me.`),

Ch(`piac-past`,`Choose the right form`,`Mi ___ il film.`,`è piaciuto|ha piaciuto|è piaciuta|piaciuto`,`I liked the film.`,`essere + agreement.`,`piacere uses essere: mi è piaciuto il film.`),
Ch(`piac-past`,`Choose the right form`,`Ti è ___ la pizza?`,`piaciuta|piaciuto|piaciute|piaciuti`,`Did you like the pizza?`,`la pizza.`,`Agreement with what is liked: piaciuta.`),
Ch(`piac-past`,`Choose the right form`,`Mi ___ i tuoi amici.`,`sono piaciuti|è piaciuto|hanno piaciuto|sono piaciute`,`I liked your friends.`,`Plural.`,`Plural masculine: sono piaciuti.`),
Fi(`piac-past`,`Fill in "piacere" (passato prossimo)`,`Ci ___ molto le spiagge.`,`sono piaciute`,`We really liked the beaches.`,`Feminine plural.`,`le spiagge → sono piaciute.`),
Fi(`piac-past`,`Fill in "piacere" (passato prossimo)`,`Non mi ___ il viaggio.`,`è piaciuto`,`I didn't like the journey.`,`Masculine singular.`,`il viaggio → è piaciuto.`),
Fi(`piac-past`,`Fill in "piacere" (passato prossimo)`,`A Laura ___ la città.`,`è piaciuta`,`Laura liked the city.`,`Agreement with la città.`,`la città → è piaciuta (not with Laura).`),
Fi(`piac-past`,`Fill in "piacere" (passato prossimo)`,`Vi ___ il concerto?`,`è piaciuto`,`Did you like the concert?`,`Singular.`,`il concerto → è piaciuto.`),
Fi(`piac-past`,`Fill in "mancare" (passato prossimo)`,`Mi ___ tanto, Giulia!`,`sei mancata`,`I missed you so much, Giulia!`,`tu is the subject.`,`tu (Giulia) is missed: sei mancata.`),
Ti(`piac-past`,`We liked the museum.`,`Ci è piaciuto il museo.`,`abbiamo piaciuta`,`il museo.`,`ci è piaciuto.`,`Il museo ci è piaciuto.`),
Tr(`piac-past`,`I liked the songs.`,`Mi sono piaciute le canzoni.`,`le canzoni.`,`Feminine plural: mi sono piaciute.`),
// — Verbs: past, future, imperative, conditional —
Fi(`past-pp`,`Fill in "mangiare" (passato prossimo)`,`Ieri ___ una pizza.`,`ho mangiato`,`Yesterday I ate a pizza.`,`avere + -ato.`,`ho mangiato: avere + participle.`),
Fi(`past-pp`,`Fill in "andare" (passato prossimo)`,`Sabato Luca ___ al mare.`,`è andato`,`On Saturday Luca went to the seaside.`,`A verb of movement.`,`andare takes essere: è andato.`),
Fi(`past-pp`,`Fill in "dormire" (passato prossimo)`,`Stanotte non ___ bene.`,`ho dormito`,`I didn't sleep well last night.`,`-ire → -ito.`,`dormire → dormito, with avere.`),
Fi(`past-pp`,`Fill in "vendere" (passato prossimo)`,`Abbiamo ___ la macchina.`,`venduto`,`We sold the car.`,`-ere → -uto.`,`-ere → -uto: venduto.`),
Fi(`past-pp`,`Fill in "lavorare" (passato prossimo)`,`Loro ___ tutto il giorno.`,`hanno lavorato`,`They worked all day.`,`avere, loro.`,`hanno lavorato.`),
Ch(`past-pp`,`Choose the right form`,`Che cosa ___ ieri sera?`,`hai fatto|sei fatto|facevi fatto|hai fare`,`What did you do last night?`,`fare → fatto.`,`fare takes avere: hai fatto.`),
Ch(`past-pp`,`Choose the right form`,`Ho ___ Maria in centro.`,`incontrato|incontrata|incontrare|incontro`,`I met Maria in town.`,`With avere.`,`With avere the participle stays in -o: ho incontrato Maria.`),
Ch(`past-pp`,`Choose the right form`,`Siamo ___ a casa tardi.`,`tornati|tornato|tornare|tornando`,`We came home late.`,`essere, noi.`,`essere + agreement: siamo tornati.`),
Ti(`past-pp`,`I bought a new phone.`,`Ho comprato un telefono nuovo.`,`sono comprata`,`avere + -ato.`,`ho comprato.`,`Ho comprato un nuovo telefono.`),
Tr(`past-pp`,`Did you call your mother?`,`{Hai|Ha|Avete} {chiamato|telefonato a} tua madre?`,`avere + -ato.`,`Hai chiamato tua madre?`),

Ch(`past-aux`,`Choose the auxiliary`,`Marta ___ nata a Genova.`,`è|ha|era|sono`,`Marta was born in Genoa.`,`nascere.`,`nascere takes essere: è nata.`),
Ch(`past-aux`,`Choose the auxiliary`,`Io ___ visto un bel film.`,`ho|sono|ha|è`,`I saw a good film.`,`vedere.`,`Most verbs take avere: ho visto.`),
Ch(`past-aux`,`Choose the auxiliary`,`I prezzi ___ aumentati.`,`sono|hanno|è|ha`,`Prices have gone up.`,`A change.`,`Verbs of change take essere: sono aumentati.`),
Ch(`past-aux`,`Choose the auxiliary`,`Noi ___ rimasti a casa.`,`siamo|abbiamo|sono|hanno`,`We stayed at home.`,`Staying.`,`rimanere / restare take essere.`),
Fi(`past-aux`,`Fill in "venire" (passato prossimo)`,`Anche Paolo ___ alla festa.`,`è venuto`,`Paolo came to the party too.`,`Coming.`,`venire takes essere: è venuto.`),
Fi(`past-aux`,`Fill in "diventare" (passato prossimo)`,`Mio figlio ___ medico.`,`è diventato`,`My son became a doctor.`,`A change.`,`diventare takes essere.`),
Fi(`past-aux`,`Fill in "camminare" (passato prossimo)`,`___ per tre ore.`,`Abbiamo camminato`,`We walked for three hours.`,`Walking isn't going somewhere.`,`camminare takes avere: abbiamo camminato.`),
Fi(`past-aux`,`Fill in "essere" (passato prossimo)`,`Il viaggio ___ bellissimo.`,`è stato`,`The journey was wonderful.`,`essere → stato.`,`essere takes essere: è stato.`),
Ti(`past-aux`,`My friends left yesterday.`,`I miei amici sono partiti ieri.`,`hanno partito`,`partire: going away.`,`partire takes essere: sono partiti.`,`Ieri i miei amici sono partiti.`),
Tr(`past-aux`,`I stayed in Rome for a week.`,`Sono {rimasto|rimasta|restato|restata|stato|stata} a Roma {per una settimana|una settimana}.`,`Staying: essere.`,`Sono rimasto / rimasta: essere + agreement.`),

Fi(`past-agree`,`Fill in "partire" (passato prossimo)`,`Maria ___ stamattina.`,`è partita`,`Maria left this morning.`,`Agreement.`,`essere: the participle agrees with Maria: partita.`),
Fi(`past-agree`,`Fill in "arrivare" (passato prossimo)`,`Noi ___ in ritardo.`,`{siamo arrivati|siamo arrivate}`,`We arrived late.`,`noi`,`siamo arrivati (arrivate if all women).`),
Fi(`past-agree`,`Fill in "uscire" (passato prossimo)`,`Le ragazze ___ alle nove.`,`sono uscite`,`The girls went out at nine.`,`Feminine plural.`,`sono uscite.`),
Fi(`past-agree`,`Fill in "nascere" (passato prossimo)`,`I miei nonni ___ in Sicilia.`,`sono nati`,`My grandparents were born in Sicily.`,`Masculine plural.`,`sono nati.`),
Fi(`past-agree`,`Fill in "andare" (passato prossimo)`,`Giulia, dove ___ ieri?`,`sei andata`,`Giulia, where did you go yesterday?`,`tu = Giulia.`,`sei andata: feminine.`),
Ch(`past-agree`,`Choose the right form`,`La lettera è ___ ieri.`,`arrivata|arrivato|arrivate|arrivati`,`The letter arrived yesterday.`,`la lettera.`,`essere: feminine singular arrivata.`),
Ch(`past-agree`,`Choose the right form`,`Signora, quando è ___?`,`tornata|tornato|tornati|tornate`,`Madam, when did you come back?`,`Lei, a woman.`,`Lei for a woman: è tornata.`),
Ch(`past-agree`,`Choose the right form`,`Mio padre e mia madre sono ___.`,`usciti|uscite|uscito|uscita`,`My father and mother went out.`,`A mixed pair.`,`Mixed group: masculine plural usciti.`),
Ti(`past-agree`,`Anna and Sara came by train.`,`Anna e Sara sono venute in treno.`,`venuti hanno`,`Feminine plural.`,`sono venute.`),
Tr(`past-agree`,`The children fell asleep.`,`I bambini si sono addormentati.`,`Masculine plural.`,`si sono addormentati.`),

Fi(`past-irreg`,`Fill in the participle of "fare"`,`Ho ___ una torta.`,`fatto`,`I made a cake.`,`Irregular.`,`fare → fatto.`),
Fi(`past-irreg`,`Fill in the participle of "dire"`,`Che cosa hai ___?`,`detto`,`What did you say?`,`Irregular.`,`dire → detto.`),
Fi(`past-irreg`,`Fill in the participle of "prendere"`,`Abbiamo ___ un taxi.`,`preso`,`We took a taxi.`,`Irregular.`,`prendere → preso.`),
Fi(`past-irreg`,`Fill in the participle of "scrivere"`,`Mi ha ___ una lettera.`,`scritto`,`He wrote me a letter.`,`Irregular.`,`scrivere → scritto.`),
Fi(`past-irreg`,`Fill in the participle of "mettere"`,`Dove hai ___ le chiavi?`,`messo`,`Where did you put the keys?`,`Irregular.`,`mettere → messo.`),
Ch(`past-irreg`,`Choose the participle`,`Hai ___ quel libro?`,`letto|leggiuto|lesso|leggito`,`Have you read that book?`,`leggere.`,`leggere → letto.`),
Ch(`past-irreg`,`Choose the participle`,`Abbiamo ___ la finestra.`,`aperto|aprito|apruto|aperta`,`We opened the window.`,`aprire.`,`aprire → aperto.`),
Ch(`past-irreg`,`Choose the participle`,`Non ho mai ___ il mare.`,`visto|veduto|vesto|vidato`,`I have never seen the sea.`,`vedere.`,`vedere → visto (veduto is old-fashioned).`),
Ti(`past-irreg`,`They answered quickly.`,`Hanno risposto subito.`,`risponduto sono`,`rispondere.`,`rispondere → risposto.`),
Tr(`past-irreg`,`I lost my wallet.`,`{Ho perso|Ho perduto} il {mio portafoglio|portafoglio}.`,`perdere.`,`perdere → perso.`),

Fi(`past-imperf`,`Fill in "abitare" (imperfetto)`,`Da bambino ___ a Napoli.`,`abitavo`,`As a child I lived in Naples.`,`io: -avo.`,`imperfetto: abitavo, abitavi, abitava …`),
Fi(`past-imperf`,`Fill in "essere" (imperfetto)`,`La casa ___ grande.`,`era`,`The house was big.`,`Irregular.`,`essere: ero, eri, era, eravamo, eravate, erano.`),
Fi(`past-imperf`,`Fill in "avere" (imperfetto)`,`Noi ___ un cane.`,`avevamo`,`We had a dog.`,`noi`,`avere: avevo, avevi, aveva, avevamo, avevate, avevano.`),
Fi(`past-imperf`,`Fill in "fare" (imperfetto)`,`Ieri ___ freddo.`,`faceva`,`Yesterday it was cold.`,`From facere.`,`fare → facevo, faceva.`),
Fi(`past-imperf`,`Fill in "dormire" (imperfetto)`,`I bambini ___ già.`,`dormivano`,`The children were already asleep.`,`loro`,`dormivano.`),
Ch(`past-imperf`,`Choose the right form`,`Ogni estate ___ in montagna.`,`andavamo|andiamo|siamo andati|andremmo`,`Every summer we went to the mountains.`,`A habit.`,`Habits in the past: imperfetto.`),
Ch(`past-imperf`,`Choose the right form`,`Mio nonno ___ molte storie.`,`raccontava|raccontavo|racconteva|raccontò`,`My grandfather used to tell lots of stories.`,`lui, -are.`,`raccontava.`),
Ch(`past-imperf`,`Choose the right form`,`Voi ___ sempre insieme.`,`eravate|eravamo|erano|siete stati`,`You were always together.`,`voi`,`essere, voi: eravate.`),
Ti(`past-imperf`,`When I was young I played tennis.`,`Quando ero giovane giocavo a tennis.`,`ho giocato era`,`Two imperfetti.`,`Description and habit: ero, giocavo.`,`Giocavo a tennis quando ero giovane.`),
Tr(`past-imperf`,`It was raining.`,`{Pioveva|Stava piovendo}.`,`imperfetto`,`Pioveva: background description.`),

Ch(`past-vs`,`Choose the right form`,`Leggevo quando ___ il telefono.`,`ha squillato|squillava|squilla|squillerà`,`I was reading when the phone rang.`,`The event that interrupts.`,`Background imperfetto + the event in the passato prossimo.`),
Ch(`past-vs`,`Choose the right form`,`Ieri ___ dal dentista.`,`sono andato|andavo|vado|andrei`,`Yesterday I went to the dentist.`,`One finished event.`,`A single, finished event: passato prossimo.`),
Ch(`past-vs`,`Choose the right form`,`Da piccolo ___ paura del buio.`,`avevo|ho avuto|ho|avrei`,`As a child I was afraid of the dark.`,`A state over time.`,`States and descriptions: imperfetto.`),
Ch(`past-vs`,`Choose the right form`,`Mentre cucinavo, Marco ___ la tavola.`,`apparecchiava|ha apparecchiato|apparecchia|apparecchierà`,`While I was cooking, Marco was laying the table.`,`Two things going on.`,`Two parallel actions with mentre: imperfetto.`),
Fi(`past-vs`,`Fill in "essere" (imperfetto or passato prossimo)`,`Quando sono arrivato, ___ già tardi.`,`era`,`When I arrived, it was already late.`,`Background.`,`Background: era.`),
Fi(`past-vs`,`Fill in "vivere" (imperfetto or passato prossimo)`,`___ a Parigi per tre anni, poi sono tornato.`,`Ho vissuto`,`I lived in Paris for three years, then I came back.`,`A closed period.`,`A finished, limited period: passato prossimo.`),
Fi(`past-vs`,`Fill in "fare" (imperfetto or passato prossimo)`,`Ogni sera ___ una passeggiata.`,`facevo`,`Every evening I used to go for a walk.`,`A habit.`,`Habit: imperfetto.`),
Fi(`past-vs`,`Fill in "incontrare" (imperfetto or passato prossimo)`,`Camminavo per strada quando ___ Paolo.`,`ho incontrato`,`I was walking down the street when I met Paolo.`,`The event.`,`The event: passato prossimo.`),
Ti(`past-vs`,`It was sunny, so we went to the beach.`,`C'era il sole e siamo andati al mare.`,`andavamo era`,`Description + event.`,`C'era (background), siamo andati (event).`),
Tr(`past-vs`,`I was sleeping when you called.`,`Dormivo quando {hai|ha|avete} {chiamato|telefonato}.`,`Background + event.`,`Dormivo (background) quando hai chiamato (event).`),

Ch(`past-obj`,`Choose the right form`,`La torta? L'ho ___ io.`,`fatta|fatto|fatte|fatti`,`The cake? I made it.`,`la torta.`,`With lo / la / li / le before avere, the participle agrees: l'ho fatta.`),
Ch(`past-obj`,`Choose the right form`,`I biglietti? Li ho ___ ieri.`,`comprati|comprato|comprate|comprata`,`The tickets? I bought them yesterday.`,`li = masculine plural.`,`li ho comprati.`),
Ch(`past-obj`,`Choose the right form`,`Le tue amiche? Le ho ___ al bar.`,`viste|visto|visti|vista`,`Your friends? I saw them at the bar.`,`le = feminine plural.`,`le ho viste.`),
Ch(`past-obj`,`Choose the right form`,`Quante mele hai mangiato? Ne ho ___ due.`,`mangiate|mangiato|mangiati|mangiata`,`How many apples did you eat? I ate two.`,`ne + mele.`,`ne also makes the participle agree: ne ho mangiate due.`),
Fi(`past-obj`,`Fill in "vedere" (passato prossimo)`,`Maria? Non l'___ oggi.`,`ho vista`,`Maria? I haven't seen her today.`,`l' = la.`,`l'ho vista: agreement with la.`),
Fi(`past-obj`,`Fill in "invitare" (passato prossimo)`,`Le ragazze? Le ___ alla festa.`,`ho invitate`,`The girls? I invited them to the party.`,`le.`,`le ho invitate.`),
Fi(`past-obj`,`Fill in "prendere" (passato prossimo)`,`Le chiavi? Le ___ io.`,`ho prese`,`The keys? I took them.`,`le, prendere → preso.`,`le ho prese.`),
Fi(`past-obj`,`Fill in "leggere" (passato prossimo)`,`I tuoi messaggi? Li ___ stamattina.`,`ho letti`,`Your messages? I read them this morning.`,`li.`,`li ho letti.`),
Ti(`past-obj`,`The photos? I sent them yesterday.`,`Le foto? Le ho mandate ieri.`,`mandato li`,`le foto: feminine plural.`,`le ho mandate.`,`Le foto? Ieri le ho mandate.`),
Tr(`past-obj`,`Where is the newspaper? I didn't buy it.`,`Dov'è il giornale? Non l'ho comprato.`,`l' = lo.`,`Non l'ho comprato: lo, masculine singular.`),

Fi(`past-trap`,`Fill in "mangiare" (trapassato prossimo)`,`Quando sei arrivato, ___ già.`,`avevo mangiato`,`When you arrived, I had already eaten.`,`avevo + participle.`,`Before another past event: avevo mangiato.`),
Fi(`past-trap`,`Fill in "uscire" (trapassato prossimo)`,`Quando ho telefonato, Anna ___.`,`era uscita`,`When I called, Anna had gone out.`,`essere: ero, era …`,`era uscita: essere verbs use the imperfetto of essere.`),
Fi(`past-trap`,`Fill in "vedere" (trapassato prossimo)`,`Non ___ mai il mare prima.`,`avevo visto`,`I had never seen the sea before.`,`avevo + visto.`,`avevo visto.`),
Fi(`past-trap`,`Fill in "partire" (trapassato prossimo)`,`Il treno ___ quando siamo arrivati.`,`era partito`,`The train had left when we arrived.`,`essere.`,`era partito.`),
Fi(`past-trap`,`Fill in "finire" (trapassato prossimo)`,`Avevamo appena ___ di cenare.`,`finito`,`We had just finished dinner.`,`Participle.`,`avevamo finito.`),
Ch(`past-trap`,`Choose the right form`,`Mi ha detto che ___ il libro.`,`aveva letto|ha letto|legge|leggerà`,`He told me he had read the book.`,`Earlier than "told".`,`An earlier past: trapassato.`),
Ch(`past-trap`,`Choose the right form`,`Erano stanchi perché ___ tutto il giorno.`,`avevano lavorato|hanno lavorato|lavorano|erano lavorati`,`They were tired because they had worked all day.`,`avere verb.`,`avevano lavorato.`),
Ch(`past-trap`,`Choose the right form`,`Quando sono tornato, i ragazzi ___ a letto.`,`erano già andati|avevano già andato|sono già andati|andavano già`,`When I came back, the boys had already gone to bed.`,`andare: essere.`,`erano già andati.`),
Ti(`past-trap`,`I had forgotten the keys.`,`Avevo dimenticato le chiavi.`,`ho ero`,`avevo + participle.`,`Avevo dimenticato.`),
Tr(`past-trap`,`She had already left.`,`{Era già partita|Lei era già partita|Se n'era già andata|Era già andata via}.`,`essere verb.`,`Era già partita.`),

Fi(`fut-forms`,`Fill in "parlare" (futuro)`,`Domani ___ con il direttore.`,`parlerò`,`Tomorrow I'll speak to the director.`,`-are → -erò.`,`parlare → parlerò (a becomes e).`),
Fi(`fut-forms`,`Fill in "partire" (futuro)`,`Quando ___ per le vacanze?`,`{partirai|partirete|partirà}`,`When will you leave for your holidays?`,`tu`,`partire → partirai.`),
Fi(`fut-forms`,`Fill in "prendere" (futuro)`,`Noi ___ il treno delle otto.`,`prenderemo`,`We'll take the eight o'clock train.`,`noi`,`prenderemo.`),
Fi(`fut-forms`,`Fill in "finire" (futuro)`,`Loro ___ il lavoro a giugno.`,`finiranno`,`They'll finish the work in June.`,`loro`,`finiranno.`),
Fi(`fut-forms`,`Fill in "mangiare" (futuro)`,`Stasera ___ al ristorante.`,`mangeremo`,`Tonight we'll eat at the restaurant.`,`No i.`,`mangiare → mangerò, mangeremo: the i drops.`),
Ch(`fut-forms`,`Choose the future`,`L'anno prossimo ___ a Milano.`,`abiterò|abitarò|abiterei|abitavo`,`Next year I'll live in Milan.`,`-are → -erò.`,`abitare → abiterò.`),
Ch(`fut-forms`,`Choose the future`,`Il negozio ___ alle nove.`,`aprirà|aprerà|apre|aprirò`,`The shop will open at nine.`,`-ire keeps i.`,`aprire → aprirà.`),
Ch(`fut-forms`,`Choose the future`,`Ti ___ domani.`,`cercherò|cercerò|cercarò|cercerei`,`I'll look for you tomorrow.`,`Keep the hard c.`,`cercare → cercherò (h keeps the c hard).`),
Ti(`fut-forms`,`We'll arrive late.`,`Arriveremo tardi.`,`arriviamo arriverò`,`noi`,`arriveremo.`),
Tr(`fut-forms`,`I'll call you tonight.`,`Ti {chiamerò|telefonerò|chiamo} stasera.`,`chiamare → chiamerò.`,`Ti chiamerò stasera (the present also works for plans).`),

Fi(`fut-irreg`,`Fill in "essere" (futuro)`,`Domani ___ a casa.`,`sarò`,`Tomorrow I'll be at home.`,`Irregular.`,`essere: sarò, sarai, sarà …`),
Fi(`fut-irreg`,`Fill in "avere" (futuro)`,`Non ___ tempo.`,`avrò`,`I won't have time.`,`Irregular.`,`avere: avrò.`),
Fi(`fut-irreg`,`Fill in "andare" (futuro)`,`Quest'estate ___ in Grecia.`,`andremo`,`This summer we'll go to Greece.`,`Short stem.`,`andare: andrò, andremo.`),
Fi(`fut-irreg`,`Fill in "venire" (futuro)`,`Anche Luca ___.`,`verrà`,`Luca will come too.`,`Double r.`,`venire: verrò, verrà.`),
Fi(`fut-irreg`,`Fill in "fare" (futuro)`,`Che cosa ___ domani?`,`{farai|farete|farà}`,`What will you do tomorrow?`,`tu`,`fare: farò, farai.`),
Ch(`fut-irreg`,`Choose the future`,`___ venire anche tu?`,`Potrai|Poterai|Poterò|Potrei`,`Will you be able to come too?`,`Short stem.`,`potere: potrò, potrai.`),
Ch(`fut-irreg`,`Choose the future`,`Loro ___ partire presto.`,`dovranno|doveranno|devranno|dovrebbero`,`They'll have to leave early.`,`Short stem.`,`dovere: dovrò, dovranno.`),
Ch(`fut-irreg`,`Choose the future`,`Che cosa ___ da bere?`,`vorrai|volerai|vorrei|volerei`,`What will you want to drink?`,`Double r.`,`volere: vorrò, vorrai.`),
Ti(`fut-irreg`,`I'll see you tomorrow.`,`Ti vedrò domani.`,`vederò vedo`,`Short stem.`,`vedere → vedrò.`,`Domani ti vedrò.`),
Tr(`fut-irreg`,`It will be hot tomorrow.`,`Domani farà caldo.`,`fare, weather.`,`farà caldo: weather uses fare.`),

Ch(`fut-prob`,`Choose the right form`,`Dov'è Marco? ___ a casa.`,`Sarà|È stato|Sia|Sarebbe`,`Where's Marco? He's probably at home.`,`A guess.`,`The future can express a guess about now: Sarà a casa.`),
Ch(`fut-prob`,`Choose the right form`,`Quanti anni ha? ___ trent'anni.`,`Avrà|Ha avuto|Abbia|Avrebbe`,`How old is he? He must be thirty.`,`A guess.`,`Avrà trent'anni = he's probably thirty.`),
Ch(`fut-prob`,`Choose the right form`,`Quando ___ a Roma, ti chiamerò.`,`arriverò|arrivo|arrivavo|arrivi`,`When I get to Rome, I'll call you.`,`After quando, in the future.`,`Italian uses the future after quando too: Quando arriverò.`),
Fi(`fut-prob`,`Fill in "essere" (futuro of a guess)`,`Che ore sono? ___ le dieci.`,`Saranno`,`What time is it? It must be ten.`,`Plural.`,`Saranno le dieci = it's probably ten.`),
Fi(`fut-prob`,`Fill in "finire" (futuro)`,`Appena ___ il lavoro, uscirò.`,`finirò`,`As soon as I finish work, I'll go out.`,`After appena.`,`Future after appena / quando: finirò.`),
Fi(`fut-prob`,`Fill in "avere" (futuro of a guess)`,`Non risponde: ___ il telefono spento.`,`avrà`,`He isn't answering: his phone must be off.`,`A guess.`,`avrà = probably has.`),
Fi(`fut-prob`,`Fill in "fare" (futuro)`,`Se ___ bel tempo, andremo al mare.`,`farà`,`If the weather is good, we'll go to the beach.`,`Weather: fare.`,`Se farà bel tempo …: future after se for a future event.`),
Fi(`fut-prob`,`Fill in "essere" (futuro of a guess)`,`Paolo non c'è: ___ stanco.`,`sarà`,`Paolo isn't here: he must be tired.`,`A guess.`,`sarà = he's probably …`),
Ti(`fut-prob`,`He's probably at work.`,`Sarà al lavoro.`,`è sarò`,`A guess.`,`Sarà = probably is.`),
Tr(`fut-prob`,`When I'm in Italy, I'll eat a lot of pizza.`,`Quando {sarò|starò} in Italia, mangerò molta pizza.`,`Future after quando.`,`Quando sarò in Italia, mangerò …`),

Fi(`imp-forms`,`Fill in the imperative of "parlare" (tu)`,`___ più piano!`,`Parla`,`Speak more slowly!`,`tu, -are.`,`-are verbs, tu: parla!`),
Fi(`imp-forms`,`Fill in the imperative of "scrivere" (tu)`,`___ il tuo nome qui.`,`Scrivi`,`Write your name here.`,`tu, -ere.`,`-ere / -ire, tu: scrivi!`),
Fi(`imp-forms`,`Fill in the imperative of "aspettare" (voi)`,`___ un momento!`,`Aspettate`,`Wait a moment!`,`voi`,`voi: like the present, aspettate!`),
Fi(`imp-forms`,`Fill in the negative imperative of "toccare" (tu)`,`Non ___!`,`toccare`,`Don't touch!`,`tu, negative.`,`Negative tu: non + infinitive: non toccare!`),
Fi(`imp-forms`,`Fill in the imperative of "andare" (noi)`,`___ al cinema!`,`Andiamo`,`Let's go to the cinema!`,`Let's …`,`noi: like the present, andiamo!`),
Ch(`imp-forms`,`Choose the imperative`,`Marco, ___ la porta, per favore!`,`chiudi|chiude|chiuda|chiudere`,`Marco, close the door, please!`,`tu, -ere.`,`tu: chiudi!`),
Ch(`imp-forms`,`Choose the imperative`,`Non ___, ragazzi!`,`gridate|gridare|grida|gridi`,`Don't shout, guys!`,`voi, negative.`,`voi negative: non + voi form: non gridate!`),
Ch(`imp-forms`,`Choose the imperative`,`Non ___ tardi, Anna!`,`tornare|torna|torni|tornate`,`Don't come back late, Anna!`,`tu, negative.`,`Negative tu = non + infinitive.`),
Ti(`imp-forms`,`Take the first street on the right.`,`Prendi la prima strada a destra.`,`prende prendere`,`tu, -ere.`,`prendi! (tu)`),
Tr(`imp-forms`,`Don't worry!`,`{Non preoccuparti|Non ti preoccupare|Non si preoccupi|Non preoccupatevi}!`,`tu, negative.`,`Non preoccuparti! / Non ti preoccupare!`),

Ch(`imp-irreg`,`Choose the imperative`,`___ via!`,`Va'|Andi|Andare|Vado`,`Go away!`,`andare, tu.`,`andare, tu: va' (or vai).`),
Ch(`imp-irreg`,`Choose the imperative`,`___ attenzione!`,`Fa'|Faci|Fà|Facci`,`Pay attention!`,`fare, tu.`,`fare, tu: fa' (or fai).`),
Ch(`imp-irreg`,`Choose the imperative`,`___ buono!`,`Sii|Sei|Essere|Sia`,`Be good!`,`essere, tu.`,`essere, tu: sii!`),
Fi(`imp-irreg`,`Fill in the imperative of "stare" (tu)`,`___ zitto!`,`{Sta'|Stai}`,`Be quiet!`,`stare, tu.`,`stare: sta' (or stai) zitto!`),
Fi(`imp-irreg`,`Fill in the imperative of "dire" (tu)`,`___ la verità!`,`Di'`,`Tell the truth!`,`dire, tu.`,`dire: di'! (with an apostrophe).`),
Fi(`imp-irreg`,`Fill in the imperative of "venire" (tu)`,`___ qui!`,`Vieni`,`Come here!`,`venire, tu.`,`venire: vieni!`),
Fi(`imp-irreg`,`Fill in the imperative of "avere" (tu)`,`___ pazienza!`,`Abbi`,`Be patient!`,`avere, tu.`,`avere: abbi pazienza!`),
Fi(`imp-irreg`,`Fill in the imperative of "uscire" (tu)`,`___ subito!`,`Esci`,`Get out at once!`,`uscire, tu.`,`uscire: esci!`),
Ti(`imp-irreg`,`Give me a hand!`,`Dammi una mano!`,`dai mi`,`dare + mi.`,`da' + mi → dammi (the m doubles).`),
Tr(`imp-irreg`,`Be careful!`,`{Sta' attento|Stai attento|Sta' attenta|Stai attenta|Fa' attenzione|Fai attenzione|Attenzione|State attenti}!`,`stare attento.`,`Sta' attento! / Fa' attenzione!`),

Ch(`imp-pron`,`Choose the right form`,`___ il tuo numero!`,`Dammi|Mi dai|Dami|Da' mi`,`Give me your number!`,`dare + mi.`,`Pronouns join the imperative; after da' the consonant doubles: dammi.`),
Ch(`imp-pron`,`Choose the right form`,`Il libro? ___ subito!`,`Leggilo|Lo leggi|Leggi lo|Lolleggi`,`The book? Read it at once!`,`tu + lo.`,`leggi + lo → leggilo.`),
Ch(`imp-pron`,`Choose the right form`,`È tardi, ___!`,`alzati|ti alza|alzarti|alzatti`,`It's late, get up!`,`Reflexive, tu.`,`alza + ti → alzati.`),
Ch(`imp-pron`,`Choose the right form`,`Non ___!`,`farlo|fallo|lo fa|farla`,`Don't do it!`,`Negative tu.`,`non farlo or non lo fare.`),
Fi(`imp-pron`,`Fill in "dire" + "mi" (tu)`,`___ la verità!`,`Dimmi`,`Tell me the truth!`,`di' + mi.`,`di' + mi → dimmi.`),
Fi(`imp-pron`,`Fill in "fare" + "lo" (tu)`,`___ adesso!`,`Fallo`,`Do it now!`,`fa' + lo.`,`fa' + lo → fallo.`),
Fi(`imp-pron`,`Fill in "sedersi" (voi)`,`___, prego!`,`Sedetevi`,`Sit down, please!`,`voi + vi.`,`sedete + vi → sedetevi.`),
Fi(`imp-pron`,`Fill in "mandare" + "me lo" (tu)`,`___ per email!`,`Mandamelo`,`Send it to me by email!`,`manda + me + lo.`,`manda + me lo → mandamelo.`),
Ti(`imp-pron`,`Call her tomorrow!`,`Chiamala domani!`,`la chiama`,`chiama + la.`,`chiama + la → chiamala.`,`Domani chiamala!`),
Tr(`imp-pron`,`Tell me!`,`{Dimmi|Mi dica|Ditemi|Dica}!`,`di' + mi.`,`Dimmi! (tu) / Mi dica! (Lei)`),

Ch(`imp-lei`,`Choose the formal imperative`,`___, signora!`,`Venga|Vieni|Viene|Venite`,`Come, madam!`,`Lei = congiuntivo form.`,`Lei: venga!`),
Ch(`imp-lei`,`Choose the formal imperative`,`___, dov'è la stazione?`,`Scusi|Scusa|Scusate|Scuso`,`Excuse me, where is the station?`,`To a stranger.`,`Lei: scusi (tu: scusa).`),
Ch(`imp-lei`,`Choose the formal imperative`,`Prego, si ___!`,`accomodi|accomoda|accomodati|accomodate`,`Please, make yourself comfortable!`,`Lei.`,`Lei: si accomodi!`),
Fi(`imp-lei`,`Fill in the formal imperative of "prendere"`,`___ la seconda a sinistra.`,`Prenda`,`Take the second on the left.`,`-ere → -a.`,`Lei: -are → -i, -ere / -ire → -a: prenda.`),
Fi(`imp-lei`,`Fill in the formal imperative of "dire" + "mi"`,`Buongiorno, ___!`,`mi dica`,`Good morning, how can I help you?`,`Pronoun before.`,`With Lei the pronoun goes before: mi dica.`),
Fi(`imp-lei`,`Fill in the formal imperative of "aspettare"`,`___ qui, per favore.`,`Aspetti`,`Wait here, please.`,`-are → -i.`,`Lei: aspetti.`),
Fi(`imp-lei`,`Fill in the formal imperative of "andare"`,`___ sempre dritto.`,`Vada`,`Go straight on.`,`Irregular.`,`andare, Lei: vada.`),
Fi(`imp-lei`,`Fill in the formal imperative of "fare"`,`___ pure con calma.`,`Faccia`,`Take your time.`,`Irregular.`,`fare, Lei: faccia.`),
Ti(`imp-lei`,`Turn left at the traffic lights.`,`Giri a sinistra al semaforo.`,`gira girare`,`girare, Lei.`,`Lei: giri.`,`Al semaforo giri a sinistra.`),
Tr(`imp-lei`,`Sit down, please (to a stranger).`,`{Si sieda|Si accomodi}, {per favore|prego}.`,`sedersi, Lei.`,`Si sieda / Si accomodi.`),

Ch(`cond-polite`,`Choose the polite form`,`___ un caffè, per favore.`,`Vorrei|Vorrò|Vorei|Volerei`,`I'd like a coffee, please.`,`Polite.`,`vorrei = I would like (more polite than voglio).`),
Ch(`cond-polite`,`Choose the polite form`,`___ aiutarmi?`,`Potrebbe|Potrà|Possa|Poterebbe`,`Could you help me?`,`Lei, polite.`,`Potrebbe aiutarmi? (Lei).`),
Ch(`cond-polite`,`Choose the right form`,`___ studiare di più.`,`Dovresti|Dovrai|Doveresti|Dovessi`,`You should study more.`,`Advice.`,`dovresti = you should (advice).`),
Fi(`cond-polite`,`Fill in "piacere" (condizionale)`,`Mi ___ visitare Venezia.`,`piacerebbe`,`I'd like to visit Venice.`,`mi + -ebbe.`,`mi piacerebbe = I would like.`),
Fi(`cond-polite`,`Fill in "potere" (condizionale)`,`___ aprire la finestra?`,`{Potresti|Potrebbe|Potreste}`,`Could you open the window?`,`tu`,`potresti = could you.`),
Fi(`cond-polite`,`Fill in "volere" (condizionale)`,`Noi ___ prenotare un tavolo.`,`vorremmo`,`We'd like to book a table.`,`Double m.`,`vorremmo (double m).`),
Fi(`cond-polite`,`Fill in "dovere" (condizionale)`,`Lei ___ riposare.`,`dovrebbe`,`You should rest.`,`Lei.`,`dovrebbe = you / he / she should.`),
Fi(`cond-polite`,`Fill in "sapere" (condizionale)`,`Scusi, ___ dirmi che ore sono?`,`saprebbe`,`Excuse me, could you tell me the time?`,`Polite Lei.`,`Saprebbe dirmi …? = Could you tell me …?`),
Ti(`cond-polite`,`I would like a room for two nights.`,`Vorrei una camera per due notti.`,`voglio volere`,`Polite.`,`Vorrei una camera …`),
Tr(`cond-polite`,`Could I have the bill, please?`,`{Potrei avere il conto|Mi porta il conto|Il conto}, per favore?`,`potere, polite.`,`Potrei avere il conto, per favore?`),

Fi(`cond-forms`,`Fill in "comprare" (condizionale)`,`Con più soldi ___ una casa.`,`comprerei`,`With more money I would buy a house.`,`-are → -erei.`,`comprerei.`),
Fi(`cond-forms`,`Fill in "andare" (condizionale)`,`___ volentieri al mare.`,`Andrei`,`I'd gladly go to the seaside.`,`Short stem.`,`andare → andrei.`),
Fi(`cond-forms`,`Fill in "essere" (condizionale)`,`___ bello vederti.`,`Sarebbe`,`It would be nice to see you.`,`Irregular.`,`essere → sarebbe.`),
Fi(`cond-forms`,`Fill in "fare" (condizionale)`,`Che cosa ___ al mio posto?`,`{faresti|farebbe|fareste}`,`What would you do in my place?`,`tu`,`fare → faresti.`),
Fi(`cond-forms`,`Fill in "venire" (condizionale)`,`Loro ___ con noi.`,`verrebbero`,`They would come with us.`,`Double r.`,`venire → verrebbero.`),
Ch(`cond-forms`,`Choose the conditional`,`Noi ___ partire domani.`,`preferiremmo|preferiremo|preferiamo|preferirei`,`We'd rather leave tomorrow.`,`Double m.`,`-emmo is the conditional; -emo the future.`),
Ch(`cond-forms`,`Choose the conditional`,`Al tuo posto, io non lo ___.`,`farei|farò|facevo|faccio`,`In your place, I wouldn't do it.`,`Would.`,`farei = I would do.`),
Ch(`cond-forms`,`Choose the conditional`,`Voi ___ una mano?`,`mi dareste|mi darete|mi date|mi daresti`,`Would you give me a hand?`,`voi.`,`voi: dareste.`),
Ti(`cond-forms`,`I would never live in the city.`,`Non vivrei mai in città.`,`vivrò viverei`,`vivere → vivrei.`,`vivrei (short stem).`),
Tr(`cond-forms`,`I would buy a new car.`,`Comprerei {una macchina nuova|una nuova macchina|un'auto nuova}.`,`-erei.`,`Comprerei una macchina nuova.`),

Fi(`cond-past`,`Fill in "volere" (condizionale passato)`,`___ venire, ma ero malato.`,`{Avrei voluto|Sarei voluto}`,`I would have liked to come, but I was ill.`,`avere, io.`,`avrei voluto + infinitive (with venire, sarei voluto is also correct).`),
Fi(`cond-past`,`Fill in "dovere" (condizionale passato)`,`___ studiare di più.`,`Avresti dovuto`,`You should have studied more.`,`tu`,`avresti dovuto = you should have.`),
Fi(`cond-past`,`Fill in "venire" (condizionale passato)`,`Ha detto che ___ alle otto.`,`sarebbe venuto`,`He said he would come at eight.`,`Future in the past.`,`After a past tense, "would" = condizionale passato: sarebbe venuto.`),
Fi(`cond-past`,`Fill in "fare" (condizionale passato)`,`Io non l'___.`,`avrei fatto`,`I wouldn't have done it.`,`avere.`,`avrei fatto.`),
Fi(`cond-past`,`Fill in "partire" (condizionale passato)`,`Pensavo che il treno ___ alle sei.`,`sarebbe partito`,`I thought the train would leave at six.`,`essere.`,`sarebbe partito.`),
Ch(`cond-past`,`Choose the right form`,`Mi ha promesso che mi ___.`,`avrebbe chiamato|chiamerà|chiamerebbe|ha chiamato`,`He promised me he would call me.`,`Future in the past.`,`Italian uses the condizionale passato here.`),
Ch(`cond-past`,`Choose the right form`,`Con più tempo, ___ di più.`,`avrei visto|vedrei stato|ho visto|vedrò`,`With more time, I would have seen more.`,`would have`,`avrei visto.`),
Ch(`cond-past`,`Choose the right form`,`Al tuo posto, ___ subito.`,`sarei partito|avrei partito|partirei stato|partivo`,`In your place, I would have left at once.`,`partire: essere.`,`sarei partito.`),
Ti(`cond-past`,`I would have liked to see you.`,`Mi sarebbe piaciuto vederti.`,`piacerebbe avrei`,`piacere: essere.`,`Mi sarebbe piaciuto.`),
Tr(`cond-past`,`She said she would come.`,`{Ha detto|Diceva|Disse} che sarebbe venuta.`,`Future in the past.`,`Ha detto che sarebbe venuta.`),
// — Verbs: congiuntivo —
Fi(`subj-forms`,`Fill in "parlare" (congiuntivo)`,`Voglio che tu ___ con lui.`,`parli`,`I want you to talk to him.`,`-are → -i.`,`congiuntivo of -are verbs: che io / tu / lui parli.`),
Fi(`subj-forms`,`Fill in "prendere" (congiuntivo)`,`Spero che Marco ___ il treno.`,`prenda`,`I hope Marco catches the train.`,`-ere → -a.`,`-ere / -ire verbs: che lui prenda.`),
Fi(`subj-forms`,`Fill in "dormire" (congiuntivo)`,`È importante che i bambini ___ bene.`,`dormano`,`It's important that the children sleep well.`,`loro: -ano.`,`-ere / -ire, loro: dormano.`),
Fi(`subj-forms`,`Fill in "arrivare" (congiuntivo)`,`Penso che loro ___ domani.`,`arrivino`,`I think they're arriving tomorrow.`,`-are, loro: -ino.`,`-are, loro: arrivino.`),
Fi(`subj-forms`,`Fill in "capire" (congiuntivo)`,`Non credo che lui ___.`,`capisca`,`I don't think he understands.`,`-isc- + a.`,`capire: che capisca.`),
Ch(`subj-forms`,`Choose the congiuntivo`,`Bisogna che noi ___ subito.`,`partiamo|partissimo|partivamo|partiremo`,`We need to leave at once.`,`noi: like the present.`,`noi: -iamo, the same as the present.`),
Ch(`subj-forms`,`Choose the congiuntivo`,`Vogliono che voi ___ con loro.`,`parliate|parlate|parliamo|parlerete`,`They want you to talk to them.`,`voi: -iate.`,`voi: parliate (parlate is the present).`),
Ch(`subj-forms`,`Choose the congiuntivo`,`Spero che tu ___ bene.`,`stia|stai|sta|stii`,`I hope you are well.`,`stare.`,`stare: che io / tu / lui stia.`),
Ti(`subj-forms`,`I want you to call me.`,`Voglio che tu mi chiami.`,`chiama chiamare`,`-are → -i.`,`Voglio che tu mi chiami.`,`Voglio che mi chiami.`),
Tr(`subj-forms`,`I hope you like it.`,`Spero che ti piaccia.`,`piacere: piaccia.`,`Spero che ti piaccia.`),

Fi(`subj-irreg`,`Fill in "essere" (congiuntivo)`,`Penso che ___ vero.`,`sia`,`I think it's true.`,`Irregular.`,`essere: sia, sia, sia, siamo, siate, siano.`),
Fi(`subj-irreg`,`Fill in "avere" (congiuntivo)`,`Spero che tu ___ ragione.`,`abbia`,`I hope you're right.`,`Irregular.`,`avere: abbia, abbiamo, abbiate, abbiano.`),
Fi(`subj-irreg`,`Fill in "andare" (congiuntivo)`,`Voglio che lui ___ dal medico.`,`vada`,`I want him to go to the doctor.`,`Irregular.`,`andare: vada, andiamo, andiate, vadano.`),
Fi(`subj-irreg`,`Fill in "fare" (congiuntivo)`,`Non credo che ___ freddo domani.`,`faccia`,`I don't think it'll be cold tomorrow.`,`Irregular.`,`fare: faccia.`),
Fi(`subj-irreg`,`Fill in "venire" (congiuntivo)`,`È meglio che loro ___ presto.`,`vengano`,`It's better that they come early.`,`From vengo.`,`venire: venga, vengano.`),
Ch(`subj-irreg`,`Choose the congiuntivo`,`Credo che lui non ___ venire.`,`possa|può|potesse|poterà`,`I don't think he can come.`,`potere.`,`potere: possa.`),
Ch(`subj-irreg`,`Choose the congiuntivo`,`Dubito che lui ___ la verità.`,`sappia|sapia|sappiano|sapeva`,`I doubt he knows the truth.`,`sapere.`,`sapere: sappia.`),
Ch(`subj-irreg`,`Choose the congiuntivo`,`Mi sembra che loro ___ stanchi.`,`siano|sono|sono stati|sarebbero`,`It seems to me they're tired.`,`essere, loro.`,`essere, loro: siano.`),
Ti(`subj-irreg`,`I think he wants to leave.`,`Penso che voglia partire.`,`vuole volere`,`volere: voglia.`,`Penso che voglia partire.`),
Tr(`subj-irreg`,`I'm not sure he is at home.`,`Non sono {sicuro|sicura} che {sia|lui sia} a casa.`,`essere: sia.`,`Non sono sicuro che sia a casa.`),

Ch(`subj-opinion`,`Choose the right form`,`Penso che Roma ___ bellissima.`,`sia|è|essere|sarà`,`I think Rome is beautiful.`,`After penso che.`,`Opinion verbs take the congiuntivo: penso che sia.`),
Ch(`subj-opinion`,`Choose the right form`,`Credo che Luca ___ in Spagna.`,`abiti|abita|abitare|abitava ieri`,`I think Luca lives in Spain.`,`After credo che.`,`credo che + congiuntivo: abiti.`),
Ch(`subj-opinion`,`Choose the right form`,`Mi sembra che ___ troppo.`,`lavori|lavora|lavorare|lavoro`,`It seems to me that you work too much.`,`After mi sembra che.`,`mi sembra che + congiuntivo.`),
Fi(`subj-opinion`,`Fill in "avere" (congiuntivo)`,`Credo che lei ___ trent'anni.`,`abbia`,`I think she's thirty.`,`After credo che.`,`credo che abbia.`),
Fi(`subj-opinion`,`Fill in "costare" (congiuntivo)`,`Penso che ___ troppo.`,`costi`,`I think it costs too much.`,`-are → -i.`,`penso che costi.`),
Fi(`subj-opinion`,`Fill in "essere" (congiuntivo)`,`Non sono sicuro che ___ una buona idea.`,`sia`,`I'm not sure it's a good idea.`,`Doubt.`,`Doubt: non sono sicuro che sia.`),
Fi(`subj-opinion`,`Fill in "dovere" (congiuntivo)`,`Credo che tu ___ riposare.`,`debba`,`I think you should rest.`,`dovere: debba.`,`dovere: debba (also deva).`),
Fi(`subj-opinion`,`Fill in "partire" (congiuntivo)`,`Immagino che loro ___ domani.`,`partano`,`I suppose they're leaving tomorrow.`,`-ire, loro.`,`partano.`),
Ti(`subj-opinion`,`I think it's late.`,`Penso che sia tardi.`,`è essere`,`penso che + congiuntivo.`,`Penso che sia tardi.`),
Tr(`subj-opinion`,`I think she's right.`,`{Penso|Credo} che {abbia|lei abbia} ragione.`,`avere ragione.`,`Penso che abbia ragione.`),

Ch(`subj-wish`,`Choose the right form`,`Voglio che tu ___ qui.`,`venga|vieni|venire|verrai`,`I want you to come here.`,`After voglio che.`,`voglio che + congiuntivo.`),
Ch(`subj-wish`,`Choose the right form`,`Spero che ___ bel tempo.`,`faccia|fa|fare|faceva`,`I hope the weather is good.`,`After spero che.`,`spero che + congiuntivo: faccia.`),
Ch(`subj-wish`,`Choose the right form`,`Ho paura che ___ tardi.`,`sia|è|era|essere`,`I'm afraid it's late.`,`Fear.`,`ho paura che + congiuntivo.`),
Fi(`subj-wish`,`Fill in "studiare" (congiuntivo)`,`È importante che tu ___.`,`studi`,`It's important that you study.`,`One i.`,`studiare: che tu studi.`),
Fi(`subj-wish`,`Fill in "andare" (congiuntivo)`,`Bisogna che noi ___ subito.`,`andiamo`,`We have to go at once.`,`noi.`,`bisogna che + congiuntivo: andiamo.`),
Fi(`subj-wish`,`Fill in "essere" (congiuntivo)`,`Sono contento che tu ___ qui.`,`sia`,`I'm glad you're here.`,`A feeling.`,`Feelings take the congiuntivo: sono contento che sia.`),
Fi(`subj-wish`,`Fill in "finire" (congiuntivo)`,`Il capo vuole che voi ___ entro sera.`,`finiate`,`The boss wants you to finish by this evening.`,`voi: -iate.`,`voi: finiate.`),
Fi(`subj-wish`,`Fill in "dire" (congiuntivo)`,`Preferisco che tu mi ___ la verità.`,`dica`,`I'd rather you told me the truth.`,`From dico.`,`dire: dica.`),
Ti(`subj-wish`,`I hope you can come.`,`Spero che tu possa venire.`,`puoi potere`,`potere: possa.`,`Spero che tu possa venire.`,`Spero che possa venire tu.`),
Tr(`subj-wish`,`It's necessary that you rest.`,`{È necessario|Bisogna|È importante} che {tu ti riposi|ti riposi|Lei si riposi|vi riposiate}.`,`riposarsi.`,`È necessario che tu ti riposi.`),

Ch(`subj-conj`,`Choose the right form`,`Benché ___ stanco, esco.`,`sia|sono|essere|sarò`,`Although I'm tired, I'm going out.`,`After benché.`,`benché / sebbene + congiuntivo.`),
Ch(`subj-conj`,`Choose the right form`,`Ti do le chiavi affinché tu ___ entrare.`,`possa|puoi|potrai|potere`,`I'm giving you the keys so that you can get in.`,`After affinché.`,`affinché + congiuntivo.`),
Ch(`subj-conj`,`Choose the right form`,`Usciamo prima che ___.`,`piova|piove|pioverà|piovere`,`Let's go out before it rains.`,`After prima che.`,`prima che + congiuntivo.`),
Fi(`subj-conj`,`Fill in "avere" (congiuntivo)`,`Sebbene ___ poco tempo, ti aiuto.`,`abbia`,`Although I have little time, I'll help you.`,`After sebbene.`,`sebbene + congiuntivo.`),
Fi(`subj-conj`,`Fill in "accorgersi" (congiuntivo)`,`È uscito senza che nessuno se ne ___.`,`accorga`,`He went out without anyone noticing.`,`After senza che.`,`senza che + congiuntivo.`),
Fi(`subj-conj`,`Fill in "piovere" (congiuntivo)`,`Andiamo al mare, a meno che non ___.`,`piova`,`We'll go to the seaside, unless it rains.`,`After a meno che.`,`a meno che (non) + congiuntivo.`),
Fi(`subj-conj`,`Fill in "arrivare" (congiuntivo)`,`Aspetto qui finché non ___ loro.`,`{arrivino|arriveranno}`,`I'll wait here until they arrive.`,`Also arriveranno.`,`finché non + congiuntivo (or future): arrivino.`),
Fi(`subj-conj`,`Fill in "capire" (congiuntivo)`,`Parlo piano perché tu ___.`,`capisca`,`I speak slowly so that you understand.`,`perché = so that.`,`perché meaning "so that" takes the congiuntivo.`),
Ti(`subj-conj`,`Although it's late, I'm still working.`,`Benché sia tardi, lavoro ancora.`,`è perché`,`benché + congiuntivo.`,`Benché sia tardi.`),
Tr(`subj-conj`,`Let's leave before it gets dark.`,`{Partiamo|Andiamo} prima che {faccia buio|diventi buio}.`,`prima che + congiuntivo.`,`prima che faccia buio.`),

Ch(`subj-vs`,`Choose the right form`,`So che ___ vero.`,`è|sia|essere|fosse`,`I know it's true.`,`Certainty.`,`sapere che = certainty: indicative è.`),
Ch(`subj-vs`,`Choose the right form`,`Penso che ___ vero.`,`sia|è|essere|era`,`I think it's true.`,`Opinion.`,`pensare che = opinion: congiuntivo sia.`),
Ch(`subj-vs`,`Choose the right form`,`Penso ___ domani.`,`di partire|che parta|che parto|partire`,`I think I'll leave tomorrow.`,`Same subject.`,`Same subject: pensare di + infinitive.`),
Ch(`subj-vs`,`Choose the right form`,`Sono sicuro che lui ___.`,`viene|venga|venire|venisse`,`I'm sure he's coming.`,`Certainty.`,`Certainty: indicative.`),
Fi(`subj-vs`,`Fill in "essere" (indicative or congiuntivo)`,`È chiaro che ___ stanco.`,`sei`,`It's clear that you're tired.`,`Certainty.`,`È chiaro / è certo che + indicative.`),
Fi(`subj-vs`,`Fill in "essere" (indicative or congiuntivo)`,`Credo che ___ stanco.`,`sia`,`I think he's tired.`,`Opinion.`,`credo che + congiuntivo.`),
Fi(`subj-vs`,`Fill in the missing word`,`Spero ___ vederti presto.`,`di`,`I hope to see you soon.`,`Same subject.`,`Same subject: spero di + infinitive.`),
Fi(`subj-vs`,`Fill in "avere" (indicative or congiuntivo)`,`Vedo che ___ fretta.`,`hai`,`I see you're in a hurry.`,`Fact.`,`vedere che = a fact: indicative.`),
Ti(`subj-vs`,`I'm sure that she knows.`,`Sono sicuro che lo sa.`,`sappia sicura`,`Certainty.`,`Sono sicuro che lo sa: indicative.`,`Sono sicura che lo sa.`),
Tr(`subj-vs`,`I want to go out.`,`{Voglio|Io voglio} uscire.`,`Same subject.`,`Same subject: no che, just the infinitive.`),

// — Pronouns & determiners —
Ch(`pp-subj`,`Choose the pronoun`,`___ siamo italiani.`,`Noi|Voi|Loro|Ci`,`We are Italian.`,`siamo.`,`siamo = noi.`),
Ch(`pp-subj`,`Choose the pronoun`,`Io lavoro, ma ___ non lavori mai!`,`tu|te|ti|lui`,`I work, but you never work!`,`A contrast.`,`Pronouns are used for contrast: io … tu.`),
Ch(`pp-subj`,`Choose the pronoun`,`Pago ___!`,`io|me|mi|mio`,`I'll pay!`,`Emphasis.`,`After the verb for emphasis: pago io.`),
Fi(`pp-subj`,`Fill in the subject pronoun`,`Anna lavora a Roma, ___ è avvocato.`,`lei`,`Anna works in Rome, she's a lawyer.`,`she`,`she = lei (often left out).`),
Fi(`pp-subj`,`Fill in the subject pronoun`,`Marco e Paolo? ___ sono al bar.`,`Loro`,`Marco and Paolo? They're at the bar.`,`they`,`they = loro.`),
Fi(`pp-subj`,`Fill in the subject pronoun`,`E ___, come vi chiamate?`,`voi`,`And you, what are your names?`,`you (plural)`,`you plural = voi.`),
Fi(`pp-subj`,`Fill in the subject pronoun`,`Chi è? Sono ___, Marco.`,`io`,`Who is it? It's me, Marco.`,`It's me.`,`Sono io = It's me.`),
Ch(`pp-subj`,`Choose the right sentence`,`I speak French.`,`Parlo francese.|Mi parlo francese.|Me parlo francese.|Parli francese.`,`I speak French.`,`Usually no pronoun.`,`The verb ending shows the person: Parlo francese.`),
Ti(`pp-subj`,`He is tall, she is short.`,`Lui è alto, lei è bassa.`,`gli la`,`Contrast.`,`Pronouns for contrast: lui … lei.`),
Tr(`pp-subj`,`We live in Milan.`,`{Abitiamo|Viviamo|Noi abitiamo|Noi viviamo} a Milano.`,`noi (can be left out).`,`Abitiamo a Milano.`),

Ch(`pp-lei`,`Choose the formal form`,`Buongiorno, signor Rossi, come ___?`,`sta|stai|state|stia`,`Good morning, Mr Rossi, how are you?`,`Lei = 3rd person.`,`Lei takes the 3rd person: Come sta?`),
Ch(`pp-lei`,`Choose the formal form`,`Signora, ___ è italiana?`,`Lei|Tu|Voi|Ella`,`Madam, are you Italian?`,`Formal you.`,`Formal you = Lei (capital L in writing).`),
Ch(`pp-lei`,`Choose the formal form`,`___ ringrazio, dottore.`,`La|Ti|Lo|Le`,`Thank you, doctor.`,`Direct object, formal.`,`Formal object pronoun: La (for men and women).`),
Fi(`pp-lei`,`Fill in "avere" (Lei)`,`Scusi, ___ un momento?`,`ha`,`Excuse me, do you have a moment?`,`3rd person.`,`Lei ha.`),
Fi(`pp-lei`,`Fill in "chiamarsi" (Lei)`,`Come si ___?`,`chiama`,`What's your name? (formal)`,`3rd person.`,`Come si chiama?`),
Fi(`pp-lei`,`Fill in the formal pronoun (to you)`,`___ posso offrire un caffè?`,`Le`,`May I offer you a coffee?`,`Indirect, formal.`,`to you (formal) = Le.`),
Fi(`pp-lei`,`Fill in "essere" (Lei)`,`Lei ___ molto gentile.`,`è`,`You are very kind.`,`3rd person.`,`Lei è.`),
Fi(`pp-lei`,`Fill in "volere" (Lei)`,`Che cosa ___ ordinare?`,`{vuole|vorrebbe}`,`What would you like to order?`,`3rd person.`,`Lei vuole.`),
Ti(`pp-lei`,`Where do you live, sir?`,`Dove abita, signore?`,`abiti tu`,`3rd person.`,`Formal: abita.`),
Tr(`pp-lei`,`Can you help me, madam?`,`{Può|Potrebbe} aiutarmi, signora?`,`Lei.`,`Può aiutarmi, signora?`),

Fi(`pp-dir`,`Fill in the direct object pronoun`,`Il caffè? ___ prendo amaro.`,`Lo`,`Coffee? I take it without sugar.`,`il caffè.`,`it (masculine) = lo.`),
Fi(`pp-dir`,`Fill in the direct object pronoun`,`La pizza? ___ mangio sempre.`,`La`,`Pizza? I always eat it.`,`la pizza.`,`it (feminine) = la.`),
Fi(`pp-dir`,`Fill in the direct object pronoun`,`I libri? ___ compro online.`,`Li`,`Books? I buy them online.`,`Masculine plural.`,`them (masculine) = li.`),
Fi(`pp-dir`,`Fill in the direct object pronoun`,`Le chiavi? Non ___ trovo.`,`le`,`The keys? I can't find them.`,`Feminine plural.`,`them (feminine) = le.`),
Fi(`pp-dir`,`Fill in the direct object pronoun`,`Mi senti? Sì, ___ sento.`,`ti`,`Can you hear me? Yes, I can hear you.`,`you`,`you = ti.`),
Ch(`pp-dir`,`Choose the pronoun`,`Conosci Marco? Sì, ___ conosco.`,`lo|gli|la|li`,`Do you know Marco? Yes, I know him.`,`him, direct.`,`conoscere qualcuno: direct object lo.`),
Ch(`pp-dir`,`Choose the pronoun`,`Vedi Anna stasera? Sì, ___ vedo.`,`la|le|lo|gli`,`Are you seeing Anna tonight? Yes, I am.`,`her, direct.`,`her (direct) = la.`),
Ch(`pp-dir`,`Choose the pronoun`,`Ragazzi, ___ aspetto qui.`,`vi|ci|li|ti`,`Guys, I'll wait for you here.`,`you plural.`,`you (plural) = vi.`),
Ti(`pp-dir`,`I don't know her.`,`Non la conosco.`,`le lo`,`Before the verb.`,`Non la conosco: non + pronoun + verb.`),
Tr(`pp-dir`,`The film? I saw it.`,`Il film? L'ho visto.`,`lo → l'.`,`lo + ho → l'ho visto.`),

Fi(`pp-ind`,`Fill in the indirect object pronoun`,`Marco? ___ telefono stasera.`,`Gli`,`Marco? I'll phone him tonight.`,`to him.`,`telefonare a qualcuno: gli = to him.`),
Fi(`pp-ind`,`Fill in the indirect object pronoun`,`Anna? ___ scrivo una mail.`,`Le`,`Anna? I'll write her an email.`,`to her.`,`to her = le.`),
Fi(`pp-ind`,`Fill in the indirect object pronoun`,`I miei genitori? ___ porto un regalo.`,`Gli`,`My parents? I'm bringing them a present.`,`to them.`,`to them = gli (or a loro after the verb).`),
Fi(`pp-ind`,`Fill in the indirect object pronoun`,`___ dai una mano?`,`Mi`,`Will you give me a hand?`,`to me.`,`to me = mi.`),
Fi(`pp-ind`,`Fill in the indirect object pronoun`,`Ragazzi, ___ spiego tutto domani.`,`vi`,`Guys, I'll explain everything to you tomorrow.`,`to you (plural).`,`to you (plural) = vi.`),
Ch(`pp-ind`,`Choose the pronoun`,`Hai parlato con Luca? Sì, ___ ho parlato.`,`gli|lo|la|li`,`Did you talk to Luca? Yes, I did.`,`to him.`,`parlare a qualcuno: gli ho parlato.`),
Ch(`pp-ind`,`Choose the pronoun`,`Chiedi a tua madre? Sì, ___ chiedo.`,`le|la|gli|lei`,`Are you asking your mother? Yes, I'm asking her.`,`chiedere a.`,`chiedere a = indirect: le chiedo.`),
Ch(`pp-ind`,`Choose the pronoun`,`Signora, ___ porto il menù.`,`Le|La|Ti|Lei`,`Madam, I'll bring you the menu.`,`to you, formal.`,`Formal indirect = Le.`),
Ti(`pp-ind`,`I'll send you a message.`,`Ti mando un messaggio.`,`te gli`,`to you.`,`Ti mando = I send to you.`),
Tr(`pp-ind`,`I gave him the book.`,`Gli ho dato il libro.`,`to him.`,`Gli ho dato il libro (no agreement with gli).`),

Ch(`pp-strong`,`Choose the pronoun`,`Vieni con ___?`,`me|mi|io|mio`,`Are you coming with me?`,`After a preposition.`,`After prepositions: me, te, lui, lei …`),
Ch(`pp-strong`,`Choose the pronoun`,`Questo regalo è per ___.`,`te|ti|tu|tuo`,`This present is for you.`,`After per.`,`per te.`),
Ch(`pp-strong`,`Choose the pronoun`,`Abito vicino a ___.`,`loro|gli|li|le`,`I live near them.`,`After a.`,`a loro.`),
Fi(`pp-strong`,`Fill in the stressed pronoun`,`Esci senza di ___?`,`me`,`Are you going out without me?`,`me`,`senza di me.`),
Fi(`pp-strong`,`Fill in the stressed pronoun`,`Parliamo di ___, Anna.`,`te`,`We're talking about you, Anna.`,`you`,`di te.`),
Fi(`pp-strong`,`Fill in the stressed pronoun`,`Non chiamo Marco, chiamo ___!`,`te`,`I'm not calling Marco, I'm calling you!`,`Emphasis.`,`For contrast the stressed form follows the verb: chiamo te.`),
Fi(`pp-strong`,`Fill in the stressed pronoun`,`Secondo ___, ha ragione lui.`,`me`,`In my opinion, he's right.`,`me`,`secondo me = in my opinion.`),
Fi(`pp-strong`,`Fill in the stressed pronoun (her)`,`Vado al cinema con ___.`,`lei`,`I'm going to the cinema with her.`,`her`,`con lei.`),
Ti(`pp-strong`,`Do it for me!`,`Fallo per me!`,`mi io`,`After per.`,`per me.`),
Tr(`pp-strong`,`Come with us!`,`{Vieni|Venite|Venga} con noi!`,`After con.`,`con noi.`),

Ch(`pp-inf`,`Choose the right form`,`Voglio ___.`,`vederlo|lo vedere|vedere lo|vederelo`,`I want to see him.`,`Joined to the infinitive.`,`The pronoun joins the infinitive (dropping its -e): vederlo.`),
Ch(`pp-inf`,`Choose the right form`,`___ chiamare più tardi.`,`Ti posso|Posso ti|Ti posso ti|Posso a te`,`I can call you later.`,`Before the modal, or joined.`,`With modals: ti posso chiamare or posso chiamarti.`),
Ch(`pp-inf`,`Choose the right form`,`È difficile ___.`,`capirla|la capire|capire la|capirela`,`It's hard to understand her.`,`Joined.`,`capire + la → capirla.`),
Fi(`pp-inf`,`Fill in "aiutare" + "ti"`,`Posso ___?`,`aiutarti`,`Can I help you?`,`Joined.`,`aiutare + ti → aiutarti.`),
Fi(`pp-inf`,`Fill in "invitare" + "le" (them, the girls)`,`Devo ___ alla festa.`,`invitarle`,`I have to invite them to the party.`,`Joined.`,`invitare + le → invitarle.`),
Fi(`pp-inf`,`Fill in "comprare" + "lo"`,`Vado a ___.`,`comprarlo`,`I'm going to buy it.`,`Joined.`,`comprarlo.`),
Fi(`pp-inf`,`Fill in "dire" + "gli"`,`Devo ___ la verità.`,`dirgli`,`I have to tell him the truth.`,`dire → dir-.`,`dire + gli → dirgli.`),
Fi(`pp-inf`,`Fill in the pronoun before the modal (him)`,`Non ___ voglio vedere.`,`lo`,`I don't want to see him.`,`Before the modal.`,`Non lo voglio vedere = Non voglio vederlo.`),
Ti(`pp-inf`,`I want to buy it.`,`Voglio comprarlo.`,`lo comprare`,`Joined.`,`comprare + lo → comprarlo.`,`Lo voglio comprare.`),
Tr(`pp-inf`,`I can't find it.`,`{Non riesco a trovarlo|Non lo trovo|Non riesco a trovarla|Non la trovo|Non posso trovarlo|Non lo posso trovare}.`,`Joined or before.`,`Non riesco a trovarlo / Non lo trovo.`),

Ch(`pp-combined`,`Choose the right form`,`Il libro? ___ do domani.`,`Te lo|Ti lo|Lo ti|Te ne`,`The book? I'll give it to you tomorrow.`,`ti + lo.`,`ti + lo → te lo.`),
Ch(`pp-combined`,`Choose the right form`,`La macchina? ___ presto io, Marco.`,`Te la|Ti la|La ti|Te le`,`The car? I'll lend it to you, Marco.`,`ti + la.`,`ti + la → te la.`),
Ch(`pp-combined`,`Choose the right form`,`Il regalo? ___ do domani (a lui).`,`Glielo|Gli lo|Lo gli|Gliela`,`The present? I'll give it to him tomorrow.`,`gli + lo.`,`gli + lo → glielo (one word).`),
Ch(`pp-combined`,`Choose the right form`,`Le foto? ___ mando stasera (a te).`,`Te le|Ti le|Le ti|Te li`,`The photos? I'll send them to you tonight.`,`ti + le.`,`ti + le → te le.`),
Fi(`pp-combined`,`Fill in "mi" + "lo"`,`Il numero? ___ dai?`,`Me lo`,`The number? Will you give it to me?`,`mi + lo.`,`mi + lo → me lo.`),
Fi(`pp-combined`,`Fill in "gli / le" + "la"`,`La lettera? ___ scrivo io (a lei).`,`Gliela`,`The letter? I'll write it to her.`,`le + la.`,`le / gli + la → gliela.`),
Fi(`pp-combined`,`Fill in "ci" + "li"`,`I biglietti? ___ porta Paolo.`,`Ce li`,`The tickets? Paolo is bringing them to us.`,`ci + li.`,`ci + li → ce li.`),
Fi(`pp-combined`,`Fill in "vi" + "lo"`,`Il segreto? ___ dico dopo.`,`Ve lo`,`The secret? I'll tell you later.`,`vi + lo.`,`vi + lo → ve lo.`),
Ti(`pp-combined`,`I'll explain it to you.`,`Te lo spiego.`,`ti gli`,`ti + lo.`,`te lo spiego.`),
Tr(`pp-combined`,`I gave it to him.`,`{Gliel'ho dato|Gliel'ho data|Gliel'ho dati|Gliel'ho date|Gliela ho data|Glielo ho dato}.`,`gli + lo, passato prossimo.`,`Gliel'ho dato (glielo + ho).`),

Ch(`poss-art`,`Choose the right form`,`Dov'è ___ libro?`,`il mio|mio|la mia|i miei`,`Where's my book?`,`Article + possessive.`,`Possessives take the article: il mio libro.`),
Ch(`poss-art`,`Choose the right form`,`Sono ___ chiavi.`,`le mie|mie|i miei|la mia`,`They are my keys.`,`Feminine plural.`,`le mie chiavi.`),
Ch(`poss-art`,`Choose the right form`,`Ho visto ___ amici.`,`i tuoi|tuoi|le tue|il tuo`,`I saw your friends.`,`Masculine plural.`,`i tuoi amici.`),
Ch(`poss-art`,`Choose the right form`,`È ___ casa (di loro).`,`la loro|loro|la sua|le loro`,`It's their house.`,`loro never changes.`,`loro doesn't change but takes the article: la loro casa.`),
Fi(`poss-art`,`Fill in "my" with the article`,`___ macchina è rossa.`,`La mia`,`My car is red.`,`Feminine.`,`la mia macchina.`),
Fi(`poss-art`,`Fill in "his" with the article`,`Marco ha perso ___ telefono.`,`il suo`,`Marco lost his phone.`,`suo agrees with the thing.`,`il suo telefono (suo = his / her, agrees with telefono).`),
Fi(`poss-art`,`Fill in "her" with the article`,`Anna ama ___ lavoro.`,`il suo`,`Anna loves her job.`,`Agrees with lavoro.`,`il suo lavoro: masculine because lavoro is.`),
Fi(`poss-art`,`Fill in "our" with the article`,`___ amici arrivano domani.`,`I nostri`,`Our friends arrive tomorrow.`,`Masculine plural.`,`i nostri amici.`),
Ti(`poss-art`,`Your bag is on the chair.`,`La tua borsa è sulla sedia.`,`tuo il`,`Feminine.`,`la tua borsa.`),
Tr(`poss-art`,`Where are my shoes?`,`Dove sono le mie scarpe?`,`Feminine plural.`,`le mie scarpe.`),

Ch(`poss-family`,`Choose the right form`,`___ madre è insegnante.`,`Mia|La mia|Mio|Le mie`,`My mother is a teacher.`,`A family noun, singular.`,`No article with a singular family noun: mia madre.`),
Ch(`poss-family`,`Choose the right form`,`___ sorelle abitano a Bari.`,`Le mie|Mie|Mia|La mia`,`My sisters live in Bari.`,`Plural.`,`In the plural the article comes back: le mie sorelle.`),
Ch(`poss-family`,`Choose the right form`,`___ padre è simpatico.`,`Il loro|Loro|Suo loro|I loro`,`Their father is nice.`,`loro always takes the article.`,`loro always has the article: il loro padre.`),
Ch(`poss-family`,`Choose the right form`,`___ mamma cucina benissimo.`,`La mia|Mia|Mio|Il mio`,`My mum cooks really well.`,`mamma is a pet name.`,`Pet names (mamma, papà) usually take the article: la mia mamma.`),
Fi(`poss-family`,`Fill in "my"`,`___ fratello si chiama Luca.`,`Mio`,`My brother is called Luca.`,`Singular family noun.`,`mio fratello, no article.`),
Fi(`poss-family`,`Fill in "your" (tu)`,`Come sta ___ moglie?`,`tua`,`How is your wife?`,`No article.`,`tua moglie.`),
Fi(`poss-family`,`Fill in "his"`,`Marco vive con ___ nonna.`,`sua`,`Marco lives with his grandmother.`,`No article.`,`sua nonna.`),
Fi(`poss-family`,`Fill in "my" with or without the article`,`___ cugini vengono a cena.`,`I miei`,`My cousins are coming to dinner.`,`Plural.`,`Plural: i miei cugini.`),
Ti(`poss-family`,`Her father is a doctor.`,`Suo padre è medico.`,`il sua`,`No article.`,`suo padre.`),
Tr(`poss-family`,`My sister lives in London.`,`Mia sorella {abita|vive} a Londra.`,`No article.`,`mia sorella.`),

Ch(`poss-pron`,`Choose the right form`,`Di chi è questa penna? È ___.`,`mia|mie|mio|il mio`,`Whose pen is this? It's mine.`,`After essere.`,`After essere, mine = mio / mia (often without the article).`),
Ch(`poss-pron`,`Choose the right form`,`La mia macchina è blu, ___ è rossa.`,`la tua|tua|il tuo|tuo`,`My car is blue, yours is red.`,`Standing for a noun.`,`Standing for a noun: la tua.`),
Ch(`poss-pron`,`Choose the right form`,`Stasera vieni a casa ___?`,`mia|la mia|mio|di me`,`Are you coming to my place tonight?`,`A set phrase.`,`a casa mia = at my place.`),
Fi(`poss-pron`,`Fill in "a friend of mine"`,`Ho incontrato un ___ amico.`,`mio`,`I met a friend of mine.`,`un + possessive.`,`un mio amico = a friend of mine.`),
Fi(`poss-pron`,`Fill in "yours" (tu)`,`Il mio telefono è vecchio, ___ è nuovo.`,`il tuo`,`My phone is old, yours is new.`,`With article.`,`il tuo.`),
Fi(`poss-pron`,`Fill in "theirs"`,`La nostra casa è piccola, ___ è grande.`,`la loro`,`Our house is small, theirs is big.`,`loro + article.`,`la loro.`),
Fi(`poss-pron`,`Fill in "ours"`,`Questi bagagli sono ___.`,`nostri`,`These bags are ours.`,`Masculine plural.`,`sono nostri.`),
Fi(`poss-pron`,`Fill in "yours" (voi)`,`Ragazzi, queste borse sono ___?`,`vostre`,`Guys, are these bags yours?`,`Feminine plural.`,`vostre.`),
Ti(`poss-pron`,`This book is mine.`,`Questo libro è mio.`,`mia il`,`After essere.`,`è mio.`),
Tr(`poss-pron`,`Is this your coat?`,`{È tuo questo cappotto|Questo cappotto è tuo|È il tuo cappotto|Questo è il tuo cappotto|È suo questo cappotto|Questo è il suo cappotto|È vostro questo cappotto}?`,`cappotto: masculine.`,`È tuo questo cappotto?`),

Ch(`dem-questo`,`Choose the right form`,`___ borsa è nuova.`,`Questa|Questo|Queste|Questi`,`This bag is new.`,`Feminine.`,`questa borsa.`),
Ch(`dem-questo`,`Choose the right form`,`___ libri sono interessanti.`,`Questi|Queste|Questo|Quest'`,`These books are interesting.`,`Masculine plural.`,`questi libri.`),
Ch(`dem-questo`,`Choose the right form`,`___ anno vado in Sicilia.`,`Quest'|Questo|Questa|Questi`,`This year I'm going to Sicily.`,`Before a vowel.`,`Before a vowel questo / questa often become quest': quest'anno.`),
Fi(`dem-questo`,`Fill in "these"`,`___ scarpe sono comode.`,`Queste`,`These shoes are comfortable.`,`Feminine plural.`,`queste scarpe.`),
Fi(`dem-questo`,`Fill in "this"`,`___ è mio fratello.`,`Questo`,`This is my brother.`,`Introducing a man.`,`Questo è = This is (a man).`),
Fi(`dem-questo`,`Fill in "this"`,`___ è mia moglie.`,`Questa`,`This is my wife.`,`Introducing a woman.`,`Questa è (a woman).`),
Fi(`dem-questo`,`Fill in "this"`,`Mi piace ___ ristorante.`,`questo`,`I like this restaurant.`,`Masculine.`,`questo ristorante.`),
Fi(`dem-questo`,`Fill in "this"`,`___ sera usciamo.`,`Questa`,`This evening we're going out.`,`sera is feminine.`,`questa sera (also stasera).`),
Ti(`dem-questo`,`These apples are very good.`,`Queste mele sono buonissime.`,`questi questo`,`Feminine plural.`,`queste mele.`),
Tr(`dem-questo`,`This is my house.`,`Questa è la mia casa.`,`Feminine.`,`Questa è la mia casa.`),

Ch(`dem-quello`,`Choose the right form`,`___ libro è mio.`,`Quel|Quello|Quell'|Quella`,`That book is mine.`,`Like il.`,`quello changes like the article: il libro → quel libro.`),
Ch(`dem-quello`,`Choose the right form`,`Ti piace ___ zaino?`,`quello|quel|quell'|quella`,`Do you like that rucksack?`,`Like lo.`,`lo zaino → quello zaino.`),
Ch(`dem-quello`,`Choose the right form`,`Guarda ___ albero!`,`quell'|quello|quel|quella`,`Look at that tree!`,`Like l'.`,`l'albero → quell'albero.`),
Ch(`dem-quello`,`Choose the right form`,`___ ragazzi sono simpatici.`,`Quei|Quegli|Quelli|Quel`,`Those boys are nice.`,`Like i.`,`i ragazzi → quei ragazzi.`),
Fi(`dem-quello`,`Fill in "those"`,`Chi sono ___ studenti?`,`quegli`,`Who are those students?`,`Like gli.`,`gli studenti → quegli studenti.`),
Fi(`dem-quello`,`Fill in "that"`,`___ casa è di mio zio.`,`Quella`,`That house is my uncle's.`,`Feminine.`,`quella casa.`),
Fi(`dem-quello`,`Fill in "those"`,`___ scarpe sono care.`,`Quelle`,`Those shoes are expensive.`,`Feminine plural.`,`quelle scarpe.`),
Fi(`dem-quello`,`Fill in "that one"`,`Non questo, ___!`,`quello`,`Not this one, that one!`,`On its own.`,`On its own (no noun): quello, quella, quelli, quelle.`),
Ti(`dem-quello`,`Who is that man?`,`Chi è quell'uomo?`,`quello quel`,`Like l'.`,`quell'uomo.`),
Tr(`dem-quello`,`I like those flowers.`,`Mi piacciono quei fiori.`,`Like i.`,`i fiori → quei fiori.`),
// — Questions, negation, ci and ne, relatives —
Ch(`qw-basic`,`Choose the question word`,`___ abiti?`,`Dove|Quando|Chi|Quale`,`Where do you live?`,`A place.`,`dove = where.`),
Ch(`qw-basic`,`Choose the question word`,`___ è quel ragazzo?`,`Chi|Che|Dove|Quanto`,`Who is that boy?`,`A person.`,`chi = who.`),
Ch(`qw-basic`,`Choose the question word`,`___ costa il biglietto?`,`Quanto|Quanti|Come|Quale`,`How much is the ticket?`,`A price.`,`quanto costa = how much does it cost.`),
Ch(`qw-basic`,`Choose the question word`,`___ è il tuo numero?`,`Qual|Quale|Che|Cosa`,`What is your number?`,`Before è.`,`qual è (no apostrophe!) = what / which is.`),
Fi(`qw-basic`,`Fill in the question word`,`___ ti chiami?`,`Come`,`What's your name?`,`How …?`,`Come ti chiami? = How do you call yourself?`),
Fi(`qw-basic`,`Fill in the question word`,`___ non vieni?`,`Perché`,`Why aren't you coming?`,`Why`,`perché = why (and because).`),
Fi(`qw-basic`,`Fill in the question word`,`___ fratelli hai?`,`Quanti`,`How many brothers do you have?`,`Masculine plural.`,`quanti agrees with fratelli.`),
Fi(`qw-basic`,`Fill in the question word`,`___ parti per Roma?`,`Quando`,`When are you leaving for Rome?`,`Time.`,`quando = when.`),
Fi(`qw-basic`,`Fill in the question word`,`___ fai stasera?`,`{Che cosa|Cosa|Che}`,`What are you doing tonight?`,`What`,`che cosa / cosa / che = what.`),
Tr(`qw-basic`,`How many sisters do you have?`,`Quante sorelle {hai|ha|avete}?`,`Feminine plural.`,`quante agrees with sorelle.`),

Ch(`qw-prep`,`Choose the right form`,`___ sei?`,`Di dove|Dove|Da dove di|Dove di`,`Where are you from?`,`From = di.`,`Di dove sei? = Where are you from?`),
Ch(`qw-prep`,`Choose the right form`,`___ vai in vacanza?`,`Con chi|Chi con|Con che|Di chi`,`Who are you going on holiday with?`,`The preposition comes first.`,`The preposition goes before the question word: con chi.`),
Ch(`qw-prep`,`Choose the right form`,`___ è questa borsa?`,`Di chi|Chi|A chi di|Che`,`Whose bag is this?`,`Whose.`,`Di chi è? = Whose is it?`),
Ch(`qw-prep`,`Choose the right form`,`___ comincia il film?`,`A che ora|Che ora|In che ora|Alle che`,`What time does the film start?`,`At what time.`,`A che ora …? = At what time …?`),
Fi(`qw-prep`,`Fill in the preposition`,`___ quanto tempo studi italiano?`,`Da`,`How long have you been studying Italian?`,`Since when.`,`Da quanto tempo + present.`),
Fi(`qw-prep`,`Fill in the preposition`,`___ chi parli?`,`{Con|Di|A}`,`Who are you talking to / about?`,`parlare con / di / a.`,`The preposition comes first: con chi, di chi, a chi.`),
Fi(`qw-prep`,`Fill in the preposition`,`___ cosa pensi?`,`A`,`What are you thinking about?`,`pensare a.`,`pensare a qualcosa → a cosa pensi?`),
Fi(`qw-prep`,`Fill in the preposition`,`___ che cosa hai bisogno?`,`Di`,`What do you need?`,`avere bisogno di.`,`avere bisogno di → di che cosa hai bisogno?`),
Fi(`qw-prep`,`Fill in the preposition`,`___ chi è il regalo?`,`Per`,`Who is the present for?`,`for`,`per chi = for whom.`),
Tr(`qw-prep`,`Where are you from?`,`{Di dove sei|Di dov'è|Di dove è|Di dove siete|Da dove vieni|Da dove viene|Da dove venite}?`,`di dove.`,`Di dove sei?`),

Ch(`neg-non`,`Choose the right form`,`___ mi piace il pesce.`,`Non|No|Nè|Ne`,`I don't like fish.`,`Before the pronoun.`,`non goes before the verb and its pronouns: non mi piace.`),
Ch(`neg-non`,`Choose the right sentence`,`I don't know.`,`Non lo so.|Lo non so.|Non so lo.|No lo so.`,`I don't know.`,`non + pronoun + verb.`,`Non lo so.`),
Ch(`neg-non`,`Choose the right form`,`Hai fame? ___, grazie.`,`No|Non|Né|Nessuno`,`Are you hungry? No, thanks.`,`The answer word.`,`no = the answer; non = before a verb.`),
Fi(`neg-non`,`Fill in the missing word`,`Marco ___ lavora il sabato.`,`non`,`Marco doesn't work on Saturdays.`,`not`,`non before the verb.`),
Fi(`neg-non`,`Fill in the missing word`,`___ ti preoccupare!`,`Non`,`Don't worry!`,`not`,`Non ti preoccupare!`),
Fi(`neg-non`,`Fill in the missing word`,`Io ___ sono italiano, sono tedesco.`,`non`,`I'm not Italian, I'm German.`,`not`,`non sono.`),
Fi(`neg-non`,`Fill in the missing word`,`Perché ___ mi hai chiamato?`,`non`,`Why didn't you call me?`,`Before mi.`,`non before the pronoun and the auxiliary: non mi hai chiamato.`),
Fi(`neg-non`,`Fill in the missing word`,`Non ___ capisco.`,`ti`,`I don't understand you.`,`you, after non.`,`Non ti capisco: non + pronoun + verb.`),
Ti(`neg-non`,`I don't like it.`,`Non mi piace.`,`no piaccio`,`non + mi.`,`Non mi piace.`),
Tr(`neg-non`,`We don't have a car.`,`{Non abbiamo|Noi non abbiamo} {la macchina|una macchina|l'auto|un'auto}.`,`non before the verb.`,`Non abbiamo la macchina.`),

Ch(`neg-words`,`Choose the right form`,`Non vedo ___.`,`nessuno|qualcuno|niente nessuno|non nessuno`,`I can't see anyone.`,`Double negation.`,`Italian keeps non: non vedo nessuno.`),
Ch(`neg-words`,`Choose the right form`,`Non ho ___ fame.`,`più|mai più|nessuna|niente`,`I'm not hungry any more.`,`any more.`,`non … più = not any more.`),
Ch(`neg-words`,`Choose the right form`,`Non c'è ___ problema.`,`nessun|nessuno|nessuna|niente`,`There's no problem.`,`Like un.`,`nessuno changes like un: nessun problema.`),
Ch(`neg-words`,`Choose the right form`,`___ è venuto.`,`Nessuno|Non nessuno|Niente|Nessun`,`Nobody came.`,`At the start.`,`At the start of the sentence, no non: Nessuno è venuto.`),
Fi(`neg-words`,`Fill in "never"`,`Non sono ___ stato a Venezia.`,`mai`,`I've never been to Venice.`,`never`,`non … mai.`),
Fi(`neg-words`,`Fill in "nothing"`,`Non ho fatto ___.`,`{niente|nulla}`,`I didn't do anything.`,`nothing`,`non … niente / nulla.`),
Fi(`neg-words`,`Fill in "no" (not any)`,`Non ho ___ idea.`,`nessuna`,`I have no idea.`,`Feminine.`,`nessuna idea.`),
Fi(`neg-words`,`Fill in the missing word`,`Non bevo né vino ___ birra.`,`né`,`I drink neither wine nor beer.`,`neither … nor.`,`né … né, with an accent.`),
Ti(`neg-words`,`I never eat meat.`,`Non mangio mai carne.`,`niente nessuno la`,`non … mai.`,`Non mangio mai carne.`,`Non mangio mai la carne.`),
Tr(`neg-words`,`There's nobody at home.`,`Non c'è nessuno a casa.`,`Double negation.`,`Non c'è nessuno.`),

Ch(`ci-ce`,`Choose the right form`,`___ un problema.`,`C'è|Ci sono|È|Ce`,`There's a problem.`,`Singular.`,`c'è + singular.`),
Ch(`ci-ce`,`Choose the right form`,`___ due bar in piazza.`,`Ci sono|C'è|Sono|Ci è`,`There are two bars in the square.`,`Plural.`,`ci sono + plural.`),
Ch(`ci-ce`,`Choose the right form`,`Che cosa ___ in frigo?`,`c'è|ci sono|è|ce`,`What is there in the fridge?`,`Che cosa = singular.`,`Che cosa c'è?`),
Fi(`ci-ce`,`Fill in "there is / there are"`,`In questa città ___ molti musei.`,`ci sono`,`There are many museums in this city.`,`Plural.`,`ci sono + plural.`),
Fi(`ci-ce`,`Fill in "there is / there are"`,`Scusi, ___ una farmacia qui vicino?`,`c'è`,`Excuse me, is there a chemist's near here?`,`Singular.`,`c'è + singular.`),
Fi(`ci-ce`,`Fill in "there is / there are"`,`Non ___ tempo.`,`c'è`,`There's no time.`,`Singular.`,`non c'è.`),
Fi(`ci-ce`,`Fill in "there is / there are"`,`Quante persone ___?`,`ci sono`,`How many people are there?`,`Plural.`,`ci sono.`),
Fi(`ci-ce`,`Fill in "there was" (imperfetto)`,`___ molta gente alla festa.`,`C'era`,`There were a lot of people at the party.`,`gente is singular.`,`c'era: gente is grammatically singular.`),
Ti(`ci-ce`,`Is there a bus to the centre?`,`C'è un autobus per il centro?`,`ci sono`,`Singular.`,`C'è un autobus …?`),
Tr(`ci-ce`,`There are three bedrooms.`,`Ci sono tre camere da letto.`,`Plural.`,`Ci sono tre camere (da letto).`),

Ch(`ci-place`,`Choose the right form`,`Vai a Roma? Sì, ___ vado domani.`,`ci|ne|lo|là`,`Are you going to Rome? Yes, I'm going tomorrow.`,`there = ci.`,`ci = there (a place already named).`),
Ch(`ci-place`,`Choose the right form`,`Sei mai stato in Sicilia? Sì, ___ sono stato.`,`ci|ne|vi lo|lì`,`Have you ever been to Sicily? Yes, I have.`,`there.`,`ci sono stato.`),
Ch(`ci-place`,`Choose the right form`,`Abiti a Milano? Sì, ___ abito da anni.`,`ci|ne|lo|la`,`Do you live in Milan? Yes, I've lived there for years.`,`there.`,`ci abito.`),
Fi(`ci-place`,`Fill in "ci"`,`Al cinema? ___ andiamo stasera.`,`Ci`,`The cinema? We're going tonight.`,`there.`,`Ci andiamo.`),
Fi(`ci-place`,`Fill in "ci"`,`In ufficio? Non ___ torno oggi.`,`ci`,`The office? I'm not going back today.`,`there, after non.`,`Non ci torno.`),
Fi(`ci-place`,`Fill in "ci" + the verb "andare" (passato prossimo)`,`A Parigi? ___ l'anno scorso.`,`{Ci sono andato|Ci sono andata}`,`Paris? I went there last year.`,`essere.`,`Ci sono andato / andata.`),
Fi(`ci-place`,`Fill in "ci"`,`Il ristorante è buono, ___ mangio spesso.`,`ci`,`The restaurant is good, I often eat there.`,`there.`,`ci mangio.`),
Fi(`ci-place`,`Fill in "ci" with "volere" + "andare"`,`In montagna? Voglio ___ in agosto.`,`andarci`,`The mountains? I want to go there in August.`,`Joined to the infinitive.`,`andare + ci → andarci (or ci voglio andare).`),
Ti(`ci-place`,`We often go there.`,`Ci andiamo spesso.`,`ne là`,`there = ci.`,`Ci andiamo spesso.`),
Tr(`ci-place`,`Rome? I've never been there.`,`Roma? Non ci sono mai {stato|stata}.`,`ci + essere.`,`Non ci sono mai stato.`),

Ch(`ne-quant`,`Choose the right form`,`Quante mele vuoi? ___ voglio due.`,`Ne|Le|Ci|Li`,`How many apples do you want? I want two.`,`of them.`,`With a number or quantity: ne = of them.`),
Ch(`ne-quant`,`Choose the right form`,`Hai dei fratelli? Sì, ___ ho tre.`,`ne|li|ci|gli`,`Do you have brothers? Yes, I have three.`,`of them.`,`ne ho tre.`),
Ch(`ne-quant`,`Choose the right form`,`Vuoi del caffè? Sì, ne voglio ___.`,`un po'|lo|tutto lo|uno lo`,`Do you want some coffee? Yes, I want a little.`,`A quantity.`,`ne + a quantity: un po'.`),
Fi(`ne-quant`,`Fill in "ne"`,`Quanti anni hai? ___ ho trenta.`,`Ne`,`How old are you? I'm thirty.`,`of them.`,`Ne ho trenta.`),
Fi(`ne-quant`,`Fill in "ne"`,`Il vino? Non ___ bevo molto.`,`ne`,`Wine? I don't drink much (of it).`,`of it.`,`Non ne bevo molto.`),
Fi(`ne-quant`,`Fill in "ne"`,`Libri? ___ ho tantissimi.`,`Ne`,`Books? I have loads.`,`of them.`,`Ne ho tantissimi.`),
Fi(`ne-quant`,`Fill in "ne" + "fumare" (present)`,`Quante sigarette fumi? Non ___ nessuna.`,`ne fumo`,`How many cigarettes do you smoke? None.`,`ne + verb.`,`Non ne fumo nessuna.`),
Fi(`ne-quant`,`Fill in "ne"`,`Hai del pane? Sì, ___ ho un po'.`,`ne`,`Do you have any bread? Yes, I have a little.`,`of it.`,`ne + a quantity: ne ho un po'.`),
Ti(`ne-quant`,`I want two.`,`Ne voglio due.`,`li le`,`of them.`,`Ne voglio due.`),
Tr(`ne-quant`,`How many do you have?`,`Quanti ne {hai|ha|avete}?`,`ne.`,`Quanti ne hai?`),

Ch(`ci-ne-idioms`,`Choose the right form`,`Per arrivare a Roma ___ due ore.`,`ci vogliono|ci vuole|ne vogliono|vogliono`,`It takes two hours to get to Rome.`,`Plural time.`,`ci vuole + singular, ci vogliono + plural: it takes.`),
Ch(`ci-ne-idioms`,`Choose the right form`,`Quanto tempo ___ per venire al lavoro?`,`ci metti|ne metti|metti ci|ci vuoi`,`How long does it take you to get to work?`,`metterci.`,`metterci = (a person) to take time.`),
Ch(`ci-ne-idioms`,`Choose the right form`,`È tardi, ___ vado.`,`me ne|mi ne|ne me|ci`,`It's late, I'm off.`,`andarsene.`,`andarsene = to go away: me ne vado.`),
Fi(`ci-ne-idioms`,`Fill in the missing word`,`Non ___ posso più!`,`ne`,`I can't take it any more!`,`non poterne più.`,`Non ne posso più = I've had enough.`),
Fi(`ci-ne-idioms`,`Fill in the missing word`,`Non ti preoccupare, ___ penso io.`,`ci`,`Don't worry, I'll take care of it.`,`pensarci.`,`Ci penso io = I'll see to it.`),
Fi(`ci-ne-idioms`,`Fill in "ci vuole / ci vogliono"`,`Per questa torta ___ tre uova.`,`ci vogliono`,`You need three eggs for this cake.`,`Plural.`,`ci vogliono + plural.`),
Fi(`ci-ne-idioms`,`Fill in the missing word`,`Ne ___ domani, va bene?`,`parliamo`,`We'll talk about it tomorrow, OK?`,`parlare, noi.`,`Ne parliamo = we'll talk about it.`),
Fi(`ci-ne-idioms`,`Fill in "metterci" (present, io)`,`___ mezz'ora a piedi.`,`Ci metto`,`It takes me half an hour on foot.`,`io.`,`Ci metto mezz'ora.`),
Ti(`ci-ne-idioms`,`It takes a lot of patience.`,`Ci vuole molta pazienza.`,`vogliono ne`,`Singular.`,`Ci vuole + singular.`),
Tr(`ci-ne-idioms`,`What do you think of it?`,`Che {ne pensi|ne pensa|ne pensate}?`,`pensare di → ne.`,`Che ne pensi? = What do you think (of it)?`),

Ch(`rel-che`,`Choose the right word`,`Il libro ___ leggo è bello.`,`che|cui|chi|il quale che`,`The book I'm reading is good.`,`Object, no preposition.`,`che for subject and object.`),
Ch(`rel-che`,`Choose the right word`,`La ragazza ___ parla è mia sorella.`,`che|cui|chi|la cui`,`The girl who is talking is my sister.`,`Subject.`,`che = who / which / that.`),
Ch(`rel-che`,`Choose the right word`,`Ho visto il film ___ mi hai consigliato.`,`che|cui|chi|quale`,`I saw the film you recommended to me.`,`Object.`,`che, never left out in Italian.`),
Fi(`rel-che`,`Fill in the relative pronoun`,`Ecco il treno ___ va a Milano.`,`che`,`Here's the train that goes to Milan.`,`Subject.`,`che.`),
Fi(`rel-che`,`Fill in the relative pronoun`,`Le persone ___ ho conosciuto sono simpatiche.`,`che`,`The people I met are nice.`,`Can't be left out.`,`English can drop "that", Italian can't: che.`),
Fi(`rel-che`,`Fill in the relative pronoun`,`Il ragazzo ___ abita qui è francese.`,`che`,`The boy who lives here is French.`,`Subject.`,`che.`),
Fi(`rel-che`,`Fill in the relative pronoun`,`La pizza ___ abbiamo mangiato era ottima.`,`che`,`The pizza we ate was excellent.`,`Object.`,`che.`),
Fi(`rel-che`,`Fill in the relative pronoun`,`Conosci l'uomo ___ sta parlando?`,`che`,`Do you know the man who's talking?`,`Subject.`,`che.`),
Ti(`rel-che`,`The cake that you made is delicious.`,`La torta che hai fatto è buonissima.`,`cui chi`,`che.`,`che, never dropped.`),
Tr(`rel-che`,`The man who lives here is a doctor.`,`L'uomo che {abita|vive} qui è {medico|un medico|dottore|un dottore}.`,`Subject.`,`che.`),

Ch(`rel-cui`,`Choose the right form`,`La città ___ vivo è piccola.`,`in cui|che|cui in|dove che`,`The city I live in is small.`,`With a preposition.`,`After a preposition: cui (in cui, also dove).`),
Ch(`rel-cui`,`Choose the right form`,`L'amico ___ parlo si chiama Luca.`,`con cui|con che|che con|con chi`,`The friend I talk to is called Luca.`,`con + ?`,`con cui.`),
Ch(`rel-cui`,`Choose the right form`,`Il motivo ___ ti chiamo è semplice.`,`per cui|che|perché che|per che`,`The reason I'm calling you is simple.`,`for which.`,`il motivo per cui = the reason why.`),
Fi(`rel-cui`,`Fill in the relative pronoun`,`La ragazza di ___ ti ho parlato è qui.`,`cui`,`The girl I told you about is here.`,`After di.`,`di cui.`),
Fi(`rel-cui`,`Fill in the relative pronoun`,`Il paese da ___ vengo è in Toscana.`,`cui`,`The village I come from is in Tuscany.`,`After da.`,`da cui.`),
Fi(`rel-cui`,`Fill in the preposition`,`La persona ___ cui ho dato le chiavi è Marco.`,`a`,`The person I gave the keys to is Marco.`,`dare a.`,`a cui (also cui alone).`),
Fi(`rel-cui`,`Fill in the preposition`,`La casa ___ cui abito è vecchia.`,`in`,`The house I live in is old.`,`in.`,`in cui.`),
Fi(`rel-cui`,`Fill in the preposition`,`Il progetto ___ cui lavoro è difficile.`,`a`,`The project I'm working on is hard.`,`lavorare a.`,`lavorare a un progetto → a cui.`),
Ti(`rel-cui`,`This is the restaurant I told you about.`,`Questo è il ristorante di cui ti ho parlato.`,`che chi`,`di cui.`,`di cui ti ho parlato.`),
Tr(`rel-cui`,`The friends I went on holiday with are Italian.`,`Gli amici con cui sono {andato|andata} in vacanza sono italiani.`,`con cui.`,`con cui.`),

Ch(`rel-chi`,`Choose the right word`,`___ cerca trova.`,`Chi|Che|Cui|Quello`,`Whoever seeks, finds.`,`Whoever.`,`chi = he who / whoever (verb in the singular).`),
Ch(`rel-chi`,`Choose the right form`,`Non capisco ___ dici.`,`quello che|che|chi|cui`,`I don't understand what you're saying.`,`what = the thing that.`,`quello che (or ciò che) = what.`),
Ch(`rel-chi`,`Choose the right form`,`Fa ___ vuole.`,`ciò che|che|chi|cui`,`He does what he wants.`,`what.`,`ciò che = quello che = what.`),
Fi(`rel-chi`,`Fill in "whoever"`,`___ arriva tardi non entra.`,`Chi`,`Whoever arrives late doesn't get in.`,`Singular verb.`,`Chi + singular verb.`),
Fi(`rel-chi`,`Fill in "what" (the thing that)`,`Dimmi ___ pensi.`,`{quello che|ciò che|cosa|che cosa}`,`Tell me what you think.`,`the thing that.`,`quello che / ciò che (cosa also works here).`),
Fi(`rel-chi`,`Fill in "those who"`,`C'è ___ preferisce il mare.`,`chi`,`Some people prefer the seaside.`,`C'è chi = some people.`,`C'è chi … = There are those who …`),
Fi(`rel-chi`,`Fill in "what" (the thing that)`,`È proprio ___ volevo.`,`{quello che|ciò che}`,`It's just what I wanted.`,`the thing that.`,`quello che.`),
Fi(`rel-chi`,`Fill in "everything that"`,`Ho fatto tutto ___ potevo.`,`quello che`,`I did everything I could.`,`tutto + ?`,`tutto quello che = everything that.`),
Ti(`rel-chi`,`I don't know what to do.`,`Non so che cosa fare.`,`chi cui`,`Before an infinitive.`,`Non so che cosa fare.`,`Non so cosa fare.`),
Tr(`rel-chi`,`I believe what you say.`,`{Credo a|Credo} {quello che|ciò che} {dici|dice|dite}.`,`quello che.`,`Credo a quello che dici.`),

// — Linking words —
Ch(`prep-di-a`,`Choose the preposition`,`Sono ___ Roma.`,`di|da|a|in`,`I'm from Rome.`,`Origin with essere.`,`essere di + city = to be from.`),
Ch(`prep-di-a`,`Choose the preposition`,`Vado ___ Milano.`,`a|in|di|da`,`I'm going to Milan.`,`A city.`,`Cities take a: a Milano.`),
Ch(`prep-di-a`,`Choose the preposition`,`Stasera resto ___ casa.`,`a|in|alla|di`,`Tonight I'm staying at home.`,`A set phrase.`,`a casa (no article).`),
Ch(`prep-di-a`,`Choose the preposition`,`È la macchina ___ Marco.`,`di|a|da|del`,`It's Marco's car.`,`Possession.`,`di = of (Marco's car = la macchina di Marco).`),
Fi(`prep-di-a`,`Fill in the preposition`,`Abito ___ Firenze.`,`a`,`I live in Florence.`,`A city.`,`a + city.`),
Fi(`prep-di-a`,`Fill in the preposition`,`I bambini vanno ___ scuola.`,`a`,`The children go to school.`,`Set phrase.`,`a scuola.`),
Fi(`prep-di-a`,`Fill in the preposition`,`Un bicchiere ___ vino, per favore.`,`di`,`A glass of wine, please.`,`of.`,`di = of.`),
Fi(`prep-di-a`,`Fill in the preposition`,`Hai voglia ___ uscire?`,`di`,`Do you feel like going out?`,`avere voglia di.`,`avere voglia di + infinitive.`),
Ti(`prep-di-a`,`I'm going to bed.`,`Vado a letto.`,`in al`,`Set phrase.`,`a letto.`),
Tr(`prep-di-a`,`My brother lives in Turin.`,`Mio fratello {abita|vive} a Torino.`,`a + city.`,`a Torino.`),

Ch(`prep-in`,`Choose the preposition`,`Vado ___ Italia.`,`in|a|nel|di`,`I'm going to Italy.`,`A country.`,`Countries take in: in Italia.`),
Ch(`prep-in`,`Choose the preposition`,`Mia madre è ___ cucina.`,`in|a|nella la|di`,`My mother is in the kitchen.`,`A room.`,`Rooms: in cucina, in bagno, in camera.`),
Ch(`prep-in`,`Choose the preposition`,`Andiamo ___ treno.`,`in|a|di|per`,`We're going by train.`,`Transport.`,`Transport: in treno, in macchina, in aereo (but a piedi).`),
Fi(`prep-in`,`Fill in the preposition`,`Abitano ___ Toscana.`,`in`,`They live in Tuscany.`,`A region.`,`Regions take in.`),
Fi(`prep-in`,`Fill in the preposition`,`Vado al lavoro ___ bicicletta.`,`in`,`I go to work by bike.`,`Transport.`,`in bicicletta.`),
Fi(`prep-in`,`Fill in the preposition`,`Ci vediamo ___ piazza.`,`in`,`See you in the square.`,`Set phrase.`,`in piazza.`),
Fi(`prep-in`,`Fill in the preposition`,`D'estate andiamo ___ montagna.`,`in`,`In summer we go to the mountains.`,`Set phrase.`,`in montagna (but al mare).`),
Fi(`prep-in`,`Fill in the preposition`,`Lavoro ___ banca.`,`in`,`I work in a bank.`,`Set phrase.`,`in banca, in ufficio, in farmacia.`),
Ti(`prep-in`,`We are going to Spain by car.`,`Andiamo in Spagna in macchina.`,`a con`,`in twice.`,`in Spagna, in macchina.`,`Andiamo in macchina in Spagna.`),
Tr(`prep-in`,`I live in Germany.`,`{Abito|Vivo|Io abito|Io vivo} in Germania.`,`A country.`,`in Germania.`),

Ch(`prep-da`,`Choose the preposition`,`Vengo ___ Napoli.`,`da|di|a|in`,`I come from Naples.`,`venire + from.`,`venire da = to come from.`),
Ch(`prep-da`,`Choose the preposition`,`Vado ___ medico.`,`dal|al|da|nel`,`I'm going to the doctor's.`,`To a person's place.`,`da + person = at / to someone's place: dal medico.`),
Ch(`prep-da`,`Choose the preposition`,`Stasera ceniamo ___ Marco.`,`da|a|con da|di`,`Tonight we're having dinner at Marco's.`,`At someone's.`,`da Marco = at Marco's.`),
Fi(`prep-da`,`Fill in the preposition`,`Abito qui ___ un anno.`,`da`,`I've lived here for a year.`,`Since / for.`,`present + da.`),
Fi(`prep-da`,`Fill in the preposition`,`Hai qualcosa ___ bere?`,`da`,`Do you have something to drink?`,`Purpose.`,`qualcosa da + infinitive.`),
Fi(`prep-da`,`Fill in da + the article`,`Domani vado ___ parrucchiere.`,`dal`,`Tomorrow I'm going to the hairdresser's.`,`da + il.`,`dal parrucchiere.`),
Fi(`prep-da`,`Fill in the preposition`,`Il treno ___ Roma è in ritardo.`,`da`,`The train from Rome is late.`,`from.`,`da = from.`),
Fi(`prep-da`,`Fill in the preposition`,`___ bambino giocavo a calcio.`,`Da`,`As a child I played football.`,`As a …`,`da bambino = as a child.`),
Ti(`prep-da`,`I'm going to my grandmother's.`,`Vado da mia nonna.`,`a di`,`At someone's.`,`da mia nonna.`),
Tr(`prep-da`,`Where do you come from?`,`Da dove {vieni|viene|venite}?`,`da.`,`Da dove vieni?`),

Ch(`prep-time`,`Choose the right word`,`Sono arrivato due giorni ___.`,`fa|fra|per|da`,`I arrived two days ago.`,`ago.`,`fa = ago (after the time).`),
Ch(`prep-time`,`Choose the right word`,`Parto ___ una settimana.`,`fra|fa|da|per`,`I'm leaving in a week.`,`in (from now).`,`fra / tra = in (time from now).`),
Ch(`prep-time`,`Choose the right word`,`Ho lavorato lì ___ tre anni.`,`per|da|fa|fra`,`I worked there for three years.`,`A finished period.`,`A finished period: per (or nothing).`),
Fi(`prep-time`,`Fill in the missing word`,`L'ho visto un mese ___.`,`fa`,`I saw him a month ago.`,`ago.`,`un mese fa.`),
Fi(`prep-time`,`Fill in the missing word`,`Il film comincia ___ dieci minuti.`,`{fra|tra}`,`The film starts in ten minutes.`,`in.`,`fra / tra dieci minuti.`),
Fi(`prep-time`,`Fill in the missing word`,`Abbiamo aspettato ___ un'ora.`,`per`,`We waited for an hour.`,`for.`,`per un'ora.`),
Fi(`prep-time`,`Fill in the missing word`,`Ci vediamo ___ poco.`,`{fra|tra}`,`See you soon.`,`in a little.`,`fra poco = soon.`),
Fi(`prep-time`,`Fill in the missing word`,`Tanti anni ___ abitavo a Bari.`,`fa`,`Many years ago I lived in Bari.`,`ago.`,`tanti anni fa.`),
Ti(`prep-time`,`I'll call you in an hour.`,`Ti chiamo fra un'ora.`,`fa per`,`in.`,`fra un'ora.`,`Fra un'ora ti chiamo.`),
Tr(`prep-time`,`We met three years ago.`,`Ci siamo conosciuti tre anni fa.`,`ago.`,`tre anni fa.`),

Ch(`prep-verb`,`Choose the preposition`,`Comincio ___ capire.`,`a|di|da|per`,`I'm beginning to understand.`,`cominciare + ?`,`cominciare a + infinitive.`),
Ch(`prep-verb`,`Choose the preposition`,`Ho deciso ___ partire.`,`di|a|da|per`,`I've decided to leave.`,`decidere + ?`,`decidere di + infinitive.`),
Ch(`prep-verb`,`Choose the preposition`,`Provo ___ chiamarlo.`,`a|di|da|per`,`I'll try to call him.`,`provare + ?`,`provare a + infinitive.`),
Fi(`prep-verb`,`Fill in the preposition`,`Cerco ___ studiare ogni giorno.`,`di`,`I try to study every day.`,`cercare + ?`,`cercare di + infinitive.`),
Fi(`prep-verb`,`Fill in the preposition`,`Ho finito ___ lavorare.`,`di`,`I've finished working.`,`finire + ?`,`finire di + infinitive.`),
Fi(`prep-verb`,`Fill in the preposition`,`Continua ___ piovere.`,`a`,`It keeps raining.`,`continuare + ?`,`continuare a + infinitive.`),
Fi(`prep-verb`,`Fill in the preposition`,`Mi ha insegnato ___ nuotare.`,`a`,`He taught me to swim.`,`insegnare + ?`,`insegnare a + infinitive.`),
Fi(`prep-verb`,`Fill in the preposition`,`Ti ricordi ___ chiudere la porta?`,`di`,`Will you remember to lock the door?`,`ricordarsi + ?`,`ricordarsi di + infinitive.`),
Ti(`prep-verb`,`I forgot to buy bread.`,`Ho dimenticato di comprare il pane.`,`a da`,`dimenticare + di.`,`dimenticare di + infinitive.`),
Tr(`prep-verb`,`I'm learning to drive.`,`{Imparo|Sto imparando|Io imparo} a guidare.`,`imparare + a.`,`imparare a + infinitive.`),
];
// Built-in word items (item 24), 6 per theme. VM: an Italian sentence, choose the meaning; VI: English, choose the
// Italian; VW: write the Italian word; VG: a gap in a sentence. The first option or answer is the key.
const VM=(theme,[ro,en,info],prompt,options,explain,hint='')=>({type:'mc',theme,words:[{ro,en,info}],instruction:'Choose the meaning',prompt,en:'',ro:prompt,options,answers:[options[0]],hint,explain,de:''});
const VI=(theme,[ro,en,info],prompt,options,explain,hint='')=>({type:'mc',theme,words:[{ro,en,info}],instruction:'Choose the Italian',prompt,en:'',ro:options[0],options,answers:[options[0]],hint,explain,de:''});
const VW=(theme,[ro,en,info],prompt,answers,explain,hint='')=>({type:'word',theme,words:[{ro,en,info}],instruction:'Write it in Italian',prompt,en:'',ro:answers[0],answers,hint,explain,de:''});
const VG=(theme,[ro,en,info],prompt,answer,en2,hint,explain)=>({type:'gap',theme,words:[{ro,en,info}],instruction:'Fill in the word',prompt,en:en2,ro:prompt.replace('___',answer),answers:[answer],hint,explain,de:''});
const FALLBACK_VOCAB = [
 VM('family',['suocera','mother-in-law','suocera (f.), pl. suocere'],'Domenica pranziamo da mia suocera.',['my mother-in-law','my aunt','my grandmother','my sister-in-law'],'suocera = mother-in-law, zia = aunt, nonna = grandmother, cognata = sister-in-law.','Your partner\'s mother.'),
 VW('family',['nipote','nephew, niece; grandchild','nipote (m./f.), pl. nipoti'],'my nephew',['mio nipote'],'nipote is both nephew/niece and grandchild. No article with mio + one relative: mio nipote.','no article here'),
 VG('family',['fratello','brother','fratello (m.), pl. fratelli'],'Ho un ___ e due sorelle.','fratello','I have a brother and two sisters.','brother','fratello – fratelli, sorella – sorelle. i miei fratelli can mean brothers and sisters.'),
 VI('family',['sposato','married','sposato, sposata'],'She is married.',['È sposata.','È sposato.','È fidanzata.','È separata.'],'sposato agrees: Marco è sposato, Anna è sposata. fidanzata = engaged, girlfriend.','a woman'),
 VG('family',['genitori','parents','genitore (m.), pl. genitori'],'I miei ___ abitano a Bologna.','genitori','My parents live in Bologna.','mum and dad','genitori = parents. Careful: parenti = relatives.'),
 VM('family',['parenti','relatives','parente (m./f.), pl. parenti'],'A Natale vengono tutti i parenti.',['all the relatives','all the parents','all the neighbours','all the friends'],'parenti = relatives (a false friend); genitori = parents.','Not only mum and dad.'),

 VW('food',['conto','bill','conto (m.), pl. conti'],'the bill (in a restaurant)',['il conto','conto'],'"Il conto, per favore!" is how you ask for the bill.','starts with c'),
 VM('food',['pesche','peaches','pesca (f.), pl. pesche'],'Ho comprato un chilo di pesche.',['peaches','pears','plums','apricots'],'pesca – pesche = peach, pera = pear, prugna = plum, albicocca = apricot.','A summer fruit.'),
 VG('food',['frizzante','sparkling','acqua frizzante (f.)'],'Per me un\'acqua ___, grazie.','frizzante','Sparkling water for me, thanks.','sparkling','acqua frizzante = sparkling, acqua naturale = still.'),
 VI('food',['forchetta','fork','forchetta (f.), pl. forchette'],'a fork',['una forchetta','un coltello','un cucchiaio','un piatto'],'forchetta = fork, coltello = knife, cucchiaio = spoon, piatto = plate.'),
 VG('food',['prenotare','to book','prenotare'],'Vorrei ___ un tavolo per due.','prenotare','I\'d like to book a table for two.','to book','prenotare = to book; una prenotazione = a booking.'),
 VW('food',['pranzo','lunch','pranzo (m.), pl. pranzi'],'lunch',['il pranzo','pranzo'],'colazione = breakfast, pranzo = lunch, cena = dinner.','starts with p'),

 VM('shopping',['sconto','discount','sconto (m.), pl. sconti'],'Oggi c\'è uno sconto del venti per cento.',['a discount','a tax','a fee','a refund'],'sconto = discount; i saldi = the sales.'),
 VG('shopping',['costa','it costs','costare'],'Quanto ___ questa borsa?','costa','How much is this bag?','costare (it)','Quanto costa? for one thing, Quanto costano? for several.'),
 VW('shopping',['scontrino','receipt','scontrino (m.), pl. scontrini'],'the receipt (from a shop)',['lo scontrino','scontrino'],'lo scontrino = the till receipt; la ricevuta = a receipt for a service.','lo + s + consonant'),
 VI('shopping',['contanti','cash','contanti (m. pl.)'],'Can I pay in cash?',['Posso pagare in contanti?','Posso pagare con la carta?','Posso pagare dopo?','Posso pagare io?'],'in contanti = in cash, con la carta = by card.'),
 VG('shopping',['taglia','size (clothes)','taglia (f.), pl. taglie'],'Avete questa giacca in una ___ più grande?','taglia','Do you have this jacket in a bigger size?','clothes size','taglia = clothes size; numero = shoe size (Che numero porta?).'),
 VM('shopping',['cassa','checkout','cassa (f.), pl. casse'],'Si paga alla cassa.',['at the checkout','at the entrance','at the exit','at the information desk'],'cassa = till, checkout; il cassiere, la cassiera = cashier.'),

 VW('clothes',['scarpe','shoes','scarpa (f.), pl. scarpe'],'shoes',['le scarpe','scarpe'],'scarpa – scarpe; un paio di scarpe = a pair of shoes.'),
 VM('clothes',['maglione','jumper','maglione (m.), pl. maglioni'],'Fa freddo, mettiti un maglione.',['a jumper','a T-shirt','a coat','a scarf'],'maglione = jumper, maglietta = T-shirt, cappotto = coat, sciarpa = scarf.'),
 VG('clothes',['provare','to try on','provare'],'Posso ___ questi pantaloni?','provare','Can I try on these trousers?','to try (on)','provare = to try, try on; il camerino = the fitting room.'),
 VI('clothes',['gonna','skirt','gonna (f.), pl. gonne'],'a skirt',['una gonna','una camicia','una giacca','una cintura'],'gonna = skirt, camicia = shirt, giacca = jacket, cintura = belt.'),
 VG('clothes',['porti','you wear (size)','portare'],'Che numero di scarpe ___?','porti','What shoe size do you take?','portare (tu)','portare = to wear and to carry: Porto il 42.'),
 VM('clothes',['stretto','tight','stretto, stretta'],'Questo vestito mi sta stretto.',['It is tight on me.','It is long on me.','It is big on me.','It suits me.'],'stare stretto / largo = to be tight / loose on someone; stare bene = to suit.'),

 VW('home',['affitto','rent','affitto (m.), pl. affitti'],'the rent',['l\'affitto','affitto'],'affitto = rent; affittare = to rent; in affitto = to let.'),
 VM('home',['bagno','bathroom','bagno (m.), pl. bagni'],'Il bagno è in fondo al corridoio.',['the bathroom','the bedroom','the kitchen','the balcony'],'bagno = bathroom, camera da letto = bedroom, cucina = kitchen.'),
 VG('home',['piano','floor','piano (m.), pl. piani'],'Abito al terzo ___.','piano','I live on the third floor.','floor of a building','piano = floor (also slowly, and the piano); il pianterreno = the ground floor.'),
 VI('home',['frigorifero','fridge','frigorifero (m.), pl. frigoriferi'],'the fridge',['il frigorifero','il forno','il lavandino','il divano'],'frigorifero (frigo) = fridge, forno = oven, lavandino = sink, divano = sofa.'),
 VG('home',['bollette','utility bills','bolletta (f.), pl. bollette'],'L\'affitto è di 700 euro, ___ escluse.','bollette','The rent is 700 euros, bills not included.','electricity, gas …','la bolletta = a utility bill; il conto = the bill in a restaurant.'),
 VM('home',['trasloco','move (house)','trasloco (m.), pl. traslochi'],'Sabato facciamo il trasloco.',['We are moving house.','We are cleaning the house.','We are painting the house.','We are selling the house.'],'trasloco = a house move; traslocare = to move house.'),

 VG('town',['destra','right','destra (f.)'],'Al semaforo giri a ___.','destra','At the traffic lights, turn right.','right','a destra = right, a sinistra = left, dritto = straight on.'),
 VM('town',['incrocio','crossroads','incrocio (m.), pl. incroci'],'Al primo incrocio vada dritto.',['crossroads','roundabout','bridge','square'],'incrocio = crossroads, rotonda = roundabout, ponte = bridge, piazza = square.'),
 VW('town',['farmacia','chemist\'s','farmacia (f.), pl. farmacie'],'the chemist\'s (pharmacy)',['la farmacia','farmacia'],'farmacia, stressed far-ma-CI-a.'),
 VI('town',['lontano','far','lontano'],'Is it far?',['È lontano?','È vicino?','È aperto?','È chiuso?'],'lontano = far, vicino = near; lontano da qui = far from here.'),
 VG('town',['fermata','stop','fermata (f.), pl. fermate'],'Scusi, dov\'è la ___ dell\'autobus?','fermata','Excuse me, where is the bus stop?','stop','la fermata = the stop; fermare = to stop.'),
 VM('town',['comune','town hall','comune (m.), pl. comuni'],'Devo andare in comune per un documento.',['to the town hall','to the post office','to the bank','to the police station'],'il comune = the town, the town hall; la posta = the post office.'),

 VW('travel',['binario','platform','binario (m.), pl. binari'],'the platform (at a station)',['il binario','binario'],'Il treno parte dal binario 3. binario = track, platform.'),
 VM('travel',['ritardo','delay','ritardo (m.), pl. ritardi'],'Il treno è in ritardo di dieci minuti.',['ten minutes late','ten minutes early','ten minutes away','cancelled for ten minutes'],'in ritardo = late, in anticipo = early, in orario = on time.'),
 VG('travel',['ritorno','return','andata e ritorno'],'Un biglietto di andata e ___ per Firenze, per favore.','ritorno','A return ticket to Florence, please.','the way back','solo andata = single, andata e ritorno = return.'),
 VI('travel',['valigia','suitcase','valigia (f.), pl. valigie'],'a suitcase',['una valigia','uno zaino','una borsa','un biglietto'],'valigia = suitcase, zaino = backpack, borsa = bag.'),
 VG('travel',['convalidare','to validate','convalidare'],'Prima di salire devi ___ il biglietto.','convalidare','Before getting on, you must validate the ticket.','to stamp the ticket','convalidare (or timbrare) il biglietto on regional trains and buses.'),
 VM('travel',['coincidenza','connection','coincidenza (f.), pl. coincidenze'],'A Bologna ho la coincidenza per Venezia.',['a connection','a delay','a reservation','a break'],'coincidenza = a connecting train (and a coincidence).'),

 VG('health',['mal di testa','headache','mal di + body part'],'Ho ___ di testa.','mal','I have a headache.','pain','avere mal di testa, mal di gola, mal di pancia.'),
 VM('health',['ricetta','prescription','ricetta (f.), pl. ricette'],'Il medico mi ha fatto la ricetta.',['a prescription','an appointment','a sick note','an X-ray'],'ricetta = prescription (and recipe); a sick note = il certificato medico.'),
 VW('health',['febbre','fever','febbre (f.)'],'a temperature (fever)',['la febbre','febbre'],'Ho la febbre = I have a temperature.','avere la …'),
 VI('health',['raffreddore','cold','raffreddore (m.), pl. raffreddori'],'I have a cold.',['Ho il raffreddore.','Ho freddo.','Sono freddo.','Ho la tosse.'],'raffreddore = a cold (illness); Ho freddo = I feel cold; tosse = cough.'),
 VG('health',['pronto soccorso','A&E','pronto soccorso (m.)'],'Si è rotto un braccio ed è andato al pronto ___.','soccorso','He broke his arm and went to A&E.','emergency …','pronto soccorso = A&E, the emergency room.'),
 VM('health',['guarire','to get better','guarire (-isc-)'],'Spero che tu guarisca presto!',['I hope you get well soon!','I hope you come back soon!','I hope you call soon!','I hope you leave soon!'],'guarire = to recover (guarisco); Guarisci presto!'),

 VG('weather',['piove','it is raining','piovere'],'Prendi l\'ombrello, ___!','piove','Take the umbrella, it\'s raining!','piovere (it)','piovere = to rain: piove; nevicare = to snow: nevica.'),
 VM('weather',['afa','muggy heat','afa (f.)'],'A luglio a Milano c\'è un\'afa terribile.',['muggy heat','thick fog','strong wind','heavy rain'],'afa = sultry, humid heat; nebbia = fog, vento = wind.'),
 VW('weather',['neve','snow','neve (f.)'],'snow',['la neve','neve'],'la neve; nevica = it is snowing.'),
 VI('weather',['fa caldo','it is hot','fare caldo'],'It\'s hot today.',['Oggi fa caldo.','Oggi è caldo.','Oggi ha caldo.','Oggi sta caldo.'],'Weather takes fare: fa caldo, fa freddo, fa bel tempo. Ho caldo = I feel hot.'),
 VG('weather',['tempo','weather','tempo (m.)'],'Che ___ fa oggi?','tempo','What\'s the weather like today?','weather (also time)','tempo = weather and time: Che tempo fa? Non ho tempo.'),
 VM('weather',['temporale','thunderstorm','temporale (m.), pl. temporali'],'Stasera è previsto un temporale.',['a thunderstorm','a heatwave','a frost','a sunny spell'],'temporale = thunderstorm; tuono = thunder, fulmine = lightning.'),

 VG('time',['appuntamento','appointment','appuntamento (m.), pl. appuntamenti'],'Ho un ___ dal dentista alle tre.','appuntamento','I have a dentist\'s appointment at three.','appointment','appuntamento = appointment, also a date.'),
 VM('time',['spostare','to move (a date)','spostare'],'Possiamo spostare la riunione a giovedì?',['Can we move the meeting to Thursday?','Can we cancel the meeting on Thursday?','Can we start the meeting on Thursday?','Can we end the meeting by Thursday?'],'spostare = to move, put off; annullare, disdire = to cancel.'),
 VW('time',['domani mattina','tomorrow morning','domani, mattina (f.)'],'tomorrow morning',['domani mattina','domattina'],'domani mattina or domattina; domani sera = tomorrow evening.'),
 VI('time',['in anticipo','early','anticipo (m.)'],'We arrived early.',['Siamo arrivati in anticipo.','Siamo arrivati in ritardo.','Siamo arrivati in orario.','Siamo arrivati ieri.'],'in anticipo = early, in ritardo = late, in orario = on time.'),
 VG('time',['ogni','every','ogni (does not change)'],'Vado in palestra ___ giorno.','ogni','I go to the gym every day.','every','ogni + singular noun: ogni giorno = tutti i giorni.'),
 VM('time',['fra','in (from now)','fra, tra'],'Il film comincia fra dieci minuti.',['in ten minutes','ten minutes ago','for ten minutes','every ten minutes'],'fra (tra) dieci minuti = in ten minutes; dieci minuti fa = ten minutes ago.'),

 VW('work',['colloquio','job interview','colloquio (m.), pl. colloqui'],'a job interview',['un colloquio di lavoro','un colloquio'],'un colloquio (di lavoro) = a job interview.'),
 VM('work',['stipendio','salary','stipendio (m.), pl. stipendi'],'Lo stipendio arriva il 27 del mese.',['the salary','the bill','the pension','the tax'],'stipendio = salary; pensione = pension, tasse = taxes.'),
 VG('work',['riunione','meeting','riunione (f.), pl. riunioni'],'Alle dieci ho una ___ con il capo.','riunione','At ten I have a meeting with the boss.','meeting','riunione = meeting; riunirsi = to meet as a group.'),
 VI('work',['collega','colleague','collega (m./f.), pl. colleghi, colleghe'],'my colleague (a woman)',['la mia collega','il mio collega','la mia amica','la mia vicina'],'collega is both genders: il collega, la collega; plural colleghi, colleghe.'),
 VG('work',['ferie','time off work','ferie (f. pl.)'],'Ad agosto sono in ___.','ferie','In August I\'m on holiday.','time off work','essere in ferie = to be on leave; le vacanze = holidays in general.'),
 VM('work',['licenziare','to fire','licenziare'],'L\'azienda ha licenziato venti persone.',['fired twenty people','hired twenty people','trained twenty people','paid twenty people'],'licenziare = to dismiss, assumere = to hire, licenziarsi = to quit.'),

 VG('hobbies',['nuotare','to swim','nuotare'],'D\'estate mi piace ___ al mare.','nuotare','In summer I like swimming in the sea.','to swim','nuotare = to swim; il nuoto = swimming (the sport).'),
 VM('hobbies',['partita','match','partita (f.), pl. partite'],'Stasera guardiamo la partita.',['the match','the party','the departure','the film'],'partita = match, game; festa = party, partenza = departure.'),
 VW('hobbies',['palestra','gym','palestra (f.), pl. palestre'],'the gym',['la palestra','palestra'],'andare in palestra = to go to the gym.'),
 VI('hobbies',['suonare','to play (music)','suonare'],'I play the guitar.',['Suono la chitarra.','Gioco la chitarra.','Faccio la chitarra.','Porto la chitarra.'],'suonare for instruments, giocare for games and sport.'),
 VG('hobbies',['giocare a','to play (a sport)','giocare a + sport'],'Il sabato gioco ___ tennis con mio fratello.','a','On Saturdays I play tennis with my brother.','giocare + ?','giocare a + sport or game: gioco a calcio, a carte.'),
 VM('hobbies',['escursione','hike, outing','escursione (f.), pl. escursioni'],'Domenica facciamo un\'escursione in montagna.',['a hike in the mountains','a holiday in the mountains','a ski race in the mountains','a picnic by the lake'],'fare un\'escursione = to go on a hike or outing.'),

 VM('culture',['Ferragosto','the mid-August holiday','Ferragosto (m.)'],'A Ferragosto le città sono vuote.',['On 15 August','On New Year\'s Day','At Easter','On 2 June'],'Ferragosto, 15 August: a public holiday, when half of Italy is at the sea.'),
 VG('culture',['buon','good (before a noun)','buono'],'___ Natale e felice anno nuovo!','Buon','Merry Christmas and a happy New Year!','good, shortened','Buon Natale, Buon anno, Buona Pasqua: buono becomes buon before a masculine noun.'),
 VW('culture',['Pasquetta','Easter Monday','Pasquetta (f.)'],'Easter Monday',['Pasquetta','la Pasquetta'],'Pasquetta, the Monday after Easter, is the day for a picnic outdoors.'),
 VI('culture',['auguri','best wishes','auguri (m. pl.)'],'Happy birthday!',['Tanti auguri!','Buon appetito!','In bocca al lupo!','Salute!'],'Tanti auguri! for birthdays and holidays; In bocca al lupo! = good luck; Salute! = cheers, bless you.'),
 VG('culture',['Befana','the Epiphany witch','Befana (f.)'],'Il 6 gennaio arriva la ___ con le calze piene di dolci.','Befana','On 6 January the Befana comes with stockings full of sweets.','a kind old witch','The Befana brings sweets (or coal) on the Epiphany, 6 January.'),
 VM('culture',['sagra','local food festival','sagra (f.), pl. sagre'],'A ottobre c\'è la sagra delle castagne.',['the chestnut festival','the chestnut harvest','the chestnut market','the chestnut shop'],'sagra = a village festival around one food: la sagra del tartufo, delle castagne.'),
];
const FALLBACK_DRILL = [];
const THEMES = ['food and cooking','travel','family','work','the weather','shopping','friends','holidays'];
const CONTRASTS=[
 {id:'pp-imperf', rules:['past-pp','past-imperf','past-vs'], label:'Passato prossimo vs imperfetto', ex:'ho mangiato / mangiavo', cue:'a finished event vs background, habits or something going on in the past'},
 {id:'avere-essere', rules:['past-aux','past-agree'], label:'avere vs essere in the past', ex:'ho dormito / sono partita', cue:'most verbs take avere; movement, change and reflexive verbs take essere, and the participle agrees'},
 {id:'essere-avere', rules:['pres-essere','pres-avere'], label:'essere vs avere for "be"', ex:'sono stanco / ho fame', cue:'essere for what you are vs avere for hunger, thirst, age, cold, fear'},
 {id:'subj-ind', rules:['subj-opinion','subj-vs'], label:'Congiuntivo vs indicativo', ex:'penso che sia / so che è', cue:'opinion, doubt and wishes vs certainty and facts'},
 {id:'di-da', rules:['prep-di-a','prep-da'], label:'di vs da', ex:'sono di Roma / vengo da Roma', cue:'where you are from, whose, what it is made of vs coming from, at someone\'s place, since when'},
 {id:'ci-ne', rules:['ci-place','ne-quant'], label:'ci vs ne', ex:'ci vado / ne prendo due', cue:'ci for a place (there) vs ne for an amount (of it, of them)'},
 {id:'dir-ind', rules:['pp-dir','pp-ind'], label:'lo, la vs gli, le', ex:'lo vedo / gli parlo', cue:'the direct object (I see him) vs the person something is given or said to'},
 {id:'che-cui', rules:['rel-che','rel-cui'], label:'che vs preposition + cui', ex:'il libro che leggo / il libro di cui parlo', cue:'che as subject or object vs cui after a preposition'},
];
// Nouns without plural cells in the drill; people and concrete things (gap sentences use these).
const NOUN_MASS = new Set(['acqua','latte','burro','sangue','sale','zucchero','riso','salute','musica','pace','gente','aria','caldo','freddo','sonno','paura','traffico','nuoto','calcio','polizia','nord','sud','frutta','verdura','denaro','cibo','fortuna','felicità','libertà','verità','tè','pasta']);
const NOUN_PERSONS = new Set(['uomo','donna','bambino','bambina','ragazzo','ragazza','madre','padre','mamma','papà','genitore','figlio','figlia','fratello','sorella','nonno','nonna','zio','zia','cugino','cugina','nipote','marito','moglie','amico','amica','fidanzato','fidanzata','vicino','persona','signore','signora','re','regina','medico','dottore','infermiera','cameriere','turista','straniero','capo','collega','direttore','impiegato','operaio','avvocato','giudice','insegnante','professore','studente','studentessa','scienziato','artista','giornalista','cuoco','autista','soldato','attore','attrice','cantante','cliente','poliziotto','psicologo']);
const NOUN_OWNED = new Set(['cane','gatto','cavallo','casa','appartamento','stanza','camera','cucina','giardino','letto','tavolo','sedia','divano','armadio','specchio','lampada','chiave','borsa','zaino','ombrello','orologio','regalo','scatola','libro','quaderno','penna','matita','telefono','cellulare','computer','foto','lettera','macchina','auto','bicicletta','moto','barca','biglietto','valigia','passaporto','mappa','vestito','camicia','maglietta','maglione','giacca','cappotto','gonna','scarpa','calza','cappello','sciarpa','guanto','anello','bicchiere','bottiglia','tazza','piatto','forchetta','coltello','cucchiaio','uovo','mela','arancia','torta','panino','pizza','gelato','chitarra','pianoforte','palla','pallone','radio','quadro','giornale','rivista','negozio','ufficio','progetto','contratto']);
const SCENARIOS = [
  {id:'doctor', en:'At the doctor', ro:'Dal medico', you:'You have had a sore throat and a slight fever for three days.', ai:'a friendly family doctor (medico di base) in Bologna', goal:'Describe your symptoms and find out what to do.'},
  {id:'flat', en:'Renting a flat', ro:'Affittare un appartamento', you:'You are looking for a two-room flat in Turin.', ai:'a landlord (proprietario) showing a flat', goal:'Ask about the rent, the bills, the deposit and when you can move in.'},
  {id:'restaurant', en:'At a restaurant', ro:'Al ristorante', you:'You are having dinner with a friend.', ai:'a waiter in a trattoria in Rome', goal:'Order food and drinks, ask for a recommendation, then ask for the bill.'},
  {id:'market', en:'At the market', ro:'Al mercato', you:'You want fruit and vegetables for a weekend lunch.', ai:'a talkative stallholder at a market in Palermo', goal:'Ask for prices, buy a few things and pay.'},
  {id:'train', en:'Buying train tickets', ro:'In stazione', you:'You want to travel from Milan to Venice tomorrow morning.', ai:'a ticket clerk at Milano Centrale', goal:'Buy a ticket and ask about times, the platform and the return.'},
  {id:'neighbour', en:'A new neighbour', ro:'La nuova vicina', you:'You just moved into a flat.', ai:'a kind, curious older neighbour (la vicina) who knocks on your door', goal:'Introduce yourself and make small talk about the building and the area.'},
  {id:'weekend', en:'Weekend plans', ro:'Programmi per il weekend', you:'An Italian friend calls you.', ai:'an Italian friend on the phone', goal:'Agree on what to do this weekend, and where and when to meet.'},
  {id:'hotel', en:'Hotel check-in', ro:'In albergo', you:'You arrive at a small hotel in Florence.', ai:'a hotel receptionist', goal:'Check in and ask about breakfast, Wi-Fi and what to visit.'},
];
const LS_FALLBACK={
  announce:{title:'Delayed train to Florence', situation:'You are at Roma Termini station.', speakers:[{name:'Roma Termini',gender:'f'}],
    lines:[{sp:0,ro:'Attenzione, prego.'},{sp:0,ro:'Il treno regionale veloce per Firenze Santa Maria Novella, delle ore dieci e quindici, viaggia con un ritardo previsto di circa venti minuti.'},{sp:0,ro:'Il treno partirà dal binario otto, anziché dal binario tre.'},{sp:0,ro:'Ci scusiamo per il disagio.'}],
    questions:[{type:'gist',q:'What is the announcement about?',options:['A delayed train to Florence','A cancelled train to Florence','A new train to Naples','A ticket office that is closing'],answer:'A delayed train to Florence',line:1},
      {type:'detail',q:'How long is the delay?',options:['About 20 minutes','About 10 minutes','About 15 minutes','About 40 minutes'],answer:'About 20 minutes',line:1},
      {type:'tf',q:'The train leaves from the platform that was planned.',answer:'false',line:2},
      {type:'tf',q:'A bus will replace the train.',answer:'not said',line:2},
      {type:'form',q:'Fill in the details',fields:[{label:'Platform',answers:['8','otto','binario 8','binario otto']},{label:'Planned departure',answers:['10:15','10.15','dieci e quindici','le dieci e quindici']}],line:1}]},
  voicemail:{title:'Dinner moves to Sunday', situation:'Your friend Giulia left you a message.', speakers:[{name:'Giulia',gender:'f'}],
    lines:[{sp:0,ro:'Ciao, sono Giulia. Ti chiamo per la cena di sabato.'},{sp:0,ro:'Purtroppo sabato il ristorante è chiuso, quindi ci vediamo domenica, alle otto di sera.'},{sp:0,ro:'Puoi portare tu il vino? Io compro il dolce.'},{sp:0,ro:'Richiamami quando senti il messaggio. Ciao!'}],
    questions:[{type:'gist',q:'Why is Giulia calling?',options:['To move the dinner to another day','To cancel the dinner','To invite you to her birthday','To ask for a restaurant tip'],answer:'To move the dinner to another day',line:1},
      {type:'detail',q:'What should you bring?',options:['The wine','The dessert','Bread','Flowers'],answer:'The wine',line:2},
      {type:'tf',q:'The restaurant is closed on Saturday.',answer:'true',line:1},
      {type:'tf',q:'Giulia will pay for the dinner.',answer:'not said',line:2},
      {type:'form',q:'Fill in the details',fields:[{label:'New day',answers:['domenica','Sunday']},{label:'Time',answers:['20:00','20.00','8','alle 8','otto','alle otto','le otto','otto di sera','alle otto di sera']}],line:1}]},
  dialogue:{title:'At the chemist\'s', situation:'Marco goes into a chemist\'s.', speakers:[{name:'Laura',gender:'f'},{name:'Marco',gender:'m'}],
    lines:[{sp:0,ro:'Buongiorno! Mi dica.'},{sp:1,ro:'Buongiorno. Ho mal di gola da due giorni e ho un po\' di tosse.'},{sp:0,ro:'Ha anche la febbre?'},{sp:1,ro:'No, la febbre non ce l\'ho.'},{sp:0,ro:'Allora le consiglio queste pastiglie. Ne prenda una tre volte al giorno, dopo i pasti.'},{sp:1,ro:'Va bene. Quanto costano?'},{sp:0,ro:'Otto euro e cinquanta.'}],
    questions:[{type:'gist',q:'Where does the conversation take place?',options:['At a chemist\'s','At a doctor\'s surgery','At a supermarket','At a hotel reception'],answer:'At a chemist\'s',line:0},
      {type:'detail',q:'How often should he take the tablets?',options:['Three times a day, after meals','Twice a day, before meals','Once a day, in the evening','Three times a day, before meals'],answer:'Three times a day, after meals',line:4},
      {type:'detail',q:'How much do the tablets cost?',options:['€8.50','€5.80','€18.50','€8.15'],answer:'€8.50',line:6},
      {type:'tf',q:'He has a fever.',answer:'false',line:3},
      {type:'tf',q:'He pays by card.',answer:'not said',line:6}]}
};
const WRITE_TASKS=[
  ['What did you do last weekend?','past-pp'],
  ['Describe the place where you grew up and what you used to do there as a child.','past-imperf'],
  ['What are your plans for next summer?','fut-forms'],
  ['What would you do with a free week in Italy?','cond-forms'],
  ['Write a short message asking a neighbour for a favour.','cond-polite'],
  ['Describe someone in your family: what they look like and what they like.','poss-family'],
  ['Explain to a visitor how to get from your home to the nearest shop.','imp-forms'],
  ['Describe your morning routine.','refl-pres'],
  ['Compare two cities you know.','comp-more'],
  ['Tell a short story about something that went wrong on a trip.','past-vs'],
  ['Describe a café or restaurant you like: what do you like there?','piac-pres'],
  ['Write about a present you gave someone, and why you chose it.','pp-ind'],
  ['Describe a book, film or series you liked.','rel-che'],
  ['Is it better to learn a language with an app or in a class? Give your opinion.','subj-opinion'],
  ['How long have you been learning Italian, and how is it going?','pres-da'],
  ['Describe what you can see from your window.','ci-ce'],
];
const DAILY_GROUPS = GROUPS.map(g=>g.ids);
const ARTICLE_RULES = [];
const BADGES = [
  {id:'first', ro:'Il primo passo', en:'Finish your first daily set', test:c=>c.completed>=1},
  {id:'streak3', ro:'Tre di fila', en:'A 3-day daily streak', test:c=>c.streak>=3},
  {id:'streak7', ro:'Una settimana', en:'A 7-day daily streak', test:c=>c.streak>=7},
  {id:'streak30', ro:'Un mese intero', en:'A 30-day daily streak', test:c=>c.streak>=30},
  {id:'perfect', ro:'Giornata perfetta', en:'Every answer right in a daily set', test:c=>c.perfect},
  {id:'combo10', ro:'Inarrestabile', en:'10 right in a row in one daily set', test:c=>c.combo>=10},
  {id:'xp1000', ro:'1000 punti', en:'Collect 1000 points', test:c=>c.xp>=1000},
  {id:'xp5000', ro:'5000 punti', en:'Collect 5000 points', test:c=>c.xp>=5000},
  {id:'words100', ro:'100 parole', en:'Know 100 words well', test:c=>c.words>=100},
];

return {LANG, GROUPS, TOPICS, RULES, SHEETS, VOCAB, NOUNS, VERBS, FALLBACK, FALLBACK_VOCAB, FALLBACK_DRILL, THEMES, CONTRASTS, NOUN_MASS, NOUN_PERSONS, NOUN_OWNED, SCENARIOS, LS_FALLBACK, WRITE_TASKS, DAILY_GROUPS, ARTICLE_RULES, BADGES};
})();
