const VoidmodeConfig = {
  defaults: {
    homeFeed: true,
    recommendedVideos: true,
    shorts: true,
    commentSection: true,
    liveChat: true,
    ad: true,
    blockVideoAds: true,
    disableAutoplay: true,
    hideEndScreen: true,
    hideTrending: true,
    hideExplore: true
  },

  selectors: {
    homeFeed: 'ytd-browse[page-subtype="home"] #primary, ytd-browse[page-subtype="home"] #chips-wrapper',
    recommendedVideos: '#related, ytd-watch-next-secondary-results-renderer',
    shorts: '#items ytd-guide-entry-renderer:has(a[title^="Shorts"]), ytd-mini-guide-entry-renderer[aria-label="Shorts"], ytd-rich-section-renderer:has(*[is-shorts]), ytd-reel-shelf-renderer',
    commentSection: '#comments, ytd-comments',
    liveChat: '#chat, #chat-container',
    ad: '#masthead-ad, ytd-ad-slot-renderer, ytd-rich-item-renderer:has(ytd-ad-slot-renderer), ytd-banner-promo-renderer, ytd-search-pyv-renderer, ytd-promoted-sparkles-web-renderer, ytd-in-feed-ad-layout-renderer, ytd-video-masthead-ad-v3-renderer, .ytd-display-ad-renderer, ytd-primetime-promo-renderer',
    hideEndScreen: '.ytp-ce-element, .ytp-endscreen-content',
    hideTrending: 'ytd-guide-entry-renderer a[href^="/feed/trending"], ytd-mini-guide-entry-renderer[aria-label="Trending"]',
    hideExplore: 'ytd-guide-entry-renderer a[href^="/feed/explore"]'
  }
};