const ENGINE_PRESETS = {
  quick: { depth: 16, linePlies: 16 },
  standard: { depth: 20, linePlies: 26 },
  deep: { depth: 24, linePlies: 40 },
};

function getEnginePreset(name) {
  return ENGINE_PRESETS[name] || ENGINE_PRESETS.standard;
}

module.exports = { ENGINE_PRESETS, getEnginePreset };
