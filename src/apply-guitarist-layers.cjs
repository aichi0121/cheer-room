const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const seedPath = path.resolve(__dirname, '../seed-data.js');
const layersPath = path.resolve(__dirname, '../data/guitarist-unverified.json');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(seedPath, 'utf8'), context);

const sourceSong = JSON.parse(fs.readFileSync(layersPath, 'utf8'));
const targetSong = context.window.CHEER_SEED.find((song) => song.id === sourceSong.id);
if (!targetSong) throw new Error('Guitarist is missing from the public seed');

const layerLines = sourceSong.sources?.[0]?.lines || sourceSong.lines || [];
const byIdentity = new Map(layerLines.map((line) => [
  `${line.type}|${line.lineId || ''}|${line.ko}`,
  line,
]));

for (const source of targetSong.sources || []) {
  source.lines = source.lines.map((line) => {
    const enriched = byIdentity.get(`${line.type}|${line.lineId || ''}|${line.ko}`);
    if (!enriched) throw new Error(`No Guitarist layer match for ${line.type} ${line.lineId}: ${line.ko}`);
    return {
      ...line,
      phonetic: enriched.phonetic,
      translation: enriched.translation,
      romanization: enriched.romanization,
    };
  });
}

const active = targetSong.sources.find((source) => source.id === targetSong.activeSource) || targetSong.sources[0];
targetSong.lines = active.lines.map((line) => ({ ...line }));

for (const source of targetSong.sources) {
  for (const [index, line] of source.lines.entries()) {
    for (const key of ['phonetic', 'translation', 'romanization']) {
      if (!line[key]?.trim()) throw new Error(`${source.id} line ${index} is missing ${key}`);
    }
  }
}

fs.writeFileSync(
  seedPath,
  `// Public initial data for first-time visitors.\nwindow.CHEER_SEED=${JSON.stringify(context.window.CHEER_SEED, null, 2)};\n`,
);
