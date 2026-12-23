/**
 * Playbooks, as Origo explains them (blog "Keðjur í Bifröst", 15.12.2026): a playbook is a chain of
 * steps inside Business Central where the answer of one step goes to the next. Six kinds of block.
 * The examples and their run figures come from Origo's demo company (DT Vélsmiðjan, made up).
 */
export type Kind = 'start' | 'read' | 'check' | 'model' | 'do' | 'notify';

export const kinds: Record<Kind, {name: string; about: string}> = {
  start: {name: 'Start', about: 'Run now with one click, on a schedule, or when an assistant or another system asks.'},
  read: {name: 'Read', about: 'Entries, statuses or the company’s own rules from Business Central.'},
  check: {name: 'Check', about: 'A gate that decides whether the playbook goes on. If not, the run ends cleanly and nothing is done.'},
  model: {name: 'Language model', about: 'Reads and judges each entry, plans or writes text: pass, fail or unsure. Only the unusual ones go on for review.'},
  do: {name: 'Do', about: 'Posts, pairs, books or adds a note, within the limits the administrator sets for the user the playbook runs as.'},
  notify: {name: 'Notify', about: 'An email summary to whoever needs to act.'},
};

export type Block = {kind: Kind; title: string; text: string; posts?: boolean; note?: string};
export type Stage = {name?: string; blocks: Block[]};
export type Example = {
  id: string;
  name: string;
  level: string;
  when: string;
  intro: string;
  gate?: string;
  stages: Stage[];
  log: string[];
  result: string;
  usesModel: boolean;
};

export const examples: Example[] = [
  {
    id: 'exchange-rate', name: 'Register the exchange rate', level: 'Start here: 2 steps', when: 'Every weekday at 18:00',
    intro: 'The Central Bank of Iceland publishes the day’s rates around 16:00. The playbook runs at 18:00, so the rate is in Business Central the same day.',
    stages: [{blocks: [
      {kind: 'do', title: 'Register the rates', text: 'Central Bank mid-rates onto Currency Exchange Rates'},
      {kind: 'read', title: 'Confirm the entry', text: 'Counts the lines that came in, so the run confirms itself'},
    ]}],
    log: ['18:00:00 Started on schedule', '18:00:04 Rates registered', '18:00:06 Lines counted: the rates are in', '18:00:06 Done, nothing failed'],
    result: 'Done in a few seconds. Reads only public data, and is up and running in minutes.',
    usesModel: false,
  },
  {
    id: 'bank-reconciliation', name: 'Bank reconciliation', level: 'Next: with a language model', when: 'Every weekday at 09:00',
    intro: 'Finishes the bank reconciliation of the last working day. What the system cannot pair, a language model handles by the company’s own rules and how similar entries were posted before.',
    gate: 'Is there a statement to reconcile?',
    stages: [{blocks: [
      {kind: 'do', title: 'Pair bank lines', text: 'The system pairs what it can itself'},
      {kind: 'read', title: 'Fetch rules and history', text: 'Bifröst memory, notes on bank accounts and past postings'},
      {kind: 'model', title: 'Judge each line', text: 'Pair, post or send to the bookkeeper'},
      {kind: 'do', title: 'Reconcile the bank', text: 'Posted if the reconciliation balances', posts: true},
      {kind: 'notify', title: 'Email the bookkeeper', text: 'What is waiting for them', note: 'If something waits'},
    ]}],
    log: ['09:00:00 Started on schedule', '09:00:01 Gate: 2 statements to reconcile', '09:00:05 6 lines: 2 paired by the system', '09:00:14 Language model: 3 posted by the company’s rules and history', '09:00:19 Statement 1 balances: posted', '09:00:22 Statement 2 waits: 1 payment with no rule or history', '09:00:24 Email sent to the bookkeeper'],
    result: '6 lines on 2 statements in 24 seconds. One statement balanced and was posted; one payment waits for the bookkeeper.',
    usesModel: true,
  },
  {
    id: 'month-end-close', name: 'Month-end close', level: 'All together: one big playbook', when: 'At month end',
    intro: 'Month-end is a series of tasks, and a series of tasks is a playbook. It invoices unbilled project work and reconciles the bank, then emails the bookkeeper two lists: what it did and what waits.',
    stages: [
      {name: 'Invoicing', blocks: [
        {kind: 'read', title: 'Take stock', text: 'Unbilled work on projects, open reconciliations, pending approvals'},
        {kind: 'do', title: 'Post invoices', text: 'Invoices the work on projects', posts: true},
        {kind: 'read', title: 'Compare VAT with the ledger', text: 'Each VAT line against the ledger'},
      ]},
      {name: 'The bank', blocks: [
        {kind: 'do', title: 'Pair bank lines', text: 'The system pairs what it can'},
        {kind: 'read', title: 'Fetch rules and history', text: 'Memory, notes and past postings'},
        {kind: 'model', title: 'Judge each line', text: 'Pair, post or send to the bookkeeper'},
        {kind: 'do', title: 'Post the journal', text: 'Posts the lines it judged', posts: true},
        {kind: 'do', title: 'Reconcile the bank', text: 'Posted if it balances', posts: true},
      ]},
      {name: 'At the end', blocks: [
        {kind: 'read', title: 'Confirm', text: 'What was posted, and what is still open'},
        {kind: 'read', title: 'Compare with the budget', text: 'Actuals against budget'},
        {kind: 'notify', title: 'Send the overview', text: 'What it did and what waits, with VAT and budget variances'},
      ]},
    ],
    log: ['09:00:00 Started with Run now', '09:00:41 Invoicing: 10 invoices posted', '09:01:58 Bank: 3 reconciliations posted', '09:02:39 Budget compared', '09:02:47 Overview sent to the bookkeeper'],
    result: '61 steps in under three minutes, nothing failed: 10 invoices and 3 bank reconciliations posted.',
    usesModel: true,
  },
];

