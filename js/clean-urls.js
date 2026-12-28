/**
 * YoungMark Global Advisory - Clean Page Addresses
 *
 * Links on the site leave out ".html" (youngmark.net/contact), and GitHub
 * Pages opens the matching file. This script covers the two remaining cases:
 *   - Live site: a visitor arriving on an old address such as /contact.html
 *     stays on the page and the address bar changes to /contact.
 *   - On your own computer: a simple local server can't find /contact, so
 *     ".html" is added back when a link is clicked.
 */
(function () {
  const isLocal = ['localhost', '127.0.0.1', '[::1]', ''].includes(window.location.hostname);

  if (!isLocal) {
    const { pathname, search, hash } = window.location;
    if (pathname.endsWith('.html')) {
      const cleanPath = pathname.replace(/(\/index)?\.html$/, (match, index) => index ? '/' : '');
      window.history.replaceState(window.history.state, '', cleanPath + search + hash);
    }
    return;
  }

  function useFileName(e) {
    const link = e.target.closest('a[href]');
    if (!link || link.origin !== window.location.origin) return;
    const page = link.pathname.split('/').pop();
    if (page && !page.includes('.')) link.pathname += '.html';
  }
  document.addEventListener('click', useFileName, true);
  document.addEventListener('auxclick', useFileName, true);
})();
