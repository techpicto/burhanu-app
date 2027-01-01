const rail = document.querySelector('.rail');
const dialog = document.querySelector('dialog');
const screenView = document.querySelector('#big');

for (const button of rail.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    screenView.replaceChildren(button.firstElementChild.cloneNode(true));
    dialog.showModal();
  });
}

dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

document.querySelectorAll('.pager button').forEach((button, index) => {
  button.addEventListener('click', () => {
    const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    const end = rail.scrollWidth - rail.clientWidth;
    const next = index ? (rail.scrollLeft >= end - 2 ? 0 : rail.scrollLeft + step)
                       : (rail.scrollLeft <= 2 ? end : rail.scrollLeft - step);
    rail.scrollTo({left: next, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
});
