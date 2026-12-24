// What changed, in words, for each release. A release without a note here still appears, with a link to its notes on GitHub.
export const notes = {
  'ets-server-updater': {
    'v5.3.1': { it: 'Corretto l’aggiornamento del server che si fermava con l’errore “state is 0x6”.', en: 'Fixed the server update stopping with the “state is 0x6” error.' },
    'v5.3.0': { it: 'Corretto il server che non partiva o non si aggiornava con l’opzione -\u2060homedir.', en: 'Fixed the server not starting or updating with the -\u2060homedir option.' },
    'v5.0.0': { it: 'Riscritto da capo per gestire più server insieme.', en: 'Rewritten to run several servers together.' },
  },
}
const first = { it: 'Prima versione, per Windows e Linux.', en: 'First version, for Windows and Linux.' }
for (const id of ['tribe', 'alpha', 'spawnpoint', 'overclock', 'safezone', 'apex']) notes[`${id}-server-manager`] = { 'v1.0.0': first }
