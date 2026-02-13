// ==UserScript==
// @name binki-atlassian-confluence-ask-rovo-hide
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-atlassian-confluence-ask-rovo-hide
// @match https://*.atlassian.net/*
// ==/UserScript==

(async () => {
  const style = document.createElement('style');
  style.textContent = `/* This is the button which appears in the top navigation. */
  span[data-testid='app-navigation-ai-mate'] {
    display: none;
  }
  `;
  document.head.append(style);
})();
