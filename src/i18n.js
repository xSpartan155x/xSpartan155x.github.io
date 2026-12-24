export const KOFI = 'https://ko-fi.com/xspartan155x'
export const GITHUB = 'https://github.com/xSpartan155x'

export const paths = {
  home: { it: '/', en: '/en/' },
  products: { it: '/prodotti/', en: '/en/products/' },
  updates: { it: '/aggiornamenti/', en: '/en/updates/' },
  faq: { it: '/faq/', en: '/en/faq/' },
  about: { it: '/chi-sono/', en: '/en/about/' },
}

export function match(pathname) {
  const p = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  for (const page in paths) for (const lang of ['it', 'en']) if (paths[page][lang] === p) return { page, lang }
  return { page: 'notFound', lang: p.startsWith('/en/') ? 'en' : 'it' }
}

export const text = {
  it: {
    nav: { home: 'Home', products: 'Prodotti', updates: 'Aggiornamenti', faq: 'FAQ', about: 'Chi sono' },
    meta: {
      home: ['Spartan Tools: programmi gratis per i server dei tuoi giochi', 'Programmi gratuiti per aprire e gestire server di ARK, Minecraft, Satisfactory, Unturned, The Isle ed Euro Truck Simulator 2.'],
      products: ['Prodotti, Spartan Tools', 'Sette programmi gratuiti, uno per gioco: Tribe, Alpha, Spawnpoint, Overclock, Safezone, Apex ed ETS2 Package Sync.'],
      updates: ['Aggiornamenti, Spartan Tools', 'Le ultime versioni dei programmi e cosa è cambiato.'],
      faq: ['Domande frequenti, Spartan Tools', 'Costi, Linux, sicurezza e salvataggi: le risposte alle domande più comuni.'],
      about: ['Chi sono, Spartan Tools', 'Sono Spartan, sviluppatore e designer italiano. Faccio programmi per i server dei giochi a cui gioco.'],
      notFound: ['Pagina non trovata, Spartan Tools', 'Questa pagina non esiste.'],
    },
    skip: 'Vai al contenuto', pages: 'Pagine', menu: 'Menu', close: 'Chiudi', otherLang: 'EN', otherLangLabel: 'Switch to English', coffee: 'Offrimi un caffè',
    hero: { over: 'Il tuo server di', open: 'Apri', download: 'Scarica gratis', both: 'Per Windows e Linux', win: 'Per Windows', pick: 'Scegli il gioco', pause: 'Ferma lo scorrimento', play: 'Fai scorrere i giochi' },
    sofa: { title: 'Il server lo riavvii anche dal divano', p: ['I sei server manager hanno un pannello web da aprire sul telefono, con utenti e ruoli.', 'Fanno i backup da soli, anche prima di ogni aggiornamento, e fanno ripartire il server dopo un crash.', 'Non serve creare un account e non si paga niente.'], alt: 'sul telefono' },
    latest: 'Appena usciti', allUpdates: 'Tutti gli aggiornamenti',
    products: { title: 'Sette programmi, tutti gratis', lead: 'Uno per gioco, ognuno con il suo aspetto. Lo spazio e la RAM indicati sono quelli che servono al server.', site: 'Vai al sito', download: 'Scarica', shot: 'Schermata di', both: 'Windows e Linux', disk: 'su disco', ram: 'di RAM' },
    updates: { title: 'Aggiornamenti', lead: 'Cosa è uscito e cosa è stato corretto, dal più recente.', many: (n) => `Escono ${n} programmi`, generic: 'Nuova versione.', notes: 'Note su GitHub', all: 'Tutte le versioni su GitHub' },
    faq: {
      title: 'Domande frequenti', perGame: 'Una per gioco', more: 'Non hai trovato la risposta?', moreLink: 'Apri una segnalazione su GitHub', moreEnd: ', nella pagina del programma che stai usando.',
      groups: [
        ['Prima di scaricare', [
          ['Sono gratis davvero?', 'Sì, tutti e sette. Le donazioni su Ko-fi sono facoltative e non sbloccano nulla.'],
          ['Funzionano su Linux?', 'I sei server manager sì, su x86_64 con systemd: si gestiscono dal browser. ETS2 Package Sync è solo per Windows.'],
          ['Windows mi avvisa quando li apro. È normale?', 'Gli installer non hanno una firma digitale a pagamento, quindi SmartScreen può mostrare un avviso. Scaricali solo dai siti ufficiali o da GitHub.'],
          ['Sono open source?', 'ETS2 Package Sync sì. Gli altri sei sono gratis, ma il codice non è pubblico.']]],
        ['Il server', [
          ['Devo tenere acceso il PC?', 'Sì: il server gira sul tuo computer, quindi gli amici entrano finché resta acceso. In alternativa puoi installare i sei server manager su un server Linux.'],
          ['Se chiudo la finestra il server si spegne?', 'No. Il programma resta vicino all’orologio e il server continua. Per chiudere davvero: tasto destro sull’icona, Esci.'],
          ['Posso avere più server?', 'Sì, quanti ne regge il tuo PC. Nei sei server manager ognuno riceve porte diverse da solo.']]],
        ['I tuoi dati', [
          ['Le mie password dove finiscono?', 'Restano sul tuo PC, cifrate. Non esiste un mio server che le riceve.'],
          ['Se disinstallo un server manager perdo i mondi?', 'No: disinstallare non cancella server, backup o impostazioni.']]],
      ],
    },
    about: {
      title: 'Ciao, sono Spartan', lead: 'Sviluppatore e designer italiano. Faccio programmi per i server dei giochi a cui gioco, perché quelli che trovavo in giro erano difficili da capire e brutti da vedere.',
      points: [['Solo giochi che conosco', 'Se non ci ho giocato, non ci faccio un programma. Così so cosa serve davvero a chi apre un server.'], ['Ognuno con il suo carattere', 'Sfondi, colori e scritte seguono il gioco. Aprire Apex deve sembrare di entrare nella foresta.'], ['Niente trucchi', 'Le donazioni non sbloccano niente e le tue password restano cifrate sul tuo PC.']],
      see: 'Guarda i programmi', follow: 'Seguimi su GitHub',
    },
    notFound: { title: 'Qui ci vive solo lui', lead: 'Questa pagina non esiste (errore 404). Torna indietro piano, senza correre.', back: 'Torna ai giochi' },
    footer: { made: 'Li faccio io, nel tempo libero. Se ti servono, un caffè è il modo migliore per dirmelo.', legal: 'Progetti indipendenti, non affiliati né approvati dagli editori dei giochi. Nomi, marchi e immagini dei giochi appartengono ai rispettivi proprietari.' },
  },
  en: {
    nav: { home: 'Home', products: 'Products', updates: 'Updates', faq: 'FAQ', about: 'About' },
    meta: {
      home: ['Spartan Tools: free programs for your game servers', 'Free programs to open and run servers for ARK, Minecraft, Satisfactory, Unturned, The Isle and Euro Truck Simulator 2.'],
      products: ['Products, Spartan Tools', 'Seven free programs, one per game: Tribe, Alpha, Spawnpoint, Overclock, Safezone, Apex and ETS2 Package Sync.'],
      updates: ['Updates, Spartan Tools', 'The latest versions of the programs and what changed.'],
      faq: ['FAQ, Spartan Tools', 'Cost, Linux, security and saves: answers to the most common questions.'],
      about: ['About, Spartan Tools', 'I am Spartan, an Italian developer and designer. I make programs for the servers of the games I play.'],
      notFound: ['Page not found, Spartan Tools', 'This page does not exist.'],
    },
    skip: 'Skip to content', pages: 'Pages', menu: 'Menu', close: 'Close', otherLang: 'IT', otherLangLabel: 'Passa all’italiano', coffee: 'Buy me a coffee',
    hero: { over: 'Your own server for', open: 'Open', download: 'Download free', both: 'For Windows and Linux', win: 'For Windows', pick: 'Pick a game', pause: 'Stop changing games', play: 'Change games automatically' },
    sofa: { title: 'Restart the server from the sofa', p: ['The six server managers have a web panel you can open on your phone, with users and roles.', 'They make backups on their own, before every update too, and bring the server back after a crash.', 'There is no account to create and nothing to pay.'], alt: 'on a phone' },
    latest: 'Just released', allUpdates: 'All updates',
    products: { title: 'Seven programs, all free', lead: 'One per game, each with its own look. The disk space and RAM shown are what the server needs.', site: 'Visit the site', download: 'Download', shot: 'Screenshot of', both: 'Windows and Linux', disk: 'of disk space', ram: 'of RAM' },
    updates: { title: 'Updates', lead: 'What came out and what got fixed, newest first.', many: (n) => `${n} programs released`, generic: 'New version.', notes: 'Notes on GitHub', all: 'All versions on GitHub' },
    faq: {
      title: 'Frequently asked questions', perGame: 'One per game', more: 'Still looking for an answer?', moreLink: 'Open an issue on GitHub', moreEnd: ', on the page of the program you are using.',
      groups: [
        ['Before you download', [
          ['Are they really free?', 'Yes, all seven. Donations on Ko-fi are optional and unlock nothing.'],
          ['Do they work on Linux?', 'The six server managers do, on x86_64 with systemd: you run them from the browser. ETS2 Package Sync is Windows only.'],
          ['Windows warns me when I open them. Is that normal?', 'The installers have no paid digital signature, so SmartScreen may show a warning. Download them only from the official sites or from GitHub.'],
          ['Are they open source?', 'ETS2 Package Sync is. The other six are free, but their code is not public.']]],
        ['The server', [
          ['Do I have to keep my PC on?', 'Yes: the server runs on your computer, so friends can join as long as it stays on. You can also install the six server managers on a Linux server.'],
          ['Does the server stop if I close the window?', 'No. The program stays next to the clock and the server keeps going. To really quit: right-click the icon, Exit.'],
          ['Can I run more than one server?', 'Yes, as many as your PC can handle. In the six server managers each one gets its own ports automatically.']]],
        ['Your data', [
          ['Where do my passwords go?', 'They stay on your PC, encrypted. I have no server that receives them.'],
          ['If I uninstall a server manager, do I lose my worlds?', 'No: uninstalling does not delete servers, backups or settings.']]],
      ],
    },
    about: {
      title: 'Hi, I’m Spartan', lead: 'Italian developer and designer. I make programs for the servers of the games I play, because the ones I found were hard to understand and ugly to look at.',
      points: [['Only games I know', 'If I haven’t played it, I don’t make a program for it. That way I know what people running a server really need.'], ['Each with its own character', 'Backgrounds, colors and lettering follow the game. Opening Apex should feel like walking into the forest.'], ['No tricks', 'Donations unlock nothing, and your passwords stay encrypted on your PC.']],
      see: 'See the programs', follow: 'Follow me on GitHub',
    },
    notFound: { title: 'Only he lives here', lead: 'This page doesn’t exist (error 404). Back away slowly, no running.', back: 'Back to the games' },
    footer: { made: 'I make them myself, in my spare time. If they help you, a coffee is the best way to tell me.', legal: 'Independent projects, not affiliated with or endorsed by the games’ publishers. Game names, trademarks and images belong to their respective owners.' },
  },
}
