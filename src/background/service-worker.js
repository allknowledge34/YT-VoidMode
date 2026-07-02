importScripts('../shared/config.js');

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install' || details.reason === 'update') {
    chrome.storage.sync.set(VoidmodeConfig.defaults, () => {
      if (chrome.runtime.lastError) {
        console.error('Failed to initialize Untrapped storage:', chrome.runtime.lastError);
      }
    });
  }
});