export const ideas: Array<{id: string; name: string; text: string}> = [
  {id: 'approval-reminders', name: 'Reminders to approvers', text: 'Reads purchase invoices waiting for approval and sends each approver an overview.'},
  {id: 'overdue-receivables', name: 'Overdue receivables', text: 'Reads overdue receivables on Monday mornings and sends collections an overview.'},
  {id: 'vendor-reconciliation', name: 'Vendor reconciliation, one vendor at a time', text: 'Runs weekly and first checks whether any vendor is due this month. The gate at the front stops a run with nothing to do.'},
];

/* ---------- Icelandic (Playbooks = keðjur, agreed 21.12.2026) ---------- */

export const kindsIs: Record<Kind, {name: string; about: string}> = {
  start: {name: 'Ræsing', about: 'Keyra núna með einum smelli, samkvæmt tímaáætlun, eða þegar aðstoðarmaður eða annað kerfi biður um það.'},
  read: {name: 'Lesa', about: 'Færslur, stöður eða eigin reglur fyrirtækisins úr Business Central.'},
  check: {name: 'Athuga', about: 'Hlið sem ræður því hvort keðjan heldur áfram. Ef ekki lýkur keyrslunni snyrtilega og ekkert er gert.'},
  model: {name: 'Mállíkan', about: 'Les og metur hverja færslu, skipuleggur eða skrifar texta: stenst, stenst ekki eða óvíst. Aðeins það óvenjulega fer áfram til yfirferðar.'},
  do: {name: 'Gera', about: 'Bókar, parar, skráir eða bætir við athugasemd, innan þeirra marka sem kerfisstjórinn setur notandanum sem keðjan keyrir sem.'},
  notify: {name: 'Láta vita', about: 'Samantekt í tölvupósti til þeirra sem þurfa að bregðast við.'},
};

