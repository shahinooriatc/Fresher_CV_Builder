// All site-wide settings live here. Change values in this file only.
export const CONFIG = {
  appName: 'CV Builder',
  homeUrl: 'https://www.ictebook.com', // "back to ICTebook" link
  signupUrl: 'https://www.ictebook.com/login', // where a student creates an ICTebook account

  auth: {
    // Authentication is disabled. Anyone can build a CV without signing in.
    mode: 'off',
  },

  defaultLang: 'bn',          // 'bn' | 'en'
  defaultTemplate: 'classic', // id from js/templates/index.js
  exportScale: 3,             // 3 = about 288 dpi on A4 (HD print)
};
