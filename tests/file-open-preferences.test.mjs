import assert from 'node:assert/strict';
import test from 'node:test';
import { createPreferences, fileOpenPresets, matchingFileOpenPreset } from '../src/client/preferences.js';

function openPreferences(t, saved) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: () => saved ? JSON.stringify(saved) : null, setItem() {} },
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
  return createPreferences();
}

test('a fresh installation uses smart double-click with the browse preset', t => {
  const preferences = openPreferences(t);
  assert.equal(preferences.get().fileDoubleClick, 'smart');
  assert.equal(preferences.get().inlinePreviewAction, 'window');
  assert.equal(matchingFileOpenPreset(preferences.get())?.label, '浏览后细看');
  assert.deepEqual(fileOpenPresets.map(preset => preset.settings.fileDoubleClick),
    ['smart', 'sidebar', 'preview', 'fullscreen']);
});

test('legacy default native preference migrates to smart, explicit v2 native stays', t => {
  const legacy = openPreferences(t, { fileDoubleClick: 'native', inlinePreviewAction: 'window' });
  assert.equal(legacy.get().fileDoubleClick, 'smart');
  assert.equal(legacy.get().preferencesVersion, 2);
  const explicit = openPreferences(t, { fileDoubleClick: 'native', preferencesVersion: 2 });
  assert.equal(explicit.get().fileDoubleClick, 'native');
});

test('saved file behavior stays unchanged until the user selects the updated preset', t => {
  const preferences = openPreferences(t, { fileDoubleClick: 'preview', inlinePreviewAction: 'maximized' });
  assert.equal(preferences.get().fileDoubleClick, 'preview');
  assert.equal(preferences.get().inlinePreviewAction, 'maximized');
  const browse = fileOpenPresets.find(preset => preset.label === '浏览后细看');
  preferences.update(browse.settings);
  assert.equal(preferences.get().fileDoubleClick, 'smart');
  assert.equal(preferences.get().inlinePreviewAction, 'window');
});
