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

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const shot = document.querySelector('#pcShot');
const views = document.querySelectorAll('[data-view]');
const modes = document.querySelectorAll('[data-mode]');
let theme = 'light';

function selectView(view) {
  const name = view === 'lesson' ? 'lesson-' + theme : view;
  const size = {home: 2120, search: 1600}[view] || 2400;
  const titles = {home: 'Содержание книги', search: 'Результаты поиска по слову «терпение»', lesson: 'Чтение урока'};
  shot.srcset = 'img/' + name + '-1240.webp 1240w, img/' + name + '-' + size + '.webp ' + size + 'w';
  shot.src = 'img/' + name + '-1240.webp';
  shot.alt = titles[view] + ' в приложении для Windows';
  views.forEach(b => b.setAttribute('aria-pressed', b.dataset.view === view));
  modes.forEach(b => b.setAttribute('aria-pressed', view === 'lesson' && theme === b.dataset.mode));
  if (!motion.matches) shot.animate([{opacity: .45, transform:'translateY(5px)'}, {opacity:1, transform:'none'}], {duration:320,easing:'ease-out'});
}

views.forEach(b => b.addEventListener('click', () => selectView(b.dataset.view)));
modes.forEach(b => b.addEventListener('click', () => {
  theme = b.dataset.mode;
  selectView('lesson');
}));

function zoomDesktop() {
  const full = shot.cloneNode();
  full.removeAttribute('id');
  full.sizes = '100vw';
  screenView.replaceChildren(full);
  dialog.classList.add('wide');
  dialog.showModal();
}
document.querySelector('.windowShot').addEventListener('click', zoomDesktop);
document.querySelector('.magnify').addEventListener('click', zoomDesktop);
dialog.addEventListener('close', () => dialog.classList.remove('wide'));

if (!motion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      if (!motion.matches) entry.target.animate(
        [{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],
        {duration:550,easing:'cubic-bezier(.2,.7,.25,1)'}
      );
    }
  });
  document.querySelectorAll('.choices,.preview,.gallery h2,.rail,.inside,.guide,.faq,.end .w').forEach(el => reveal.observe(el));
}