export const examplesIs: Example[] = [
  {
    id: 'exchange-rate', name: 'Skrá gengi', level: 'Byrjaðu hér: 2 skref', when: 'Alla virka daga kl. 18:00',
    intro: 'Seðlabanki Íslands birtir gengi dagsins um kl. 16:00. Keðjan keyrir kl. 18:00, svo gengið er komið í Business Central sama dag.',
    stages: [{blocks: [
      {kind: 'do', title: 'Skrá gengið', text: 'Miðgengi Seðlabankans í Gengi gjaldmiðla'},
      {kind: 'read', title: 'Staðfesta skráninguna', text: 'Telur línurnar sem komu inn, svo keyrslan staðfestir sig sjálf'},
    ]}],
    log: ['18:00:00 Ræst samkvæmt tímaáætlun', '18:00:04 Gengi skráð', '18:00:06 Línur taldar: gengið er komið inn', '18:00:06 Lokið, ekkert brást'],
    result: 'Lokið á nokkrum sekúndum. Les aðeins opinber gögn og er komin í gang á nokkrum mínútum.',
    usesModel: false,
  },
  {
    id: 'bank-reconciliation', name: 'Bankaafstemming', level: 'Næst: með mállíkani', when: 'Alla virka daga kl. 09:00',
    intro: 'Klárar bankaafstemmingu síðasta virka dags. Það sem kerfið getur ekki parað sér mállíkan um, eftir eigin reglum fyrirtækisins og því hvernig sambærilegar færslur voru bókaðar áður.',
    gate: 'Er yfirlit til að stemma af?',
    stages: [{blocks: [
      {kind: 'do', title: 'Para bankalínur', text: 'Kerfið parar það sem það getur sjálft'},
      {kind: 'read', title: 'Sækja reglur og sögu', text: 'Minni Bifröst, athugasemdir á bankareikningum og fyrri bókanir'},
      {kind: 'model', title: 'Meta hverja línu', text: 'Para, bóka eða senda til bókarans'},
      {kind: 'do', title: 'Stemma bankann af', text: 'Bókað ef afstemmingin gengur upp', posts: true},
      {kind: 'notify', title: 'Senda bókaranum póst', text: 'Hvað bíður hans', note: 'Ef eitthvað bíður'},
    ]}],
    log: ['09:00:00 Ræst samkvæmt tímaáætlun', '09:00:01 Hlið: 2 yfirlit til að stemma af', '09:00:05 6 línur: kerfið paraði 2', '09:00:14 Mállíkan: 3 bókaðar eftir reglum og sögu fyrirtækisins', '09:00:19 Yfirlit 1 gengur upp: bókað', '09:00:22 Yfirlit 2 bíður: 1 greiðsla án reglu eða sögu', '09:00:24 Póstur sendur bókaranum'],
    result: '6 línur á 2 yfirlitum á 24 sekúndum. Annað yfirlitið gekk upp og var bókað; ein greiðsla bíður bókarans.',
    usesModel: true,
  },
  {
    id: 'month-end-close', name: 'Mánaðarlok', level: 'Allt saman: ein stór keðja', when: 'Í lok mánaðar',
    intro: 'Mánaðarlok eru röð verkefna, og röð verkefna er keðja. Hún reikningsfærir ófakturaða verkvinnu og stemmir bankann af, og sendir svo bókaranum tvo lista: hvað hún gerði og hvað bíður.',
    stages: [
      {name: 'Reikningar', blocks: [
        {kind: 'read', title: 'Taka stöðuna', text: 'Ófakturuð verkvinna, opnar afstemmingar, samþykktir sem bíða'},
        {kind: 'do', title: 'Bóka reikninga', text: 'Reikningsfærir vinnuna á verkum', posts: true},
        {kind: 'read', title: 'Bera VSK saman við fjárhag', text: 'Hverja VSK-línu á móti fjárhagnum'},
      ]},
      {name: 'Bankinn', blocks: [
        {kind: 'do', title: 'Para bankalínur', text: 'Kerfið parar það sem það getur'},
        {kind: 'read', title: 'Sækja reglur og sögu', text: 'Minni, athugasemdir og fyrri bókanir'},
        {kind: 'model', title: 'Meta hverja línu', text: 'Para, bóka eða senda til bókarans'},
        {kind: 'do', title: 'Bóka færslubókina', text: 'Bókar línurnar sem það mat', posts: true},
        {kind: 'do', title: 'Stemma bankann af', text: 'Bókað ef það gengur upp', posts: true},
      ]},
      {name: 'Í lokin', blocks: [
        {kind: 'read', title: 'Staðfesta', text: 'Hvað var bókað, og hvað er enn opið'},
        {kind: 'read', title: 'Bera saman við áætlun', text: 'Raun á móti áætlun'},
        {kind: 'notify', title: 'Senda yfirlitið', text: 'Hvað hún gerði og hvað bíður, með frávikum í VSK og áætlun'},
      ]},
    ],
    log: ['09:00:00 Ræst með Keyra núna', '09:00:41 Reikningar: 10 reikningar bókaðir', '09:01:58 Banki: 3 afstemmingar bókaðar', '09:02:39 Borið saman við áætlun', '09:02:47 Yfirlit sent bókaranum'],
    result: '61 skref á innan við þremur mínútum, ekkert brást: 10 reikningar og 3 bankaafstemmingar bókaðar.',
    usesModel: true,
  },
];
