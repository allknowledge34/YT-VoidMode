(() => {
    const STYLE_ID = 'Ytvoidmode-injected-styles';

    let config = { ...VoidmodeConfig.defaults };
    let spaObserver = null;
    let featureInterval = null;

    function generateCSS() {
        const rules = [];

        for (const [key, selector] of Object.entries(VoidmodeConfig.selectors)) {
            if (config[key]) {
                rules.push(`${selector} { display: none !important; }`);
            }
        }

        try {
            const logoUrl = chrome.runtime.getURL('assets/untrapped.svg');
            rules.push(`
        #logo-icon svg { display: none !important; }
        #logo-icon { 
          background-image: url('${logoUrl}') !important;
          background-size: contain !important;
          background-repeat: no-repeat !important;
          background-position: left center !important;
          width: 100px !important;
          height: 30px !important;
          display: block !important;
        }
      `);
        } catch (e) {
            // Ignore if svg asset is missing in development
        }

        return rules.join('\n');
    }

    function injectStyles() {
        try {
            let styleEl = document.getElementById(STYLE_ID);
            const newCSS = generateCSS();

            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = STYLE_ID;
                styleEl.textContent = newCSS;

                const target = document.head || document.documentElement;
                target.appendChild(styleEl);
            } else if (styleEl.textContent !== newCSS) {
                styleEl.textContent = newCSS;
            }
        } catch (e) {
            console.error('YTVOIDMODE: Failed to inject styles', e);
        }
    }

    function startSPAObserver() {
        if (spaObserver) spaObserver.disconnect();

        injectStyles();

        spaObserver = new MutationObserver(() => {
            if (!document.getElementById(STYLE_ID)) {
                injectStyles();
            }
        });

        spaObserver.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

    function startFeatureHandlers() {
        if (featureInterval) clearInterval(featureInterval);
        if (!config.blockVideoAds && !config.disableAutoplay) return;

        featureInterval = setInterval(() => {
            // 1. Auto-skip video ads
            if (config.blockVideoAds) {
                const adContainer = document.querySelector('.ad-showing, .ytp-ad-player-overlay');
                if (adContainer) {
                    const video = document.querySelector('.html5-main-video');
                    if (video && !video.paused) {
                        video.playbackRate = 16.0;
                        video.muted = true;
                    }

                    const skipBtn = document.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button');
                    if (skipBtn) skipBtn.click();
                }
            }

            // 2. Prevent autoplay
            if (config.disableAutoplay) {
                const autoplayBtn = document.querySelector('.ytp-autonav-toggle-button[aria-checked="true"]');
                if (autoplayBtn) autoplayBtn.click();
            }
        }, 500);
    }

    function init() {
        const keys = Object.keys(VoidmodeConfig.defaults);
        chrome.storage.sync.get(keys, (stored) => {
            config = { ...VoidmodeConfig.defaults, ...stored };
            startSPAObserver();
            startFeatureHandlers();
        });

        chrome.storage.onChanged.addListener((changes, area) => {
            if (area === 'sync') {
                chrome.storage.sync.get(keys, (stored) => {
                    config = { ...VoidmodeConfig.defaults, ...stored };
                    injectStyles();
                    startFeatureHandlers();
                });
            }
        });
    }
    init();
})();