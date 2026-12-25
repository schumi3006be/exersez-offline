// Romanian language pack for Exersez: the language settings (LANG) and all Romanian content.
// A plain script that sets one global, window.EXERSEZ_PACK; the app (app/exersez.html) loads it before its own script,
// so it works from file:// too. Generated blocks (NOUNS, VERBS) are rewritten by scripts/build-nouns.js and build-dict.js.
// docs/specs/other-languages.md, item 10.
// Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). This pack includes material from Wiktionary
// contributors (via kaikki.org) and FrequencyWords (OpenSubtitles 2018), adapted; share changed copies under the same
// licence and keep these credits. The app's code is under the MIT licence (LICENSE).
window.EXERSEZ_PACK=(()=>{
const LANG={
  code:'ro', name:'Romanian', own:'Română', tts:'ro-RO',
  credits:[                                     // About page (item 29): sources of this pack's content, all CC BY-SA 4.0, adapted
    {what:'Dictionary, noun and verb tables', who:'Wiktionary contributors, via kaikki.org (wiktextract)', url:'https://kaikki.org/dictionary/Romanian/'},
    {what:'Word frequency list', who:'FrequencyWords by Hermit Dave (OpenSubtitles 2018)', url:'https://github.com/hermitdave/FrequencyWords'}],
  flag:['#002B7F','#FCD116','#CE1126'],         // header stripe and finish-title stripe
  flagSvg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#002B7F" d="M0 0h1v2H0z"/><path fill="#FCD116" d="M1 0h1v2H1z"/><path fill="#CE1126" d="M2 0h1v2H2z"/></svg>',  // homepage and language list (item 34)
  burst:['#4F7BD9','#FCD116','#E8434F'],        // finish burst rays (flag colours lightened for dark mode)
  ornament:'M10 1 14 5 10 9 6 5Z M0 4.3h3v1.4H0z M17 4.3h3v1.4h-3z',  // Today card border: folk diamond, 20×10 SVG path
  special:'ăâîșțşţ',                          // letters with diacritics: "typed with diacritics", "this is target-language text"
  fix:{'ş':'ș','Ş':'Ș','ţ':'ț','Ţ':'Ț'},       // old or wrong code points → the standard ones (cedilla → comma below)
  punct:'.,!?;:„“”"«»()…',                    // ignored when answers are compared
  join:'-',                                    // joins parts of one word (clitic clusters: s-a, mi-ar, dă-mi)
  fold:{},                                     // extra letters treated alike when diacritics are forgiven (Greek final ς → σ)
  // Answer checking (item 5). Missing or wrong diacritics and one-letter typos are accepted but pointed out, except:
  ending:2,                                    // the last letters carry grammar: no typo forgiveness there
  noTypo:/-/,                                  // never forgive a typo in words containing this (s-a / și-a, l-aș / i-aș)
  slip:[{plain:'a', marked:'ă', lenient:true,  // a final plain ↔ marked letter that is grammar (casă / casa): an error;
    // lenient: leaving the mark out counts only if the learner types diacritics at all
    exempt:['să','că','dacă','până','după','două','nouă','încă','acasă','totuși'], skip:/(ează|ească)$/,
    label:'Feminine article', verdict:'check the feminine article',
    hint:'Check the ending -ă / -a: casă is “a house”, casa is “the house”.',
    note:'The ending -ă / -a changes the meaning (casă = a house, casa = the house), so this counts as an error.'}],
  pairs:[],            // words that differ only by an accent and are both words (Italian e / è, parlo / parlò): an error
  aposAccent:false,    // an apostrophe typed for a final accent (e' / è, piu' / più) or the other way (pò / po'): accepted
  typoRealWord:false,  // a one-letter slip that makes another real word (capelli / cappelli) is an error (uses the dictionary)
  say:{sample:'Bună ziua, ce mai faci?', greet:['Bună dimineața','Bună ziua','Bună seara'], writeHere:'Scrie aici…',
    perfect:'Zi perfectă!', done:'Gata pe azi!'},
  // Noun drill table shape (item 6). The engine (nounForms, nounCheck, items, screens) reads only this.
  nouns:{
    fields:['g','gloss','theme','pl','def','defpl','gd','gdpl','igd'],   // the NOUNS row layout
    genders:{m:'masculine',f:'feminine',n:'neuter'},
    // Cells in order. from: the row field (none = the lemma) or make(lemma,row) for a form built by rule;
    // pre: words before the form, by gender ('*' = any other); pl: a plural cell (left out for mass nouns);
    // rule: the RULES key, or one per gender; en: the English role ({g} = gloss, {p} = plural gloss).
    cells:{
      sg:{cue:'a … (no article)', row:'a …', en:'a {g}', rule:'case-gender'},
      pl:{from:'pl', pl:true, cue:'plural, no article', row:'(some) …', en:'{p}', rule:'case-plural'},
      def:{from:'def', cue:'the … (singular)', row:'the …', en:'the {g}', rule:'case-def'},
      defpl:{from:'defpl', pl:true, cue:'the … (plural)', row:'the …', en:'the {p}', rule:'case-def'},
      gd:{from:'gd', cue:'of / to the … (singular)', row:'of / to the …', en:'of / to the {g}', rule:{f:'case-gd-f','*':'case-gd-m'}},
      gdpl:{from:'gdpl', pl:true, cue:'of / to the … (plural)', row:'of / to the …', en:'of / to the {p}', rule:'case-gd-pl'},
      igd:{from:'igd', pre:{f:'unei ','*':'unui '}, cue:'of / to a … (with unei / unui)', row:'of / to a …', en:'of / to a {g}', rule:'case-indef'},
      igdpl:{from:'pl', pl:true, pre:{'*':'unor '}, cue:'of / to some … (with unor)', row:'of / to some …', en:'of / to some {p}', rule:'case-indef'},
    },
    table:[['sg','pl'],['def','defpl'],['gd','gdpl'],['igd','igdpl']], tableHead:['singular','plural'],
    tableItem:{cells:['def','defpl','gd','gdpl'], mass:['def','gd','igd']},   // cells asked in a "fill in the table" item
    safe:['def','gd','igd'],                     // cells to fall back on when a focus has none for a noun
    strip:/^(un|o|niște|niste|doi|două|doua) /,  // articles and numbers before a saved word
    intro:'Articles, plurals and the genitive-dative.',
    // Drill focuses: cells asked, the order of item kinds (form, gap, table, al), example forms and rules for the chooser.
    focus:{
      '':{label:'Mixed', cells:['pl','def','defpl','gd','gdpl','igd','igdpl'], mix:['form','gap','table','al','form','gap','form','al','table','gap']},
      def:{label:'The … (articles)', cells:['def','defpl'], mix:['form','gap','form','table','gap','form','gap','form','table','form'], ex:'casa, casele', rules:['case-def']},
      gd:{label:'Of / to the … (genitive-dative)', cells:['gd','gdpl','igd','igdpl'], mix:['form','gap','form','table','gap','form','gap','form','table','gap'], ex:'casei, caselor, unei case', rules:['case-gd-f','case-gd-m','case-gd-pl','case-indef']},
      pl:{label:'Plurals', cells:['pl','defpl'], mix:['form','form','gap','form','gap','form','form','gap','form','form'], ex:'case, orașe, trenuri', rules:['case-plural']},
      al:{label:'al / a / ai / ale', cells:[], mix:['al','al','al','al','al','al','al','al','al','al'], ex:'o carte a Mariei', rules:['case-al']},
    },
    daily:['form','gap','al'], dailyTired:['form','al'],   // noun slots in the daily set
    // Built-in sentences, used when Claude isn't available or a written sentence is rejected. {g} = gloss, {p} = plural gloss;
    // the third field lists the genders a sentence fits ('' = all).
    carriers:{
      pl:[['Am văzut niște ___ frumoase.','I saw some nice {p}.','fn'],['Am văzut niște ___ frumoși.','I saw some nice {p}.','m'],['Aici sunt multe ___.','There are many {p} here.','']],
      def:[['Unde este ___?','Where is the {g}?',''],['Îmi place mult ___.','I really like the {g}.','']],
      defpl:[['Unde sunt ___?','Where are the {p}?',''],['Îmi plac mult ___.','I really like the {p}.','']],
      gd:[['Am găsit o fotografie a ___.','I found a photo of the {g}.',''],['Nu-mi amintesc numele ___.',"I don't remember the name of the {g}.",'']],
      gdpl:[['Am găsit niște fotografii ale ___.','I found some photos of the {p}.',''],['Numărul ___ a crescut.','The number of the {p} has gone up.','']],
      igd:[['Am găsit fotografia ___.','I found the photo of a {g}.',''],['E vorba despre povestea ___.',"It's about the story of a {g}.",'']],
      igdpl:[['Am găsit fotografiile ___.','I found the photos of some {p}.','']],
    },
    // Possessive article items (al / a / ai / ale): agree with the thing owned. A language without them leaves this out.
    al:{options:['al','a','ai','ale'], rule:'case-al', one:{f:'o ','*':'un '}, some:'niște ',
      pick:(g,plural)=>plural?(g==='m'?'ai':'ale'):(g==='f'?'a':'al'),
      why:'agree with the thing owned', meta:'al: masc./neuter singular · a: feminine singular · ai: masc. plural · ale: fem./neuter plural'},
    // Why a typed form is wrong (Romanian endings); '' when nothing fits.
    hint(l,cell,ui){
      const r=nounRow(l), g=nField(r,'g'), pl=nField(r,'pl').split('/')[0], fu=fold(ui), G=LANG.nouns.genders;
      if(cell==='igd'||cell==='igdpl'){
        const want=fold(nounForms(l,cell)[0]).split(' ')[0], art=fu.split(' ')[0];
        if(!['unei','unui','unor'].includes(art))return `Include the article: ${want} + the noun.`;
        if(art!==want)return want==='unor'?'For the plural, use unor (of / to some).':`${G[g][0].toUpperCase()+G[g].slice(1)} nouns take ${want} in the singular${g==='n'?' (neuter singular behaves like masculine)':''}.`;
      }
      if(g==='f'&&/(ul|ului|lui)$/.test(fu))return 'Feminine nouns never take -ul / -ului: the article is -a (the) and -ei / -ii (of / to the).';
      if(g!=='f'&&cell==='gd'&&/(ei|ii)$/.test(fu)&&!/lui$/.test(fu))return `${g==='m'?'Masculine':'Neuter'} nouns take -ului in the genitive-dative singular (-lui after -e: fratelui, numelui).`;
      if(g!=='f'&&cell==='def'&&/a$/.test(fu)&&!/ua$/.test(fu))return `-a is the feminine article. ${g==='m'?'Masculine':'Neuter'} nouns take -ul (-le after -e, -l after -ă: tatăl).`;
      const sgStem=norm(l).replace(/[ăaeiu]$/,''), plStem=norm(pl).replace(/(uri|[eiu])$/,'');
      if((['pl','defpl','gdpl','igdpl'].includes(cell)||(cell==='gd'&&g==='f'))&&sgStem!==plStem&&ui.includes(sgStem)&&!ui.includes(plStem))
        return cell==='gd'?`Feminine genitive-dative singular is built on the plural: ${pl} → ${nounForms(l,'gd')[0]}.`:`The plural stem changes: ${l} → ${pl}. Build the other plural forms on ${pl}.`;
      if(cell==='gdpl'&&!/lor$/.test(fu))return 'The genitive-dative plural always ends in -lor: plural with article minus -le / -i, plus -lor.';
      if(cell==='defpl'&&/lor$/.test(fu))return '-lor is the genitive-dative. "The …" in the plural ends in -le (feminine, neuter) or -i (masculine).';
      return '';
    },
  },
  // Verb drill shape (item 7). verbRow, conjForms, conjExplain, verbItems and the drill screens read only this.
  verbs:{
    fields:['w','en','part','pres','impf','subj','imp'],   // the VERBS row layout ('|'); an 'aux' field picks auxiliaries per verb
    lists:['pres','impf','subj','imp'],                     // fields that are comma lists
    persons:['eu','tu','el / ea','noi','voi','ei / ele'],
    inf:w=>'a '+w, infEn:g=>'to '+g,
    drillTop:150,                                           // table drills use the most frequent verbs
    aux:{perfect:['am','ai','a','am','ați','au'], future:['voi','vei','va','vom','veți','vor'], cond:['aș','ai','ar','am','ați','ar']},
    compound:null,       // (aux, base, verb, person, key) → form; default aux + ' ' + base (Italian: participle agreement)
    also:{vrea:{imperfect:['voiam','voiai','voia','voiam','voiați','voiau']}},   // second standard forms
    // Tenses in chooser order. ex: example on the chooser; note: for the AI prompt; prefix: may be left out when typing;
    // persons: own labels (else persons above); forms(v) → the forms or null; explain(v); more(v): extra rule keys.
    tenses:{
      present:{label:'Present', ex:'merg', rule:'pres-irregular', note:'the plain form, e.g. "merg"', forms:v=>v.pres,
        explain:v=>`eu ${v.pres[0]}, el/ea ${v.pres[2]}, ei/ele ${v.pres[5]}.`, more:v=>/(ez|esc|ăsc)$/.test(v.pres[0])?['pres-ez-esc']:[]},
      perfect:{label:'Perfect compus', ex:'am mers', rule:'past-pc', note:'auxiliary + participle, e.g. "am mers"', forms:v=>verbAux('perfect',v,v.part),
        explain:v=>`am/ai/a/am/ați/au + the participle ${v.part}.`, more:()=>['past-part']},
      imperfect:{label:'Imperfect', ex:'mergeam', rule:'past-imperf', note:'e.g. "mergeam"', forms:v=>v.impf,
        explain:v=>`Imperfect endings on the stem ${v.impf[2]}-: -m, -i, (none), -m, -ți, -u.`},
      future:{label:'Future with voi', ex:'voi merge', rule:'fut-voi', note:'e.g. "voi merge"', forms:v=>verbAux('future',v,v.w),
        explain:v=>`voi/vei/va/vom/veți/vor + the infinitive ${v.w}.`},
      osa:{label:'Future with o să', ex:'o să merg', rule:'fut-osa', note:'with "o să", e.g. "o să meargă"', prefix:'o să ', forms:v=>v.subj.map(x=>'o să '+x),
        explain:v=>`o să + the subjunctive; third person: să ${v.subj[2]}.`},
      subj:{label:'Subjunctive', ex:'să merg', rule:'subj-forms', note:'with "să", e.g. "să meargă"', prefix:'să ', forms:v=>v.subj.map(x=>'să '+x),
        explain:v=>`Third person: ${v.pres[2]} → să ${v.subj[2]}.`},
      cond:{label:'Conditional', ex:'aș merge', rule:'cond-forms', note:'e.g. "aș merge"', forms:v=>verbAux('cond',v,v.w),
        explain:v=>`aș/ai/ar/am/ați/ar + the infinitive ${v.w}.`},
      imp:{label:'Imperative', ex:'mergi! nu merge!', rule:'imp-pos', persons:['tu!','voi!','tu, negative','voi, negative'], note:'forms in this order: tu positive ("mergi"), voi positive ("mergeți"), tu negative ("nu merge"), voi negative ("nu mergeți")',
        forms:v=>v.imp[0]&&v.imp[1]?[v.imp[0],v.imp[1],'nu '+v.w,'nu '+v.imp[1]]:null,
        explain:v=>`tu: ${v.imp[0]}; the negative tu form is nu + the infinitive: nu ${v.w}.`},
    },
  },
};

const GROUPS = [
  {name:'Pronouns & determiners', ids:['pp','dem','tt','poss','rel','neg','qw']},
  {name:'Verbs', ids:['pres','past','fut','subj','cond','imp','refl','modal']},
  {name:'Nouns, numbers & adjectives', ids:['case','voc','num','comp']},
  {name:'Linking words', ids:['prep','conj']},
  {name:'Vocabulary traps', ids:['ff']},
];

const TOPICS = [
  {id:'pp',   name:'Personal pronouns',      ro:'pronumele personale'},
  {id:'dem',  name:'Demonstrative pronouns', ro:'pronumele demonstrative'},
  {id:'tt',   name:'This / that / these / those', ro:'acest, acel, ăsta, ăla'},
  {id:'poss', name:'Possessives',            ro:'meu, al meu', isNew:true},
  {id:'rel',  name:'Relative pronouns',      ro:'care, pe care, căruia', isNew:true},
  {id:'neg',  name:'Negative words',         ro:'nimeni, nimic, niciun', isNew:true},
  {id:'qw',   name:'Question words',         ro:'cine, cui, câți', isNew:true},
  {id:'pres', name:'Present tense & irregular verbs', ro:'prezentul', isNew:true},
  {id:'past', name:'Past tenses',            ro:'am mers, mergeam', isNew:true},
  {id:'fut',  name:'Future',                 ro:'voi merge, o să merg', isNew:true},
  {id:'subj', name:'Subjunctive',            ro:'conjunctivul: să merg', isNew:true},
  {id:'cond', name:'Conditional',            ro:'condiționalul prezent'},
  {id:'imp',  name:'Imperative',             ro:'vino! nu veni!', isNew:true},
  {id:'refl', name:'Reflexive verbs & se',   ro:'mă spăl, se spune', isNew:true},
  {id:'modal',name:'Modal verbs',            ro:'pot, trebuie, am voie', isNew:true},
  {id:'case', name:'Cases & noun forms',     ro:'cazurile'},
  {id:'voc',  name:'Vocative',               ro:'Ioane! Doamnă!', isNew:true},
  {id:'num',  name:'Numbers, dates & time',  ro:'douăzeci de lei', isNew:true},
  {id:'comp', name:'Comparison',             ro:'mai mare, cel mai bun', isNew:true},
  {id:'prep', name:'Prepositions',           ro:'prepozițiile'},
  {id:'conj', name:'Conjunctions',           ro:'conjuncțiile'},
  {id:'ff',   name:'False friends',          ro:'eventual, termen, chef', isNew:true},
];

const R = (t,label,desc)=>({t,label,desc});

const RULES = {
  'pp-nom':R('pp','Subject pronouns','eu, tu, el, ea, noi, voi, ei, ele (usually dropped; used for emphasis)'),
  'pp-acc-clitic':R('pp','Short accusative','mă, te, îl, o, ne, vă, îi, le (Te văd. O ajut.)'),
  'pp-acc-strong':R('pp','Strong accusative','pe mine, pe tine, cu el, pentru noi (after prepositions)'),
  'pp-dat-clitic':R('pp','Short dative','îmi, îți, îi, ne, vă, le (Îmi place. Îi dau.)'),
  'pp-dat-strong':R('pp','Strong dative','mie, ție, lui, ei, nouă, vouă, lor (Mie îmi place.)'),
  'pp-doubling':R('pp','Clitic doubling','Îl văd pe Ion. Îi dau lui Ion. Le scriu părinților.'),
  'pp-cluster':R('pp','Pronoun pairs','dative + accusative: mi-l, ți-o, i-l, ni-l, le-o; Mi l-a dat.'),
  'dem-near':R('dem','acesta / aceasta','standalone "this one": acesta, aceasta, aceștia, acestea'),
  'dem-far':R('dem','acela / aceea','standalone "that one": acela, aceea, aceia, acelea'),
  'dem-oblique':R('dem','Demonstratives in gen/dat','acestuia, acesteia, acestora; aceluia, aceleia, acelora'),
  'dem-colloq':R('dem','Colloquial pronouns','ăsta, asta, ăștia, astea; ăla, aia, ăia, alea (standalone)'),
  'dem-neutral':R('dem','"this/that" as a thing','asta / aceasta, aia / aceea for ideas and facts; de aceea'),
  'dem-same':R('dem','același / aceeași','același, aceeași, aceiași, aceleași (the same)'),
  'tt-before':R('tt','Before the noun','acest, această, acești, aceste; acel, acea, acei, acele + noun without article'),
  'tt-after':R('tt','After the noun','articled noun + acesta/aceea: omul acesta, casa aceea'),
  'tt-colloq':R('tt','Colloquial after the noun','omul ăsta, casa asta, copiii ăia, cărțile alea'),
  'tt-oblique':R('tt','this/that in gen/dat','acestui, acestei, acestor; acelui, acelei, acelor (+ noun)'),
  'tt-near-far':R('tt','this vs that','choosing near (acest/ăsta) vs far (acel/ăla)'),
  'poss-forms':R('poss','Possessive forms','meu/mea/mei/mele, tău/ta/tăi/tale, nostru/noastră/noștri/noastre, vostru…, lor; agree with the thing owned'),
  'poss-al':R('poss','al meu, a mea…','al/a/ai/ale + possessive: standalone or after an indefinite noun (un prieten al meu, Cartea e a mea)'),
  'poss-gd':R('poss','Possessives in gen/dat','prietenului meu, mamei mele, prietenilor mei, colegelor tale'),
  'poss-3rd':R('poss','his / her / their','casa lui, casa ei, casa lor (everyday) vs casa sa (formal: său, sa, săi, sale)'),
  'rel-care':R('rel','care as subject','Omul care vorbește… Trenul care pleacă…'),
  'rel-pecare':R('rel','pe care','direct object with doubling: omul pe care l-am văzut, cartea pe care am citit-o'),
  'rel-prep':R('rel','Preposition + care','cu care, despre care, în care, la care'),
  'rel-dat':R('rel','căruia / căreia / cărora','dative relatives with doubling: omul căruia i-am dat…'),
  'rel-gen':R('rel','al cărui / a cărei','genitive relatives: prietenul a cărui soră…, femeia al cărei fiu…'),
  'rel-ceeace':R('rel','cine, ce, ceea ce','free relatives: Cine vrea… Nu înțeleg ce spui. …ceea ce e bine.'),
  'neg-words':R('neg','nimeni, nimic, niciodată','nobody, nothing, never, nowhere (nicăieri); nimănui = to nobody'),
  'neg-double':R('neg','Double negation','Nu vine nimeni. N-am văzut nimic. (nu stays with the verb)'),
  'neg-niciun':R('neg','niciun / nicio','no + noun: niciun prieten, nicio problemă; niciunul, niciuna = none'),
  'neg-numai':R('neg','nu mai, încă nu, nu… decât','no longer, not yet, only; nici eu (me neither)'),
  'qw-basic':R('qw','Basic question words','ce, cine, unde, când, cum, de ce, care'),
  'qw-cat':R('qw','cât / câtă / câți / câte','agree with the noun: Câți ani? Câte ore? Câtă apă?'),
  'qw-case':R('qw','pe cine, cui, al cui','whom, to whom, whose (A cui e cartea?)'),
  'qw-prep':R('qw','Questions with prepositions','de unde, cu cine, la ce oră, pentru ce, încotro'),
  'pres-ez-esc':R('pres','-ez / -esc verbs','lucrez, lucrează; vorbesc, vorbește'),
  'pres-irregular':R('pres','Irregular present','a fi, a avea, a vrea, a putea, a da, a lua, a bea, a mânca, a ști, a veni'),
  'pres-stem':R('pres','Stem changes','pot → poți, văd → vezi, ies → ieși; port → poartă'),
  'past-pc':R('past','Perfect compus','am/ai/a/am/ați/au + participle: am mers, au venit'),
  'past-part':R('past','Past participles','-at, -ut, -it, -s, -ât: lucrat, văzut, venit, spus, coborât; fost'),
  'past-clitic':R('past','Pronouns in the past','l-am văzut, i-am spus, mi-a plăcut; am văzut-o'),
  'past-imperf':R('past','Imperfect','mergeam, lucram, eram: background and habits'),
  'past-choice':R('past','Perfect vs imperfect','Citeam când a sunat telefonul.'),
  'past-lit':R('past','Literary pasts','recognise simple past (merse) and pluperfect (mersesem)'),
  'fut-voi':R('fut','voi + infinitive','voi, vei, va, vom, veți, vor merge'),
  'fut-osa':R('fut','o să + subjunctive','o să merg, o să meargă (everyday)'),
  'fut-amsa':R('fut','am să + subjunctive','am să merg, ai să mergi, are să meargă'),
  'fut-neg':R('fut','Future: negation & pronouns','nu voi merge, n-o să merg, o să-l văd, îl voi vedea'),
  'subj-forms':R('subj','Subjunctive forms','să + present; 3rd person changes: să meargă, să lucreze, să vorbească'),
  'subj-fi-avea':R('subj','să fie, să aibă','a fi: să fiu, să fii, să fie…; a avea: să am, să ai, să aibă…'),
  'subj-after':R('subj','After vreau, trebuie, pot','Vreau să plec. Trebuie să învăț. Încerc să dorm.'),
  'subj-imp':R('subj','After impersonal phrases','E bine să… E posibil să… E important să…'),
  'subj-purpose':R('subj','ca să, fără să, înainte să','purpose and manner clauses'),
  'subj-wish':R('subj','Wishes & suggestions','Să mergem! Să ai o zi bună! Să nu uiți!'),
  'cond-forms':R('cond','Conditional forms','aș, ai, ar, am, ați, ar + short infinitive (aș merge)'),
  'cond-polite':R('cond','Polite requests','Aș vrea…, Ați putea…?, Mi-ar plăcea…'),
  'cond-if':R('cond','Dacă-sentences','Dacă aș avea timp, aș merge. (conditional in both parts)'),
  'cond-reflexive':R('cond','Reflexive verbs','m-aș, te-ai, s-ar, ne-am, v-ați, s-ar + verb'),
  'cond-clitic':R('cond','With object pronouns','l-aș vedea, i-aș spune, ți-ar plăcea'),
  'cond-neg':R('cond','Negation','n-aș, n-ai, n-ar; nu l-aș, nu mi-ar'),
  'imp-pos':R('imp','Positive imperative','cântă! lucrează! citește! mergi! veniți!'),
  'imp-irreg':R('imp','Irregular imperatives','vino! fă! zi! du! fii! adu! dă! ia!'),
  'imp-neg':R('imp','Negative imperative','tu: nu + infinitive (nu veni!); voi: nu + present (nu veniți!)'),
  'imp-clitic':R('imp','Imperative + pronouns','spune-mi! dă-mi-l! uită-te! but nu-mi spune! nu te duce!'),
  'refl-acc':R('refl','Reflexive mă, te, se','mă spăl, te trezești, se îmbracă'),
  'refl-dat':R('refl','Reflexive îmi, îți, își','îmi amintesc, își cumpără, îmi imaginez'),
  'refl-inherent':R('refl','Always-reflexive verbs','a se gândi, a se întâmpla, a se bucura, a se teme, a se uita'),
  'refl-recip':R('refl','Each other','Ne vedem mâine. Se iubesc.'),
  'refl-passive':R('refl','Impersonal & passive se','Se spune că… Aici se vorbește română. Se vând case.'),
  'refl-past':R('refl','Reflexives in the past','m-am trezit, s-a întâmplat, mi-am amintit, și-a cumpărat'),
  'modal-putea':R('modal','a putea','pot să vin / pot veni; Se poate?'),
  'modal-trebuie':R('modal','trebuie să, ar trebui să','must (invariable trebuie), should; a trebuit să'),
  'modal-voie':R('modal','am voie, am nevoie','be allowed to, need (am nevoie de, e nevoie să)'),
  'modal-sti':R('modal','știu să, am de…','know how to; have to do (am de lucrat)'),
  'case-gender':R('case','Noun gender','masculine, feminine, neuter (neuter = masc. sg, fem. pl)'),
  'case-plural':R('case','Plural forms','-i, -e, -uri (băieți, case, trenuri)'),
  'case-def':R('case','Definite article','-ul, -le, -a, -i, -le (băiatul, fata, băieții, fetele)'),
  'case-gd-m':R('case','Gen/Dat masc. & neuter sg','-ului, -lui (băiatului, fratelui, trenului)'),
  'case-gd-f':R('case','Gen/Dat feminine sg','casei, fetei, cărții, familiei'),
  'case-gd-pl':R('case','Gen/Dat plural','-lor (băieților, fetelor, trenurilor)'),
  'case-indef':R('case','Indefinite article','un, o, niște → unui, unei, unor'),
  'case-names':R('case','Names in gen/dat','lui Ion, lui Andrei; Mariei, Ioanei'),
  'case-al':R('case','Possessive article','al, a, ai, ale (o prietenă a Mariei)'),
  'case-pe':R('case','pe with persons','O văd pe Maria. Îl caut pe profesor.'),
  'case-adj':R('case','Adjectives in cases','fetei frumoase, băiatului înalt, fetelor mici'),
  'voc-m':R('voc','Masculine vocative','-e / -ule: prietene! Ioane! domnule! omule!'),
  'voc-f':R('voc','Feminine vocative','-o (colloquial) or unchanged: Mario! / Maria! doamnă!'),
  'voc-pl':R('voc','Plural vocative','-lor: Doamnelor și domnilor! Copiilor!'),
  'voc-formal':R('voc','Formal address','Domnule profesor! Doamnă doctor! Stimate domnule…, Dragă Maria'),
  'num-gender':R('num','Numbers with gender','un/o, doi/două, doisprezece/douăsprezece, douăzeci și unu/una'),
  'num-de':R('num','de after 20+','douăzeci de lei, o sută de oameni, but 101 lei, 115 lei'),
  'num-ord':R('num','Ordinals','primul/prima, al doilea/a doua, al treilea/a treia…'),
  'num-time':R('num','Time, dates, prices, age','la ora cinci și jumătate, pe 1 mai, 12,50 lei, am 30 de ani'),
  'comp-mai':R('comp','Comparative','mai mare decât, mai puțin scump decât'),
  'comp-sup':R('comp','Superlative','cel mai / cea mai / cei mai / cele mai + adjective'),
  'comp-eq':R('comp','Equality','la fel de… ca (și), tot atât de… ca'),
  'comp-adv':R('comp','foarte, prea, mai bine','very vs too; better, best (adverbs)'),
  'prep-in-la':R('prep','în vs la','în = inside (în oraș); la = at a place/event/person (la școală, la doctor)'),
  'prep-pe':R('prep','pe','on a surface, on a date (pe masă, pe 5 mai)'),
  'prep-from':R('prep','din / de la / de pe','from inside / from a place or person / off a surface'),
  'prep-article':R('prep','Article after prepositions','pe masă but pe masa mea; cu trenul'),
  'prep-basic':R('prep','Common prepositions','cu, pentru, fără, despre, prin, spre, până la, după, între, lângă, sub'),
  'prep-dat':R('prep','Prepositions + dative','datorită, mulțumită, grație, conform, potrivit'),
  'prep-gen':R('prep','Prepositions + genitive','în fața, în spatele, din cauza, împotriva, în timpul, deasupra'),
  'conj-and-but':R('conj','și / dar / iar / ci','and, but, "whereas", "but rather"'),
  'conj-or':R('conj','sau / ori / nici…nici','or, neither…nor'),
  'conj-ca-sa':R('conj','că vs să vs ca să','statement vs wish vs purpose'),
  'conj-cause':R('conj','Because','pentru că, fiindcă, deoarece, căci'),
  'conj-concess':R('conj','Although','deși, cu toate că, chiar dacă'),
  'conj-time':R('conj','Time','când, până (când), după ce, înainte să, în timp ce'),
  'conj-daca':R('conj','dacă','if / whether'),
  'conj-result':R('conj','So / therefore','deci, așa că, încât'),
  'ff-en':R('ff','English false friends','actual, eventual, a pretinde, magazin, librărie, sensibil, a asista, costum'),
  'ff-de':R('ff','German false friends','termen (≠ Termin), pensie (≠ Pension), chef (≠ Chef), gimnaziu (≠ Gymnasium), brav (≠ brav)'),
};

const SHEETS = {
pp:`
<div class="tbl"><table>
<tr><th>Person</th><th>Nom</th><th>Acc short</th><th>Acc strong</th><th>Dat short</th><th>Dat strong</th></tr>
<tr><td>I</td><td>eu</td><td>mă, m-</td><td>(pe) mine</td><td>îmi, mi-</td><td>mie</td></tr>
<tr><td>you</td><td>tu</td><td>te</td><td>(pe) tine</td><td>îți, ți-</td><td>ție</td></tr>
<tr><td>he</td><td>el</td><td>îl, l-</td><td>(pe) el</td><td>îi, i-</td><td>lui</td></tr>
<tr><td>she</td><td>ea</td><td>o</td><td>(pe) ea</td><td>îi, i-</td><td>ei</td></tr>
<tr><td>we</td><td>noi</td><td>ne</td><td>(pe) noi</td><td>ne</td><td>nouă</td></tr>
<tr><td>you pl.</td><td>voi</td><td>vă, v-</td><td>(pe) voi</td><td>vă, v-</td><td>vouă</td></tr>
<tr><td>they m.</td><td>ei</td><td>îi, i-</td><td>(pe) ei</td><td>le</td><td>lor</td></tr>
<tr><td>they f.</td><td>ele</td><td>le</td><td>(pe) ele</td><td>le</td><td>lor</td></tr>
</table></div>
<h4>Short vs strong</h4>
<p>Short forms go before the verb: <span class="ex">Te ajut. Îi scriu.</span> Strong forms follow prepositions or add emphasis: <span class="ex">Vino cu mine. Mie îmi place, ție nu.</span></p>
<h4>Clitic doubling</h4>
<p>A person as direct object takes <b>pe</b> and a short pronoun: <span class="ex">Îl văd pe Andrei. O aștept pe Maria.</span> Datives are usually doubled too: <span class="ex">Îi dau lui Andrei cartea. Le scriu părinților.</span></p>
<h4>Pronoun pairs</h4>
<p>Dative comes before accusative: <span class="ex">mi-l, ți-l, i-l, ni-l, vi-l, li-l</span>; with <span class="ex">o</span>: <span class="ex">mi-o, ți-o, i-o, ne-o, v-o, le-o</span>. <span class="ex">Mi-l dai? Mi l-a dat ieri.</span></p>
<div class="de-box"><b>German link:</b> îmi/mie ≈ mir, îți/ție ≈ dir, îl ≈ ihn, îi ≈ ihm. Romanian adds the short form even when the noun is there.</div>`,
dem:`
<div class="tbl"><table>
<tr><th></th><th>m. sg</th><th>f. sg</th><th>m. pl</th><th>f./n. pl</th></tr>
<tr><td>this one</td><td>acesta</td><td>aceasta</td><td>aceștia</td><td>acestea</td></tr>
<tr><td>gen/dat</td><td>acestuia</td><td>acesteia</td><td>acestora</td><td>acestora</td></tr>
<tr><td>that one</td><td>acela</td><td>aceea</td><td>aceia</td><td>acelea</td></tr>
<tr><td>gen/dat</td><td>aceluia</td><td>aceleia</td><td>acelora</td><td>acelora</td></tr>
<tr><td>colloq. this</td><td>ăsta</td><td>asta</td><td>ăștia</td><td>astea</td></tr>
<tr><td>colloq. that</td><td>ăla</td><td>aia</td><td>ăia</td><td>alea</td></tr>
<tr><td>the same</td><td>același</td><td>aceeași</td><td>aceiași</td><td>aceleași</td></tr>
</table></div>
<p>Neuter nouns use the masculine singular and feminine plural forms.</p>
<h4>Standing alone</h4>
<p class="ex">Care pantofi îți plac? — Aceștia. <em>(these ones)</em><br>Am vorbit cu sora lui Dan și i-am dat aceleia cheia. <em>(to that one)</em></p>
<h4>Ideas and facts</h4>
<p>For "this/that" meaning a thing or idea, use the feminine forms: <span class="ex">Asta e o idee bună. Aceasta este problema. De aceea am plecat.</span> <em class="muted">(that's why)</em></p>
<div class="de-box"><b>German link:</b> acesta ≈ dieser, acela ≈ jener / der da. Romanian has no "das" for ideas: it uses <i>asta / aceasta</i>.</div>`,
tt:`
<h4>Before the noun (noun without article)</h4>
<div class="tbl"><table>
<tr><th></th><th>m./n. sg</th><th>f. sg</th><th>m. pl</th><th>f./n. pl</th></tr>
<tr><td>this</td><td>acest</td><td>această</td><td>acești</td><td>aceste</td></tr>
<tr><td>gen/dat</td><td>acestui</td><td>acestei</td><td>acestor</td><td>acestor</td></tr>
<tr><td>that</td><td>acel</td><td>acea</td><td>acei</td><td>acele</td></tr>
<tr><td>gen/dat</td><td>acelui</td><td>acelei</td><td>acelor</td><td>acelor</td></tr>
</table></div>
<p class="ex">acest om, această casă, acești copii, aceste trenuri<br>acel munte, acea zi, acei oameni, acele cărți</p>
<h4>After the noun (noun with article)</h4>
<p class="ex">omul acesta, casa aceasta, copiii aceștia, cărțile acestea<br>muntele acela, ziua aceea, oamenii aceia, cărțile acelea</p>
<p>In gen/dat: <span class="ex">casei acesteia, omului aceluia, copiilor acestora</span>.</p>
<h4>Colloquial (always after the noun)</h4>
<p class="ex">omul ăsta, casa asta, copiii ăștia, cărțile astea<br>omul ăla, casa aia, copiii ăia, cărțile alea</p>
<p>You hear these constantly in speech. In writing, prefer <i>acest/acel</i>.</p>
<div class="de-box"><b>German link:</b> like <i>dieser/diese/dieses</i>, the form changes with gender, number and case: dem Mann dieses ≈ acestui om.</div>`,
poss:`
<div class="tbl"><table>
<tr><th>Owner</th><th>m./n. sg</th><th>f. sg</th><th>m. pl</th><th>f./n. pl</th></tr>
<tr><td>my</td><td>meu</td><td>mea</td><td>mei</td><td>mele</td></tr>
<tr><td>your</td><td>tău</td><td>ta</td><td>tăi</td><td>tale</td></tr>
<tr><td>his/her (formal)</td><td>său</td><td>sa</td><td>săi</td><td>sale</td></tr>
<tr><td>our</td><td>nostru</td><td>noastră</td><td>noștri</td><td>noastre</td></tr>
<tr><td>your pl.</td><td>vostru</td><td>voastră</td><td>voștri</td><td>voastre</td></tr>
<tr><td>their</td><td>lor</td><td>lor</td><td>lor</td><td>lor</td></tr>
</table></div>
<p>The form agrees with the <b>thing owned</b>, and it comes after the noun with its article: <span class="ex">prietenul meu, mașina ta, copiii noștri, cărțile voastre</span>.</p>
<h4>his / her in everyday speech</h4>
<p class="ex">casa lui <em>(his)</em>, casa ei <em>(her)</em>, casa lor <em>(their)</em> — more common than casa sa</p>
<h4>al meu, a mea, ai mei, ale mele</h4>
<p>Use the possessive article when the possessive stands alone or follows a noun without the definite article: <span class="ex">Cartea e a mea. Un prieten al meu. Ai tăi sunt acasă?</span> <em class="muted">(your folks)</em></p>
<h4>Genitive / dative</h4>
<p class="ex">mașina prietenului meu · i-am scris mamei mele · le-am spus prietenilor mei · cadoul surorii tale</p>
<p>Masculine singular stays <i>meu</i>; feminine singular becomes <i>mele, tale, noastre</i>.</p>
<div class="de-box"><b>German link:</b> like <i>mein/meine</i> the form follows the thing owned, but Romanian puts it after the noun: mașina mea ≈ "das Auto meins".</div>`,
rel:`
<h4>care = who / which / that</h4>
<p class="ex">Omul care vorbește e profesor. Trenul care pleacă acum merge la Cluj.</p>
<h4>pe care (direct object)</h4>
<p>Add <i>pe</i> and repeat the object with a short pronoun: <span class="ex">Omul pe care l-am văzut. Cartea pe care am citit-o. Prietenii pe care i-am invitat.</span></p>
<h4>Preposition + care</h4>
<p class="ex">prietenul cu care merg · orașul în care locuiesc · filmul despre care ți-am spus</p>
<h4>căruia / căreia / cărora (dative)</h4>
<p class="ex">Omul căruia i-am dat cheia. Fata căreia i-am scris. Vecinii cărora le-am spus.</p>
<h4>al cărui / a cărei (whose)</h4>
<p><i>al/a/ai/ale</i> agrees with the thing owned, <i>cărui/cărei/căror</i> with the owner:</p>
<p class="ex">prietenul a cărui soră… <em>(soră f., prieten m.)</em><br>femeia al cărei fiu… <em>(fiu m., femeie f.)</em><br>vecinii ale căror copii… <em>(copii pl.)</em></p>
<h4>cine, ce, ceea ce</h4>
<p class="ex">Cine vrea, poate veni. Nu înțeleg ce spui. A plouat toată ziua, ceea ce a fost bine pentru grădină.</p>
<div class="de-box"><b>German link:</b> care ≈ der/die/das, pe care ≈ den/die, căruia/căreia ≈ dem/der, al cărui/a cărei ≈ dessen/deren.</div>`,
neg:`
<div class="tbl"><table>
<tr><th>Word</th><th>Meaning</th><th>Example</th></tr>
<tr><td>nimeni</td><td>nobody</td><td>Nu vine nimeni.</td></tr>
<tr><td>nimănui</td><td>to nobody</td><td>Nu i-am spus nimănui.</td></tr>
<tr><td>nimic</td><td>nothing</td><td>N-am înțeles nimic.</td></tr>
<tr><td>niciodată</td><td>never</td><td>Nu beau niciodată cafea.</td></tr>
<tr><td>nicăieri</td><td>nowhere</td><td>Nu-l găsesc nicăieri.</td></tr>
<tr><td>niciun / nicio</td><td>no (+ noun)</td><td>Nu am niciun frate. Nicio problemă.</td></tr>
<tr><td>niciunul / niciuna</td><td>none</td><td>N-a venit niciunul.</td></tr>
</table></div>
<h4>Double negation</h4>
<p>The verb keeps <b>nu</b> even with another negative word: <span class="ex">Nu știe nimeni. N-am fost niciodată la Iași.</span> At the start of the sentence too: <span class="ex">Nimeni nu știe.</span></p>
<h4>Useful pairs</h4>
<p class="ex">nu mai = no longer: Nu mai fumez.<br>încă nu = not yet: Încă n-am mâncat.<br>nu… decât = only: Nu am decât zece lei.<br>nici eu = me neither</p>
<p><i>niciun</i> and <i>nicio</i> are written as one word.</p>
<div class="de-box"><b>German link:</b> German uses one negation (Niemand kommt). Romanian always adds <i>nu</i>: Nu vine nimeni ≈ "Niemand kommt nicht".</div>`,
qw:`
<div class="tbl"><table>
<tr><th>Word</th><th>Meaning</th><th>Example</th></tr>
<tr><td>ce</td><td>what</td><td>Ce faci?</td></tr>
<tr><td>cine</td><td>who</td><td>Cine e acolo?</td></tr>
<tr><td>pe cine</td><td>whom</td><td>Pe cine cauți?</td></tr>
<tr><td>cui</td><td>to whom</td><td>Cui i-ai dat cheia?</td></tr>
<tr><td>al / a / ai / ale cui</td><td>whose</td><td>A cui e mașina? Ale cui sunt cheile?</td></tr>
<tr><td>care</td><td>which</td><td>Care tren?</td></tr>
<tr><td>unde, de unde</td><td>where, from where</td><td>De unde ești?</td></tr>
<tr><td>încotro</td><td>where to</td><td>Încotro mergi?</td></tr>
<tr><td>când, cum, de ce</td><td>when, how, why</td><td>De ce nu vii?</td></tr>
</table></div>
<h4>cât agrees with the noun</h4>
<p class="ex">Cât costă? · Câtă apă? <em>(f. sg)</em> · Câți ani ai? <em>(m. pl)</em> · Câte ore? Câte trenuri? <em>(f./n. pl)</em></p>
<h4>With prepositions</h4>
<p class="ex">cu cine, la ce oră, pentru ce, despre ce, de când, până când</p>
<div class="de-box"><b>German link:</b> pe cine ≈ wen, cui ≈ wem, al cui ≈ wessen. Like <i>wessen</i>, al/a/ai/ale cui agrees with the thing owned.</div>`,
pres:`
<h4>Regular patterns</h4>
<div class="tbl"><table>
<tr><th></th><th>a lucra (-ez)</th><th>a vorbi (-esc)</th><th>a cânta</th><th>a merge</th></tr>
<tr><td>eu</td><td>lucrez</td><td>vorbesc</td><td>cânt</td><td>merg</td></tr>
<tr><td>tu</td><td>lucrezi</td><td>vorbești</td><td>cânți</td><td>mergi</td></tr>
<tr><td>el/ea</td><td>lucrează</td><td>vorbește</td><td>cântă</td><td>merge</td></tr>
<tr><td>noi</td><td>lucrăm</td><td>vorbim</td><td>cântăm</td><td>mergem</td></tr>
<tr><td>voi</td><td>lucrați</td><td>vorbiți</td><td>cântați</td><td>mergeți</td></tr>
<tr><td>ei/ele</td><td>lucrează</td><td>vorbesc</td><td>cântă</td><td>merg</td></tr>
</table></div>
<h4>Irregular verbs</h4>
<div class="tbl"><table>
<tr><th></th><th>a fi</th><th>a avea</th><th>a vrea</th><th>a putea</th><th>a ști</th><th>a veni</th></tr>
<tr><td>eu</td><td>sunt</td><td>am</td><td>vreau</td><td>pot</td><td>știu</td><td>vin</td></tr>
<tr><td>tu</td><td>ești</td><td>ai</td><td>vrei</td><td>poți</td><td>știi</td><td>vii</td></tr>
<tr><td>el/ea</td><td>este, e</td><td>are</td><td>vrea</td><td>poate</td><td>știe</td><td>vine</td></tr>
<tr><td>noi</td><td>suntem</td><td>avem</td><td>vrem</td><td>putem</td><td>știm</td><td>venim</td></tr>
<tr><td>voi</td><td>sunteți</td><td>aveți</td><td>vreți</td><td>puteți</td><td>știți</td><td>veniți</td></tr>
<tr><td>ei/ele</td><td>sunt</td><td>au</td><td>vor</td><td>pot</td><td>știu</td><td>vin</td></tr>
</table></div>
<div class="tbl"><table>
<tr><th></th><th>a da</th><th>a lua</th><th>a bea</th><th>a mânca</th><th>a face</th><th>a spune</th></tr>
<tr><td>eu</td><td>dau</td><td>iau</td><td>beau</td><td>mănânc</td><td>fac</td><td>spun</td></tr>
<tr><td>tu</td><td>dai</td><td>iei</td><td>bei</td><td>mănânci</td><td>faci</td><td>spui</td></tr>
<tr><td>el/ea</td><td>dă</td><td>ia</td><td>bea</td><td>mănâncă</td><td>face</td><td>spune</td></tr>
<tr><td>noi</td><td>dăm</td><td>luăm</td><td>bem</td><td>mâncăm</td><td>facem</td><td>spunem</td></tr>
<tr><td>voi</td><td>dați</td><td>luați</td><td>beți</td><td>mâncați</td><td>faceți</td><td>spuneți</td></tr>
<tr><td>ei/ele</td><td>dau</td><td>iau</td><td>beau</td><td>mănâncă</td><td>fac</td><td>spun</td></tr>
</table></div>
<h4>Stem changes</h4>
<p>In the <i>tu</i> form, consonants soften before -i: <span class="ex">pot → poți, văd → vezi, ies → ieși, cresc → crești</span>. Stressed o and e often open up in the el/ea form: <span class="ex">port → poartă, pot → poate</span>.</p>
<div class="de-box"><b>German link:</b> the -ez / -esc verbs are like a hidden extra syllable; there is no German parallel, so learn the infinitive with its eu form: a lucra – lucrez.</div>`,
past:`
<h4>Perfect compus (the everyday past)</h4>
<div class="tbl"><table>
<tr><th></th><th>Auxiliary</th><th>Example</th></tr>
<tr><td>eu</td><td>am</td><td>am mers</td></tr>
<tr><td>tu</td><td>ai</td><td>ai mers</td></tr>
<tr><td>el/ea</td><td>a</td><td>a mers</td></tr>
<tr><td>noi</td><td>am</td><td>am mers</td></tr>
<tr><td>voi</td><td>ați</td><td>ați mers</td></tr>
<tr><td>ei/ele</td><td>au</td><td>au mers</td></tr>
</table></div>
<p>Always with <i>a avea</i>, also for movement: <span class="ex">am venit, am fost, au plecat</span>.</p>
<h4>Participles</h4>
<p class="ex">-at: lucrat, mâncat, dat, luat<br>-ut: văzut, avut, putut, vrut, făcut, băut, știut<br>-it: venit, vorbit, dormit, citit<br>-s: mers, spus, scris, pus, dus, înțeles<br>-ât: coborât, urât · a fi → fost</p>
<h4>With pronouns</h4>
<p class="ex">l-am văzut, i-am spus, mi-a plăcut, ne-a sunat, nu l-am văzut<br><i>o</i> goes after the participle: am văzut-o, nu am sunat-o</p>
<h4>Imperfect: background and habits</h4>
<div class="tbl"><table>
<tr><th></th><th>a lucra</th><th>a merge</th><th>a fi</th></tr>
<tr><td>eu</td><td>lucram</td><td>mergeam</td><td>eram</td></tr>
<tr><td>tu</td><td>lucrai</td><td>mergeai</td><td>erai</td></tr>
<tr><td>el/ea</td><td>lucra</td><td>mergea</td><td>era</td></tr>
<tr><td>noi</td><td>lucram</td><td>mergeam</td><td>eram</td></tr>
<tr><td>voi</td><td>lucrați</td><td>mergeați</td><td>erați</td></tr>
<tr><td>ei/ele</td><td>lucrau</td><td>mergeau</td><td>erau</td></tr>
</table></div>
<p class="ex">Când eram copil, mergeam des la bunici. <em>(habit)</em><br>Citeam când a sunat telefonul. <em>(background + event)</em></p>
<h4>For reading only</h4>
<p>Books use the simple past (<span class="ex">merse, făcu, fu</span>) and the pluperfect (<span class="ex">mersesem</span> = I had gone). Recognise them; you rarely need to say them.</p>
<div class="de-box"><b>German link:</b> am mers ≈ ich bin gegangen, but always with "haben". The imperfect is like the Präteritum for scenes and habits: ich las gerade, als…</div>`,
fut:`
<h4>Formal: voi + infinitive</h4>
<div class="tbl"><table>
<tr><th></th><th>voi</th><th>o să</th><th>am să</th></tr>
<tr><td>eu</td><td>voi merge</td><td>o să merg</td><td>am să merg</td></tr>
<tr><td>tu</td><td>vei merge</td><td>o să mergi</td><td>ai să mergi</td></tr>
<tr><td>el/ea</td><td>va merge</td><td>o să meargă</td><td>are să meargă</td></tr>
<tr><td>noi</td><td>vom merge</td><td>o să mergem</td><td>avem să mergem</td></tr>
<tr><td>voi</td><td>veți merge</td><td>o să mergeți</td><td>aveți să mergeți</td></tr>
<tr><td>ei/ele</td><td>vor merge</td><td>o să meargă</td><td>au să meargă</td></tr>
</table></div>
<p><b>o să</b> is what you hear most; <i>o</i> never changes. <b>voi</b> is for writing and formal speech.</p>
<h4>Negation and pronouns</h4>
<p class="ex">nu voi merge · n-o să merg / nu o să merg · n-am să merg<br>îl voi vedea · o să-l văd · am să-ți spun · o să te sun</p>
<h4>Present for plans</h4>
<p class="ex">Mâine merg la munte. Diseară ne vedem.</p>
<div class="de-box"><b>German link:</b> voi merge ≈ ich werde gehen. Like German, Romanian often uses the present for planned things: Morgen fahre ich ≈ Mâine plec.</div>`,
subj:`
<h4>Form: să + present, except el/ea/ei/ele</h4>
<div class="tbl"><table>
<tr><th></th><th>a merge</th><th>a lucra</th><th>a vorbi</th><th>a fi</th><th>a avea</th></tr>
<tr><td>eu</td><td>să merg</td><td>să lucrez</td><td>să vorbesc</td><td>să fiu</td><td>să am</td></tr>
<tr><td>tu</td><td>să mergi</td><td>să lucrezi</td><td>să vorbești</td><td>să fii</td><td>să ai</td></tr>
<tr><td>el/ea</td><td>să meargă</td><td>să lucreze</td><td>să vorbească</td><td>să fie</td><td>să aibă</td></tr>
<tr><td>noi</td><td>să mergem</td><td>să lucrăm</td><td>să vorbim</td><td>să fim</td><td>să avem</td></tr>
<tr><td>voi</td><td>să mergeți</td><td>să lucrați</td><td>să vorbiți</td><td>să fiți</td><td>să aveți</td></tr>
<tr><td>ei/ele</td><td>să meargă</td><td>să lucreze</td><td>să vorbească</td><td>să fie</td><td>să aibă</td></tr>
</table></div>
<p>Third person swaps <i>-e ↔ -ă</i>: <span class="ex">face → să facă, vine → să vină, poate → să poată, mănâncă → să mănânce, cântă → să cânte</span>. Unchanged: <span class="ex">să vrea, să știe, să dea, să ia, să bea</span>.</p>
<h4>When to use it</h4>
<p class="ex">After wanting, needing, trying: Vreau să plec. Trebuie să învăț. Încerc să dorm.<br>Even with the same subject: Vreau să merg <em>(not "vreau a merge")</em>.<br>After impersonal phrases: E bine să… E posibil să… E important să…<br>Purpose and manner: ca să, fără să, înainte să: Am plecat fără să plătesc.<br>Wishes and suggestions: Să mergem! Să ai o zi bună!</p>
<h4>Negation and pronouns</h4>
<p class="ex">să nu: Ți-am spus să nu vii. · să-l văd, să-mi spui, să mă suni</p>
<div class="de-box"><b>German link:</b> Romanian has almost no infinitive after verbs: ich will gehen = vreau să merg; um… zu = ca să; ohne zu = fără să.</div>`,
cond:`
<div class="tbl"><table>
<tr><th>Person</th><th>Auxiliary</th><th>Example</th><th>Reflexive</th></tr>
<tr><td>eu</td><td>aș</td><td>aș merge</td><td>m-aș spăla</td></tr>
<tr><td>tu</td><td>ai</td><td>ai merge</td><td>te-ai spăla</td></tr>
<tr><td>el/ea</td><td>ar</td><td>ar merge</td><td>s-ar spăla</td></tr>
<tr><td>noi</td><td>am</td><td>am merge</td><td>ne-am spăla</td></tr>
<tr><td>voi</td><td>ați</td><td>ați merge</td><td>v-ați spăla</td></tr>
<tr><td>ei/ele</td><td>ar</td><td>ar merge</td><td>s-ar spăla</td></tr>
</table></div>
<p>Auxiliary + infinitive without <i>a</i>: <span class="ex">a face → aș face, a putea → ar putea</span>.</p>
<h4>Polite requests</h4>
<p class="ex">Aș vrea o cafea. Ați putea să mă ajutați? Mi-ar plăcea să vin.</p>
<h4>Dacă-sentences</h4>
<p>Unlike English, both parts use the conditional: <span class="ex">Dacă aș avea timp, aș merge la munte.</span></p>
<h4>Pronouns and negation</h4>
<p class="ex">l-aș vedea, i-aș spune, ți-ar plăcea, ne-ar ajuta<br>n-aș merge (= nu aș merge), nu l-aș cumpăra, nu mi-ar plăcea</p>
<div class="de-box"><b>German link:</b> aș merge ≈ ich würde gehen. "Wenn ich Zeit hätte, würde ich…" also uses the subjunctive in both parts, just like Romanian.</div>`,
imp:`
<h4>Positive, tu</h4>
<p>Most verbs use the el/ea form: <span class="ex">cântă! lucrează! citește! deschide! scrie!</span> Some intransitive verbs use the tu form: <span class="ex">mergi! fugi! dormi! taci!</span></p>
<h4>Irregular</h4>
<p class="ex">a veni → vino! · a face → fă! · a zice → zi! · a duce → du! · a fi → fii! · a aduce → adu! · a da → dă! · a lua → ia! · a bea → bea!</p>
<h4>Positive, voi (and polite)</h4>
<p>Same as the present: <span class="ex">veniți! faceți! spuneți! fiți atenți! Luați loc, vă rog!</span></p>
<h4>Negative</h4>
<p class="ex">tu: nu + infinitive → nu veni! nu face asta! nu fi trist! nu pleca!<br>voi: nu + present → nu veniți! nu plecați!</p>
<h4>With pronouns</h4>
<p>After a positive imperative, joined with a hyphen: <span class="ex">spune-mi! dă-mi-l! ajută-mă! uită-te! du-te! sună-mă!</span><br>Before a negative one: <span class="ex">nu-mi spune! nu te duce! nu mă suna!</span></p>
<h4>Let's…</h4>
<p class="ex">Să mergem! Să nu uităm!</p>
<div class="de-box"><b>German link:</b> the negative tu-form is like an infinitive command in German ("Nicht rauchen!"): nu fuma!</div>`,
refl:`
<div class="tbl"><table>
<tr><th>Person</th><th>Accusative</th><th>Dative</th></tr>
<tr><td>eu</td><td>mă spăl</td><td>îmi amintesc</td></tr>
<tr><td>tu</td><td>te speli</td><td>îți amintești</td></tr>
<tr><td>el/ea</td><td>se spală</td><td>își amintește</td></tr>
<tr><td>noi</td><td>ne spălăm</td><td>ne amintim</td></tr>
<tr><td>voi</td><td>vă spălați</td><td>vă amintiți</td></tr>
<tr><td>ei/ele</td><td>se spală</td><td>își amintesc</td></tr>
</table></div>
<h4>Always reflexive</h4>
<p class="ex">a se gândi (la), a se întâmpla, a se bucura (de), a se teme (de), a se uita (la), a se simți, a se întoarce, a se duce</p>
<h4>Each other</h4>
<p class="ex">Ne vedem mâine. Se iubesc. Vă cunoașteți?</p>
<h4>Impersonal and passive se</h4>
<p class="ex">Se spune că… · Aici se vorbește română. · Cum se spune…? · Nu se poate.<br>The verb agrees with the thing: Se vinde o casă. Se vând apartamente.</p>
<h4>In the past</h4>
<p class="ex">m-am trezit, te-ai gândit, s-a întâmplat, ne-am întâlnit, s-au căsătorit<br>mi-am amintit, și-a cumpărat o mașină</p>
<div class="de-box"><b>German link:</b> mă spăl ≈ ich wasche mich; a se bucura ≈ sich freuen. Watch the dative ones: îmi amintesc ≈ "ich erinnere mir". Se vorbește ≈ man spricht.</div>`,
modal:`
<h4>a putea = can</h4>
<p class="ex">Pot să vin mâine. / Pot veni mâine. <em>(both correct)</em><br>Se poate? — Nu se poate.</p>
<h4>trebuie să = must</h4>
<p><i>trebuie</i> does not change for the person: <span class="ex">Eu trebuie să plec. Noi trebuie să plecăm.</span><br>Past: <span class="ex">a trebuit să plec</span> · Should: <span class="ex">ar trebui să plec</span> · Don't have to: <span class="ex">nu trebuie să</span> (also "must not", by context)</p>
<h4>Allowed, need</h4>
<p class="ex">Am voie să intru? <em>(may I)</em> · Nu ai voie să fumezi aici.<br>Am nevoie de ajutor. <em>(need + noun)</em> · E nevoie să… <em>(it is necessary)</em></p>
<h4>Know how to, have to do</h4>
<p class="ex">Știu să înot. <em>(I can swim)</em> · Am de lucrat. <em>(I have work to do)</em> · Am multe de făcut.</p>
<div class="de-box"><b>German link:</b> pot ≈ ich kann (possible), știu să ≈ ich kann (skill), trebuie să ≈ ich muss, ar trebui să ≈ ich sollte, am voie ≈ ich darf.</div>`,
case:`
<h4>Gender</h4>
<p><b>m.</b> băiat → băieți · <b>f.</b> fată → fete · <b>n.</b> tren → trenuri, scaun → scaune (masc. in singular, fem. in plural)</p>
<h4>Definite article (nominative/accusative)</h4>
<div class="tbl"><table>
<tr><th></th><th>sg</th><th>pl</th></tr>
<tr><td>masculine</td><td>băiatul, fratele</td><td>băieții, frații</td></tr>
<tr><td>feminine</td><td>fata, casa, cartea</td><td>fetele, casele, cărțile</td></tr>
<tr><td>neuter</td><td>trenul, scaunul</td><td>trenurile, scaunele</td></tr>
</table></div>
<h4>Genitive = Dative (one form for both)</h4>
<div class="tbl"><table>
<tr><th></th><th>definite sg</th><th>definite pl</th><th>indefinite</th></tr>
<tr><td>masculine</td><td>băiatului, fratelui</td><td>băieților</td><td>unui băiat · unor băieți</td></tr>
<tr><td>feminine</td><td>fetei, casei, cărții</td><td>fetelor</td><td>unei fete · unor fete</td></tr>
<tr><td>neuter</td><td>trenului</td><td>trenurilor</td><td>unui tren · unor trenuri</td></tr>
</table></div>
<p>Feminine singular: take the plural and add <b>-i</b>: <span class="ex">case → casei, cărți → cărții</span>; nouns in -ie: <span class="ex">familie → familiei</span>. The indefinite form looks like the plural: <span class="ex">unei fete, unei cărți</span>.</p>
<h4>Names</h4>
<p class="ex">lui Ion, lui Andrei, lui Carmen · Mariei, Ioanei <em>(names in -a)</em></p>
<h4>Possessive article al / a / ai / ale</h4>
<p>Agrees with the thing owned. Needed when the genitive does not follow a noun with article directly: <span class="ex">casa băiatului</span> but <span class="ex">o casă a băiatului, casa mare a băiatului, Cartea este a Mariei.</span></p>
<p class="ex">al (m./n. sg) · a (f. sg) · ai (m. pl) · ale (f./n. pl)</p>
<h4>Adjectives</h4>
<p>After the noun the adjective follows the case: <span class="ex">fetei frumoase, fetelor frumoase</span>; masculine singular stays the same: <span class="ex">băiatului înalt</span>. Before the noun it carries the article: <span class="ex">frumoasei fete</span>.</p>
<h4>Accusative of persons</h4>
<p class="ex">O văd pe Maria. Îl caut pe profesor. <em>(pe + short pronoun)</em></p>
<div class="de-box"><b>German link:</b> Romanian merges genitive and dative, like German feminine <i>der Frau</i> (both cases). casa fetei ≈ das Haus des Mädchens; îi dau fetei ≈ ich gebe dem Mädchen.</div>`,
voc:`
<h4>Masculine: -e, -ule</h4>
<p class="ex">prieten → prietene! · vecin → vecine! · Ion → Ioane! · domn → domnule! · om → omule! · Radu → Radule!</p>
<h4>Feminine: unchanged or -o</h4>
<p class="ex">Maria! / Mario! · Ana! / Ano! · doamnă! · Elena!</p>
<p>The <i>-o</i> forms are familiar and can sound rough with nouns (<i>fato!</i>); with names among friends they are normal.</p>
<h4>Plural: -lor</h4>
<p class="ex">Doamnelor și domnilor! · Copiilor! · Dragi prieteni!</p>
<h4>Unchanged</h4>
<p>Many names stay as they are: <span class="ex">Mihai! Andrei! Elena!</span></p>
<h4>Formal address</h4>
<p class="ex">Domnule profesor! · Doamnă doctor! · Domnule director!<br>In letters: Stimate domnule Popescu, · Stimată doamnă Ionescu, · Dragă Maria,</p>
<div class="de-box"><b>German link:</b> German has no vocative ending; Romanian marks the person you call: Herr Professor! = Domnule profesor!</div>`,
num:`
<h4>Gender in 1, 2 and 12</h4>
<p class="ex">un băiat, o fată · doi băieți, două fete, două trenuri <em>(neuter pl. = fem.)</em> · doisprezece / douăsprezece · douăzeci și unu / douăzeci și una · douăzeci și doi / două</p>
<h4>Counting</h4>
<p class="ex">11 unsprezece · 14 paisprezece · 16 șaisprezece · 20 douăzeci · 40 patruzeci · 50 cincizeci · 60 șaizeci · 100 o sută · 200 două sute · 1000 o mie · 2000 două mii · 1.000.000 un milion</p>
<p>In speech: <span class="ex">unșpe, doișpe, cinșpe</span>.</p>
<h4>de after 20 and above</h4>
<p class="ex">douăzeci de lei · 25 de minute · o sută de oameni · o mie de euro · Am 35 de ani.</p>
<p>No <i>de</i> when the last two digits are 01–19: <span class="ex">101 lei, 115 lei, 1012 pași</span>; and under 20: <span class="ex">18 ani</span>.</p>
<h4>Ordinals</h4>
<p class="ex">primul / prima · al doilea / a doua · al treilea / a treia · al patrulea / a patra · al zecelea / a zecea · ultimul / ultima</p>
<h4>Time, dates, prices</h4>
<p class="ex">Cât e ceasul? — E ora trei. · la ora cinci și jumătate · la șapte și un sfert · e patru fără un sfert<br>pe 1 mai (întâi mai) · pe 15 august · în 2026 <em>(în două mii douăzeci și șase)</em><br>12,50 lei = doisprezece lei și cincizeci de bani</p>
<div class="de-box"><b>German link:</b> Romanian counts tens first: einundzwanzig = douăzeci și unu. Decimals use a comma, as in Switzerland: 3,50 lei.</div>`,
comp:`
<h4>Comparative</h4>
<p class="ex">Bernul e mai mic decât Zürichul. · Trenul e mai rapid ca autobuzul. <em>(ca: more colloquial)</em><br>mai puțin scump decât = less expensive than</p>
<h4>Equality</h4>
<p class="ex">la fel de înalt ca (și) mine · tot atât de bun ca</p>
<h4>Superlative: cel mai, agreeing</h4>
<div class="tbl"><table>
<tr><th></th><th>sg</th><th>pl</th></tr>
<tr><td>m./n.</td><td>cel mai bun</td><td>cei mai buni (m.) / cele mai bune (n.)</td></tr>
<tr><td>f.</td><td>cea mai frumoasă</td><td>cele mai frumoase</td></tr>
<tr><td>gen/dat</td><td>celui mai bun · celei mai bune</td><td>celor mai buni</td></tr>
</table></div>
<p class="ex">cel mai bun prieten = prietenul cel mai bun · cea mai frumoasă zi</p>
<h4>No irregular forms</h4>
<p class="ex">bun → mai bun (better) · rău → mai rău (worse) · mult → mai mult (more) · bine → mai bine, cel mai bine</p>
<h4>foarte vs prea</h4>
<p class="ex">foarte scump = very expensive · prea scump = too expensive · extrem de, tare <em>(colloquial)</em></p>
<div class="de-box"><b>German link:</b> no -er / -st endings: besser = mai bun, am besten = cel mai bine, als = decât, so… wie = la fel de… ca.</div>`,
prep:`
<h4>Most prepositions take the accusative</h4>
<p class="ex">în, la, pe, cu, de, din, de la, de pe, pentru, fără, prin, spre, despre, până la, după, între, sub, lângă</p>
<p>A bare noun after them drops the article: <span class="ex">în casă, pe masă, la școală</span>. It keeps it when something follows: <span class="ex">în casa mea, pe masa din bucătărie</span>. <i>cu</i> often keeps it: <span class="ex">cu trenul, cu mașina</span>.</p>
<h4>în vs la</h4>
<p><b>în</b> = inside: <span class="ex">în cameră, în oraș, în România</span>. <b>la</b> = at a place, event or person: <span class="ex">la școală, la birou, la concert, la mare, la munte, la doctor, la Maria</span>.</p>
<h4>From</h4>
<p><b>din</b> = out of: <span class="ex">din casă, din Elveția</span>. <b>de la</b> = from a place or person: <span class="ex">de la birou, de la mama</span>. <b>de pe</b> = off a surface: <span class="ex">de pe masă</span>.</p>
<h4>pe</h4>
<p class="ex">pe masă <em>(on)</em>, pe stradă, pe 5 mai <em>(dates)</em>, Îl văd pe Ion <em>(person as object)</em></p>
<h4>+ Dative</h4>
<p class="ex">datorită prietenului meu, mulțumită ajutorului, conform regulii, potrivit legii</p>
<h4>+ Genitive</h4>
<p class="ex">în fața casei, în spatele blocului, din cauza ploii, împotriva vântului, în timpul filmului, deasupra mesei, în jurul lacului</p>
<p>With pronouns, use the possessive form: <span class="ex">în fața mea, împotriva noastră, din cauza ta</span>.</p>
<div class="de-box"><b>German link:</b> din cauza + Gen ≈ wegen + Genitiv; datorită + Dat ≈ dank + Dativ; în timpul ≈ während.</div>`,
conj:`
<h4>Linking clauses</h4>
<p><b>și</b> and · <b>dar / însă</b> but · <b>iar</b> and/whereas (contrast between two subjects) · <b>ci</b> but rather (after a negation) · <b>sau / ori</b> or · <b>nici… nici</b> neither… nor · <b>deci / așa că</b> so</p>
<p class="ex">E scump, dar e bun.<br>Eu beau cafea, iar el bea ceai.<br>Nu e roșu, ci albastru.<br>Nu beau nici cafea, nici ceai.</p>
<h4>că / să / ca să</h4>
<p class="ex">Știu că vii. <em>(fact)</em><br>Vreau să vii. <em>(wish, + subjunctive)</em><br>Am venit ca să te ajut. <em>(purpose)</em></p>
<h4>Because / although</h4>
<p class="ex">Stau acasă pentru că / fiindcă / deoarece plouă.<br>Am ieșit, deși / cu toate că ploua.<br>Merg, chiar dacă e frig.</p>
<h4>Time</h4>
<p class="ex">când, până când, după ce, înainte să, în timp ce</p>
<h4>dacă = if / whether</h4>
<p class="ex">Dacă plouă, rămân acasă. Nu știu dacă vine.</p>
<div class="de-box"><b>German link:</b> că ≈ dass, ca să ≈ damit / um… zu, dacă ≈ wenn / ob, deși ≈ obwohl, iar ≈ während (contrast).</div>`,
ff:`
<h4>Traps for English speakers</h4>
<div class="tbl"><table>
<tr><th>Romanian</th><th>means</th><th>not</th></tr>
<tr><td>actual</td><td>current</td><td>actual = real</td></tr>
<tr><td>eventual</td><td>possibly</td><td>eventually = în cele din urmă</td></tr>
<tr><td>a pretinde</td><td>to claim, demand</td><td>pretend = a se preface</td></tr>
<tr><td>magazin</td><td>shop</td><td>magazine = revistă</td></tr>
<tr><td>librărie</td><td>bookshop</td><td>library = bibliotecă</td></tr>
<tr><td>sensibil</td><td>sensitive</td><td>sensible = rezonabil</td></tr>
<tr><td>a asista (la)</td><td>to attend</td><td>assist = a ajuta</td></tr>
<tr><td>costum</td><td>suit</td><td>costume = costum de carnaval</td></tr>
<tr><td>agendă</td><td>planner, diary</td><td>agenda = ordinea de zi</td></tr></table></div>
<div class="de-only"><h4>Traps for German speakers</h4>
<div class="tbl"><table>
<tr><th>Romanian</th><th>means</th><th>not</th></tr>
<tr><td>termen</td><td>deadline, term</td><td>Termin = programare</td></tr>
<tr><td>pensie</td><td>pension (retirement)</td><td>Pension = pensiune</td></tr>
<tr><td>chef</td><td>party; mood (am chef de…)</td><td>Chef = șef</td></tr>
<tr><td>gimnaziu</td><td>lower secondary school</td><td>Gymnasium = liceu</td></tr>
<tr><td>brav</td><td>brave</td><td>brav = cuminte</td></tr>
</table></div></div>
<div class="de-box"><b>Good news:</b> some English traps are true friends for you: actual ≈ aktuell, eventual ≈ eventuell, rată ≈ Rate (instalment), prospect ≈ Prospekt.</div>`,
};

const VOCAB = [
  {id:'family',  name:'Family & relationships', ro:'familia'},
  {id:'food',    name:'Food & restaurants',     ro:'mâncarea'},
  {id:'shopping',name:'Shopping & money',       ro:'cumpărăturile'},
  {id:'clothes', name:'Clothes',                ro:'hainele'},
  {id:'home',    name:'Home & renting',         ro:'locuința'},
  {id:'town',    name:'Town & directions',      ro:'orașul'},
  {id:'travel',  name:'Travel & transport',     ro:'călătoriile'},
  {id:'health',  name:'Health & the doctor',    ro:'sănătatea'},
  {id:'weather', name:'Weather & seasons',      ro:'vremea'},
  {id:'time',    name:'Time & appointments',    ro:'timpul'},
  {id:'work',    name:'Work & the office',      ro:'munca'},
  {id:'hobbies', name:'Hobbies & sport',        ro:'timpul liber'},
  {id:'culture', name:'Romanian culture & holidays', ro:'tradițiile'},
];

/* NOUNS:BEGIN — generated by scripts/build-nouns.js from data/ro/nouns-core.txt; do not edit by hand.
   Noun forms from Wiktionary (https://en.wiktionary.org), via kaikki.org, adapted. Licence: CC BY-SA 4.0
   (https://creativecommons.org/licenses/by-sa/4.0/). Row: [gender, gloss, theme, pl, def, defpl, gd, gdpl, igd]. */
const NOUNS={"om":["m","person, man","family","oameni","omul","oamenii","omului","oamenilor","om"],
"femeie":["f","woman","family","femei","femeia","femeile","femeii","femeilor","femei"],
"bărbat":["m","man","family","bărbați","bărbatul","bărbații","bărbatului","bărbaților","bărbat"],
"copil":["m","child","family","copii","copilul","copiii","copilului","copiilor","copil"],
"mamă":["f","mother","family","mame","mama","mamele","mamei","mamelor","mame"],
"tată":["m","father","family","tați","tatăl","tații","tatălui","taților","tată"],
"frate":["m","brother","family","frați","fratele","frații","fratelui","fraților","frate"],
"soră":["f","sister","family","surori","sora","surorile","surorii","surorilor","surori"],
"fiu":["m","son","family","fii","fiul","fiii","fiului","fiilor","fiu"],
"fiică":["f","daughter","family","fiice","fiica","fiicele","fiicei","fiicelor","fiice"],
"bunic":["m","grandfather","family","bunici","bunicul","bunicii","bunicului","bunicilor","bunic"],
"bunică":["f","grandmother","family","bunici","bunica","bunicile","bunicii","bunicilor","bunici"],
"unchi":["m","uncle","family","unchi","unchiul","unchii","unchiului","unchilor","unchi"],
"mătușă":["f","aunt","family","mătuși","mătușa","mătușile","mătușii","mătușilor","mătuși"],
"văr":["m","cousin (male)","family","veri","vărul","verii","vărului","verilor","văr"],
"verișoară":["f","cousin (female)","family","verișoare","verișoara","verișoarele","verișoarei","verișoarelor","verișoare"],
"nepot":["m","nephew, grandson","family","nepoți","nepotul","nepoții","nepotului","nepoților","nepot"],
"nepoată":["f","niece, granddaughter","family","nepoate","nepoata","nepoatele","nepoatei","nepoatelor","nepoate"],
"soț":["m","husband","family","soți","soțul","soții","soțului","soților","soț"],
"soție":["f","wife","family","soții","soția","soțiile","soției","soțiilor","soții"],
"părinte":["m","parent","family","părinți","părintele","părinții","părintelui","părinților","părinte"],
"familie":["f","family","family","familii","familia","familiile","familiei","familiilor","familii"],
"prieten":["m","friend (male)","family","prieteni","prietenul","prietenii","prietenului","prietenilor","prieten"],
"prietenă":["f","friend (female)","family","prietene","prietena","prietenele","prietenei","prietenelor","prietene"],
"vecin":["m","neighbour (male)","family","vecini","vecinul","vecinii","vecinului","vecinilor","vecin"],
"vecină":["f","neighbour (female)","family","vecine","vecina","vecinele","vecinei","vecinelor","vecine"],
"băiat":["m","boy","family","băieți","băiatul","băieții","băiatului","băieților","băiat"],
"fată":["f","girl","family","fete","fata","fetele","fetei","fetelor","fete"],
"nuntă":["f","wedding","family","nunți","nunta","nunțile","nunții","nunților","nunți"],
"naștere":["f","birth","family","nașteri","nașterea","nașterile","nașterii","nașterilor","nașteri"],
"iubit":["m","boyfriend","family","iubiți","iubitul","iubiții","iubitului","iubiților","iubit"],
"iubită":["f","girlfriend","family","iubite","iubita","iubitele","iubitei","iubitelor","iubite"],
"socru":["m","father-in-law","family","socri","socrul","socrii","socrului","socrilor","socru"],
"soacră":["f","mother-in-law","family","soacre","soacra","soacrele","soacrei","soacrelor","soacre"],
"bebeluș":["m","baby","family","bebeluși","bebelușul","bebelușii","bebelușului","bebelușilor","bebeluș"],
"domn":["m","gentleman, Mr","family","domni","domnul","domnii","domnului","domnilor","domn"],
"doamnă":["f","lady, Mrs","family","doamne","doamna","doamnele","doamnei","doamnelor","doamne"],
"mâncare":["f","food","food","mâncăruri","mâncarea","mâncărurile","mâncării","mâncărurilor","mâncări"],
"pâine":["f","bread","food","pâini","pâinea","pâinile","pâinii","pâinilor","pâini"],
"apă":["f","water","food","ape","apa","apele","apei","apelor","ape"],
"vin":["n","wine","food","vinuri","vinul","vinurile","vinului","vinurilor","vin"],
"bere":["f","beer","food","beri","berea","berile","berii","berilor","beri"],
"cafea":["f","coffee","food","cafele","cafeaua","cafelele","cafelei","cafelelor","cafele"],
"ceai":["n","tea","food","ceaiuri","ceaiul","ceaiurile","ceaiului","ceaiurilor","ceai"],
"lapte":["n","milk","food","lăpturi","laptele","lăpturile","laptelui","lăpturilor","lapte"],
"brânză":["f","cheese","food","brânzeturi","brânza","brânzeturile","brânzei","brânzeturilor","brânze"],
"ou":["n","egg","food","ouă","oul","ouăle","oului","ouălor","ou"],
"carne":["f","meat","food","cărnuri","carnea","cărnurile","cărnii","cărnurilor","cărni"],
"pui":["m","chicken","food","pui","puiul","puii","puiului","puilor","pui"],
"pește":["m","fish","food","pești","peștele","peștii","peștelui","peștilor","pește"],
"supă":["f","soup","food","supe","supa","supele","supei","supelor","supe"],
"ciorbă":["f","sour soup","food","ciorbe","ciorba","ciorbele","ciorbei","ciorbelor","ciorbe"],
"salată":["f","salad","food","salate","salata","salatele","salatei","salatelor","salate"],
"legumă":["f","vegetable","food","legume","leguma","legumele","legumei","legumelor","legume"],
"fruct":["n","fruit","food","fructe","fructul","fructele","fructului","fructelor","fruct"],
"măr":["n","apple","food","mere","mărul","merele","mărului","merelor","măr"],
"pară":["f","pear","food","pere","para","perele","perei","perelor","pere"],
"portocală":["f","orange","food","portocale","portocala","portocalele","portocalei","portocalelor","portocale"],
"banană":["f","banana","food","banane","banana","bananele","bananei","bananelor","banane"],
"roșie":["f","tomato","food","roșii","roșia","roșiile","roșiei","roșiilor","roșii"],
"cartof":["m","potato","food","cartofi","cartoful","cartofii","cartofului","cartofilor","cartof"],
"ceapă":["f","onion","food","cepe","ceapa","cepele","cepei","cepelor","cepe"],
"usturoi":["m","garlic","food","usturoi","usturoiul","usturoii","usturoiului","usturoilor","usturoi"],
"morcov":["m","carrot","food","morcovi","morcovul","morcovii","morcovului","morcovilor","morcov"],
"castravete":["m","cucumber","food","castraveți","castravetele","castraveții","castravetelui","castraveților","castravete"],
"ardei":["m","pepper","food","ardei","ardeiul","ardeii","ardeiului","ardeilor","ardei"],
"sare":["f","salt","food","săruri","sarea","sărurile","sării","sărurilor","sări"],
"ulei":["n","oil","food","uleiuri","uleiul","uleiurile","uleiului","uleiurilor","ulei"],
"unt":["n","butter","food","unturi","untul","unturile","untului","unturilor","unt"],
"prăjitură":["f","cake","food","prăjituri","prăjitura","prăjiturile","prăjiturii","prăjiturilor","prăjituri"],
"tort":["n","cake (layered)","food","torturi","tortul","torturile","tortului","torturilor","tort"],
"ciocolată":["f","chocolate","food","ciocolate","ciocolata","ciocolatele","ciocolatei","ciocolatelor","ciocolate"],
"prânz":["n","lunch","food","prânzuri","prânzul","prânzurile","prânzului","prânzurilor","prânz"],
"cină":["f","dinner","food","cine","cina","cinele","cinei","cinelor","cine"],
"masă":["f","table, meal","food","mese","masa","mesele","mesei","meselor","mese"],
"restaurant":["n","restaurant","food","restaurante","restaurantul","restaurantele","restaurantului","restaurantelor","restaurant"],
"chelner":["m","waiter","food","chelneri","chelnerul","chelnerii","chelnerului","chelnerilor","chelner"],
"meniu":["n","menu","food","meniuri","meniul","meniurile","meniului","meniurilor","meniu"],
"farfurie":["f","plate","food","farfurii","farfuria","farfuriile","farfuriei","farfuriilor","farfurii"],
"pahar":["n","glass","food","pahare","paharul","paharele","paharului","paharelor","pahar"],
"ceașcă":["f","cup","food","cești","ceașca","ceștile","ceștii","ceștilor","cești"],
"lingură":["f","spoon","food","linguri","lingura","lingurile","lingurii","lingurilor","linguri"],
"furculiță":["f","fork","food","furculițe","furculița","furculițele","furculiței","furculițelor","furculițe"],
"cuțit":["n","knife","food","cuțite","cuțitul","cuțitele","cuțitului","cuțitelor","cuțit"],
"sticlă":["f","bottle","food","sticle","sticla","sticlele","sticlei","sticlelor","sticle"],
"rețetă":["f","recipe","food","rețete","rețeta","rețetele","rețetei","rețetelor","rețete"],
"bucătar":["m","cook","food","bucătari","bucătarul","bucătarii","bucătarului","bucătarilor","bucătar"],
"gust":["n","taste","food","gusturi","gustul","gusturile","gustului","gusturilor","gust"],
"sarma":["f","stuffed cabbage roll","food","sarmale","sarmaua","sarmalele","sarmalei","sarmalelor","sarmale"],
"mămăligă":["f","polenta","food","mămăligi","mămăliga","mămăligile","mămăligii","mămăligilor","mămăligi"],
"magazin":["n","shop","shopping","magazine","magazinul","magazinele","magazinului","magazinelor","magazin"],
"piață":["f","market","shopping","piețe","piața","piețele","pieței","piețelor","piețe"],
"leu":["m","leu (currency)","shopping","lei","leul","leii","leului","leilor","leu"],
"ban":["m","ban (coin)","shopping","bani","banul","banii","banului","banilor","ban"],
"preț":["n","price","shopping","prețuri","prețul","prețurile","prețului","prețurilor","preț"],
"bon":["n","receipt","shopping","bonuri","bonul","bonurile","bonului","bonurilor","bon"],
"coș":["n","basket","shopping","coșuri","coșul","coșurile","coșului","coșurilor","coș"],
"pungă":["f","bag (plastic)","shopping","pungi","punga","pungile","pungii","pungilor","pungi"],
"sacoșă":["f","shopping bag","shopping","sacoșe","sacoșa","sacoșele","sacoșei","sacoșelor","sacoșe"],
"reducere":["f","discount","shopping","reduceri","reducerea","reducerile","reducerii","reducerilor","reduceri"],
"ofertă":["f","offer","shopping","oferte","oferta","ofertele","ofertei","ofertelor","oferte"],
"card":["n","card","shopping","carduri","cardul","cardurile","cardului","cardurilor","card"],
"cont":["n","account","shopping","conturi","contul","conturile","contului","conturilor","cont"],
"bancă":["f","bank","shopping","bănci","banca","băncile","băncii","băncilor","bănci"],
"vânzător":["m","shop assistant (male)","shopping","vânzători","vânzătorul","vânzătorii","vânzătorului","vânzătorilor","vânzător"],
"vânzătoare":["f","shop assistant (female)","shopping","vânzătoare","vânzătoarea","vânzătoarele","vânzătoarei","vânzătoarelor","vânzătoare"],
"client":["m","customer","shopping","clienți","clientul","clienții","clientului","clienților","client"],
"cumpărătură":["f","purchase","shopping","cumpărături","cumpărătura","cumpărăturile","cumpărăturii","cumpărăturilor","cumpărături"],
"produs":["n","product","shopping","produse","produsul","produsele","produsului","produselor","produs"],
"cadou":["n","present, gift","shopping","cadouri","cadoul","cadourile","cadoului","cadourilor","cadou"],
"mărime":["f","size","shopping","mărimi","mărimea","mărimile","mărimii","mărimilor","mărimi"],
"cutie":["f","box","shopping","cutii","cutia","cutiile","cutiei","cutiilor","cutii"],
"bucată":["f","piece","shopping","bucăți","bucata","bucățile","bucății","bucăților","bucăți"],
"chitanță":["f","receipt","shopping","chitanțe","chitanța","chitanțele","chitanței","chitanțelor","chitanțe"],
"factură":["f","invoice, bill","shopping","facturi","factura","facturile","facturii","facturilor","facturi"],
"haină":["f","coat, garment","clothes","haine","haina","hainele","hainei","hainelor","haine"],
"cămașă":["f","shirt","clothes","cămăși","cămașa","cămășile","cămășii","cămășilor","cămăși"],
"bluză":["f","blouse","clothes","bluze","bluza","bluzele","bluzei","bluzelor","bluze"],
"pantalon":["m","trousers","clothes","pantaloni","pantalonul","pantalonii","pantalonului","pantalonilor","pantalon"],
"fustă":["f","skirt","clothes","fuste","fusta","fustele","fustei","fustelor","fuste"],
"pantof":["m","shoe","clothes","pantofi","pantoful","pantofii","pantofului","pantofilor","pantof"],
"gheată":["f","boot","clothes","ghete","gheata","ghetele","ghetei","ghetelor","ghete"],
"șosetă":["f","sock","clothes","șosete","șoseta","șosetele","șosetei","șosetelor","șosete"],
"pulover":["n","sweater","clothes","pulovere","puloverul","puloverele","puloverului","puloverelor","pulover"],
"geacă":["f","jacket","clothes","geci","geaca","gecile","gecii","gecilor","geci"],
"palton":["n","overcoat","clothes","paltoane","paltonul","paltoanele","paltonului","paltoanelor","palton"],
"pălărie":["f","hat","clothes","pălării","pălăria","pălăriile","pălăriei","pălăriilor","pălării"],
"căciulă":["f","winter cap","clothes","căciuli","căciula","căciulile","căciulii","căciulilor","căciuli"],
"mănușă":["f","glove","clothes","mănuși","mănușa","mănușile","mănușii","mănușilor","mănuși"],
"cravată":["f","tie","clothes","cravate","cravata","cravatele","cravatei","cravatelor","cravate"],
"curea":["f","belt","clothes","curele","cureaua","curelele","curelei","curelelor","curele"],
"geantă":["f","bag, handbag","clothes","genți","geanta","gențile","genții","genților","genți"],
"buzunar":["n","pocket","clothes","buzunare","buzunarul","buzunarele","buzunarului","buzunarelor","buzunar"],
"nasture":["m","button","clothes","nasturi","nasturele","nasturii","nasturelui","nasturilor","nasture"],
"costum":["n","suit","clothes","costume","costumul","costumele","costumului","costumelor","costum"],
"tricou":["n","T-shirt","clothes","tricouri","tricoul","tricourile","tricoului","tricourilor","tricou"],
"ceas":["n","watch, clock","clothes","ceasuri","ceasul","ceasurile","ceasului","ceasurilor","ceas"],
"inel":["n","ring","clothes","inele","inelul","inelele","inelului","inelelor","inel"],
"casă":["f","house","home","case","casa","casele","casei","caselor","case"],
"apartament":["n","flat, apartment","home","apartamente","apartamentul","apartamentele","apartamentului","apartamentelor","apartament"],
"bloc":["n","block of flats","home","blocuri","blocul","blocurile","blocului","blocurilor","bloc"],
"cameră":["f","room","home","camere","camera","camerele","camerei","camerelor","camere"],
"bucătărie":["f","kitchen","home","bucătării","bucătăria","bucătăriile","bucătăriei","bucătăriilor","bucătării"],
"baie":["f","bathroom","home","băi","baia","băile","băii","băilor","băi"],
"dormitor":["n","bedroom","home","dormitoare","dormitorul","dormitoarele","dormitorului","dormitoarelor","dormitor"],
"sufragerie":["f","living room","home","sufragerii","sufrageria","sufrageriile","sufrageriei","sufrageriilor","sufragerii"],
"balcon":["n","balcony","home","balcoane","balconul","balcoanele","balconului","balcoanelor","balcon"],
"ușă":["f","door","home","uși","ușa","ușile","ușii","ușilor","uși"],
"fereastră":["f","window","home","ferestre","fereastra","ferestrele","ferestrei","ferestrelor","ferestre"],
"geam":["n","window pane","home","geamuri","geamul","geamurile","geamului","geamurilor","geam"],
"perete":["m","wall","home","pereți","peretele","pereții","peretelui","pereților","perete"],
"podea":["f","floor","home","podele","podeaua","podelele","podelei","podelelor","podele"],
"tavan":["n","ceiling","home","tavane/tavanuri","tavanul","tavanele/tavanurile","tavanului","tavanelor/tavanurilor","tavan"],
"scară":["f","staircase, ladder","home","scări","scara","scările","scării","scărilor","scări"],
"etaj":["n","floor, storey","home","etaje","etajul","etajele","etajului","etajelor","etaj"],
"cheie":["f","key","home","chei","cheia","cheile","cheii","cheilor","chei"],
"pat":["n","bed","home","paturi","patul","paturile","patului","paturilor","pat"],
"scaun":["n","chair","home","scaune","scaunul","scaunele","scaunului","scaunelor","scaun"],
"fotoliu":["n","armchair","home","fotolii","fotoliul","fotoliile","fotoliului","fotoliilor","fotoliu"],
"canapea":["f","sofa","home","canapele","canapeaua","canapelele","canapelei","canapelelor","canapele"],
"dulap":["n","wardrobe, cupboard","home","dulapuri","dulapul","dulapurile","dulapului","dulapurilor","dulap"],
"raft":["n","shelf","home","rafturi","raftul","rafturile","raftului","rafturilor","raft"],
"lampă":["f","lamp","home","lămpi","lampa","lămpile","lămpii","lămpilor","lămpi"],
"oglindă":["f","mirror","home","oglinzi","oglinda","oglinzile","oglinzii","oglinzilor","oglinzi"],
"frigider":["n","fridge","home","frigidere","frigiderul","frigiderele","frigiderului","frigiderelor","frigider"],
"chirie":["f","rent","home","chirii","chiria","chiriile","chiriei","chiriilor","chirii"],
"proprietar":["m","landlord, owner","home","proprietari","proprietarul","proprietarii","proprietarului","proprietarilor","proprietar"],
"chiriaș":["m","tenant","home","chiriași","chiriașul","chiriașii","chiriașului","chiriașilor","chiriaș"],
"contract":["n","contract","home","contracte","contractul","contractele","contractului","contractelor","contract"],
"grădină":["f","garden","home","grădini","grădina","grădinile","grădinii","grădinilor","grădini"],
"curte":["f","yard","home","curți","curtea","curțile","curții","curților","curți"],
"acoperiș":["n","roof","home","acoperișuri","acoperișul","acoperișurile","acoperișului","acoperișurilor","acoperiș"],
"lumină":["f","light","home","lumini","lumina","luminile","luminii","luminilor","lumini"],
"covor":["n","carpet","home","covoare","covorul","covoarele","covorului","covoarelor","covor"],
"perdea":["f","curtain","home","perdele","perdeaua","perdelele","perdelei","perdelelor","perdele"],
"pernă":["f","pillow","home","perne","perna","pernele","pernei","pernelor","perne"],
"plapumă":["f","duvet","home","plăpumi","plapuma","plăpumile","plăpumii","plăpumilor","plăpumi"],
"prosop":["n","towel","home","prosoape","prosopul","prosoapele","prosopului","prosoapelor","prosop"],
"săpun":["n","soap","home","săpunuri","săpunul","săpunurile","săpunului","săpunurilor","săpun"],
"oraș":["n","town, city","town","orașe","orașul","orașele","orașului","orașelor","oraș"],
"sat":["n","village","town","sate","satul","satele","satului","satelor","sat"],
"stradă":["f","street","town","străzi","strada","străzile","străzii","străzilor","străzi"],
"bulevard":["n","boulevard","town","bulevarde","bulevardul","bulevardele","bulevardului","bulevardelor","bulevard"],
"parc":["n","park","town","parcuri","parcul","parcurile","parcului","parcurilor","parc"],
"pod":["n","bridge","town","poduri","podul","podurile","podului","podurilor","pod"],
"colț":["n","corner","town","colțuri","colțul","colțurile","colțului","colțurilor","colț"],
"intersecție":["f","crossroads","town","intersecții","intersecția","intersecțiile","intersecției","intersecțiilor","intersecții"],
"semafor":["n","traffic light","town","semafoare","semaforul","semafoarele","semaforului","semafoarelor","semafor"],
"trotuar":["n","pavement","town","trotuare","trotuarul","trotuarele","trotuarului","trotuarelor","trotuar"],
"clădire":["f","building","town","clădiri","clădirea","clădirile","clădirii","clădirilor","clădiri"],
"biserică":["f","church","town","biserici","biserica","bisericile","bisericii","bisericilor","biserici"],
"muzeu":["n","museum","town","muzee","muzeul","muzeele","muzeului","muzeelor","muzeu"],
"teatru":["n","theatre","town","teatre","teatrul","teatrele","teatrului","teatrelor","teatru"],
"cinema":["n","cinema","town","cinemauri","cinemaul","cinemaurile","cinemaului","cinemaurilor","cinema"],
"bibliotecă":["f","library","town","biblioteci","biblioteca","bibliotecile","bibliotecii","bibliotecilor","biblioteci"],
"școală":["f","school","town","școli","școala","școlile","școlii","școlilor","școli"],
"spital":["n","hospital","town","spitale","spitalul","spitalele","spitalului","spitalelor","spital"],
"farmacie":["f","pharmacy","town","farmacii","farmacia","farmaciile","farmaciei","farmaciilor","farmacii"],
"poștă":["f","post office","town","poște","poșta","poștele","poștei","poștelor","poște"],
"primărie":["f","town hall","town","primării","primăria","primăriile","primăriei","primăriilor","primării"],
"poliție":["f","police","town","poliții","poliția","polițiile","poliției","polițiilor","poliții"],
"hotel":["n","hotel","town","hotele","hotelul","hotelele","hotelului","hotelelor","hotel"],
"cafenea":["f","café","town","cafenele","cafeneaua","cafenelele","cafenelei","cafenelelor","cafenele"],
"centru":["n","centre","town","centre","centrul","centrele","centrului","centrelor","centru"],
"cartier":["n","neighbourhood","town","cartiere","cartierul","cartierele","cartierului","cartierelor","cartier"],
"adresă":["f","address","town","adrese","adresa","adresele","adresei","adreselor","adrese"],
"hartă":["f","map","town","hărți","harta","hărțile","hărții","hărților","hărți"],
"drum":["n","road, way","town","drumuri","drumul","drumurile","drumului","drumurilor","drum"],
"monument":["n","monument","town","monumente","monumentul","monumentele","monumentului","monumentelor","monument"],
"statuie":["f","statue","town","statui","statuia","statuile","statuii","statuilor","statui"],
"călătorie":["f","journey, trip","travel","călătorii","călătoria","călătoriile","călătoriei","călătoriilor","călătorii"],
"tren":["n","train","travel","trenuri","trenul","trenurile","trenului","trenurilor","tren"],
"gară":["f","railway station","travel","gări","gara","gările","gării","gărilor","gări"],
"autobuz":["n","bus","travel","autobuze","autobuzul","autobuzele","autobuzului","autobuzelor","autobuz"],
"tramvai":["n","tram","travel","tramvaie","tramvaiul","tramvaiele","tramvaiului","tramvaielor","tramvai"],
"metrou":["n","underground","travel","metrouri","metroul","metrourile","metroului","metrourilor","metrou"],
"mașină":["f","car","travel","mașini","mașina","mașinile","mașinii","mașinilor","mașini"],
"taxi":["n","taxi","travel","taxiuri","taxiul","taxiurile","taxiului","taxiurilor","taxi"],
"avion":["n","plane","travel","avioane","avionul","avioanele","avionului","avioanelor","avion"],
"aeroport":["n","airport","travel","aeroporturi","aeroportul","aeroporturile","aeroportului","aeroporturilor","aeroport"],
"bilet":["n","ticket","travel","bilete","biletul","biletele","biletului","biletelor","bilet"],
"peron":["n","platform","travel","peroane","peronul","peroanele","peronului","peroanelor","peron"],
"vagon":["n","carriage","travel","vagoane","vagonul","vagoanele","vagonului","vagoanelor","vagon"],
"loc":["n","seat, place","travel","locuri","locul","locurile","locului","locurilor","loc"],
"bagaj":["n","luggage","travel","bagaje","bagajul","bagajele","bagajului","bagajelor","bagaj"],
"valiză":["f","suitcase","travel","valize","valiza","valizele","valizei","valizelor","valize"],
"rucsac":["n","rucksack","travel","rucsacuri","rucsacul","rucsacurile","rucsacului","rucsacurilor","rucsac"],
"pașaport":["n","passport","travel","pașapoarte","pașaportul","pașapoartele","pașaportului","pașapoartelor","pașaport"],
"buletin":["n","identity card","travel","buletine","buletinul","buletinele","buletinului","buletinelor","buletin"],
"graniță":["f","border","travel","granițe","granița","granițele","graniței","granițelor","granițe"],
"excursie":["f","trip, excursion","travel","excursii","excursia","excursiile","excursiei","excursiilor","excursii"],
"turist":["m","tourist","travel","turiști","turistul","turiștii","turistului","turiștilor","turist"],
"ghid":["m","guide","travel","ghizi","ghidul","ghizii","ghidului","ghizilor","ghid"],
"rezervare":["f","booking","travel","rezervări","rezervarea","rezervările","rezervării","rezervărilor","rezervări"],
"sosire":["f","arrival","travel","sosiri","sosirea","sosirile","sosirii","sosirilor","sosiri"],
"întârziere":["f","delay","travel","întârzieri","întârzierea","întârzierile","întârzierii","întârzierilor","întârzieri"],
"stație":["f","stop (bus, tram)","travel","stații","stația","stațiile","stației","stațiilor","stații"],
"șofer":["m","driver","travel","șoferi","șoferul","șoferii","șoferului","șoferilor","șofer"],
"bicicletă":["f","bicycle","travel","biciclete","bicicleta","bicicletele","bicicletei","bicicletelor","biciclete"],
"munte":["m","mountain","travel","munți","muntele","munții","muntelui","munților","munte"],
"mare":["f","sea","travel","mări","marea","mările","mării","mărilor","mări"],
"plajă":["f","beach","travel","plaje","plaja","plajele","plajei","plajelor","plaje"],
"râu":["n","river","travel","râuri","râul","râurile","râului","râurilor","râu"],
"lac":["n","lake","travel","lacuri","lacul","lacurile","lacului","lacurilor","lac"],
"pădure":["f","forest","travel","păduri","pădurea","pădurile","pădurii","pădurilor","păduri"],
"țară":["f","country","travel","țări","țara","țările","țării","țărilor","țări"],
"doctor":["m","doctor","health","doctori","doctorul","doctorii","doctorului","doctorilor","doctor"],
"medic":["m","doctor","health","medici","medicul","medicii","medicului","medicilor","medic"],
"asistentă":["f","nurse","health","asistente","asistenta","asistentele","asistentei","asistentelor","asistente"],
"boală":["f","illness","health","boli","boala","bolile","bolii","bolilor","boli"],
"durere":["f","pain","health","dureri","durerea","durerile","durerii","durerilor","dureri"],
"febră":["f","fever","health","febre","febra","febrele","febrei","febrelor","febre"],
"răceală":["f","cold","health","răceli","răceala","răcelile","răcelii","răcelilor","răceli"],
"medicament":["n","medicine","health","medicamente","medicamentul","medicamentele","medicamentului","medicamentelor","medicament"],
"pastilă":["f","pill","health","pastile","pastila","pastilele","pastilei","pastilelor","pastile"],
"programare":["f","appointment","health","programări","programarea","programările","programării","programărilor","programări"],
"cap":["n","head","health","capete","capul","capetele","capului","capetelor","cap"],
"gât":["n","neck, throat","health","gâturi","gâtul","gâturile","gâtului","gâturilor","gât"],
"ochi":["m","eye","health","ochi","ochiul","ochii","ochiului","ochilor","ochi"],
"ureche":["f","ear","health","urechi","urechea","urechile","urechii","urechilor","urechi"],
"nas":["n","nose","health","nasuri","nasul","nasurile","nasului","nasurilor","nas"],
"gură":["f","mouth","health","guri","gura","gurile","gurii","gurilor","guri"],
"dinte":["m","tooth","health","dinți","dintele","dinții","dintelui","dinților","dinte"],
"mână":["f","hand","health","mâini","mâna","mâinile","mâinii","mâinilor","mâini"],
"braț":["n","arm","health","brațe","brațul","brațele","brațului","brațelor","braț"],
"deget":["n","finger","health","degete","degetul","degetele","degetului","degetelor","deget"],
"picior":["n","leg, foot","health","picioare","piciorul","picioarele","piciorului","picioarelor","picior"],
"genunchi":["m","knee","health","genunchi","genunchiul","genunchii","genunchiului","genunchilor","genunchi"],
"spate":["n","back","health","spate","spatele","spatele","spatelui","spatelor","spate"],
"burtă":["f","belly","health","burți","burta","burțile","burții","burților","burți"],
"stomac":["n","stomach","health","stomacuri","stomacul","stomacurile","stomacului","stomacurilor","stomac"],
"inimă":["f","heart","health","inimi","inima","inimile","inimii","inimilor","inimi"],
"corp":["n","body","health","corpuri","corpul","corpurile","corpului","corpurilor","corp"],
"sânge":["n","blood","health","sângiuri","sângele","sângiurile","sângelui","sângiurilor","sânge"],
"dentist":["m","dentist","health","dentiști","dentistul","dentiștii","dentistului","dentiștilor","dentist"],
"analiză":["f","test (medical)","health","analize","analiza","analizele","analizei","analizelor","analize"],
"urgență":["f","emergency","health","urgențe","urgența","urgențele","urgenței","urgențelor","urgențe"],
"ambulanță":["f","ambulance","health","ambulanțe","ambulanța","ambulanțele","ambulanței","ambulanțelor","ambulanțe"],
"vreme":["f","weather","weather","vremuri/vremi","vremea","vremurile/vremile","vremii","vremurilor/vremilor","vremi"],
"soare":["m","sun","weather","sori","soarele","sorii","soarelui","sorilor","soare"],
"ploaie":["f","rain","weather","ploi","ploaia","ploile","ploii","ploilor","ploi"],
"zăpadă":["f","snow","weather","zăpezi","zăpada","zăpezile","zăpezii","zăpezilor","zăpezi"],
"vânt":["n","wind","weather","vânturi","vântul","vânturile","vântului","vânturilor","vânt"],
"nor":["m","cloud","weather","nori","norul","norii","norului","norilor","nor"],
"furtună":["f","storm","weather","furtuni","furtuna","furtunile","furtunii","furtunilor","furtuni"],
"ceață":["f","fog","weather","cețuri","ceața","cețurile","ceții","cețurilor","ceți"],
"cer":["n","sky","weather","ceruri","cerul","cerurile","cerului","cerurilor","cer"],
"temperatură":["f","temperature","weather","temperaturi","temperatura","temperaturile","temperaturii","temperaturilor","temperaturi"],
"anotimp":["n","season","weather","anotimpuri","anotimpul","anotimpurile","anotimpului","anotimpurilor","anotimp"],
"primăvară":["f","spring","weather","primăveri","primăvara","primăverile","primăverii","primăverilor","primăveri"],
"vară":["f","summer","weather","veri","vara","verile","verii","verilor","veri"],
"toamnă":["f","autumn","weather","toamne","toamna","toamnele","toamnei","toamnelor","toamne"],
"iarnă":["f","winter","weather","ierni","iarna","iernile","iernii","iernilor","ierni"],
"frig":["n","cold","weather","friguri","frigul","frigurile","frigului","frigurilor","frig"],
"căldură":["f","heat","weather","călduri","căldura","căldurile","căldurii","căldurilor","călduri"],
"umbrelă":["f","umbrella","weather","umbrele","umbrela","umbrelele","umbrelei","umbrelelor","umbrele"],
"stea":["f","star","weather","stele","steaua","stelele","stelei","stelelor","stele"],
"lună":["f","moon, month","weather","luni","luna","lunile","lunii","lunilor","luni"],
"timp":["n","time","time","timpuri","timpul","timpurile","timpului","timpurilor","timp"],
"oră":["f","hour","time","ore","ora","orele","orei","orelor","ore"],
"minut":["n","minute","time","minute","minutul","minutele","minutului","minutelor","minut"],
"secundă":["f","second","time","secunde","secunda","secundele","secundei","secundelor","secunde"],
"zi":["f","day","time","zile","ziua","zilele","zilei","zilelor","zile"],
"noapte":["f","night","time","nopți","noaptea","nopțile","nopții","nopților","nopți"],
"dimineață":["f","morning","time","dimineți","dimineața","diminețile","dimineții","dimineților","dimineți"],
"seară":["f","evening","time","seri","seara","serile","serii","serilor","seri"],
"după-amiază":["f","afternoon","time","după-amiezi","după-amiaza","după-amiezile","după-amiezii","după-amiezilor","după-amiezi"],
"săptămână":["f","week","time","săptămâni","săptămâna","săptămânile","săptămânii","săptămânilor","săptămâni"],
"an":["m","year","time","ani","anul","anii","anului","anilor","an"],
"dată":["f","date","time","date","data","datele","datei","datelor","date"],
"calendar":["n","calendar","time","calendare","calendarul","calendarele","calendarului","calendarelor","calendar"],
"termen":["n","deadline","time","termene","termenul","termenele","termenului","termenelor","termen"],
"întâlnire":["f","meeting","time","întâlniri","întâlnirea","întâlnirile","întâlnirii","întâlnirilor","întâlniri"],
"weekend":["n","weekend","time","weekenduri","weekendul","weekendurile","weekendului","weekendurilor","weekend"],
"sfârșit":["n","end","time","sfârșituri","sfârșitul","sfârșiturile","sfârșitului","sfârșiturilor","sfârșit"],
"început":["n","beginning","time","începuturi","începutul","începuturile","începutului","începuturilor","început"],
"moment":["n","moment","time","momente","momentul","momentele","momentului","momentelor","moment"],
"pauză":["f","break","time","pauze","pauza","pauzele","pauzei","pauzelor","pauze"],
"duminică":["f","Sunday","time","duminici","duminica","duminicile","duminicii","duminicilor","duminici"],
"sâmbătă":["f","Saturday","time","sâmbete","sâmbăta","sâmbetele","sâmbetei","sâmbetelor","sâmbete"],
"muncă":["f","work","work","munci","munca","muncile","muncii","muncilor","munci"],
"serviciu":["n","job","work","servicii","serviciul","serviciile","serviciului","serviciilor","serviciu"],
"slujbă":["f","job","work","slujbe","slujba","slujbele","slujbei","slujbelor","slujbe"],
"birou":["n","office, desk","work","birouri","biroul","birourile","biroului","birourilor","birou"],
"firmă":["f","company","work","firme","firma","firmele","firmei","firmelor","firme"],
"companie":["f","company","work","companii","compania","companiile","companiei","companiilor","companii"],
"șef":["m","boss (male)","work","șefi","șeful","șefii","șefului","șefilor","șef"],
"șefă":["f","boss (female)","work","șefe","șefa","șefele","șefei","șefelor","șefe"],
"coleg":["m","colleague (male)","work","colegi","colegul","colegii","colegului","colegilor","coleg"],
"colegă":["f","colleague (female)","work","colege","colega","colegele","colegei","colegelor","colege"],
"salariu":["n","salary","work","salarii","salariul","salariile","salariului","salariilor","salariu"],
"ședință":["f","meeting","work","ședințe","ședința","ședințele","ședinței","ședințelor","ședințe"],
"proiect":["n","project","work","proiecte","proiectul","proiectele","proiectului","proiectelor","proiect"],
"raport":["n","report","work","raporturi","raportul","raporturile","raportului","raporturilor","raport"],
"document":["n","document","work","documente","documentul","documentele","documentului","documentelor","document"],
"calculator":["n","computer","work","calculatoare","calculatorul","calculatoarele","calculatorului","calculatoarelor","calculator"],
"telefon":["n","phone","work","telefoane","telefonul","telefoanele","telefonului","telefoanelor","telefon"],
"mesaj":["n","message","work","mesaje","mesajul","mesajele","mesajului","mesajelor","mesaj"],
"scrisoare":["f","letter","work","scrisori","scrisoarea","scrisorile","scrisorii","scrisorilor","scrisori"],
"e-mail":["n","e-mail","work","e-mailuri","e-mailul","e-mailurile","e-mailului","e-mailurilor","e-mail"],
"problemă":["f","problem","work","probleme","problema","problemele","problemei","problemelor","probleme"],
"soluție":["f","solution","work","soluții","soluția","soluțiile","soluției","soluțiilor","soluții"],
"întrebare":["f","question","work","întrebări","întrebarea","întrebările","întrebării","întrebărilor","întrebări"],
"răspuns":["n","answer","work","răspunsuri","răspunsul","răspunsurile","răspunsului","răspunsurilor","răspuns"],
"idee":["f","idea","work","idei","ideea","ideile","ideii","ideilor","idei"],
"decizie":["f","decision","work","decizii","decizia","deciziile","deciziei","deciziilor","decizii"],
"experiență":["f","experience","work","experiențe","experiența","experiențele","experienței","experiențelor","experiențe"],
"meserie":["f","trade, profession","work","meserii","meseria","meseriile","meseriei","meseriilor","meserii"],
"profesor":["m","teacher (male)","work","profesori","profesorul","profesorii","profesorului","profesorilor","profesor"],
"profesoară":["f","teacher (female)","work","profesoare","profesoara","profesoarele","profesoarei","profesoarelor","profesoare"],
"inginer":["m","engineer","work","ingineri","inginerul","inginerii","inginerului","inginerilor","inginer"],
"avocat":["m","lawyer","work","avocați","ul","avocații","ului","avocaților","avocat"],
"interviu":["n","interview","work","interviuri","interviul","interviurile","interviului","interviurilor","interviu"],
"concediu":["n","leave","work","concedii","concediuul","concediile","concediuului","concediilor","concediu"],
"program":["n","schedule, working hours","work","programe","programul","programele","programului","programelor","program"],
"clientă":["f","customer (female)","work","cliente","clienta","clientele","clientei","clientelor","cliente"],
"hobby":["n","hobby","hobbies","hobby-uri","hobby-ul","hobby-urile","hobby-ului","hobby-urilor","hobby"],
"sport":["n","sport","hobbies","sporturi","sportul","sporturile","sportului","sporturilor","sport"],
"meci":["n","match","hobbies","meciuri","meciul","meciurile","meciului","meciurilor","meci"],
"echipă":["f","team","hobbies","echipe","echipa","echipele","echipei","echipelor","echipe"],
"joc":["n","game","hobbies","jocuri","jocul","jocurile","jocului","jocurilor","joc"],
"carte":["f","book","hobbies","cărți","cartea","cărțile","cărții","cărților","cărți"],
"roman":["n","novel","hobbies","romane","romanul","romanele","romanului","romanelor","roman"],
"film":["n","film","hobbies","filme","filmul","filmele","filmului","filmelor","film"],
"muzică":["f","music","hobbies","muzici","muzica","muzicile","muzicii","muzicilor","muzici"],
"cântec":["n","song","hobbies","cântece","cântecul","cântecele","cântecului","cântecelor","cântec"],
"concert":["n","concert","hobbies","concerte","concertul","concertele","concertului","concertelor","concert"],
"chitară":["f","guitar","hobbies","chitare","chitara","chitarele","chitarei","chitarelor","chitare"],
"pian":["n","piano","hobbies","piane","pianul","pianele","pianului","pianelor","pian"],
"pictură":["f","painting","hobbies","picturi","pictura","picturile","picturii","picturilor","picturi"],
"fotografie":["f","photo","hobbies","fotografii","fotografia","fotografiile","fotografiei","fotografiilor","fotografii"],
"alergare":["f","running","hobbies","alergări","alergarea","alergările","alergării","alergărilor","alergări"],
"drumeție":["f","hike","hobbies","drumeții","drumeția","drumețiile","drumeției","drumețiilor","drumeții"],
"cort":["n","tent","hobbies","corturi","cortul","corturile","cortului","corturilor","cort"],
"petrecere":["f","party","hobbies","petreceri","petrecerea","petrecerile","petrecerii","petrecerilor","petreceri"],
"dans":["n","dance","hobbies","dansuri","dansul","dansurile","dansului","dansurilor","dans"],
"câine":["m","dog","hobbies","câini","câinele","câinii","câinelui","câinilor","câine"],
"pisică":["f","cat","hobbies","pisici","pisica","pisicile","pisicii","pisicilor","pisici"],
"cal":["m","horse","hobbies","cai","calul","caii","calului","cailor","cal"],
"pasăre":["f","bird","hobbies","păsări","pasărea","păsările","păsării","păsărilor","păsări"],
"floare":["f","flower","hobbies","flori","floarea","florile","florii","florilor","flori"],
"copac":["m","tree","hobbies","copaci","copacul","copacii","copacului","copacilor","copac"],
"sărbătoare":["f","holiday, celebration","culture","sărbători","sărbătoarea","sărbătorile","sărbătorii","sărbătorilor","sărbători"],
"tradiție":["f","tradition","culture","tradiții","tradiția","tradițiile","tradiției","tradițiilor","tradiții"],
"obicei":["n","custom","culture","obiceiuri","obiceiul","obiceiurile","obiceiului","obiceiurilor","obicei"],
"limbă":["f","language","culture","limbi","limba","limbile","limbii","limbilor","limbi"],
"cuvânt":["n","word","culture","cuvinte","cuvântul","cuvintele","cuvântului","cuvintelor","cuvânt"],
"istorie":["f","history","culture","istorii","istoria","istoriile","istoriei","istoriilor","istorii"],
"poveste":["f","story","culture","povești","povestea","poveștile","poveștii","poveștilor","povești"],
"poezie":["f","poem","culture","poezii","poezia","poeziile","poeziei","poeziilor","poezii"],
"artă":["f","art","culture","arte","arta","artele","artei","artelor","arte"],
"cultură":["f","culture","culture","culturi","cultura","culturile","culturii","culturilor","culturi"],
"popor":["n","people, nation","culture","popoare","poporul","popoarele","poporului","popoarelor","popor"],
"țăran":["m","peasant","culture","țărani","țăranul","țăranii","țăranului","țăranilor","țăran"],
"regiune":["f","region","culture","regiuni","regiunea","regiunile","regiunii","regiunilor","regiuni"],
"capitală":["f","capital","culture","capitale","capitala","capitalele","capitalei","capitalelor","capitale"],
"castel":["n","castle","culture","castele","castelul","castelele","castelului","castelelor","castel"],
"mănăstire":["f","monastery","culture","mănăstiri","mănăstirea","mănăstirile","mănăstirii","mănăstirilor","mănăstiri"],
"colind":["n","carol","culture","colinde","colindul","colindele","colindului","colindelor","colind"],
"cozonac":["m","sweet bread","culture","cozonaci","cozonacul","cozonacii","cozonacului","cozonacilor","cozonac"],
"nume":["n","name","culture","nume","numele","numele","numelui","numelor","nume"],
"lucru":["n","thing","culture","lucruri","lucrul","lucrurile","lucrului","lucrurilor","lucru"],
"viață":["f","life","culture","vieți","viața","viețile","vieții","vieților","vieți"],
"lume":["f","world, people","culture","lumi","lumea","lumile","lumii","lumilor","lumi"],
"dragoste":["f","love","culture","dragoste","dragostea","dragostele","dragostei","dragostelor","dragoste"],
"prietenie":["f","friendship","culture","prietenii","prietenia","prieteniile","prieteniei","prieteniilor","prietenii"],
"noroc":["n","luck","culture","noroace","norocul","noroacele","norocului","noroacelor","noroc"],
"dor":["n","longing","culture","doruri","dorul","dorurile","dorului","dorurilor","dor"],
"vis":["n","dream","culture","visuri/vise","visul","visurile/visele","visului","visurilor/viselor","vis"],
"gând":["n","thought","culture","gânduri","gândul","gândurile","gândului","gândurilor","gând"],
"sfat":["n","advice","culture","sfaturi","sfatul","sfaturile","sfatului","sfaturilor","sfat"],
"grijă":["f","care, worry","culture","griji","grija","grijile","grijii","grijilor","griji"],
"bucurie":["f","joy","culture","bucurii","bucuria","bucuriile","bucuriei","bucuriilor","bucurii"],
"greșeală":["f","mistake","culture","greșeli","greșeala","greșelile","greșelii","greșelilor","greșeli"],
"exemplu":["n","example","culture","exemple","exemplul","exemplele","exemplului","exemplelor","exemplu"],
"parte":["f","part","culture","părți","partea","părțile","părții","părților","părți"],
"număr":["n","number","culture","numere","numărul","numerele","numărului","numerelor","număr"],
"lecție":["f","lesson","culture","lecții","lecția","lecțiile","lecției","lecțiilor","lecții"],
"exercițiu":["n","exercise","culture","exerciții","exercițiul","exercițiile","exercițiului","exercițiilor","exercițiu"],
"student":["m","student","culture","studenți","studentul","studenții","studentului","studenților","student"],
"elev":["m","pupil","culture","elevi","elevul","elevii","elevului","elevilor","elev"],
"clasă":["f","class","culture","clase","clasa","clasele","clasei","claselor","clase"],
"examen":["n","exam","culture","examene","examenul","examenele","examenului","examenelor","examen"]};
/* NOUNS:END */

/* VERBS:BEGIN */
// Generated by scripts/build-dict.js from Wiktionary (CC BY-SA 4.0) — do not edit.
// Row: infinitive (without "a") | gloss | past participle | present ×6 | imperfect ×6 | subjunctive ×6 (without "să") | imperative tu,voi
const VERBS=["fi|be|fost|sunt,ești,este,suntem,sunteți,sunt|eram,erai,era,eram,erați,erau|fiu,fii,fie,fim,fiți,fie|fii,fiți",
"vrea|want|vrut|vreau,vrei,vrea,vrem,vreți,vor|vream,vreai,vrea,vream,vreați,vreau|vreau,vrei,vrea,vrem,vreți,vrea|vrei,vreți",
"face|do, act|făcut|fac,faci,face,facem,faceți,fac|făceam,făceai,făcea,făceam,făceați,făceau|fac,faci,facă,facem,faceți,facă|fă,faceți",
"ști|know|știut|știu,știi,știe,știm,știți,știu|știam,știai,știa,știam,știați,știau|știu,știi,știe,știm,știți,știe|știe,știți",
"putea|be able to; can, could, may|putut|pot,poți,poate,putem,puteți,pot|puteam,puteai,putea,puteam,puteați,puteau|pot,poți,poată,putem,puteți,poată|poate,puteți",
"avea|have|avut|am,ai,are,avem,aveți,au|aveam,aveai,avea,aveam,aveați,aveau|am,ai,aibă,avem,aveți,aibă|ai,aveți",
"crede|believe|crezut|cred,crezi,crede,credem,credeți,cred|credeam,credeai,credea,credeam,credeați,credeau|cred,crezi,creadă,credem,credeți,creadă|crede,credeți",
"spune|say|spus|spun,spui,spune,spunem,spuneți,spun|spuneam,spuneai,spunea,spuneam,spuneați,spuneau|spun,spui,spună,spunem,spuneți,spună|spune,spuneți",
"vedea|see|văzut|văd,vezi,vede,vedem,vedeți,văd|vedeam,vedeai,vedea,vedeam,vedeați,vedeau|văd,vezi,vadă,vedem,vedeți,vadă|vezi,vedeți",
"merge|walk|mers|merg,mergi,merge,mergem,mergeți,merg|mergeam,mergeai,mergea,mergeam,mergeați,mergeau|merg,mergi,meargă,mergem,mergeți,meargă|mergi,mergeți",
"vorbi|speak|vorbit|vorbesc,vorbești,vorbește,vorbim,vorbiți,vorbesc|vorbeam,vorbeai,vorbea,vorbeam,vorbeați,vorbeau|vorbesc,vorbești,vorbească,vorbim,vorbiți,vorbească|vorbește,vorbiți",
"sta|stay|stat|stau,stai,stă,stăm,stați,stau|stăteam,stăteai,stătea,stăteam,stăteați,stăteau|stau,stai,stea,stăm,stați,stea|stai,stați",
"pleca|leave, depart|plecat|plec,pleci,pleacă,plecăm,plecați,pleacă|plecam,plecai,pleca,plecam,plecați,plecau|plec,pleci,plece,plecăm,plecați,plece|pleacă,plecați",
"ruga|ask politely, to say please|rugat|rog,rogi,roagă,rugăm,rugați,roagă|rugam,rugai,ruga,rugam,rugați,rugau|rog,rogi,roage,rugăm,rugați,roage|roagă,rugați",
"zice|say, tell|zis|zic,zici,zice,zicem,ziceți,zic|ziceam,ziceai,zicea,ziceam,ziceați,ziceau|zic,zici,zică,zicem,ziceți,zică|zi,ziceți",
"plăcea|please|plăcut|plac,placi,place,plăcem,plăceți,plac|plăceam,plăceai,plăcea,plăceam,plăceați,plăceau|plac,placi,placă,plăcem,plăceți,placă|place,plăceți",
"simți|feel|simțit|simt,simți,simte,simțim,simțiți,simt|simțeam,simțeai,simțea,simțeam,simțeați,simțeau|simt,simți,simtă,simțim,simțiți,simtă|simte,simțiți",
"aștepta|wait|așteptat|aștept,aștepți,așteaptă,așteptăm,așteptați,așteaptă|așteptam,așteptai,aștepta,așteptam,așteptați,așteptau|aștept,aștepți,aștepte,așteptăm,așteptați,aștepte|așteaptă,așteptați",
"încerca|try, to attempt|încercat|încerc,încerci,încearcă,încercăm,încercați,încearcă|încercam,încercai,încerca,încercam,încercați,încercau|încerc,încerci,încerce,încercăm,încercați,încerce|încearcă,încercați",
"înțelege|understand|înțeles|înțeleg,înțelegi,înțelege,înțelegem,înțelegeți,înțeleg|înțelegeam,înțelegeai,înțelegea,înțelegeam,înțelegeați,înțelegeau|înțeleg,înțelegi,înțeleagă,înțelegem,înțelegeți,înțeleagă|înțelege,înțelegeți",
"ajuta|help|ajutat|ajut,ajuți,ajută,ajutăm,ajutați,ajută|ajutam,ajutai,ajuta,ajutam,ajutați,ajutau|ajut,ajuți,ajute,ajutăm,ajutați,ajute|ajută,ajutați",
"găsi|find (locate)|găsit|găsesc,găsești,găsește,găsim,găsiți,găsesc|găseam,găseai,găsea,găseam,găseați,găseau|găsesc,găsești,găsească,găsim,găsiți,găsească|găsește,găsiți",
"pune|put|pus|pun,pui,pune,punem,puneți,pun|puneam,puneai,punea,puneam,puneați,puneau|pun,pui,pună,punem,puneți,pună|pune,puneți",
"exista|exist|existat|exist,exiști,există,existăm,existați,există|existam,existai,exista,existam,existați,existau|exist,exiști,existe,existăm,existați,existe|există,existați",
"arăta|show|arătat|arăt,arăți,arată,arătăm,arătați,arată|arătam,arătai,arăta,arătam,arătați,arătau|arăt,arăți,arate,arătăm,arătați,arate|arată,arătați",
"întoarce|return, come back|întors|întorc,întorci,întoarce,întoarcem,întoarceți,întorc|întorceam,întorceai,întorcea,întorceam,întorceați,întorceau|întorc,întorci,întoarcă,întoarcem,întoarceți,întoarcă|întoarce,întoarceți",
"lăsa|leave|lăsat|las,lași,lasă,lăsăm,lăsați,lasă|lăsam,lăsai,lăsa,lăsam,lăsați,lăsau|las,lași,lase,lăsăm,lăsați,lase|lasă,lăsați",
"afla|find out, get wind of|aflat|aflu,afli,află,aflăm,aflați,află|aflam,aflai,afla,aflam,aflați,aflau|aflu,afli,afle,aflăm,aflați,afle|află,aflați",
"gândi|think|gândit|gândesc,gândești,gândește,gândim,gândiți,gândesc|gândeam,gândeai,gândea,gândeam,gândeați,gândeau|gândesc,gândești,gândească,gândim,gândiți,gândească|gândește,gândiți",
"ține|hold|ținut|țin,ții,ține,ținem,țineți,țin|țineam,țineai,ținea,țineam,țineați,țineau|țin,ții,țină,ținem,țineți,țină|ține,țineți",
"asculta|listen|ascultat|ascult,asculți,ascultă,ascultăm,ascultați,ascultă|ascultam,ascultai,asculta,ascultam,ascultați,ascultau|ascult,asculți,asculte,ascultăm,ascultați,asculte|ascultă,ascultați",
"întreba|ask|întrebat|întreb,întrebi,întreabă,întrebăm,întrebați,întreabă|întrebam,întrebai,întreba,întrebam,întrebați,întrebau|întreb,întrebi,întrebe,întrebăm,întrebați,întrebe|întreabă,întrebați",
"intra|enter, go in|intrat|intru,intri,intră,intrăm,intrați,intră|intram,intrai,intra,intram,intrați,intrau|intru,intri,intre,intrăm,intrați,intre|intră,intrați",
"începe|begin, to commence|început|încep,începi,începe,începem,începeți,încep|începeam,începeai,începea,începeam,începeați,începeau|încep,începi,înceapă,începem,începeți,înceapă|începe,începeți",
"aduce|bring|adus|aduc,aduci,aduce,aducem,aduceți,aduc|aduceam,aduceai,aducea,aduceam,aduceați,aduceau|aduc,aduci,aducă,aducem,aduceți,aducă|adu,aduceți",
"rămâne|remain, be left, stay behind|rămas|rămân,rămâi,rămâne,rămânem,rămâneți,rămân|rămâneam,rămâneai,rămânea,rămâneam,rămâneați,rămâneau|rămân,rămâi,rămână,rămânem,rămâneți,rămână|rămâi,rămâneți",
"cunoaște|know (a person)|cunoscut|cunosc,cunoști,cunoaște,cunoaștem,cunoașteți,cunosc|cunoșteam,cunoșteai,cunoștea,cunoșteam,cunoșteați,cunoșteau|cunosc,cunoști,cunoască,cunoaștem,cunoașteți,cunoască|cunoaște,cunoașteți",
"ieși|exit, to get out|ieșit|ies,ieși,iese,ieșim,ieșiți,ies|ieșeam,ieșeai,ieșea,ieșeam,ieșeați,ieșeau|ies,ieși,iasă,ieșim,ieșiți,iasă|ieși,ieșiți",
"căuta|search (for), seek|căutat|caut,cauți,caută,căutăm,căutați,caută|căutam,căutai,căuta,căutam,căutați,căutau|caut,cauți,caute,căutăm,căutați,caute|caută,căutați",
"însemna|mean, signify, imply, indicate|însemnat|însemn,însemni,înseamnă,însemnăm,însemnați,înseamnă|însemnam,însemnai,însemna,însemnam,însemnați,însemnau|însemn,însemni,însemne,însemnăm,însemnați,însemne|înseamnă,însemnați",
"uita|forget|uitat|uit,uiți,uită,uităm,uitați,uită|uitam,uitai,uita,uitam,uitați,uitau|uit,uiți,uite,uităm,uitați,uite|uită,uitați",
"lua|take|luat|iau,iei,ia,luăm,luați,iau|luam,luai,lua,luam,luați,luau|iau,iei,ia,luăm,luați,ia|ia,luați",
"trece|pass through|trecut|trec,treci,trece,trecem,treceți,trec|treceam,treceai,trecea,treceam,treceați,treceau|trec,treci,treacă,trecem,treceți,treacă|treci,treceți",
"lucra|work|lucrat|lucrez,lucrezi,lucrează,lucrăm,lucrați,lucrează|lucram,lucrai,lucra,lucram,lucrați,lucrau|lucrez,lucrezi,lucreze,lucrăm,lucrați,lucreze|lucrează,lucrați",
"auzi|hear (to perceive with the ear)|auzit|aud,auzi,aude,auzim,auziți,aud|auzeam,auzeai,auzea,auzeam,auzeați,auzeau|aud,auzi,audă,auzim,auziți,audă|aude,auziți",
"veni|come|venit|vin,vii,vine,venim,veniți,vin|veneam,veneai,venea,veneam,veneați,veneau|vin,vii,vină,venim,veniți,vină|vino,veniți",
"primi|receive, to get|primit|primesc,primești,primește,primim,primiți,primesc|primeam,primeai,primea,primeam,primeați,primeau|primesc,primești,primească,primim,primiți,primească|primește,primiți",
"dori|want, to wish (to feel a need for)|dorit|doresc,dorești,dorește,dorim,doriți,doresc|doream,doreai,dorea,doream,doreați,doreau|doresc,dorești,dorească,dorim,doriți,dorească|dorește,doriți",
"mânca|eat|mâncat|mănânc,mănânci,mănâncă,mâncăm,mâncați,mănâncă|mâncam,mâncai,mânca,mâncam,mâncați,mâncau|mănânc,mănânci,mănânce,mâncăm,mâncați,mănânce|mănâncă,mâncați",
"deveni|become|devenit|devin,devii,devine,devenim,deveniți,devin|deveneam,deveneai,devenea,deveneam,deveneați,deveneau|devin,devii,devină,devenim,deveniți,devină|devino,deveniți",
"spera|hope|sperat|sper,speri,speră,sperăm,sperați,speră|speram,sperai,spera,speram,sperați,sperau|sper,speri,spere,sperăm,sperați,spere|speră,sperați",
"suna|ring or produce a sound in general|sunat|sun,suni,sună,sunăm,sunați,sună|sunam,sunai,suna,sunam,sunați,sunau|sun,suni,sune,sunăm,sunați,sune|sună,sunați",
"folosi|use, employ|folosit|folosesc,folosești,folosește,folosim,folosiți,folosesc|foloseam,foloseai,folosea,foloseam,foloseați,foloseau|folosesc,folosești,folosească,folosim,folosiți,folosească|folosește,folosiți",
"scoate|remove, take out, subtract, bring out, pull out…|scos|scot,scoți,scoate,scoatem,scoateți,scot|scoteam,scoteai,scotea,scoteam,scoteați,scoteau|scot,scoți,scoată,scoatem,scoateți,scoată|scoate,scoateți",
"plăti|pay|plătit|plătesc,plătești,plătește,plătim,plătiți,plătesc|plăteam,plăteai,plătea,plăteam,plăteați,plăteau|plătesc,plătești,plătească,plătim,plătiți,plătească|plătește,plătiți",
"muri|die|murit|mor,mori,moare,murim,muriți,mor|muream,mureai,murea,muream,mureați,mureau|mor,mori,moară,murim,muriți,moară|mori,muriți",
"opri|stop the movement of something|oprit|opresc,oprești,oprește,oprim,opriți,opresc|opream,opreai,oprea,opream,opreați,opreau|opresc,oprești,oprească,oprim,opriți,oprească|oprește,opriți",
"trăi|live, to exist|trăit|trăiesc,trăiești,trăiește,trăim,trăiți,trăiesc|trăiam,trăiai,trăia,trăiam,trăiați,trăiau|trăiesc,trăiești,trăiască,trăim,trăiți,trăiască|trăiește,trăiți",
"termina|finish, complete|terminat|termin,termini,termină,terminăm,terminați,termină|terminam,terminai,termina,terminam,terminați,terminau|termin,termini,termine,terminăm,terminați,termine|termină,terminați",
"trage|pull, draw, drag|tras|trag,tragi,trage,tragem,trageți,trag|trăgeam,trăgeai,trăgea,trăgeam,trăgeați,trăgeau|trag,tragi,tragă,tragem,trageți,tragă|trage,trageți",
"pierde|lose|pierdut|pierd,pierzi,pierde,pierdem,pierdeți,pierd|pierdeam,pierdeai,pierdea,pierdeam,pierdeați,pierdeau|pierd,pierzi,piardă,pierdem,pierdeți,piardă|pierde,pierdeți",
"omorî|kill|omorât|omor,omori,omoară,omorâm,omorâți,omoară|omoram,omorai,omora,omoram,omorați,omorau|omor,omori,omoare,omorâm,omorâți,omoare|omoară,omorâți",
"conta|count, be an example of something|contat|contez,contezi,contează,contăm,contați,contează|contam,contai,conta,contam,contați,contau|contez,contezi,conteze,contăm,contați,conteze|contează,contați",
"ucide|murder|ucis|ucid,ucizi,ucide,ucidem,ucideți,ucid|ucideam,ucideai,ucidea,ucideam,ucideați,ucideau|ucid,ucizi,ucidă,ucidem,ucideți,ucidă|ucide,ucideți",
"trimite|send|trimis|trimit,trimiți,trimite,trimitem,trimiteți,trimit|trimiteam,trimiteai,trimitea,trimiteam,trimiteați,trimiteau|trimit,trimiți,trimită,trimitem,trimiteți,trimită|trimite,trimiteți",
"privi|look, gaze, regard, watch, behold|privit|privesc,privești,privește,privim,priviți,privesc|priveam,priveai,privea,priveam,priveați,priveau|privesc,privești,privească,privim,priviți,privească|privește,priviți",
"întâlni|meet|întâlnit|întâlnesc,întâlnești,întâlnește,întâlnim,întâlniți,întâlnesc|întâlneam,întâlneai,întâlnea,întâlneam,întâlneați,întâlneau|întâlnesc,întâlnești,întâlnească,întâlnim,întâlniți,întâlnească|întâlnește,întâlniți",
"deschide|open|deschis|deschid,deschizi,deschide,deschidem,deschideți,deschid|deschideam,deschideai,deschidea,deschideam,deschideați,deschideau|deschid,deschizi,deschidă,deschidem,deschideți,deschidă|deschide,deschideți",
"conduce|rule, lead (be a leader)|condus|conduc,conduci,conduce,conducem,conduceți,conduc|conduceam,conduceai,conducea,conduceam,conduceați,conduceau|conduc,conduci,conducă,conducem,conduceți,conducă|condu,conduceți",
"ocupa|occupy, take up|ocupat|ocup,ocupi,ocupă,ocupăm,ocupați,ocupă|ocupam,ocupai,ocupa,ocupam,ocupați,ocupau|ocup,ocupi,ocupe,ocupăm,ocupați,ocupe|ocupă,ocupați",
"schimba|modify, to alter|schimbat|schimb,schimbi,schimbă,schimbăm,schimbați,schimbă|schimbam,schimbai,schimba,schimbam,schimbați,schimbau|schimb,schimbi,schimbe,schimbăm,schimbați,schimbe|schimbă,schimbați",
"chema|call|chemat|chem,chemi,cheamă,chemăm,chemați,cheamă|chemam,chemai,chema,chemam,chemați,chemau|chem,chemi,cheme,chemăm,chemați,cheme|cheamă,chemați",
"ajunge|overtake, to catch up|ajuns|ajung,ajungi,ajunge,ajungem,ajungeți,ajung|ajungeam,ajungeai,ajungea,ajungeam,ajungeați,ajungeau|ajung,ajungi,ajungă,ajungem,ajungeți,ajungă|ajunge,ajungeți",
"obține|obtain|obținut|obțin,obții,obține,obținem,obțineți,obțin|obțineam,obțineai,obținea,obțineam,obțineați,obțineau|obțin,obții,obțină,obținem,obțineți,obțină|obține,obțineți",
"oferi|offer|oferit|ofer,oferi,oferă,oferim,oferiți,oferă|ofeream,ofereai,oferea,ofeream,ofereați,ofereau|ofer,oferi,ofere,oferim,oferiți,ofere|oferă,oferiți",
"scrie|write|scris|scriu,scrii,scrie,scriem,scrieți,scriu|scriam,scriai,scria,scriam,scriați,scriau|scriu,scrii,scrie,scriem,scrieți,scrie|scrie,scrieți",
"dormi|sleep|dormit|dorm,dormi,doarme,dormim,dormiți,dorm|dormeam,dormeai,dormea,dormeam,dormeați,dormeau|dorm,dormi,doarmă,dormim,dormiți,doarmă|doarme,dormiți",
"numi|name|numit|numesc,numești,numește,numim,numiți,numesc|numeam,numeai,numea,numeam,numeați,numeau|numesc,numești,numească,numim,numiți,numească|numește,numiți",
"prinde|catch|prins|prind,prinzi,prinde,prindem,prindeți,prind|prindeam,prindeai,prindea,prindeam,prindeați,prindeau|prind,prinzi,prindă,prindem,prindeți,prindă|prinde,prindeți",
"mișca|move (a body part, an object)|mișcat|mișc,miști,mișcă,mișcăm,mișcați,mișcă|mișcam,mișcai,mișca,mișcam,mișcați,mișcau|mișc,miști,miște,mișcăm,mișcați,miște|mișcă,mișcați",
"răspunde|respond, reply, answer|răspuns|răspund,răspunzi,răspunde,răspundem,răspundeți,răspund|răspundeam,răspundeai,răspundea,răspundeam,răspundeați,răspundeau|răspund,răspunzi,răspundă,răspundem,răspundeți,răspundă|răspunde,răspundeți",
"juca|play|jucat|joc,joci,joacă,jucăm,jucați,joacă|jucam,jucai,juca,jucam,jucați,jucau|joc,joci,joace,jucăm,jucați,joace|joacă,jucați",
"renunța|give up|renunțat|renunț,renunți,renunță,renunțăm,renunțați,renunță|renunțam,renunțai,renunța,renunțam,renunțați,renunțau|renunț,renunți,renunțe,renunțăm,renunțați,renunțe|renunță,renunțați",
"vinde|sell|vândut|vând,vinzi,vinde,vindem,vindeți,vând|vindeam,vindeai,vindea,vindeam,vindeați,vindeau|vând,vinzi,vândă,vindem,vindeți,vândă|vinde,vindeți",
"bea|drink|băut|beau,bei,bea,bem,beți,beau|beam,beai,bea,beam,beați,beau|beau,bei,bea,bem,beți,bea|bea,beți",
"arunca|throw, cast, hurl|aruncat|arunc,arunci,aruncă,aruncăm,aruncați,aruncă|aruncam,aruncai,arunca,aruncam,aruncați,aruncau|arunc,arunci,arunce,aruncăm,aruncați,arunce|aruncă,aruncați",
"tăcea|be silent, say nothing|tăcut|tac,taci,tace,tăcem,tăceți,tac|tăceam,tăceai,tăcea,tăceam,tăceați,tăceau|tac,taci,tacă,tăcem,tăceți,tacă|tace,tăceți",
"băga|insert, put in, put into|băgat|bag,bagi,bagă,băgăm,băgați,bagă|băgam,băgai,băga,băgam,băgați,băgau|bag,bagi,bage,băgăm,băgați,bage|bagă,băgați",
"apărea|appear, show up, turn up, emerge|apărut|apar,apari,apare,apărem,apăreți,apar|apăream,apăreai,apărea,apăream,apăreați,apăreau|apar,apari,apară,apărem,apăreți,apară|apari,apăreți",
"cumpăra|buy, purchase|cumpărat|cumpăr,cumperi,cumpără,cumpărăm,cumpărați,cumpără|cumpăram,cumpărai,cumpăra,cumpăram,cumpărați,cumpărau|cumpăr,cumperi,cumpere,cumpărăm,cumpărați,cumpere|cumpără,cumpărați",
"câștiga|win|câștigat|câștig,câștigi,câștigă,câștigăm,câștigați,câștigă|câștigam,câștigai,câștiga,câștigam,câștigați,câștigau|câștig,câștigi,câștige,câștigăm,câștigați,câștige|câștigă,câștigați",
"urî|hate|urât|urăsc,urăști,urăște,urâm,urâți,urăsc|uram,urai,ura,uram,urați,urau|urăsc,urăști,urască,urâm,urâți,urască|urăște,urâți",
"închide|close|închis|închid,închizi,închide,închidem,închideți,închid|închideam,închideai,închidea,închideam,închideați,închideau|închid,închizi,închidă,închidem,închideți,închidă|închide,închideți",
"verifica|verify, to check|verificat|verific,verifici,verifică,verificăm,verificați,verifică|verificam,verificai,verifica,verificam,verificați,verificau|verific,verifici,verifice,verificăm,verificați,verifice|verifică,verificați",
"păstra|keep, preserve, hold, maintain|păstrat|păstrez,păstrezi,păstrează,păstrăm,păstrați,păstrează|păstram,păstrai,păstra,păstram,păstrați,păstrau|păstrez,păstrezi,păstreze,păstrăm,păstrați,păstreze|păstrează,păstrați",
"bate|beat|bătut|bat,bați,bate,batem,bateți,bat|băteam,băteai,bătea,băteam,băteați,băteau|bat,bați,bată,batem,bateți,bată|bate,bateți",
"petrece|party|petrecut|petrec,petreci,petrece,petrecem,petreceți,petrec|petreceam,petreceai,petrecea,petreceam,petreceați,petreceau|petrec,petreci,petreacă,petrecem,petreceți,petreacă|petrece,petreceți",
"scăpa|drop (let fall by mistake)|scăpat|scap,scapi,scapă,scăpăm,scăpați,scapă|scăpam,scăpai,scăpa,scăpam,scăpați,scăpau|scap,scapi,scape,scăpăm,scăpați,scape|scapă,scăpați",
"citi|read|citit|citesc,citești,citește,citim,citiți,citesc|citeam,citeai,citea,citeam,citeați,citeau|citesc,citești,citească,citim,citiți,citească|citește,citiți",
"urma|follow|urmat|urmez,urmezi,urmează,urmăm,urmați,urmează|urmam,urmai,urma,urmam,urmați,urmau|urmez,urmezi,urmeze,urmăm,urmați,urmeze|urmează,urmați",
"ascunde|hide, to conceal|ascuns|ascund,ascunzi,ascunde,ascundem,ascundeți,ascund|ascundeam,ascundeai,ascundea,ascundeam,ascundeați,ascundeau|ascund,ascunzi,ascundă,ascundem,ascundeți,ascundă|ascunde,ascundeți",
"locui|reside, to dwell|locuit|locuiesc,locuiești,locuiește,locuim,locuiți,locuiesc|locuiam,locuiai,locuia,locuiam,locuiați,locuiau|locuiesc,locuiești,locuiască,locuim,locuiți,locuiască|locuiește,locuiți",
"glumi|joke, jest|glumit|glumesc,glumești,glumește,glumim,glumiți,glumesc|glumeam,glumeai,glumea,glumeam,glumeați,glumeau|glumesc,glumești,glumească,glumim,glumiți,glumească|glumește,glumiți",
"recunoaște|recognize (a person)|recunoscut|recunosc,recunoști,recunoaște,recunoaștem,recunoașteți,recunosc|recunoșteam,recunoșteai,recunoștea,recunoșteam,recunoșteați,recunoșteau|recunosc,recunoști,recunoască,recunoaștem,recunoașteți,recunoască|recunoaște,recunoașteți",
"deranja|derange, disarrange|deranjat|deranjez,deranjezi,deranjează,deranjăm,deranjați,deranjează|deranjam,deranjai,deranja,deranjam,deranjați,deranjau|deranjez,deranjezi,deranjeze,deranjăm,deranjați,deranjeze|deranjează,deranjați",
"presupune|suppose, assume, presume, imply|presupus|presupun,presupui,presupune,presupunem,presupuneți,presupun|presupuneam,presupuneai,presupunea,presupuneam,presupuneați,presupuneau|presupun,presupui,presupună,presupunem,presupuneți,presupună|presupune,presupuneți",
"învăța|learn|învățat|învăț,înveți,învață,învățăm,învățați,învață|învățam,învățai,învăța,învățam,învățați,învățau|învăț,înveți,învețe,învățăm,învățați,învețe|învață,învățați",
"ridica|lift, elevate, raise, hoist, suspend|ridicat|ridic,ridici,ridică,ridicăm,ridicați,ridică|ridicam,ridicai,ridica,ridicam,ridicați,ridicau|ridic,ridici,ridice,ridicăm,ridicați,ridice|ridică,ridicați",
"funcționa|function|funcționat|funcționez,funcționezi,funcționează,funcționăm,funcționați,funcționează|funcționam,funcționai,funcționa,funcționam,funcționați,funcționau|funcționez,funcționezi,funcționeze,funcționăm,funcționați,funcționeze|funcționează,funcționați",
"explica|explain|explicat|explic,explici,explică,explicăm,explicați,explică|explicam,explicai,explica,explicam,explicați,explicau|explic,explici,explice,explicăm,explicați,explice|explică,explicați",
"promite|promise|promis|promit,promiți,promite,promitem,promiteți,promit|promiteam,promiteai,promitea,promiteam,promiteați,promiteau|promit,promiți,promită,promitem,promiteți,promită|promite,promiteți",
"permite|permit, allow|permis|permit,permiți,permite,permitem,permiteți,permit|permiteam,permiteai,permitea,permiteam,permiteați,permiteau|permit,permiți,permită,permitem,permiteți,permită|permite,permiteți",
"înceta|stop, cease, end|încetat|încetez,încetezi,încetează,încetăm,încetați,încetează|încetam,încetai,înceta,încetam,încetați,încetau|încetez,încetezi,înceteze,încetăm,încetați,înceteze|încetează,încetați",
"plânge|cry, weep|plâns|plâng,plângi,plânge,plângem,plângeți,plâng|plângeam,plângeai,plângea,plângeam,plângeați,plângeau|plâng,plângi,plângă,plângem,plângeți,plângă|plânge,plângeți",
"atinge|touch|atins|ating,atingi,atinge,atingem,atingeți,ating|atingeam,atingeai,atingea,atingeam,atingeați,atingeau|ating,atingi,atingă,atingem,atingeți,atingă|atinge,atingeți",
"distruge|destroy|distrus|distrug,distrugi,distruge,distrugem,distrugeți,distrug|distrugeam,distrugeai,distrugea,distrugeam,distrugeați,distrugeau|distrug,distrugi,distrugă,distrugem,distrugeți,distrugă|distruge,distrugeți",
"cânta|sing|cântat|cânt,cânți,cântă,cântăm,cântați,cântă|cântam,cântai,cânta,cântam,cântați,cântau|cânt,cânți,cânte,cântăm,cântați,cânte|cântă,cântați",
"rezolva|resolve|rezolvat|rezolv,rezolvi,rezolvă,rezolvăm,rezolvați,rezolvă|rezolvam,rezolvai,rezolva,rezolvam,rezolvați,rezolvau|rezolv,rezolvi,rezolve,rezolvăm,rezolvați,rezolve|rezolvă,rezolvați",
"lupta|battle|luptat|lupt,lupți,luptă,luptăm,luptați,luptă|luptam,luptai,lupta,luptam,luptați,luptau|lupt,lupți,lupte,luptăm,luptați,lupte|luptă,luptați",
"urmări|watch; to follow, to pursue|urmărit|urmăresc,urmărești,urmărește,urmărim,urmăriți,urmăresc|urmăream,urmăreai,urmărea,urmăream,urmăreați,urmăreau|urmăresc,urmărești,urmărească,urmărim,urmăriți,urmărească|urmărește,urmăriți",
"cere|request, to ask for|cerut|cer,ceri,cere,cerem,cereți,cer|ceream,cereai,cerea,ceream,cereați,cereau|cer,ceri,ceară,cerem,cereți,ceară|cere,cereți",
"reveni|return, come back|revenit|revin,revii,revine,revenim,reveniți,revin|reveneam,reveneai,revenea,reveneam,reveneați,reveneau|revin,revii,revină,revenim,reveniți,revină|revino,reveniți",
"tăia|cut|tăiat|tai,tai,taie,tăiem,tăiați,taie|tăiam,tăiai,tăia,tăiam,tăiați,tăiau|tai,tai,taie,tăiem,tăiați,taie|taie,tăiați",
"dispărea|disappear, vanish|dispărut|dispar,dispari,dispare,dispărem,dispăreți,dispar|dispăream,dispăreai,dispărea,dispăream,dispăreați,dispăreau|dispar,dispari,dispară,dispărem,dispăreți,dispară|dispari,dispăreți",
"asigura|assure|asigurat|asigur,asiguri,asigură,asigurăm,asigurați,asigură|asiguram,asigurai,asigura,asiguram,asigurați,asigurau|asigur,asiguri,asigure,asigurăm,asigurați,asigure|asigură,asigurați",
"proteja|protect|protejat|protejez,protejezi,protejează,protejăm,protejați,protejează|protejam,protejai,proteja,protejam,protejați,protejau|protejez,protejezi,protejeze,protejăm,protejați,protejeze|protejează,protejați",
"reuși|succeed in doing something, manage|reușit|reușesc,reușești,reușește,reușim,reușiți,reușesc|reușeam,reușeai,reușea,reușeam,reușeați,reușeau|reușesc,reușești,reușească,reușim,reușiți,reușească|reușește,reușiți",
"salva|save (rescue)|salvat|salvez,salvezi,salvează,salvăm,salvați,salvează|salvam,salvai,salva,salvam,salvați,salvau|salvez,salvezi,salveze,salvăm,salvați,salveze|salvează,salvați",
"dovedi|prove, to demonstrate; to vindicate|dovedit|dovedesc,dovedești,dovedește,dovedim,dovediți,dovedesc|dovedeam,dovedeai,dovedea,dovedeam,dovedeați,dovedeau|dovedesc,dovedești,dovedească,dovedim,dovediți,dovedească|dovedește,dovediți",
"lovi|hit; to strike|lovit|lovesc,lovești,lovește,lovim,loviți,lovesc|loveam,loveai,lovea,loveam,loveați,loveau|lovesc,lovești,lovească,lovim,loviți,lovească|lovește,loviți",
"observa|observe; to perceive, to notice, to remark (aloud)|observat|observ,observi,observă,observăm,observați,observă|observam,observai,observa,observam,observați,observau|observ,observi,observe,observăm,observați,observe|observă,observați",
"dansa|dance|dansat|dansez,dansezi,dansează,dansăm,dansați,dansează|dansam,dansai,dansa,dansam,dansați,dansau|dansez,dansezi,danseze,dansăm,dansați,danseze|dansează,dansați",
"lipsi|deprive (someone of)|lipsit|lipsesc,lipsești,lipsește,lipsim,lipsiți,lipsesc|lipseam,lipseai,lipsea,lipseam,lipseați,lipseau|lipsesc,lipsești,lipsească,lipsim,lipsiți,lipsească|lipsește,lipsiți",
"părăsi|abandon, neglect, forsake, leave|părăsit|părăsesc,părăsești,părăsește,părăsim,părăsiți,părăsesc|părăseam,părăseai,părăsea,părăseam,părăseați,părăseau|părăsesc,părăsești,părăsească,părăsim,părăsiți,părăsească|părăsește,părăsiți",
"duce|carry, lead, take|dus|duc,duci,duce,ducem,duceți,duc|duceam,duceai,ducea,duceam,duceați,duceau|duc,duci,ducă,ducem,duceți,ducă|du,duceți",
"urca|climb, ascend, go up, rise|urcat|urc,urci,urcă,urcăm,urcați,urcă|urcam,urcai,urca,urcam,urcați,urcau|urc,urci,urce,urcăm,urcați,urce|urcă,urcați",
"părea|look (to appear, to seem)|părut|par,pari,pare,părem,păreți,par|păream,păreai,părea,păream,păreați,păreau|par,pari,pară,părem,păreți,pară|pari,păreți",
"purta|carry, bear|purtat|port,porți,poartă,purtăm,purtați,poartă|purtam,purtai,purta,purtam,purtați,purtau|port,porți,poarte,purtăm,purtați,poarte|poartă,purtați",
"mulțumi|satisfy, to make content, to gratify|mulțumit|mulțumesc,mulțumești,mulțumește,mulțumim,mulțumiți,mulțumesc|mulțumeam,mulțumeai,mulțumea,mulțumeam,mulțumeați,mulțumeau|mulțumesc,mulțumești,mulțumească,mulțumim,mulțumiți,mulțumească|mulțumește,mulțumiți",
"pregăti|prepare|pregătit|pregătesc,pregătești,pregătește,pregătim,pregătiți,pregătesc|pregăteam,pregăteai,pregătea,pregăteam,pregăteați,pregăteau|pregătesc,pregătești,pregătească,pregătim,pregătiți,pregătească|pregătește,pregătiți",
"suferi|suffer|suferit|sufăr,suferi,suferă,suferim,suferiți,suferă|sufeream,sufereai,suferea,sufeream,sufereați,sufereau|sufăr,suferi,sufere,suferim,suferiți,sufere|suferă,suferiți",
"crește|grow, increase|crescut|cresc,crești,crește,creștem,creșteți,cresc|creșteam,creșteai,creștea,creșteam,creșteați,creșteau|cresc,crești,crească,creștem,creșteți,crească|crești,creșteți",
"durea|hurt, ache (cause pain)|durut|-,-,doare,-,-,dor|-,-,durea,-,-,dureau|-,-,doară,-,-,doară|-,-",
"rezista|resist|rezistat|rezist,reziști,rezistă,rezistăm,rezistați,rezistă|rezistam,rezistai,rezista,rezistam,rezistați,rezistau|rezist,reziști,reziste,rezistăm,rezistați,reziste|rezistă,rezistați",
"supăra|upset|supărat|supăr,superi,supără,supărăm,supărați,supără|supăram,supărai,supăra,supăram,supărați,supărau|supăr,superi,supere,supărăm,supărați,supere|supără,supărați",
"accepta|accept|acceptat|accept,accepți,acceptă,acceptăm,acceptați,acceptă|acceptam,acceptai,accepta,acceptam,acceptați,acceptau|accept,accepți,accepte,acceptăm,acceptați,accepte|acceptă,acceptați",
"supraviețui|survive, to endure, to last|supraviețuit|supraviețuiesc,supraviețuiești,supraviețuiește,supraviețuim,supraviețuiți,supraviețuiesc|supraviețuiam,supraviețuiai,supraviețuia,supraviețuiam,supraviețuiați,supraviețuiau|supraviețuiesc,supraviețuiești,supraviețuiască,supraviețuim,supraviețuiți,supraviețuiască|supraviețuiește,supraviețuiți",
"prefera|prefer|preferat|prefer,preferi,preferă,preferăm,preferați,preferă|preferam,preferai,prefera,preferam,preferați,preferau|prefer,preferi,prefere,preferăm,preferați,prefere|preferă,preferați",
"discuta|discuss|discutat|discut,discuți,discută,discutăm,discutați,discută|discutam,discutai,discuta,discutam,discutați,discutau|discut,discuți,discute,discutăm,discutați,discute|discută,discutați",
"râde|laugh|râs|râd,râzi,râde,râdem,râdeți,râd|râdeam,râdeai,râdea,râdeam,râdeați,râdeau|râd,râzi,râdă,râdem,râdeți,râdă|râde,râdeți",
"interesa|interest|interesat|interesez,interesezi,interesează,interesăm,interesați,interesează|interesam,interesai,interesa,interesam,interesați,interesau|interesez,interesezi,intereseze,interesăm,interesați,intereseze|interesează,interesați",
"prezenta|present|prezentat|prezint,prezinți,prezintă,prezentăm,prezentați,prezintă|prezentam,prezentai,prezenta,prezentam,prezentați,prezentau|prezint,prezinți,prezinte,prezentăm,prezentați,prezinte|prezintă,prezentați",
"respira|breathe (to draw air in and out)|respirat|respir,respiri,respiră,respirăm,respirați,respiră|respiram,respirai,respira,respiram,respirați,respirau|respir,respiri,respire,respirăm,respirați,respire|respiră,respirați",
"coborî|descend, dismount, alight|coborât|cobor,cobori,coboară,coborâm,coborâți,coboară|coboram,coborai,cobora,coboram,coborați,coborau|cobor,cobori,coboare,coborâm,coborâți,coboare|coboară,coborâți",
"aprecia|appreciate|apreciat|apreciez,apreciezi,apreciază,apreciem,apreciați,apreciază|apreciam,apreciai,aprecia,apreciam,apreciați,apreciau|apreciez,apreciezi,aprecieze,apreciem,apreciați,aprecieze|apreciază,apreciați",
"aparține|belong, to be part of, to pertain|aparținut|aparțin,aparții,aparține,aparținem,aparțineți,aparțin|aparțineam,aparțineai,aparținea,aparțineam,aparțineați,aparțineau|aparțin,aparții,aparțină,aparținem,aparțineți,aparțină|aparține,aparțineți",
"costa|cost|costat|cost,coști,costă,costăm,costați,costă|costam,costai,costa,costam,costați,costau|cost,coști,coste,costăm,costați,coste|costă,costați",
"îndrepta|straighten|îndreptat|îndrept,îndrepți,îndreaptă,îndreptăm,îndreptați,îndreaptă|îndreptam,îndreptai,îndrepta,îndreptam,îndreptați,îndreptau|îndrept,îndrepți,îndrepte,îndreptăm,îndreptați,îndrepte|îndreaptă,îndreptați",
"imagina|imagine|imaginat|imaginez,imaginezi,imaginează,imaginăm,imaginați,imaginează|imaginam,imaginai,imagina,imaginam,imaginați,imaginau|imaginez,imaginezi,imagineze,imaginăm,imaginați,imagineze|imaginează,imaginați",
"zbura|fly|zburat|zbor,zbori,zboară,zburăm,zburați,zboară|zburam,zburai,zbura,zburam,zburați,zburau|zbor,zbori,zboare,zburăm,zburați,zboare|zboară,zburați",
"speria|scare, to frighten|speriat|sperii,sperii,sperie,speriem,speriați,sperie|speriam,speriai,speria,speriam,speriați,speriau|sperii,sperii,sperie,speriem,speriați,sperie|sperie,speriați",
"potrivi|arrange|potrivit|potrivesc,potrivești,potrivește,potrivim,potriviți,potrivesc|potriveam,potriveai,potrivea,potriveam,potriveați,potriveau|potrivesc,potrivești,potrivească,potrivim,potriviți,potrivească|potrivește,potriviți",
"distra|have fun, enjoy oneself|distrat|distrez,distrezi,distrează,distrăm,distrați,distrează|distram,distrai,distra,distram,distrați,distrau|distrez,distrezi,distreze,distrăm,distrați,distreze|distrează,distrați",
"pricepe|understand|priceput|pricep,pricepi,pricepe,pricepem,pricepeți,pricep|pricepeam,pricepeai,pricepea,pricepeam,pricepeați,pricepeau|pricep,pricepi,priceapă,pricepem,pricepeți,priceapă|pricepe,pricepeți",
"continua|continue|continuat|continui,continui,continuă,continuăm,continuați,continuă|continuam,continuai,continua,continuam,continuați,continuau|continui,continui,continue,continuăm,continuați,continue|continuă,continuați",
"obișnui|accustom to, habituate to|obișnuit|obișnuiesc,obișnuiești,obișnuiește,obișnuim,obișnuiți,obișnuiesc|obișnuiam,obișnuiai,obișnuia,obișnuiam,obișnuiați,obișnuiau|obișnuiesc,obișnuiești,obișnuiască,obișnuim,obișnuiți,obișnuiască|obișnuiește,obișnuiți",
"mirosi|smell (take in a smell)|mirosit|miros,miroși,miroase,mirosim,mirosiți,miros|miroseam,miroseai,mirosea,miroseam,miroseați,miroseau|miros,miroși,miroasă,mirosim,mirosiți,miroasă|miroase,mirosiți",
"arde|burn|ars|ard,arzi,arde,ardem,ardeți,ard|ardeam,ardeai,ardea,ardeam,ardeați,ardeau|ard,arzi,ardă,ardem,ardeți,ardă|arzi,ardeți",
"sugera|suggest|sugerat|sugerez,sugerezi,sugerează,sugerăm,sugerați,sugerează|sugeram,sugerai,sugera,sugeram,sugerați,sugerau|sugerez,sugerezi,sugereze,sugerăm,sugerați,sugereze|sugerează,sugerați",
"preda|hand over, to give in custody an object|predat|predau,predai,predă,predăm,predați,predau|predam,predai,preda,predam,predați,predau|predau,predai,predea,predăm,predați,predea|predă,predați",
"controla|control, to master|controlat|controlez,controlezi,controlează,controlăm,controlați,controlează|controlam,controlai,controla,controlam,controlați,controlau|controlez,controlezi,controleze,controlăm,controlați,controleze|controlează,controlați",
"depinde|depend|depins|depind,depinzi,depinde,depindem,depindeți,depind|depindeam,depindeai,depindea,depindeam,depindeați,depindeau|depind,depinzi,depindă,depindem,depindeți,depindă|depinde,depindeți",
"maria|marry|mariat|mariez,mariezi,mariază,mariem,mariați,mariază|mariam,mariai,maria,mariam,mariați,mariau|mariez,mariezi,marieze,mariem,mariați,marieze|mariază,mariați",
"datora|owe|datorat|datorez,datorezi,datorează,datorăm,datorați,datorează|datoram,datorai,datora,datoram,datorați,datorau|datorez,datorezi,datoreze,datorăm,datorați,datoreze|datorează,datorați",
"ghici|guess|ghicit|ghicesc,ghicești,ghicește,ghicim,ghiciți,ghicesc|ghiceam,ghiceai,ghicea,ghiceam,ghiceați,ghiceau|ghicesc,ghicești,ghicească,ghicim,ghiciți,ghicească|ghicește,ghiciți",
"rupe|tear|rupt|rup,rupi,rupe,rupem,rupeți,rup|rupeam,rupeai,rupea,rupeam,rupeați,rupeau|rup,rupi,rupă,rupem,rupeți,rupă|rupe,rupeți",
"păți|have something, chiefly negative or sometimes…|pățit|pățesc,pățești,pățește,pățim,pățiți,pățesc|pățeam,pățeai,pățea,pățeam,pățeați,pățeau|pățesc,pățești,pățească,pățim,pățiți,pățească|pățește,pățiți",
"repeta|repeat (do again)|repetat|repet,repeți,repetă,repetăm,repetați,repetă|repetam,repetai,repeta,repetam,repetați,repetau|repet,repeți,repete,repetăm,repetați,repete|repetă,repetați",
"împușca|shoot|împușcat|împușc,împuști,împușcă,împușcăm,împușcați,împușcă|împușcam,împușcai,împușca,împușcam,împușcați,împușcau|împușc,împuști,împuște,împușcăm,împușcați,împuște|împușcă,împușcați",
"reprezenta|represent|reprezentat|reprezint,reprezinți,reprezintă,reprezentăm,reprezentați,reprezintă|reprezentam,reprezentai,reprezenta,reprezentam,reprezentați,reprezentau|reprezint,reprezinți,reprezinte,reprezentăm,reprezentați,reprezinte|reprezintă,reprezentați",
"provoca|provoke|provocat|provoc,provoci,provoacă,provocăm,provocați,provoacă|provocam,provocai,provoca,provocam,provocați,provocau|provoc,provoci,provoace,provocăm,provocați,provoace|provoacă,provocați",
"ierta|forgive|iertat|iert,ierți,iartă,iertăm,iertați,iartă|iertam,iertai,ierta,iertam,iertați,iertau|iert,ierți,ierte,iertăm,iertați,ierte|iartă,iertați",
"decide|decide|decis|decid,decizi,decide,decidem,decideți,decid|decideam,decideai,decidea,decideam,decideați,decideau|decid,decizi,decidă,decidem,decideți,decidă|decide,decideți",
"porni|start (up); to set into motion; to put into action|pornit|pornesc,pornești,pornește,pornim,porniți,pornesc|porneam,porneai,pornea,porneam,porneați,porneau|pornesc,pornești,pornească,pornim,porniți,pornească|pornește,porniți",
"ataca|attack|atacat|atac,ataci,atacă,atacăm,atacați,atacă|atacam,atacai,ataca,atacam,atacați,atacau|atac,ataci,atace,atacăm,atacați,atace|atacă,atacați",
"considera|consider|considerat|consider,consideri,consideră,considerăm,considerați,consideră|consideram,considerai,considera,consideram,considerați,considerau|consider,consideri,considere,considerăm,considerați,considere|consideră,considerați",
"semna|sign|semnat|semnez,semnezi,semnează,semnăm,semnați,semnează|semnam,semnai,semna,semnam,semnați,semnau|semnez,semnezi,semneze,semnăm,semnați,semneze|semnează,semnați",
"convinge|convince, to persuade|convins|conving,convingi,convinge,convingem,convingeți,conving|convingeam,convingeai,convingea,convingeam,convingeați,convingeau|conving,convingi,convingă,convingem,convingeți,convingă|convinge,convingeți",
"transforma|transform|transformat|transform,transformi,transformă,transformăm,transformați,transformă|transformam,transformai,transforma,transformam,transformați,transformau|transform,transformi,transforme,transformăm,transformați,transforme|transformă,transformați",
"dura|build (a building)|durat|durez,durezi,durează,durăm,durați,durează|duram,durai,dura,duram,durați,durau|durez,durezi,dureze,durăm,durați,dureze|durează,durați",
"apăra|protect, defend, guard|apărat|apăr,aperi,apără,apărăm,apărați,apără|apăram,apărai,apăra,apăram,apărați,apărau|apăr,aperi,apere,apărăm,apărați,apere|apără,apărați",
"merita|deserve, to merit (a good or a bad thing)|meritat|merit,meriți,merită,merităm,meritați,merită|meritam,meritai,merita,meritam,meritați,meritau|merit,meriți,merite,merităm,meritați,merite|merită,meritați",
"paria|bet|pariat|pariez,pariezi,pariază,pariem,pariați,pariază|pariam,pariai,paria,pariam,pariați,pariau|pariez,pariezi,parieze,pariem,pariați,parieze|pariază,pariați",
"repara|repair, fix|reparat|repar,repari,repară,reparăm,reparați,repară|reparam,reparai,repara,reparam,reparați,reparau|repar,repari,repare,reparăm,reparați,repare|repară,reparați",
"bănui|suppose, to presume, to guess, to suspect|bănuit|bănuiesc,bănuiești,bănuiește,bănuim,bănuiți,bănuiesc|bănuiam,bănuiai,bănuia,bănuiam,bănuiați,bănuiau|bănuiesc,bănuiești,bănuiască,bănuim,bănuiți,bănuiască|bănuiește,bănuiți",
"munci|work|muncit|muncesc,muncești,muncește,muncim,munciți,muncesc|munceam,munceai,muncea,munceam,munceați,munceau|muncesc,muncești,muncească,muncim,munciți,muncească|muncește,munciți",
"îndrăzni|dare, venture|îndrăznit|îndrăznesc,îndrăznești,îndrăznește,îndrăznim,îndrăzniți,îndrăznesc|îndrăzneam,îndrăzneai,îndrăznea,îndrăzneam,îndrăzneați,îndrăzneau|îndrăznesc,îndrăznești,îndrăznească,îndrăznim,îndrăzniți,îndrăznească|îndrăznește,îndrăzniți",
"strica|spoil, ruin, damage, mar|stricat|stric,strici,strică,stricăm,stricați,strică|stricam,stricai,strica,stricam,stricați,stricau|stric,strici,strice,stricăm,stricați,strice|strică,stricați",
"culca|lie down, recline|culcat|culc,culci,culcă,culcăm,culcați,culcă|culcam,culcai,culca,culcam,culcați,culcau|culc,culci,culce,culcăm,culcați,culce|culcă,culcați",
"elibera|free, set free, release|eliberat|eliberez,eliberezi,eliberează,eliberăm,eliberați,eliberează|eliberam,eliberai,elibera,eliberam,eliberați,eliberau|eliberez,eliberezi,elibereze,eliberăm,eliberați,elibereze|eliberează,eliberați",
"cădea|fall|căzut|cad,cazi,cade,cădem,cădeți,cad|cădeam,cădeai,cădea,cădeam,cădeați,cădeau|cad,cazi,cadă,cădem,cădeți,cadă|cazi,cădeți",
"crea|create|creat|creez,creezi,creează,creăm,creați,creează|cream,creai,crea,cream,creați,creau|creez,creezi,creeze,creăm,creați,creeze|creează,creați",
"prelua|take over|preluat|preiau,preiei,preia,preluăm,preluați,preiau|preluam,preluai,prelua,preluam,preluați,preluau|preiau,preiei,preia,preluăm,preluați,preia|preia,preluați",
"susține|support (keep in position)|susținut|susțin,susții,susține,susținem,susțineți,susțin|susțineam,susțineai,susținea,susțineam,susțineați,susțineau|susțin,susții,susțină,susținem,susțineți,susțină|susține,susțineți",
"acoperi|cover|acoperit|acopăr,acoperi,acoperă,acoperim,acoperiți,acoperă|acopeream,acopereai,acoperea,acopeream,acopereați,acopereau|acopăr,acoperi,acopere,acoperim,acoperiți,acopere|acopere,acoperiți",
"construi|construct, build|construit|construiesc,construiești,construiește,construim,construiți,construiesc|construiam,construiai,construia,construiam,construiați,construiau|construiesc,construiești,construiască,construim,construiți,construiască|construiește,construiți",
"semăna|resemble, look like|semănat|semăn,semeni,seamănă,semănăm,semănați,seamănă|semănam,semănai,semăna,semănam,semănați,semănau|semăn,semeni,semene,semănăm,semănați,semene|seamănă,semănați",
"evita|avoid|evitat|evit,eviți,evită,evităm,evitați,evită|evitam,evitai,evita,evitam,evitați,evitau|evit,eviți,evite,evităm,evitați,evite|evită,evitați",
"retrage|become retracted, pull back|retras|retrag,retragi,retrage,retragem,retrageți,retrag|retrageam,retrageai,retragea,retrageam,retrageați,retrageau|retrag,retragi,retragă,retragem,retrageți,retragă|retrage,retrageți",
"trata|treat|tratat|tratez,tratezi,tratează,tratăm,tratați,tratează|tratam,tratai,trata,tratam,tratați,tratau|tratez,tratezi,trateze,tratăm,tratați,trateze|tratează,tratați",
"minți|lie (tell an untruth)|mințit|mint,minți,minte,mințim,mințiți,mint|mințeam,mințeai,mințea,mințeam,mințeați,mințeau|mint,minți,mintă,mințim,mințiți,mintă|minte,mințiți",
"alerga|run (move quickly)|alergat|alerg,alergi,aleargă,alergăm,alergați,aleargă|alergam,alergai,alerga,alergam,alergați,alergau|alerg,alergi,alerge,alergăm,alergați,alerge|aleargă,alergați",
"strânge|tighten, squeeze|strâns|strâng,strângi,strânge,strângem,strângeți,strâng|strângeam,strângeai,strângea,strângeam,strângeați,strângeau|strâng,strângi,strângă,strângem,strângeți,strângă|strânge,strângeți",
"suporta|endure, to bear|suportat|suport,suporți,suportă,suportăm,suportați,suportă|suportam,suportai,suporta,suportam,suportați,suportau|suport,suporți,suporte,suportăm,suportați,suporte|suportă,suportați",
"înșela|trick, deceive, swindle, cheat|înșelat|înșel,înșeli,înșală,înșelăm,înșelați,înșală|înșelam,înșelai,înșela,înșelam,înșelați,înșelau|înșel,înșeli,înșele,înșelăm,înșelați,înșele|înșală,înșelați",
"curăța|clean|curățat|curăț,cureți,curăță,curățăm,curățați,curăță|curățam,curățai,curăța,curățam,curățați,curățau|curăț,cureți,curețe,curățăm,curățați,curețe|curăță,curățați",
"spăla|wash|spălat|spăl,speli,spală,spălăm,spălați,spală|spălam,spălai,spăla,spălam,spălați,spălau|spăl,speli,spele,spălăm,spălați,spele|spală,spălați",
"țipa|scream, yell|țipat|țip,țipi,țipă,țipăm,țipați,țipă|țipam,țipai,țipa,țipam,țipați,țipau|țip,țipi,țipe,țipăm,țipați,țipe|țipă,țipați",
"aranja|arrange|aranjat|aranjez,aranjezi,aranjează,aranjăm,aranjați,aranjează|aranjam,aranjai,aranja,aranjam,aranjați,aranjau|aranjez,aranjezi,aranjeze,aranjăm,aranjați,aranjeze|aranjează,aranjați",
"aduna|gather, to collect|adunat|adun,aduni,adună,adunăm,adunați,adună|adunam,adunai,aduna,adunam,adunați,adunau|adun,aduni,adune,adunăm,adunați,adune|adună,adunați",
"deține|own|deținut|dețin,deții,deține,deținem,dețineți,dețin|dețineam,dețineai,deținea,dețineam,dețineați,dețineau|dețin,deții,dețină,deținem,dețineți,dețină|deține,dețineți",
"zâmbi|smile|zâmbit|zâmbesc,zâmbești,zâmbește,zâmbim,zâmbiți,zâmbesc|zâmbeam,zâmbeai,zâmbea,zâmbeam,zâmbeați,zâmbeau|zâmbesc,zâmbești,zâmbească,zâmbim,zâmbiți,zâmbească|zâmbește,zâmbiți",
"împărți|share, apportion, assign, dole, impart|împărțit|împart,împarți,împarte,împărțim,împărțiți,împart|împărțeam,împărțeai,împărțea,împărțeam,împărțeați,împărțeau|împart,împarți,împartă,împărțim,împărțiți,împartă|împarte,împărțiți",
"fura|steal|furat|fur,furi,fură,furăm,furați,fură|furam,furai,fura,furam,furați,furau|fur,furi,fure,furăm,furați,fure|fură,furați",
"servi|serve|servit|servesc,servești,servește,servim,serviți,servesc|serveam,serveai,servea,serveam,serveați,serveau|servesc,servești,servească,servim,serviți,servească|servește,serviți",
"realiza|achieve|realizat|realizez,realizezi,realizează,realizăm,realizați,realizează|realizam,realizai,realiza,realizam,realizați,realizau|realizez,realizezi,realizeze,realizăm,realizați,realizeze|realizează,realizați",
"întârzia|be late|întârziat|întârzii,întârzii,întârzie,întârziem,întârziați,întârzie|întârziam,întârziai,întârzia,întârziam,întârziați,întârziau|întârzii,întârzii,întârzie,întârziem,întârziați,întârzie|întârzie,întârziați",
"împinge|push so that it moves away), thrust, shove|împins|împing,împingi,împinge,împingem,împingeți,împing|împingeam,împingeai,împingea,împingeam,împingeați,împingeau|împing,împingi,împingă,împingem,împingeți,împingă|împinge,împingeți",
"fuma|smoke (a cigarette, a pipe, etc)|fumat|fumez,fumezi,fumează,fumăm,fumați,fumează|fumam,fumai,fuma,fumam,fumați,fumau|fumez,fumezi,fumeze,fumăm,fumați,fumeze|fumează,fumați",
"aresta|arrest|arestat|arestez,arestezi,arestează,arestăm,arestați,arestează|arestam,arestai,aresta,arestam,arestați,arestau|arestez,arestezi,aresteze,arestăm,arestați,aresteze|arestează,arestați",
"implica|imply|implicat|implic,implici,implică,implicăm,implicați,implică|implicam,implicai,implica,implicam,implicați,implicau|implic,implici,implice,implicăm,implicați,implice|implică,implicați",
"sparge|break, burst, shatter, snap|spart|sparg,spargi,sparge,spargem,spargeți,sparg|spărgeam,spărgeai,spărgea,spărgeam,spărgeați,spărgeau|sparg,spargi,spargă,spargem,spargeți,spargă|sparge,spargeți",
"visa|dream|visat|visez,visezi,visează,visăm,visați,visează|visam,visai,visa,visam,visați,visau|visez,visezi,viseze,visăm,visați,viseze|visează,visați",
"adora|adore|adorat|ador,adori,adoră,adorăm,adorați,adoră|adoram,adorai,adora,adoram,adorați,adorau|ador,adori,adore,adorăm,adorați,adore|adoră,adorați",
"refuza|refuse|refuzat|refuz,refuzi,refuză,refuzăm,refuzați,refuză|refuzam,refuzai,refuza,refuzam,refuzați,refuzau|refuz,refuzi,refuze,refuzăm,refuzați,refuze|refuză,refuzați",
"participa|participate|participat|particip,participi,participă,participăm,participați,participă|participam,participai,participa,participam,participați,participau|particip,participi,participe,participăm,participați,participe|participă,participați",
"contacta|contact|contactat|contactez,contactezi,contactează,contactăm,contactați,contactează|contactam,contactai,contacta,contactam,contactați,contactau|contactez,contactezi,contacteze,contactăm,contactați,contacteze|contactează,contactați",
"șterge|wipe, clean, clear|șters|șterg,ștergi,șterge,ștergem,ștergeți,șterg|ștergeam,ștergeai,ștergea,ștergeam,ștergeați,ștergeau|șterg,ștergi,șteargă,ștergem,ștergeți,șteargă|șterge,ștergeți",
"transmite|transmit, transfer, convey|transmis|transmit,transmiți,transmite,transmitem,transmiteți,transmit|transmiteam,transmiteai,transmitea,transmiteam,transmiteați,transmiteau|transmit,transmiți,transmită,transmitem,transmiteți,transmită|transmite,transmiteți",
"acționa|act|acționat|acționez,acționezi,acționează,acționăm,acționați,acționează|acționam,acționai,acționa,acționam,acționați,acționau|acționez,acționezi,acționeze,acționăm,acționați,acționeze|acționează,acționați",
"menține|maintain, hold out, keep up|menținut|mențin,menții,menține,menținem,mențineți,mențin|mențineam,mențineai,menținea,mențineam,mențineați,mențineau|mențin,menții,mențină,menținem,mențineți,mențină|menține,mențineți",
"răni|hurt|rănit|rănesc,rănești,rănește,rănim,răniți,rănesc|răneam,răneai,rănea,răneam,răneați,răneau|rănesc,rănești,rănească,rănim,răniți,rănească|rănește,răniți",
"anunța|announce|anunțat|anunț,anunți,anunță,anunțăm,anunțați,anunță|anunțam,anunțai,anunța,anunțam,anunțați,anunțau|anunț,anunți,anunțe,anunțăm,anunțați,anunțe|anunță,anunțați",
"îndoi|bend, curve, crease or fold|îndoit|îndoi,îndoi,îndoaie,îndoim,îndoiți,îndoaie|îndoiam,îndoiai,îndoia,îndoiam,îndoiați,îndoiau|îndoi,îndoi,îndoaie,îndoim,îndoiți,îndoaie|îndoaie,îndoiți",
"plimba|walk, stroll, wander, mosey|plimbat|plimb,plimbi,plimbă,plimbăm,plimbați,plimbă|plimbam,plimbai,plimba,plimbam,plimbați,plimbau|plimb,plimbi,plimbe,plimbăm,plimbați,plimbe|plimbă,plimbați",
"implora|implore|implorat|implor,implori,imploră,implorăm,implorați,imploră|imploram,implorai,implora,imploram,implorați,implorau|implor,implori,implore,implorăm,implorați,implore|imploră,implorați",
"pretinde|pretend|pretins|pretind,pretinzi,pretinde,pretindem,pretindeți,pretind|pretindeam,pretindeai,pretindea,pretindeam,pretindeați,pretindeau|pretind,pretinzi,pretindă,pretindem,pretindeți,pretindă|pretinde,pretindeți",
"risca|risk (incur a risk)|riscat|risc,riști,riscă,riscăm,riscați,riscă|riscam,riscai,risca,riscam,riscați,riscau|risc,riști,riște,riscăm,riscați,riște|riscă,riscați",
"preface|pretend|prefăcut|prefac,prefaci,preface,prefacem,prefaceți,prefac|prefăceam,prefăceai,prefăcea,prefăceam,prefăceați,prefăceau|prefac,prefaci,prefacă,prefacem,prefaceți,prefacă|prefă,prefaceți",
"descoperi|discover|descoperit|descopăr,descoperi,descoperă,descoperim,descoperiți,descoperă|descopeream,descopereai,descoperea,descopeream,descopereați,descopereau|descopăr,descoperi,descopere,descoperim,descoperiți,descopere|descopere,descoperiți",
"insista|insist|insistat|insist,insisti,insistă,insistăm,insistați,insistă|insistam,insistai,insista,insistam,insistați,insistau|insist,insisti,insiste,insistăm,insistați,insiste|insistă,insistați",
"apuca|grab, grip, grasp, seize|apucat|apuc,apuci,apucă,apucăm,apucați,apucă|apucam,apucai,apuca,apucam,apucați,apucau|apuc,apuci,apuce,apucăm,apucați,apuce|apucă,apucați",
"sosi|arrive, come|sosit|sosesc,sosești,sosește,sosim,sosiți,sosesc|soseam,soseai,sosea,soseam,soseați,soseau|sosesc,sosești,sosească,sosim,sosiți,sosească|sosește,sosiți",
"umbla|walk around, wander, scour|umblat|umblu,umbli,umblă,umblăm,umblați,umblă|umblam,umblai,umbla,umblam,umblați,umblau|umblu,umbli,umble,umblăm,umblați,umble|umblă,umblați",
"atrage|attract, draw, lure, entice, bring|atras|atrag,atragi,atrage,atragem,atrageți,atrag|atrăgeam,atrăgeai,atrăgea,atrăgeam,atrăgeați,atrăgeau|atrag,atragi,atragă,atragem,atrageți,atragă|atrage,atrageți",
"recupera|recover, recuperate|recuperat|recuperez,recuperezi,recuperează,recuperăm,recuperați,recuperează|recuperam,recuperai,recupera,recuperam,recuperați,recuperau|recuperez,recuperezi,recupereze,recuperăm,recuperați,recupereze|recuperează,recuperați",
"respecta|respect (hold in esteem)|respectat|respect,respecți,respectă,respectăm,respectați,respectă|respectam,respectai,respecta,respectam,respectați,respectau|respect,respecți,respecte,respectăm,respectați,respecte|respectă,respectați",
"răzgândi|rethink, change one's mind, think better of|răzgândit|răzgândesc,răzgândești,răzgândește,răzgândim,răzgândiți,răzgândesc|răzgândeam,răzgândeai,răzgândea,răzgândeam,răzgândeați,răzgândeau|răzgândesc,răzgândești,răzgândească,răzgândim,răzgândiți,răzgândească|răzgândește,răzgândiți",
"despărți|separate|despărțit|despart,desparți,desparte,despărțim,despărțiți,despart|despărțeam,despărțeai,despărțea,despărțeam,despărțeați,despărțeau|despart,desparți,despartă,despărțim,despărțiți,despartă|desparte,despărțiți",
"baza|be based on (be grounded in)|bazat|bazez,bazezi,bazează,bazăm,bazați,bazează|bazam,bazai,baza,bazam,bazați,bazau|bazez,bazezi,bazeze,bazăm,bazați,bazeze|bazează,bazați",
"elimina|eliminate|eliminat|elimin,elimini,elimină,eliminăm,eliminați,elimină|eliminam,eliminai,elimina,eliminam,eliminați,eliminau|elimin,elimini,elimine,eliminăm,eliminați,elimine|elimină,eliminați",
"povesti|tell a story|povestit|povestesc,povestești,povestește,povestim,povestiți,povestesc|povesteam,povesteai,povestea,povesteam,povesteați,povesteau|povestesc,povestești,povestească,povestim,povestiți,povestească|povestește,povestiți",
"sări|jump|sărit|sar,sari,sare,sărim,săriți,sar|săream,săreai,sărea,săream,săreați,săreau|sar,sari,sară,sărim,săriți,sară|sari,săriți",
"depune|deposit|depus|depun,depui,depune,depunem,depuneți,depun|depuneam,depuneai,depunea,depuneam,depuneați,depuneau|depun,depui,depună,depunem,depuneți,depună|depune,depuneți",
"vizita|visit|vizitat|vizitez,vizitezi,vizitează,vizităm,vizitați,vizitează|vizitam,vizitai,vizita,vizitam,vizitați,vizitau|vizitez,vizitezi,viziteze,vizităm,vizitați,viziteze|vizitează,vizitați",
"îmbrăca|dress up, to get dressed|îmbrăcat|îmbrac,îmbraci,îmbracă,îmbrăcăm,îmbrăcați,îmbracă|îmbrăcam,îmbrăcai,îmbrăca,îmbrăcam,îmbrăcați,îmbrăcau|îmbrac,îmbraci,îmbrace,îmbrăcăm,îmbrăcați,îmbrace|îmbracă,îmbrăcați",
"enerva|vex, to annoy, to irritate|enervat|enervez,enervezi,enervează,enervăm,enervați,enervează|enervam,enervai,enerva,enervam,enervați,enervau|enervez,enervezi,enerveze,enervăm,enervați,enerveze|enervează,enervați",
"săruta|kiss|sărutat|sărut,săruți,sărută,sărutăm,sărutați,sărută|sărutam,sărutai,săruta,sărutam,sărutați,sărutau|sărut,săruți,sărute,sărutăm,sărutați,sărute|sărută,sărutați",
"bloca|block; to obstruct|blocat|blochez,blochezi,blochează,blocăm,blocați,blochează|blocam,blocai,bloca,blocam,blocați,blocau|blochez,blochezi,blocheze,blocăm,blocați,blocheze|blochează,blocați",
"angaja|employ, hire|angajat|angajez,angajezi,angajează,angajăm,angajați,angajează|angajam,angajai,angaja,angajam,angajați,angajau|angajez,angajezi,angajeze,angajăm,angajați,angajeze|angajează,angajați",
"încălca|infringe|încălcat|încalc,încalci,încalcă,încălcăm,încălcați,încalcă|încălcam,încălcai,încălca,încălcam,încălcați,încălcau|încalc,încalci,încalce,încălcăm,încălcați,încalce|încalcă,încălcați",
"găti|cook|gătit|gătesc,gătești,gătește,gătim,gătiți,gătesc|găteam,găteai,gătea,găteam,găteați,găteau|gătesc,gătești,gătească,gătim,gătiți,gătească|gătește,gătiți",
"hrăni|feed, nourish|hrănit|hrănesc,hrănești,hrănește,hrănim,hrăniți,hrănesc|hrăneam,hrăneai,hrănea,hrăneam,hrăneați,hrăneau|hrănesc,hrănești,hrănească,hrănim,hrăniți,hrănească|hrănește,hrăniți",
"greși|err, to do wrong, to mistake|greșit|greșesc,greșești,greșește,greșim,greșiți,greșesc|greșeam,greșeai,greșea,greșeam,greșeați,greșeau|greșesc,greșești,greșească,greșim,greșiți,greșească|greșește,greșiți",
"confirma|confirm|confirmat|confirm,confirmi,confirmă,confirmăm,confirmați,confirmă|confirmam,confirmai,confirma,confirmam,confirmați,confirmau|confirm,confirmi,confirme,confirmăm,confirmați,confirme|confirmă,confirmați",
"învinge|win (against an opponent)|învins|înving,învingi,învinge,învingem,învingeți,înving|învingeam,învingeai,învingea,învingeam,învingeați,învingeau|înving,învingi,învingă,învingem,învingeți,învingă|învinge,învingeți",
"studia|study|studiat|studiez,studiezi,studiază,studiem,studiați,studiază|studiam,studiai,studia,studiam,studiați,studiau|studiez,studiezi,studieze,studiem,studiați,studieze|studiază,studiați",
"naște|give birth to; to bear|născut|nasc,naști,naște,naștem,nașteți,nasc|nășteam,nășteai,năștea,nășteam,nășteați,nășteau|nasc,naști,nască,naștem,nașteți,nască|naște,nașteți",
"întinde|stretch, lengthen|întins|întind,întinzi,întinde,întindem,întindeți,întind|întindeam,întindeai,întindea,întindeam,întindeați,întindeau|întind,întinzi,întindă,întindem,întindeți,întindă|întinde,întindeți",
"avertiza|warn [with de ‘of’]|avertizat|avertizez,avertizezi,avertizează,avertizăm,avertizați,avertizează|avertizam,avertizai,avertiza,avertizam,avertizați,avertizau|avertizez,avertizezi,avertizeze,avertizăm,avertizați,avertizeze|avertizează,avertizați",
"vindeca|heal, cure|vindecat|vindec,vindeci,vindecă,vindecăm,vindecați,vindecă|vindecam,vindecai,vindeca,vindecam,vindecați,vindecau|vindec,vindeci,vindece,vindecăm,vindecați,vindece|vindecă,vindecați",
"produce|produce|produs|produc,produci,produce,producem,produceți,produc|produceam,produceai,producea,produceam,produceați,produceau|produc,produci,producă,producem,produceți,producă|produ,produceți",
"încheia|conclude, end, wrap up, wind up, close|încheiat|închei,închei,încheie,încheiem,încheiați,încheie|încheiam,încheiai,încheia,încheiam,încheiați,încheiau|închei,închei,încheie,încheiem,încheiați,încheie|încheie,încheiați",
"îndeplini|fulfill|îndeplinit|îndeplinesc,îndeplinești,îndeplinește,îndeplinim,îndepliniți,îndeplinesc|îndeplineam,îndeplineai,îndeplinea,îndeplineam,îndeplineați,îndeplineau|îndeplinesc,îndeplinești,îndeplinească,îndeplinim,îndepliniți,îndeplinească|îndeplinește,îndepliniți",
"da|give|dat|dau,dai,dă,dăm,dați,dau|dădeam,dădeai,dădea,dădeam,dădeați,dădeau|dau,dai,dea,dăm,dați,dea|dă,dați",
"umple|fill, fill up|umplut|umplu,umpli,umple,umplem,umpleți,umplu|umpleam,umpleai,umplea,umpleam,umpleați,umpleau|umplu,umpli,umple,umplem,umpleți,umple|umple,umpleți",
"alătura|join|alăturat|alătur,alături,alătură,alăturăm,alăturați,alătură|alăturam,alăturai,alătura,alăturam,alăturați,alăturau|alătur,alături,alăture,alăturăm,alăturați,alăture|alătură,alăturați",
"asuma|assume|asumat|asum,asumi,asumă,asumăm,asumați,asumă|asumam,asumai,asuma,asumam,asumați,asumau|asum,asumi,asume,asumăm,asumați,asume|asumă,asumați",
"testa|test; to try|testat|testez,testezi,testează,testăm,testați,testează|testam,testai,testa,testam,testați,testau|testez,testezi,testeze,testăm,testați,testeze|testează,testați",
"revedea|see again|revăzut|revăd,revezi,revede,revedem,revedeți,revăd|revedeam,revedeai,revedea,revedeam,revedeați,revedeau|revăd,revezi,revadă,revedem,revedeți,revadă|revezi,revedeți",
"afecta|affect|afectat|afectez,afectezi,afectează,afectăm,afectați,afectează|afectam,afectai,afecta,afectam,afectați,afectau|afectez,afectezi,afecteze,afectăm,afectați,afecteze|afectează,afectați",
"demonstra|prove|demonstrat|demonstrez,demonstrezi,demonstrează,demonstrăm,demonstrați,demonstrează|demonstram,demonstrai,demonstra,demonstram,demonstrați,demonstrau|demonstrez,demonstrezi,demonstreze,demonstrăm,demonstrați,demonstreze|demonstrează,demonstrați",
"lega|tie, bind, connect|legat|leg,legi,leagă,legăm,legați,leagă|legam,legai,lega,legam,legați,legau|leg,legi,lege,legăm,legați,lege|leagă,legați",
"la|wash (especially the head)|lăut|lau,lai,lă,lăm,lați,lau|lam,lai,la,lam,lați,lau|lau,lai,lea,lăm,lați,lea|lă,lați",
"sfârși|end; to put an end to|sfârșit|sfârșesc,sfârșești,sfârșește,sfârșim,sfârșiți,sfârșesc|sfârșeam,sfârșeai,sfârșea,sfârșeam,sfârșeați,sfârșeau|sfârșesc,sfârșești,sfârșească,sfârșim,sfârșiți,sfârșească|sfârșește,sfârșiți",
"împiedica|hinder, impede|împiedicat|împiedic,împiedici,împiedică,împiedicăm,împiedicați,împiedică|împiedicam,împiedicai,împiedica,împiedicam,împiedicați,împiedicau|împiedic,împiedici,împiedice,împiedicăm,împiedicați,împiedice|împiedică,împiedicați",
"profita|take advantage|profitat|profit,profiți,profită,profităm,profitați,profită|profitam,profitai,profita,profitam,profitați,profitau|profit,profiți,profite,profităm,profitați,profite|profită,profitați",
"întrerupe|interrupt, discontinue, cease, suspend|întrerupt|întrerup,întrerupi,întrerupe,întrerupem,întrerupeți,întrerup|întrerupeam,întrerupeai,întrerupea,întrerupeam,întrerupeați,întrerupeau|întrerup,întrerupi,întrerupă,întrerupem,întrerupeți,întrerupă|întrerupe,întrerupeți",
"exploda|explode|explodat|explodez,explodezi,explodează,explodăm,explodați,explodează|explodam,explodai,exploda,explodam,explodați,explodau|explodez,explodezi,explodeze,explodăm,explodați,explodeze|explodează,explodați",
"vota|vote|votat|votez,votezi,votează,votăm,votați,votează|votam,votai,vota,votam,votați,votau|votez,votezi,voteze,votăm,votați,voteze|votează,votați",
"anula|cancel; to annul|anulat|anulez,anulezi,anulează,anulăm,anulați,anulează|anulam,anulai,anula,anulam,anulați,anulau|anulez,anulezi,anuleze,anulăm,anulați,anuleze|anulează,anulați",
"valora|worth|valorat|valorez,valorezi,valorează,valorăm,valorați,valorează|valoram,valorai,valora,valoram,valorați,valorau|valorez,valorezi,valoreze,valorăm,valorați,valoreze|valorează,valorați",
"interveni|intervene|intervenit|intervin,intervii,intervine,intervenim,interveniți,intervin|interveneam,interveneai,intervenea,interveneam,interveneați,interveneau|intervin,intervii,intervină,intervenim,interveniți,intervină|intervino,interveniți",
"respinge|reject (refuse to accept)|respins|resping,respingi,respinge,respingem,respingeți,resping|respingeam,respingeai,respingea,respingeam,respingeați,respingeau|resping,respingi,respingă,respingem,respingeți,respingă|respinge,respingeți",
"apăsa|press|apăsat|apăs,apeși,apasă,apăsăm,apăsați,apasă|apăsam,apăsai,apăsa,apăsam,apăsați,apăsau|apăs,apeși,apese,apăsăm,apăsați,apese|apasă,apăsați",
"raporta|report|raportat|raportez,raportezi,raportează,raportăm,raportați,raportează|raportam,raportai,raporta,raportam,raportați,raportau|raportez,raportezi,raporteze,raportăm,raportați,raporteze|raportează,raportați",
"judeca|judge|judecat|judec,judeci,judecă,judecăm,judecați,judecă|judecam,judecai,judeca,judecam,judecați,judecau|judec,judeci,judece,judecăm,judecați,judece|judecă,judecați",
"invita|invite|invitat|invit,inviți,invită,invităm,invitați,invită|invitam,invitai,invita,invitam,invitați,invitau|invit,inviți,invite,invităm,invitați,invite|invită,invitați",
"fugi|run|fugit|fug,fugi,fuge,fugim,fugiți,fug|fugeam,fugeai,fugea,fugeam,fugeați,fugeau|fug,fugi,fugă,fugim,fugiți,fugă|fugi,fugiți",
"aprinde|light, to turn on|aprins|aprind,aprinzi,aprinde,aprindem,aprindeți,aprind|aprindeam,aprindeai,aprindea,aprindeam,aprindeați,aprindeau|aprind,aprinzi,aprindă,aprindem,aprindeți,aprindă|aprinde,aprindeți",
"așeza|seat|așezat|așez,așezi,așază,așezăm,așezați,așază|așezam,așezai,așeza,așezam,așezați,așezau|așez,așezi,așeze,așezăm,așezați,așeze|așază,așezați",
"confrunta|confront|confruntat|confrunt,confrunți,confruntă,confruntăm,confruntați,confruntă|confruntam,confruntai,confrunta,confruntam,confruntați,confruntau|confrunt,confrunți,confrunte,confruntăm,confruntați,confrunte|confruntă,confruntați",
"garanta|guarantee|garantat|garantez,garantezi,garantează,garantăm,garantați,garantează|garantam,garantai,garanta,garantam,garantați,garantau|garantez,garantezi,garanteze,garantăm,garantați,garanteze|garantează,garantați",
"muta|move, shift|mutat|mut,muți,mută,mutăm,mutați,mută|mutam,mutai,muta,mutam,mutați,mutau|mut,muți,mute,mutăm,mutați,mute|mută,mutați",
"stabili|establish, determine, prove|stabilit|stabilesc,stabilești,stabilește,stabilim,stabiliți,stabilesc|stabileam,stabileai,stabilea,stabileam,stabileați,stabileau|stabilesc,stabilești,stabilească,stabilim,stabiliți,stabilească|stabilește,stabiliți",
"proveni|originate|provenit|provin,provii,provine,provenim,proveniți,provin|proveneam,proveneai,provenea,proveneam,proveneați,proveneau|provin,provii,provină,provenim,proveniți,provină|provino,proveniți",
"supraveghea|supervise, oversee, look after, watch|supravegheat|supraveghez,supraveghezi,supraveghează,supraveghem,supravegheați,supraveghează|supravegheam,supravegheai,supraveghea,supravegheam,supravegheați,supravegheau|supraveghez,supraveghezi,supravegheze,supraveghem,supravegheați,supravegheze|supraveghează,supravegheați",
"înscrie|register|înscris|înscriu,înscrii,înscrie,înscriem,înscrieți,înscriu|înscriam,înscriai,înscria,înscriam,înscriați,înscriau|înscriu,înscrii,înscrie,înscriem,înscrieți,înscrie|înscrie,înscrieți",
"plănui|plan|plănuit|plănuiesc,plănuiești,plănuiește,plănuim,plănuiți,plănuiesc|plănuiam,plănuiai,plănuia,plănuiam,plănuiați,plănuiau|plănuiesc,plănuiești,plănuiască,plănuim,plănuiți,plănuiască|plănuiește,plănuiți",
"stinge|put out, extinguish|stins|sting,stingi,stinge,stingem,stingeți,sting|stingeam,stingeai,stingea,stingeam,stingeați,stingeau|sting,stingi,stingă,stingem,stingeți,stingă|stinge,stingeți",
"înghiți|swallow, gulp down|înghițit|înghit,înghiți,înghite,înghițim,înghițiți,înghit|înghițeam,înghițeai,înghițea,înghițeam,înghițeați,înghițeau|înghit,înghiți,înghită,înghițim,înghițiți,înghită|înghite,înghițiți",
"vâna|hunt (to chase down prey)|vânat|vânez,vânezi,vânează,vânăm,vânați,vânează|vânam,vânai,vâna,vânam,vânați,vânau|vânez,vânezi,vâneze,vânăm,vânați,vâneze|vânează,vânați",
"filma|film|filmat|filmez,filmezi,filmează,filmăm,filmați,filmează|filmam,filmai,filma,filmam,filmați,filmau|filmez,filmezi,filmeze,filmăm,filmați,filmeze|filmează,filmați",
"propune|propose, suggest or recommend|propus|propun,propui,propune,propunem,propuneți,propun|propuneam,propuneai,propunea,propuneam,propuneați,propuneau|propun,propui,propună,propunem,propuneți,propună|propune,propuneți",
"înfrunta|face|înfruntat|înfrunt,înfrunți,înfruntă,înfruntăm,înfruntați,înfruntă|înfruntam,înfruntai,înfrunta,înfruntam,înfruntați,înfruntau|înfrunt,înfrunți,înfrunte,înfruntăm,înfruntați,înfrunte|înfruntă,înfruntați",
"rula|roll|rulat|rulez,rulezi,rulează,rulăm,rulați,rulează|rulam,rulai,rula,rulam,rulați,rulau|rulez,rulezi,ruleze,rulăm,rulați,ruleze|rulează,rulați",
"conține|contain|conținut|conțin,conții,conține,conținem,conțineți,conțin|conțineam,conțineai,conținea,conțineam,conțineați,conțineau|conțin,conții,conțină,conținem,conțineți,conțină|conține,conțineți",
"ignora|ignore|ignorat|ignor,ignori,ignoră,ignorăm,ignorați,ignoră|ignoram,ignorai,ignora,ignoram,ignorați,ignorau|ignor,ignori,ignore,ignorăm,ignorați,ignore|ignoră,ignorați",
"identifica|identify|identificat|identific,identifici,identifică,identificăm,identificați,identifică|identificam,identificai,identifica,identificam,identificați,identificau|identific,identifici,identifice,identificăm,identificați,identifice|identifică,identificați",
"intenționa|intend|intenționat|intenționez,intenționezi,intenționează,intenționăm,intenționați,intenționează|intenționam,intenționai,intenționa,intenționam,intenționați,intenționau|intenționez,intenționezi,intenționeze,intenționăm,intenționați,intenționeze|intenționează,intenționați",
"păcăli|fool, trick|păcălit|păcălesc,păcălești,păcălește,păcălim,păcăliți,păcălesc|păcăleam,păcăleai,păcălea,păcăleam,păcăleați,păcăleau|păcălesc,păcălești,păcălească,păcălim,păcăliți,păcălească|păcălește,păcăliți",
"descrie|describe; to depict|descris|descriu,descrii,descrie,descriem,descrieți,descriu|descriam,descriai,descria,descriam,descriați,descriau|descriu,descrii,descrie,descriem,descrieți,descrie|descrie,descrieți",
"reține|retain|reținut|rețin,reții,reține,reținem,rețineți,rețin|rețineam,rețineai,reținea,rețineam,rețineați,rețineau|rețin,reții,rețină,reținem,rețineți,rețină|reține,rețineți",
"organiza|organise, to arrange|organizat|organizez,organizezi,organizează,organizăm,organizați,organizează|organizam,organizai,organiza,organizam,organizați,organizau|organizez,organizezi,organizeze,organizăm,organizați,organizeze|organizează,organizați",
"adăuga|add, add to|adăugat|adaug,adaugi,adaugă,adăugăm,adăugați,adaugă|adăugam,adăugai,adăuga,adăugam,adăugați,adăugau|adaug,adaugi,adauge,adăugăm,adăugați,adauge|adaugă,adăugați",
"amesteca|mix, mix up|amestecat|amestec,amesteci,amestecă,amestecăm,amestecați,amestecă|amestecam,amestecai,amesteca,amestecam,amestecați,amestecau|amestec,amesteci,amestece,amestecăm,amestecați,amestece|amestecă,amestecați",
"îngropa|bury|îngropat|îngrop,îngropi,îngroapă,îngropăm,îngropați,îngroapă|îngropam,îngropai,îngropa,îngropam,îngropați,îngropau|îngrop,îngropi,îngroape,îngropăm,îngropați,îngroape|îngroapă,îngropați",
"saluta|greet, to salute|salutat|salut,saluți,salută,salutăm,salutați,salută|salutam,salutai,saluta,salutam,salutați,salutau|salut,saluți,salute,salutăm,salutați,salute|salută,salutați",
"înregistra|register|înregistrat|înregistrez,înregistrezi,înregistrează,înregistrăm,înregistrați,înregistrează|înregistram,înregistrai,înregistra,înregistram,înregistrați,înregistrau|înregistrez,înregistrezi,înregistreze,înregistrăm,înregistrați,înregistreze|înregistrează,înregistrați",
"înnebuni|go mad|înnebunit|înnebunesc,înnebunești,înnebunește,înnebunim,înnebuniți,înnebunesc|înnebuneam,înnebuneai,înnebunea,înnebuneam,înnebuneați,înnebuneau|înnebunesc,înnebunești,înnebunească,înnebunim,înnebuniți,înnebunească|înnebunește,înnebuniți",
"înconjura|encircle, surround (gather around something)|înconjurat|înconjor,înconjori,înconjoară,înconjurăm,înconjurați,înconjoară|înconjuram,înconjurai,înconjura,înconjuram,înconjurați,înconjurau|înconjor,înconjori,înconjoare,înconjurăm,înconjurați,înconjoare|înconjoară,înconjurați",
"înota|swim|înotat|înot,înoți,înoată,înotăm,înotați,înoată|înotam,înotai,înota,înotam,înotați,înotau|înot,înoți,înoate,înotăm,înotați,înoate|înoată,înotați",
"curge|flow, run (liquid), drip|curs|curg,curgi,curge,curgem,curgeți,curg|curgeam,curgeai,curgea,curgeam,curgeați,curgeau|curg,curgi,curgă,curgem,curgeți,curgă|curge,curgeți",
"ceda|cede, to yield, to give up|cedat|cedez,cedezi,cedează,cedăm,cedați,cedează|cedam,cedai,ceda,cedam,cedați,cedau|cedez,cedezi,cedeze,cedăm,cedați,cedeze|cedează,cedați",
"înlocui|substitute, replace, take the place of|înlocuit|înlocuiesc,înlocuiești,înlocuiește,înlocuim,înlocuiți,înlocuiesc|înlocuiam,înlocuiai,înlocuia,înlocuiam,înlocuiați,înlocuiau|înlocuiesc,înlocuiești,înlocuiască,înlocuim,înlocuiți,înlocuiască|înlocuiește,înlocuiți",
"sângera|bleed|sângerat|sângerez,sângerezi,sângerează,sângerăm,sângerați,sângerează|sângeram,sângerai,sângera,sângeram,sângerați,sângerau|sângerez,sângerezi,sângereze,sângerăm,sângerați,sângereze|sângerează,sângerați",
"răzbuna|avenge|răzbunat|răzbun,răzbuni,răzbună,răzbunăm,răzbunați,răzbună|răzbunam,răzbunai,răzbuna,răzbunam,răzbunați,răzbunau|răzbun,răzbuni,răzbune,răzbunăm,răzbunați,răzbune|răzbună,răzbunați",
"reacționa|react|reacționat|reacționez,reacționezi,reacționează,reacționăm,reacționați,reacționează|reacționam,reacționai,reacționa,reacționam,reacționați,reacționau|reacționez,reacționezi,reacționeze,reacționăm,reacționați,reacționeze|reacționează,reacționați",
"îndepărta|estrange from, distance from; to move off/away from|îndepărtat|îndepărtez,îndepărtezi,îndepărtează,îndepărtăm,îndepărtați,îndepărtează|îndepărtam,îndepărtai,îndepărta,îndepărtam,îndepărtați,îndepărtau|îndepărtez,îndepărtezi,îndepărteze,îndepărtăm,îndepărtați,îndepărteze|îndepărtează,îndepărtați",
"împărtăși|share|împărtășit|împărtășesc,împărtășești,împărtășește,împărtășim,împărtășiți,împărtășesc|împărtășeam,împărtășeai,împărtășea,împărtășeam,împărtășeați,împărtășeau|împărtășesc,împărtășești,împărtășească,împărtășim,împărtășiți,împărtășească|împărtășește,împărtășiți",
"depăși|pass, surpass, overtake, excel, exceed|depășit|depășesc,depășești,depășește,depășim,depășiți,depășesc|depășeam,depășeai,depășea,depășeam,depășeați,depășeau|depășesc,depășești,depășească,depășim,depășiți,depășească|depășește,depășiți",
"solicita|solicit|solicitat|solicit,soliciți,solicită,solicităm,solicitați,solicită|solicitam,solicitai,solicita,solicitam,solicitați,solicitau|solicit,soliciți,solicite,solicităm,solicitați,solicite|solicită,solicitați",
"surprinde|surprise|surprins|surprind,surprinzi,surprinde,surprindem,surprindeți,surprind|surprindeam,surprindeai,surprindea,surprindeam,surprindeați,surprindeau|surprind,surprinzi,surprindă,surprindem,surprindeți,surprindă|surprinde,surprindeți",
"învârti|spin, twist, roll, turn about, whirl|învârtit|învârt,învârți,învârte,învârtim,învârtiți,învârt|învârteam,învârteai,învârtea,învârteam,învârteați,învârteau|învârt,învârți,învârtă,învârtim,învârtiți,învârtă|învârte,învârtiți",
"investiga|investigate, to examine|investigat|investighez,investighezi,investighează,investigăm,investigați,investighează|investigam,investigai,investiga,investigam,investigați,investigau|investighez,investighezi,investigheze,investigăm,investigați,investigheze|investighează,investigați",
"antrena|train|antrenat|antrenez,antrenezi,antrenează,antrenăm,antrenați,antrenează|antrenam,antrenai,antrena,antrenam,antrenați,antrenau|antrenez,antrenezi,antreneze,antrenăm,antrenați,antreneze|antrenează,antrenați",
"admira|admire|admirat|admir,admiri,admiră,admirăm,admirați,admiră|admiram,admirai,admira,admiram,admirați,admirau|admir,admiri,admire,admirăm,admirați,admire|admiră,admirați",
"reduce|reduce, to lessen|redus|reduc,reduci,reduce,reducem,reduceți,reduc|reduceam,reduceai,reducea,reduceam,reduceați,reduceau|reduc,reduci,reducă,reducem,reduceți,reducă|redu,reduceți",
"ateriza|land (a plane)|aterizat|aterizez,aterizezi,aterizează,aterizăm,aterizați,aterizează|aterizam,aterizai,ateriza,aterizam,aterizați,aterizau|aterizez,aterizezi,aterizeze,aterizăm,aterizați,aterizeze|aterizează,aterizați",
"mărturisi|confess; to own up, to come clean|mărturisit|mărturisesc,mărturisești,mărturisește,mărturisim,mărturisiți,mărturisesc|mărturiseam,mărturiseai,mărturisea,mărturiseam,mărturiseați,mărturiseau|mărturisesc,mărturisești,mărturisească,mărturisim,mărturisiți,mărturisească|mărturisește,mărturisiți",
"striga|call|strigat|strig,strigi,strigă,strigăm,strigați,strigă|strigam,strigai,striga,strigam,strigați,strigau|strig,strigi,strige,strigăm,strigați,strige|strigă,strigați",
"împrumuta|lend|împrumutat|împrumut,împrumuți,împrumută,împrumutăm,împrumutați,împrumută|împrumutam,împrumutai,împrumuta,împrumutam,împrumutați,împrumutau|împrumut,împrumuți,împrumute,împrumutăm,împrumutați,împrumute|împrumută,împrumutați",
"regreta|regret|regretat|regret,regreți,regretă,regretăm,regretați,regretă|regretam,regretai,regreta,regretam,regretați,regretau|regret,regreți,regrete,regretăm,regretați,regrete|regretă,regretați",
"negocia|negotiate|negociat|negociez,negociezi,negociază,negociem,negociați,negociază|negociam,negociai,negocia,negociam,negociați,negociau|negociez,negociezi,negocieze,negociem,negociați,negocieze|negociază,negociați",
"utiliza|use|utilizat|utilizez,utilizezi,utilizează,utilizăm,utilizați,utilizează|utilizam,utilizai,utiliza,utilizam,utilizați,utilizau|utilizez,utilizezi,utilizeze,utilizăm,utilizați,utilizeze|utilizează,utilizați",
"nega|deny|negat|neg,negi,neagă,negăm,negați,neagă|negam,negai,nega,negam,negați,negau|neg,negi,nege,negăm,negați,nege|neagă,negați",
"proceda|proceed|procedat|procedez,procedezi,procedează,procedăm,procedați,procedează|procedam,procedai,proceda,procedam,procedați,procedau|procedez,procedezi,procedeze,procedăm,procedați,procedeze|procedează,procedați",
"comunica|communicate|comunicat|comunic,comunici,comunică,comunicăm,comunicați,comunică|comunicam,comunicai,comunica,comunicam,comunicați,comunicau|comunic,comunici,comunice,comunicăm,comunicați,comunice|comunică,comunicați",
"dezamăgi|disillusion, falsify|dezamăgit|dezamăgesc,dezamăgești,dezamăgește,dezamăgim,dezamăgiți,dezamăgesc|dezamăgeam,dezamăgeai,dezamăgea,dezamăgeam,dezamăgeați,dezamăgeau|dezamăgesc,dezamăgești,dezamăgească,dezamăgim,dezamăgiți,dezamăgească|dezamăgește,dezamăgiți",
"adormi|fall asleep|adormit|adorm,adormi,adoarme,adormim,adormiți,adorm|adormeam,adormeai,adormea,adormeam,adormeați,adormeau|adorm,adormi,adoarmă,adormim,adormiți,adoarmă|adoarme,adormiți",
"vomita|vomit|vomitat|vomit,vomiți,vomită,vomităm,vomitați,vomită|vomitam,vomitai,vomita,vomitam,vomitați,vomitau|vomit,vomiți,vomite,vomităm,vomitați,vomite|vomită,vomitați",
"cerceta|examine, investigate, inspect, scrutinize, search|cercetat|cercetez,cercetezi,cercetează,cercetăm,cercetați,cercetează|cercetam,cercetai,cerceta,cercetam,cercetați,cercetau|cercetez,cercetezi,cerceteze,cercetăm,cercetați,cerceteze|cercetează,cercetați",
"jefui|rob|jefuit|jefuiesc,jefuiești,jefuiește,jefuim,jefuiți,jefuiesc|jefuiam,jefuiai,jefuia,jefuiam,jefuiați,jefuiau|jefuiesc,jefuiești,jefuiască,jefuim,jefuiți,jefuiască|jefuiește,jefuiți",
"pedepsi|punish, chastise|pedepsit|pedepsesc,pedepsești,pedepsește,pedepsim,pedepsiți,pedepsesc|pedepseam,pedepseai,pedepsea,pedepseam,pedepseați,pedepseau|pedepsesc,pedepsești,pedepsească,pedepsim,pedepsiți,pedepsească|pedepsește,pedepsiți",
"abandona|abandon|abandonat|abandonez,abandonezi,abandonează,abandonăm,abandonați,abandonează|abandonam,abandonai,abandona,abandonam,abandonați,abandonau|abandonez,abandonezi,abandoneze,abandonăm,abandonați,abandoneze|abandonează,abandonați",
"declara|declare|declarat|declar,declari,declară,declarăm,declarați,declară|declaram,declarai,declara,declaram,declarați,declarau|declar,declari,declare,declarăm,declarați,declare|declară,declarați",
"hotărî|decide, to determine|hotărât|hotărăsc,hotărăști,hotărăște,hotărâm,hotărâți,hotărăsc|hotăram,hotărai,hotăra,hotăram,hotărați,hotărau|hotărăsc,hotărăști,hotărască,hotărâm,hotărâți,hotărască|hotărăște,hotărâți",
"scădea|decrease, diminish, shrink, mitigate, reduce|scăzut|scad,scazi,scade,scădem,scădeți,scad|scădeam,scădeai,scădea,scădeam,scădeați,scădeau|scad,scazi,scadă,scădem,scădeți,scadă|scazi,scădeți",
"păzi|guard, watch over, take care of, protect|păzit|păzesc,păzești,păzește,păzim,păziți,păzesc|păzeam,păzeai,păzea,păzeam,păzeați,păzeau|păzesc,păzești,păzească,păzim,păziți,păzească|păzește,păziți",
"călca|step, tread|călcat|calc,calci,calcă,călcăm,călcați,calcă|călcam,călcai,călca,călcam,călcați,călcau|calc,calci,calce,călcăm,călcați,calce|calcă,călcați",
"scula|get up, stand up, rise|sculat|scol,scoli,scoală,sculăm,sculați,scoală|sculam,sculai,scula,sculam,sculați,sculau|scol,scoli,scoale,sculăm,sculați,scoale|scoală,sculați",
"împreuna|join, combine, put together, couple, unite|împreunat|împreunez,împreunezi,împreunează,împreunăm,împreunați,împreunează|împreunam,împreunai,împreuna,împreunam,împreunați,împreunau|împreunez,împreunezi,împreuneze,împreunăm,împreunați,împreuneze|împreunează,împreunați",
"obliga|oblige|obligat|oblig,obligi,obligă,obligăm,obligați,obligă|obligam,obligai,obliga,obligam,obligați,obligau|oblig,obligi,oblige,obligăm,obligați,oblige|obligă,obligați",
"sărbători|celebrate|sărbătorit|sărbătoresc,sărbătorești,sărbătorește,sărbătorim,sărbătoriți,sărbătoresc|sărbătoream,sărbătoreai,sărbătorea,sărbătoream,sărbătoreați,sărbătoreau|sărbătoresc,sărbătorești,sărbătorească,sărbătorim,sărbătoriți,sărbătorească|sărbătorește,sărbătoriți",
"doborî|knock down, fell|doborât|dobor,dobori,doboară,doborâm,doborâți,doboară|doboram,doborai,dobora,doboram,doborați,doborau|dobor,dobori,doboare,doborâm,doborâți,doboare|doboară,doborâți",
"recomanda|recommend|recomandat|recomand,recomanzi,recomandă,recomandăm,recomandați,recomandă|recomandam,recomandai,recomanda,recomandam,recomandați,recomandau|recomand,recomanzi,recomande,recomandăm,recomandați,recomande|recomandă,recomandați",
"include|include|inclus|includ,incluzi,include,includem,includeți,includ|includeam,includeai,includea,includeam,includeați,includeau|includ,incluzi,includă,includem,includeți,includă|include,includeți",
"încetini|slow down, decelerate|încetinit|încetinesc,încetinești,încetinește,încetinim,încetiniți,încetinesc|încetineam,încetineai,încetinea,încetineam,încetineați,încetineau|încetinesc,încetinești,încetinească,încetinim,încetiniți,încetinească|încetinește,încetiniți",
"comanda|order, command, lead|comandat|comand,comanzi,comandă,comandăm,comandați,comandă|comandam,comandai,comanda,comandam,comandați,comandau|comand,comanzi,comande,comandăm,comandați,comande|comandă,comandați",
"reaminti|remind|reamintit|reamintesc,reamintești,reamintește,reamintim,reamintiți,reamintesc|reaminteam,reaminteai,reamintea,reaminteam,reaminteați,reaminteau|reamintesc,reamintești,reamintească,reamintim,reamintiți,reamintească|reamintește,reamintiți",
"concedia|dismiss|concediat|concediez,concediezi,concediază,concediem,concediați,concediază|concediam,concediai,concedia,concediam,concediați,concediau|concediez,concediezi,concedieze,concediem,concediați,concedieze|concediază,concediați",
"binecuvânta|bless|binecuvântat|binecuvântez,binecuvântezi,binecuvântează,binecuvântăm,binecuvântați,binecuvântează|binecuvântam,binecuvântai,binecuvânta,binecuvântam,binecuvântați,binecuvântau|binecuvântez,binecuvântezi,binecuvânteze,binecuvântăm,binecuvântați,binecuvânteze|binecuvântează,binecuvântați",
"cheltui|spend (money)|cheltuit|cheltuiesc,cheltuiești,cheltuiește,cheltuim,cheltuiți,cheltuiesc|cheltuiam,cheltuiai,cheltuia,cheltuiam,cheltuiați,cheltuiau|cheltuiesc,cheltuiești,cheltuiască,cheltuim,cheltuiți,cheltuiască|cheltuiește,cheltuiți",
"dispera|despair|disperat|disper,disperi,disperă,disperăm,disperați,disperă|disperam,disperai,dispera,disperam,disperați,disperau|disper,disperi,dispere,disperăm,disperați,dispere|disperă,disperați",
"încărca|charge|încărcat|încarc,încarci,încarcă,încărcăm,încărcați,încarcă|încărcam,încărcai,încărca,încărcam,încărcați,încărcau|încarc,încarci,încarce,încărcăm,încărcați,încarce|încarcă,încărcați",
"traversa|cross (go across)|traversat|traversez,traversezi,traversează,traversăm,traversați,traversează|traversam,traversai,traversa,traversam,traversați,traversau|traversez,traversezi,traverseze,traversăm,traversați,traverseze|traversează,traversați",
"linge|lick|lins|ling,lingi,linge,lingem,lingeți,ling|lingeam,lingeai,lingea,lingeam,lingeați,lingeau|ling,lingi,lingă,lingem,lingeți,lingă|linge,lingeți",
"aluneca|slip|alunecat|alunec,aluneci,alunecă,alunecăm,alunecați,alunecă|alunecam,alunecai,aluneca,alunecam,alunecați,alunecau|alunec,aluneci,alunece,alunecăm,alunecați,alunece|alunecă,alunecați",
"puți|stink|puțit|put,puți,pute,puțim,puțiți,put|puțeam,puțeai,puțea,puțeam,puțeați,puțeau|put,puți,pută,puțim,puțiți,pută|puți,puțiți",
"dezvălui|disclose, to expose, to unveil|dezvăluit|dezvălui,dezvălui,dezvăluie,dezvăluim,dezvăluiți,dezvăluie|dezvăluiam,dezvăluiai,dezvăluia,dezvăluiam,dezvăluiați,dezvăluiau|dezvălui,dezvălui,dezvăluie,dezvăluim,dezvăluiți,dezvăluie|dezvăluie,dezvăluiți"];
/* VERBS:END */

const FALLBACK = [
 {type:'mc',rules:['case-gd-f'],instruction:'Choose the dative form',prompt:'Am dat cartea ___.',en:'I gave the book to the girl.',ro:'Am dat cartea fetei.',options:['fetei','fata','fetelor','fetii'],answers:['fetei'],hint:'"to the girl": feminine singular, dative.',explain:'Feminine singular dative: plural fete + -i → fetei.',de:'Like German "dem Mädchen" (dative).'},
 {type:'gap',rules:['pp-dat-clitic'],instruction:'Fill in the short dative pronoun',prompt:'___ place muzica românească.',en:'I like Romanian music.',ro:'Îmi place muzica românească.',answers:['Îmi'],hint:'eu → dative, short form',explain:'"a plăcea" takes the person in the dative: îmi place = it pleases me.',de:'Like "mir gefällt".'},
 {type:'tiles',rules:['cond-if','cond-forms'],instruction:'Build the Romanian sentence',prompt:'If I had time, I would go to the mountains.',en:'If I had time, I would go to the mountains.',ro:'Dacă aș avea timp, aș merge la munte.',tiles:['merge','timp','Dacă','la','aș','munte','avea','aș','aveam','în'],answers:['Dacă aș avea timp, aș merge la munte.','Aș merge la munte dacă aș avea timp.'],hint:'Both parts use the conditional.',explain:'Romanian uses the conditional in both clauses: dacă aș avea…, aș merge. "La munte" = to the mountains.',de:'Wenn ich Zeit hätte, würde ich…'},
 {type:'mc',rules:['tt-after'],instruction:'Choose "that"',prompt:'Îmi place casa ___.',en:'I like that house.',ro:'Îmi place casa aceea.',options:['aceea','acea','acel','aceia'],answers:['aceea'],hint:'After an articled feminine noun.',explain:'After a noun with article, use the long form: casa aceea. "acea" only goes before the noun: acea casă.',de:''},
 {type:'gap',rules:['prep-gen','case-gd-f'],instruction:'Put the noun in the right case',prompt:'Mașina este parcată în fața ___.',en:'The car is parked in front of the house.',ro:'Mașina este parcată în fața casei.',answers:['casei'],hint:'casa (genitive)',explain:'"în fața" requires the genitive: casei.',de:'Like a genitive preposition in German (anstelle des Hauses).'},
 {type:'translate',rules:['conj-and-but'],instruction:'Translate into Romanian',prompt:'It is not red, but blue.',en:'It is not red, but blue.',ro:'Nu e roșu, ci albastru.',answers:['Nu e roșu, ci albastru.','Nu este roșu, ci albastru.'],hint:'"but rather" after a negation',explain:'After a negation, "but rather" is ci, not dar.',de:'Like German "sondern".'},
 {type:'gap',rules:['subj-forms','subj-after'],instruction:'Fill in the subjunctive',prompt:'Vreau ca ea să ___ cu noi.',en:'I want her to come with us.',ro:'Vreau ca ea să vină cu noi.',answers:['vină'],hint:'a veni (subjunctive, ea)',explain:'Third person subjunctive swaps the ending: vine → să vină.',de:'"Ich will, dass sie mitkommt."'},
 {type:'mc',rules:['past-clitic','past-pc'],instruction:'Choose the right past form',prompt:'Ieri ___ pe Ana la gară.',en:'Yesterday I saw Ana at the station.',ro:'Ieri am văzut-o pe Ana la gară.',options:['am văzut-o','o am văzut','am o văzut','o-am văzut'],answers:['am văzut-o'],hint:'Where does "o" go?',explain:'The pronoun "o" goes after the participle: am văzut-o.',de:''},
 {type:'mc',rules:['num-de'],instruction:'Choose the right form',prompt:'Biletul costă ___ lei.',en:'The ticket costs twenty-five lei.',ro:'Biletul costă douăzeci și cinci de lei.',options:['douăzeci și cinci de','douăzeci și cinci','douăzeci cinci de','douăzeci și cinci din'],answers:['douăzeci și cinci de'],hint:'Numbers from 20 on.',explain:'From 20 on, add "de" before the noun: douăzeci și cinci de lei.',de:''},
 {type:'gap',rules:['neg-double','neg-words'],instruction:'Fill in the negative word',prompt:'Nu am văzut ___ în parc.',en:'I didn\'t see anybody in the park.',ro:'Nu am văzut pe nimeni în parc.',answers:['pe nimeni'],hint:'nobody (as object, with pe)',explain:'Romanian keeps "nu" and adds the negative word: Nu am văzut pe nimeni.',de:'"Ich habe niemanden gesehen."'},
 {type:'mc',rules:['ff-de'],instruction:'Choose the meaning',prompt:'Termenul pentru proiect este vineri.',en:'',ro:'Termenul pentru proiect este vineri.',options:['The deadline for the project is Friday.','The appointment for the project is Friday.','The term paper is on Friday.','The meeting for the project is Friday.'],answers:['The deadline for the project is Friday.'],hint:'A German false friend.',explain:'"termen" is a deadline or term; an appointment is "o programare".',de:'termen ≠ Termin.'},
 {type:'mc',rules:['comp-sup'],instruction:'Choose the superlative',prompt:'Aceasta este ___ zi din an.',en:'This is the most beautiful day of the year.',ro:'Aceasta este cea mai frumoasă zi din an.',options:['cea mai frumoasă','cel mai frumos','cea mai frumoase','mai frumoasă'],answers:['cea mai frumoasă'],hint:'zi is feminine.',explain:'The superlative article agrees with the noun: zi (f.) → cea mai frumoasă.',de:'"der schönste Tag" — Romanian uses cel/cea mai.'},
];

FALLBACK.push(
 {type:'gap',rules:['fut-osa'],instruction:'Fill in the future with o să',prompt:'Mâine ___ la munte.',en:'Tomorrow I\'ll go to the mountains.',ro:'Mâine o să merg la munte.',answers:['o să merg'],hint:'a merge (o să, eu)',explain:'o să + subjunctive: o să merg. "o" never changes.',de:'"Morgen gehe ich in die Berge."'},
 {type:'mc',rules:['imp-neg'],instruction:'Choose the negative imperative',prompt:'Nu ___ asta, te rog!',en:'Don\'t do that, please!',ro:'Nu face asta, te rog!',options:['face','fă','faci','facă'],answers:['face'],hint:'tu, negative',explain:'Negative tu-imperative = nu + infinitive: nu face! (but positive: fă!)',de:''},
 {type:'gap',rules:['refl-past'],instruction:'Fill in the reflexive verb in the past',prompt:'Ieri ___ foarte devreme.',en:'Yesterday I woke up very early.',ro:'Ieri m-am trezit foarte devreme.',answers:['m-am trezit'],hint:'a se trezi (perfect compus, eu)',explain:'Reflexive pronoun + am + participle, joined: m-am trezit.',de:'"ich bin aufgewacht" = m-am trezit'},
 {type:'mc',rules:['rel-pecare'],instruction:'Choose the relative pronoun',prompt:'Cartea ___ am citit-o era foarte bună.',en:'The book I read was very good.',ro:'Cartea pe care am citit-o era foarte bună.',options:['pe care','care','căreia','ce'],answers:['pe care'],hint:'The book is the object of "read".',explain:'A direct object takes pe care, and the object is repeated with -o: pe care am citit-o.',de:'"das ich gelesen habe"'},
 {type:'gap',rules:['poss-gd'],instruction:'Put the noun in the dative',prompt:'I-am dat cadoul ___ mele.',en:'I gave the present to my mother.',ro:'I-am dat cadoul mamei mele.',answers:['mamei'],hint:'mama (dative)',explain:'Feminine dative: mamei; the possessive follows: mamei mele.',de:'"meiner Mutter"'},
 {type:'mc',rules:['voc-m','voc-formal'],instruction:'Choose the form for addressing someone',prompt:'Bună ziua, ___ profesor!',en:'Good afternoon, professor!',ro:'Bună ziua, domnule profesor!',options:['domnule','domnul','domn','domnului'],answers:['domnule'],hint:'You are speaking to him.',explain:'Vocative of domn: domnule. Used when addressing someone directly.',de:'"Herr Professor!"'},
 {type:'translate',rules:['comp-mai'],instruction:'Translate into Romanian',prompt:'My car is older than yours.',en:'My car is older than yours.',ro:'Mașina mea este mai veche decât a ta.',answers:['Mașina mea este mai veche decât a ta.','Mașina mea e mai veche decât a ta.','Mașina mea este mai veche decât mașina ta.','Mașina mea e mai veche decât mașina ta.'],hint:'older = mai vechi / mai veche',explain:'Comparative: mai + adjective + decât; veche agrees with mașină (f.).',de:'"älter als" = mai veche decât'},
 {type:'gap',rules:['modal-trebuie'],instruction:'Fill in the modal verb',prompt:'Noi ___ să plecăm acum.',en:'We have to leave now.',ro:'Noi trebuie să plecăm acum.',answers:['trebuie'],hint:'a trebui (present, noi)',explain:'trebuie does not change for the person: eu trebuie, noi trebuie + să.',de:'"wir müssen"'},
 {type:'mc',rules:['qw-cat'],instruction:'Choose the question word',prompt:'___ ani ai?',en:'How old are you?',ro:'Câți ani ai?',options:['Câți','Câte','Câtă','Cât'],answers:['Câți'],hint:'ani is masculine plural.',explain:'cât agrees with the noun: ani (m. pl.) → câți.',de:''},
 {type:'gap',rules:['pres-irregular'],instruction:'Fill in the present tense',prompt:'Ei ___ o casă mare.',en:'They have a big house.',ro:'Ei au o casă mare.',answers:['au'],hint:'a avea (ei)',explain:'a avea: am, ai, are, avem, aveți, au.',de:''},
 {type:'mc',rules:['subj-fi-avea'],instruction:'Choose the subjunctive',prompt:'Sper să ___ vreme bună mâine.',en:'I hope the weather will be good tomorrow.',ro:'Sper să fie vreme bună mâine.',options:['fie','este','fi','va'],answers:['fie'],hint:'a fi after să, third person',explain:'Subjunctive of a fi, 3rd person: să fie.',de:''},
 {type:'gap',rules:['neg-niciun','neg-double'],instruction:'Fill in the negative word',prompt:'Nu am ___ problemă.',en:'I have no problem.',ro:'Nu am nicio problemă.',answers:['nicio'],hint:'no (feminine)',explain:'nicio before feminine nouns, niciun before masculine/neuter; nu stays with the verb.',de:'"kein Problem"'}
);

const FALLBACK_VOCAB = [
 {type:'mc',theme:'food',words:[{ro:'mere',en:'apples',info:'măr (n.), pl. mere'}],instruction:'Choose the meaning',prompt:'Am cumpărat un kilogram de mere.',en:'',ro:'Am cumpărat un kilogram de mere.',options:['apples','pears','plums','potatoes'],answers:['apples'],hint:'A fruit.',explain:'măr (n.) – mere: neuter, so plural looks feminine.',de:''},
 {type:'word',theme:'food',words:[{ro:'nota',en:'the bill',info:'notă (f.), pl. note'}],instruction:'Write it in Romanian',prompt:'the bill (in a restaurant)',en:'',ro:'nota',answers:['nota','nota de plată'],hint:'starts with n',explain:'"Nota, vă rog!" is how you ask for the bill.',de:''},
 {type:'gap',theme:'family',words:[{ro:'bunica',en:'grandmother',info:'bunică (f.), pl. bunici'}],instruction:'Fill in the word',prompt:'În fiecare duminică o vizităm pe ___.',en:'Every Sunday we visit grandma.',ro:'În fiecare duminică o vizităm pe bunica.',answers:['bunica'],hint:'grandmother (with article)',explain:'bunică – bunica – bunici. After "pe" with a person, the noun keeps its article here.',de:''},
 {type:'mc',theme:'family',words:[{ro:'socrul',en:'father-in-law',info:'socru (m.), pl. socri'}],instruction:'Choose the Romanian word',prompt:'my father-in-law',en:'',ro:'socrul meu',options:['socrul meu','cumnatul meu','unchiul meu','nepotul meu'],answers:['socrul meu'],hint:'',explain:'socru = father-in-law, cumnat = brother-in-law, unchi = uncle, nepot = nephew/grandson.',de:'Schwiegervater.'},
 {type:'word',theme:'travel',words:[{ro:'gară',en:'railway station',info:'gară (f.), pl. gări'}],instruction:'Write it in Romanian with "o" or "un"',prompt:'a railway station',en:'',ro:'o gară',answers:['o gară'],hint:'feminine',explain:'gară (f.) – gări. "La gară" = at the station.',de:'Bahnhof.'},
 {type:'gap',theme:'weather',words:[{ro:'ninge',en:'it snows',info:'a ninge'}],instruction:'Fill in the verb',prompt:'Iarna, la munte, ___ des.',en:'In winter it often snows in the mountains.',ro:'Iarna, la munte, ninge des.',answers:['ninge'],hint:'a ninge (el)',explain:'a ninge = to snow; a ploua = to rain (plouă).',de:'es schneit.'},
 {type:'mc',theme:'health',words:[{ro:'rețetă',en:'prescription',info:'rețetă (f.), pl. rețete'}],instruction:'Choose the meaning',prompt:'Doctorul mi-a dat o rețetă.',en:'',ro:'Doctorul mi-a dat o rețetă.',options:['a prescription','a recipe card','a bill','a sick note'],answers:['a prescription'],hint:'You take it to the pharmacy.',explain:'rețetă = prescription (and also a recipe). Sick note = concediu medical / adeverință medicală.',de:'Rezept — same double meaning as in German.'},
 {type:'word',theme:'home',words:[{ro:'chirie',en:'rent',info:'chirie (f.), pl. chirii'}],instruction:'Write it in Romanian',prompt:'the rent',en:'',ro:'chiria',answers:['chiria'],hint:'ends in -ia',explain:'chirie – chiria; a închiria = to rent. Chiriaș = tenant.',de:'Miete.'},
];

const FALLBACK_DRILL = [
 {type:'conj',tense:'present',verb:'a vrea',verbEn:'to want',rules:['pres-irregular'],forms:['vreau','vrei','vrea','vrem','vreți','vor'],explain:'Note the ei/ele form: vor.',de:''},
 {type:'conj',tense:'perfect',verb:'a face',verbEn:'to do, make',rules:['past-pc','past-part'],forms:['am făcut','ai făcut','a făcut','am făcut','ați făcut','au făcut'],explain:'Participle in -ut: făcut.',de:''},
 {type:'conj',tense:'subj',verb:'a veni',verbEn:'to come',rules:['subj-forms'],forms:['să vin','să vii','să vină','să venim','să veniți','să vină'],explain:'Third person: vine → să vină.',de:''},
 {type:'conj',tense:'imperfect',verb:'a fi',verbEn:'to be',rules:['past-imperf'],forms:['eram','erai','era','eram','erați','erau'],explain:'a fi has its own imperfect stem: er-.',de:''},
 {type:'conj',tense:'imp',verb:'a veni',verbEn:'to come',rules:['imp-irreg','imp-neg'],forms:['vino','veniți','nu veni','nu veniți'],explain:'vino is irregular; the negative tu form is nu + infinitive.',de:''},
];

const THEMES = ['food and cooking','travel by train','family','work and the office','the weather','shopping','mountains and hiking','a city break in Bucharest','sport','friends and parties','the doctor','holidays at the sea','books and films','the neighbourhood','animals','school and studying'];

const CONTRASTS=[
 {id:'pc-imperf', rules:['past-pc','past-imperf'], label:'Perfect compus vs imperfect', ex:'am mers / mergeam', cue:'a finished event vs background, habits or something going on in the past'},
 {id:'def-indef', rules:['case-def','case-indef'], label:'Definite vs indefinite article', ex:'casa / o casă', cue:'a specific, known thing vs any one or a new one'},
 {id:'nom-gd', rules:['case-def','case-gd-f','case-gd-m'], label:'Nominative vs genitive-dative', ex:'fata / fetei', cue:'subject or object vs "of" or "to" someone'},
 {id:'sa-inf', rules:['subj-after','fut-voi'], label:'să + subjunctive vs infinitive', ex:'vreau să merg / voi merge', cue:'să + subjunctive after vreau, trebuie, încerc vs the bare infinitive after voi'},
 {id:'acc-dat', rules:['pp-acc-clitic','pp-dat-clitic'], label:'Accusative vs dative pronouns', ex:'îl văd / îi dau', cue:'the direct object (I see him) vs the person something is given or said to'},
 {id:'refl-acc-dat', rules:['refl-acc','refl-dat'], label:'mă vs îmi', ex:'mă spăl / îmi spăl mâinile', cue:'the action falls on yourself vs on something of yours or for yourself'},
 {id:'care-pecare', rules:['rel-care','rel-pecare'], label:'care vs pe care', ex:'omul care vine / omul pe care îl văd', cue:'care as the subject of the clause vs as its object'},
 {id:'imp-posneg', rules:['imp-pos','imp-neg'], label:'Positive vs negative imperative', ex:'vino! / nu veni!', cue:'a command vs a prohibition (singular: nu + infinitive)'},
];

const NOUN_MASS=new Set(['apă','lapte','carne','brânză','cafea','ceai','bere','vin','ulei','unt','sare','sânge','ciocolată','mâncare','muzică','vreme','frig','căldură','ceață','zăpadă','ploaie','dragoste','noroc','dor','viață','lume','istorie','cultură','artă','muncă','timp','gust','febră','răceală','durere','lumină','grijă','bucurie','prietenie','sfârșit','început','cer','soare','salată','supă','ciorbă','pâine','mămăligă','carne','experiență','sănătate']);

const NOUN_PERSONS=new Set(['om','femeie','bărbat','copil','mamă','tată','frate','soră','fiu','fiică','bunic','bunică','unchi','mătușă','văr','verișoară','nepot','nepoată','soț','soție','părinte','prieten','prietenă','vecin','vecină','băiat','fată','iubit','iubită','socru','soacră','domn','doamnă','vânzător','vânzătoare','client','clientă','bucătar','chelner','turist','ghid','șofer','doctor','medic','asistentă','dentist','șef','șefă','coleg','colegă','profesor','profesoară','inginer','avocat','student','elev','proprietar','chiriaș']);

const NOUN_OWNED=new Set(['prieten','prietenă','frate','soră','fiu','fiică','coleg','colegă','vecin','vecină','nepot','nepoată','văr','verișoară','copil','câine','pisică','cal',
  'cămașă','bluză','fustă','pantof','gheată','șosetă','pulover','geacă','palton','pălărie','căciulă','mănușă','cravată','curea','geantă','costum','tricou','ceas','inel',
  'casă','apartament','cameră','bucătărie','dormitor','balcon','cheie','pat','scaun','fotoliu','canapea','dulap','lampă','oglindă','frigider','grădină','pernă','prosop',
  'mașină','bicicletă','bilet','bagaj','valiză','rucsac','pașaport','buletin','telefon','calculator','birou','mesaj','scrisoare','carte','fotografie','chitară','cadou','card','cont','rețetă','idee','vis','sfat','cântec','poveste','cort']);

const SCENARIOS = [
  {id:'doctor', en:'At the doctor', ro:'La doctor', you:'You have had a sore throat and a slight fever for three days.', ai:'a friendly family doctor (medic de familie) in Bucharest', goal:'Describe your symptoms and find out what to do.'},
  {id:'flat', en:'Renting a flat', ro:'Închiriezi un apartament', you:'You are looking for a two-room flat in Cluj.', ai:'a landlord (proprietar) showing a flat', goal:'Ask about the rent, utilities, the deposit and when you can move in.'},
  {id:'restaurant', en:'At a restaurant', ro:'La restaurant', you:'You are having dinner with a friend.', ai:'a waiter in a traditional Romanian restaurant', goal:'Order food and drinks, ask for a recommendation, then ask for the bill.'},
  {id:'market', en:'At the market', ro:'La piață', you:'You want fruit and vegetables for a weekend lunch.', ai:'a talkative vendor at a farmers\' market', goal:'Ask for prices, buy a few things and pay.'},
  {id:'train', en:'Buying train tickets', ro:'La gară', you:'You want to travel from Bucharest to Brașov tomorrow morning.', ai:'a ticket clerk at Gara de Nord', goal:'Buy a ticket and ask about times, the platform and the return.'},
  {id:'neighbour', en:'A new neighbour', ro:'Vecina cea nouă', you:'You just moved into a flat.', ai:'a kind, curious older neighbour (vecina) who knocks on your door', goal:'Introduce yourself and make small talk about the building and the area.'},
  {id:'weekend', en:'Weekend plans', ro:'Planuri de weekend', you:'A Romanian friend calls you.', ai:'a Romanian friend on the phone', goal:'Agree on what to do this weekend, and where and when to meet.'},
  {id:'hotel', en:'Hotel check-in', ro:'La hotel', you:'You arrive at a small hotel in Sibiu.', ai:'a hotel receptionist', goal:'Check in and ask about breakfast, Wi-Fi and what to visit.'},
];

const LS_FALLBACK={
  announce:{title:'Delayed train to Brașov', situation:'You are at the railway station in București.', speakers:[{name:'Gara de Nord',gender:'f'}],
    lines:[{sp:0,ro:'Atenție, vă rog!'},{sp:0,ro:'Trenul InterRegio spre Brașov, cu plecare la ora zece și cincisprezece, are o întârziere de aproximativ douăzeci de minute.'},{sp:0,ro:'Trenul va pleca de la linia patru, nu de la linia doi.'},{sp:0,ro:'Ne cerem scuze pentru neplăcerile create.'}],
    questions:[{type:'gist',q:'What is the announcement about?',options:['A delayed train to Brașov','A cancelled train to Brașov','A new train to Sibiu','A ticket office that is closing'],answer:'A delayed train to Brașov',line:1},
      {type:'detail',q:'How long is the delay?',options:['About 20 minutes','About 10 minutes','About 15 minutes','About 40 minutes'],answer:'About 20 minutes',line:1},
      {type:'tf',q:'The train leaves from the platform that was planned.',answer:'false',line:2},
      {type:'tf',q:'A bus will replace the train.',answer:'not said',line:2},
      {type:'form',q:'Fill in the details',fields:[{label:'Platform',answers:['4','patru','linia 4','linia patru']},{label:'Planned departure',answers:['10:15','10.15','zece și cincisprezece']}],line:1}]},
  voicemail:{title:'Dinner moves to Sunday', situation:'Your friend Ana left you a message.', speakers:[{name:'Ana',gender:'f'}],
    lines:[{sp:0,ro:'Bună, sunt Ana. Te sun pentru cina de sâmbătă.'},{sp:0,ro:'Din păcate, restaurantul este închis sâmbătă, așa că ne vedem duminică, la ora șapte seara.'},{sp:0,ro:'Poți să aduci tu vinul? Eu cumpăr desertul.'},{sp:0,ro:'Sună-mă când auzi mesajul. Pa!'}],
    questions:[{type:'gist',q:'Why is Ana calling?',options:['To move the dinner to another day','To cancel the dinner','To invite you to her birthday','To ask for a restaurant tip'],answer:'To move the dinner to another day',line:1},
      {type:'detail',q:'What should you bring?',options:['The wine','The dessert','Bread','Flowers'],answer:'The wine',line:2},
      {type:'tf',q:'The restaurant is closed on Saturday.',answer:'true',line:1},
      {type:'tf',q:'Ana will pay for the dinner.',answer:'not said',line:2},
      {type:'form',q:'Fill in the details',fields:[{label:'New day',answers:['duminică','Sunday']},{label:'Time',answers:['19:00','19.00','7','ora 7','șapte','ora șapte','șapte seara']}],line:1}]},
  dialogue:{title:'At the pharmacy', situation:'Mihai goes into a pharmacy.', speakers:[{name:'Elena',gender:'f'},{name:'Mihai',gender:'m'}],
    lines:[{sp:0,ro:'Bună ziua! Cu ce vă pot ajuta?'},{sp:1,ro:'Bună ziua! Mă doare gâtul de două zile și tușesc puțin.'},{sp:0,ro:'Aveți și febră?'},{sp:1,ro:'Nu, febră nu am.'},{sp:0,ro:'Atunci vă recomand aceste pastile. Luați una de trei ori pe zi, după masă.'},{sp:1,ro:'Bine. Cât costă?'},{sp:0,ro:'Douăzeci și cinci de lei.'}],
    questions:[{type:'gist',q:'Where does the conversation take place?',options:['At a pharmacy','At a doctor\'s surgery','At a supermarket','At a hotel reception'],answer:'At a pharmacy',line:0},
      {type:'detail',q:'How often should he take the tablets?',options:['Three times a day, after meals','Twice a day, before meals','Once a day, in the evening','Three times a day, before meals'],answer:'Three times a day, after meals',line:4},
      {type:'detail',q:'How much do the tablets cost?',options:['25 lei','15 lei','35 lei','52 lei'],answer:'25 lei',line:6},
      {type:'tf',q:'He has a fever.',answer:'false',line:3},
      {type:'tf',q:'He pays by card.',answer:'not said',line:6}]}
};

const WRITE_TASKS=[
  ['What did you do last weekend?','past-pc'],
  ['Describe the place where you grew up and what you used to do there as a child.','past-imperf'],
  ['What are your plans for next summer?','fut-osa'],
  ['What would you do with a free week in Romania?','cond-forms'],
  ['Write a short message asking a neighbour for a favour.','cond-polite'],
  ['Describe someone in your family: what they look like and what they like.','poss-forms'],
  ['Explain to a visitor how to get from your home to the nearest shop.','imp-pos'],
  ['What do you have to do this week, and what would you like to do?','subj-after'],
  ['Compare two cities you know.','comp-mai'],
  ['Describe your morning routine.','refl-acc'],
  ['Tell a short story about something that went wrong on a trip.','past-choice'],
  ['Describe a café or restaurant you like.','case-def'],
  ['Write about a present you gave someone, and why you chose it.','pp-dat-clitic'],
  ['Describe a book, film or series you liked.','rel-care'],
  ['What is easy for you in Romanian, and what is hard? Why?','conj-cause'],
  ['Describe what you can see from your window.','prep-basic'],
];

const DAILY_GROUPS=[['pp','dem','tt','poss','rel','neg','qw'],['pres','past','fut','subj','cond','imp','refl','modal'],['case','voc','num','comp'],['prep','conj','ff']];

const ARTICLE_RULES=['case-def','case-indef','case-gd-f','case-al','prep-article','tt-before','tt-after','poss-forms','comp-sup','num-gender'];

const BADGES=[
  {id:'first', ro:'Primul pas', en:'Finish your first daily set', test:c=>c.completed>=1},
  {id:'streak3', ro:'Trei la rând', en:'A 3-day daily streak', test:c=>c.streak>=3},
  {id:'streak7', ro:'O săptămână', en:'A 7-day daily streak', test:c=>c.streak>=7},
  {id:'streak30', ro:'O lună întreagă', en:'A 30-day daily streak', test:c=>c.streak>=30},
  {id:'perfect', ro:'Zi perfectă', en:'Every answer right in a daily set', test:c=>c.perfect},
  {id:'combo10', ro:'Combo de foc', en:'10 right in a row in one daily set', test:c=>c.combo>=10},
  {id:'xp1000', ro:'1000 de puncte', en:'Collect 1000 points', test:c=>c.xp>=1000},
  {id:'xp5000', ro:'5000 de puncte', en:'Collect 5000 points', test:c=>c.xp>=5000},
  {id:'article20', ro:'Maestrul articolului', en:'20 article exercises right in a row', test:c=>c.article>=20},
  {id:'words100', ro:'100 de cuvinte', en:'Know 100 words well', test:c=>c.words>=100},
];

return {LANG, GROUPS, TOPICS, RULES, SHEETS, VOCAB, FALLBACK, FALLBACK_VOCAB, FALLBACK_DRILL, THEMES, CONTRASTS, NOUN_MASS, NOUN_PERSONS, NOUN_OWNED, SCENARIOS, LS_FALLBACK, WRITE_TASKS, DAILY_GROUPS, ARTICLE_RULES, BADGES, NOUNS, VERBS};
})();
