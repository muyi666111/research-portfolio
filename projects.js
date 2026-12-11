// Use ordinary fragment links so categories can be bookmarked and revisited.
const categories = document.querySelector('.project-categories');
const links = [...categories.querySelectorAll('a')];

function showCategory() {
  const hash = location.hash === '#experiments-title' ? '#experiments' : location.hash;
  const current = links.find(link => link.hash === hash) || links[0];
  for (const link of links) {
    const panel = document.getElementById(link.getAttribute('aria-controls'));
    panel.hidden = link !== current;
    if (link === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

showCategory();
window.addEventListener('hashchange', () => {
  // Avoid moving content above a different section when following its anchor.
  if (!location.hash || location.hash === '#projects' || categories.querySelector(':target')) {
    showCategory();
  }
});
window.addEventListener('pageshow', showCategory);

categories.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  showCategory();
});
