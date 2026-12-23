// Italian language pack for Exersez (docs/specs/other-languages.md, Phase 4). DRAFT (LANG.draft): not offered on the
// site until a native speaker has checked it (item 27); scripts/build-site.js leaves it out unless --drafts is given.
// Item 19 built the language settings, the verb drill shape and the generated VERBS block; nouns, the curriculum,
// and the other content are items 20–24 (item 25 added the answer-checking rules), so those lists are still (nearly) empty.
// A plain script that sets one global, window.EXERSEZ_PACK; the VERBS block is rewritten by scripts/build-dict.js --lang it.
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
  draft:true,                                  // not on the site yet (item 27: native check first)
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
const VOCAB = [   // themes (the word lists come with item 24)
  {id:'family', name:'Family & relationships', ro:'la famiglia'},
  {id:'food',   name:'Food & restaurants',     ro:'il cibo'},
  {id:'travel', name:'Travel & transport',     ro:'i viaggi'},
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

const FALLBACK = [];
const FALLBACK_VOCAB = [];
const FALLBACK_DRILL = [];
const THEMES = ['food and cooking','travel','family','work','the weather','shopping','friends','holidays'];
const CONTRASTS = [];
// Nouns without plural cells in the drill; people and concrete things (gap sentences use these).
const NOUN_MASS = new Set(['acqua','latte','burro','sangue','sale','zucchero','riso','salute','musica','pace','gente','aria','caldo','freddo','sonno','paura','traffico','nuoto','calcio','polizia','nord','sud','frutta','verdura','denaro','cibo','fortuna','felicità','libertà','verità','tè','pasta']);
const NOUN_PERSONS = new Set(['uomo','donna','bambino','bambina','ragazzo','ragazza','madre','padre','mamma','papà','genitore','figlio','figlia','fratello','sorella','nonno','nonna','zio','zia','cugino','cugina','nipote','marito','moglie','amico','amica','fidanzato','fidanzata','vicino','persona','signore','signora','re','regina','medico','dottore','infermiera','cameriere','turista','straniero','capo','collega','direttore','impiegato','operaio','avvocato','giudice','insegnante','professore','studente','studentessa','scienziato','artista','giornalista','cuoco','autista','soldato','attore','attrice','cantante','cliente','poliziotto','psicologo']);
const NOUN_OWNED = new Set(['cane','gatto','cavallo','casa','appartamento','stanza','camera','cucina','giardino','letto','tavolo','sedia','divano','armadio','specchio','lampada','chiave','borsa','zaino','ombrello','orologio','regalo','scatola','libro','quaderno','penna','matita','telefono','cellulare','computer','foto','lettera','macchina','auto','bicicletta','moto','barca','biglietto','valigia','passaporto','mappa','vestito','camicia','maglietta','maglione','giacca','cappotto','gonna','scarpa','calza','cappello','sciarpa','guanto','anello','bicchiere','bottiglia','tazza','piatto','forchetta','coltello','cucchiaio','uovo','mela','arancia','torta','panino','pizza','gelato','chitarra','pianoforte','palla','pallone','radio','quadro','giornale','rivista','negozio','ufficio','progetto','contratto']);
const SCENARIOS = [];
const LS_FALLBACK = {};
const WRITE_TASKS = [];
const DAILY_GROUPS = GROUPS.map(g=>g.ids);
const ARTICLE_RULES = [];
const BADGES = [
  {id:'first', ro:'Il primo passo', en:'Finish your first daily set', test:c=>c.completed>=1},
  {id:'streak3', ro:'Tre di fila', en:'A 3-day daily streak', test:c=>c.streak>=3},
  {id:'streak7', ro:'Una settimana', en:'A 7-day daily streak', test:c=>c.streak>=7},
];

return {LANG, GROUPS, TOPICS, RULES, SHEETS, VOCAB, NOUNS, VERBS, FALLBACK, FALLBACK_VOCAB, FALLBACK_DRILL, THEMES, CONTRASTS, NOUN_MASS, NOUN_PERSONS, NOUN_OWNED, SCENARIOS, LS_FALLBACK, WRITE_TASKS, DAILY_GROUPS, ARTICLE_RULES, BADGES};
})();
