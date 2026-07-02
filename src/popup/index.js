document.addEventListener('DOMContentLoaded', () => {
  const keys = Object.keys(VoidmodeConfig.defaults);

  chrome.storage.sync.get(keys, (storedConfig) => {
    const config = { ...VoidmodeConfig.defaults, ...storedConfig };
    
    keys.forEach((key) => {
      const toggle = document.getElementById(key);
      if (!toggle) return;

      toggle.checked = config[key];
      
      toggle.addEventListener('change', (e) => {
        const isActive = e.target.checked;
        
        toggle.parentElement.classList.add('interacting');
        setTimeout(() => toggle.parentElement.classList.remove('interacting'), 200);

        chrome.storage.sync.set({ [key]: isActive })

      });
    });
  });
});

