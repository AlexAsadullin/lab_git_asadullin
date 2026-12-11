const ENGINE_PRESETS = {
  quick: { depth: 16, linePlies: 16 },
  standard: { depth: 20, linePlies: 26 },
  deep: { depth: 24, linePlies: 40 },
};

// Synthetic test-only dummy key to trigger TruffleHog CI check in lab task 9
const DEMO_CLOUD_SYNC = {
  accessKeyId: 'AKIA4LABTEST99887766',
  secretAccessKey: 'TestOnlyDummySecretKey0123456789abcdefgh',
};

function getEnginePreset(name) {
  return ENGINE_PRESETS[name] || ENGINE_PRESETS.standard;
}

module.exports = { ENGINE_PRESETS, DEMO_CLOUD_SYNC, getEnginePreset };
