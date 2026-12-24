// One entry per program: add one here and it appears in the launcher, in the products and in the footer strip.
const SITE = 'https://xspartan155x.github.io/'
const GITHUB = 'https://github.com/xSpartan155x/'
const manager = (id) => ({ repo: `${id}-server-manager`, site: { it: `${SITE}${id}-server-manager/`, en: `${SITE}${id}-server-manager/en/` }, download: { it: `${SITE}${id}-server-manager/download.html`, en: `${SITE}${id}-server-manager/en/download.html` }, linux: true })

export const products = [
  {
    id: 'tribe', name: 'Tribe', game: 'ARK: Survival Evolved', accent: '#7fe3f7', ground: '#07171c', focus: '62% 30%', title: 'title-tribe', ...manager('tribe'), disk: 24, ram: 8,
    short: { it: 'Scegli una delle tredici mappe, premi Avvia e chiama la tua tribù.', en: 'Pick one of thirteen maps, press Start and call your tribe.' },
    text: { it: 'Tredici mappe pronte, mod del Workshop e regole spiegate: per ogni moltiplicatore sai cosa cambia in gioco e qual è il valore normale.', en: 'Thirteen maps ready to go, Workshop mods and rules in plain words: every multiplier tells you what changes in game and what the normal value is.' },
    faq: { it: ['Posso usare le mod del Workshop?', 'Sì. Incolli il link o il numero della mod e Tribe la scarica e la installa.'], en: ['Can I use Workshop mods?', 'Yes. Paste the link or number of the mod and Tribe downloads and installs it.'] },
  },
  {
    id: 'alpha', name: 'Alpha', game: 'ARK: Survival Ascended', accent: '#f0c33c', ground: '#16170f', focus: '43% 30%', title: 'title-alpha', ...manager('alpha'), disk: 14, ram: 16,
    short: { it: 'Mappe ufficiali o moddate, unite in un cluster, con giocatori PC e console.', en: 'Official or modded maps, linked in a cluster, with PC and console players.' },
    text: { it: 'Undici mondi ufficiali, da soli o uniti in un cluster. Le mod si aggiungono con il loro numero e scegli tu se far entrare anche le console.', en: 'Eleven official worlds, alone or linked in a cluster. Add mods by their number and choose whether console players can join.' },
    faq: { it: ['Possono giocare anche da console?', 'Sì. Scegli tu da quali piattaforme si può entrare. Con le mod, contano solo quelle disponibili anche su console.'], en: ['Can console players join?', 'Yes. You choose which platforms can join. With mods, only the ones also available on console count.'] },
  },
  {
    id: 'spawnpoint', name: 'Spawnpoint', game: 'Minecraft: Java Edition', accent: '#a3dd6b', ground: '#11170f', focus: '50% 30%', title: 'title-spawnpoint', ...manager('spawnpoint'), disk: 3, ram: 6,
    short: { it: 'Vanilla, Paper, Fabric, Forge o NeoForge, con il Java giusto già installato.', en: 'Vanilla, Paper, Fabric, Forge or NeoForge, with the right Java already installed.' },
    text: { it: 'Vanilla, Paper, Fabric, Forge o NeoForge. Cerchi le mod su Modrinth, le installi, e il Java giusto arriva da solo.', en: 'Vanilla, Paper, Fabric, Forge or NeoForge. Search Modrinth, install your mods, and the right Java arrives by itself.' },
    faq: { it: ['Le mod di CurseForge funzionano?', 'Sì, caricando il Server Pack scaricato dal loro sito. Le mod di Modrinth si cercano direttamente nel programma.'], en: ['Do CurseForge mods work?', 'Yes, by loading the Server Pack downloaded from their site. Modrinth mods can be searched right in the program.'] },
  },
  {
    id: 'overclock', name: 'Overclock', game: 'Satisfactory', accent: '#f79a4b', ground: '#15181b', focus: '72% 30%', title: 'title-overclock', ...manager('overclock'), disk: 9, ram: 12,
    short: { it: 'Porti la fabbrica dal tuo PC al server e torni indietro quando vuoi.', en: 'Move your factory from your PC to the server and go back whenever you want.' },
    text: { it: 'I salvataggi prima di tutto: porti la fabbrica dal PC al server e viceversa, e riparti da un punto precedente.', en: 'Saves come first: move your factory from PC to server and back, and restart from an earlier point.' },
    faq: { it: ['Posso caricare la fabbrica che ho già?', 'Sì. Dalla pagina Salvataggi carichi il file della tua partita dal PC e il server riparte da lì.'], en: ['Can I load the factory I already have?', 'Yes. Upload your save file from the Saves page and the server picks up from there.'] },
  },
  {
    id: 'safezone', name: 'Safezone', game: 'Unturned', accent: '#f5c93b', ground: '#0f1b26', focus: '73% 70%', title: 'title-safezone', ...manager('safezone'), disk: 6, ram: 4,
    short: { it: 'Più server da una sola installazione, ognuno con mappa, mod e regole sue.', en: 'Several servers from one installation, each with its own map, mods and rules.' },
    text: { it: 'Il gioco si scarica una volta e ci fai girare più server. Con il Fake IP gli amici entrano senza aprire porte sul router.', en: 'Download the game once and run several servers from it. With Fake IP, friends join without opening ports on your router.' },
    faq: { it: ['Serve una chiave di Steam?', 'Per comparire nell’elenco di Steam sì: è gratuita e Safezone ti porta alla pagina giusta. Resta cifrata sul tuo PC.'], en: ['Do I need a Steam key?', 'To appear in the Steam list, yes: it is free and Safezone takes you to the right page. It stays encrypted on your PC.'] },
  },
  {
    id: 'apex', name: 'Apex', game: 'The Isle: Evrima', accent: '#cfe08a', ground: '#0d130e', focus: '54% 30%', title: 'title-apex', ...manager('apex'), disk: 12, ram: 12,
    short: { it: 'Decidi quali dinosauri si giocano, quanto crescono in fretta e chi comanda.', en: 'Decide which dinosaurs are playable, how fast they grow and who is in charge.' },
    text: { it: 'Venti specie da accendere e spegnere anche a server avviato. Decidi quanto crescono in fretta e chi è admin o VIP.', en: 'Twenty species to turn on and off, even while the server is running. Decide how fast they grow and who is an admin or a VIP.' },
    faq: { it: ['Posso cambiare i dinosauri mentre si gioca?', 'Sì. Accendi o spegni le specie e la scelta vale subito, senza riavviare.'], en: ['Can I change the dinosaurs while people play?', 'Yes. Turn species on or off and it applies right away, without a restart.'] },
  },
  {
    id: 'ets', name: 'ETS2 Package Sync', game: 'Euro Truck Simulator 2', accent: '#ff8a3d', ground: '#070a16', focus: '82% 30%', title: 'title-ets', repo: 'ets-server-updater', linux: false,
    site: { it: `${SITE}ets-server-updater/`, en: `${SITE}ets-server-updater/` }, download: { it: `${GITHUB}ets-server-updater/releases/latest`, en: `${GITHUB}ets-server-updater/releases/latest` },
    short: { it: 'Esporti i pacchetti in gioco e il server dedicato si aggiorna da solo. Anche per American Truck Simulator.', en: 'Export the packages in game and the dedicated server updates itself. Also for American Truck Simulator.' },
    text: { it: 'Esporti i pacchetti in gioco, passano da GitHub e il server dedicato si aggiorna e si riavvia da solo. Funziona anche con American Truck Simulator ed è open source.', en: 'Export the packages in game, they go through GitHub and the dedicated server updates and restarts itself. It also works with American Truck Simulator and is open source.' },
  },
]
export const managers = products.filter((p) => p.linux)
