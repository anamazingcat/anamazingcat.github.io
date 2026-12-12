// Renders nav + footer + content for the classic pages (home / about / projects).
document.head.appendChild(Object.assign(document.createElement('script'), { src: 'js/audio.js' }));
(() => {
  const C = CONTENT, page = document.body.dataset.page;
  const links = [['home.html','Home','home'],['about.html','About','about'],['projects.html','Projects','projects'],['play.html','Play the game',''],['index.html','Start screen','']];
  const nav = `<nav>${links.map(l => `<a href="${l[0]}" class="${l[2] === page ? 'on' : ''}">${l[1]}</a>`).join('')}</nav>`;
  const gh = 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z';
  const footer = `<footer>© ${new Date().getFullYear()} ${C.name} · <a href="${C.github}" aria-label="GitHub repository"><svg viewBox="0 0 16 16"><path d="${gh}"/></svg></a></footer>`;
  const t = x => [].concat(x).map(l => `<p>${l}</p>`).join('');
  const card = e => `<div class="card"><h3>${e.label}</h3>${t(e.text)}</div>`;
  const body = {
    home: `<div class="hero"><img src="${C.photo}" alt="Profile photo"><div><h1>${C.name}</h1><p>${C.tagline}</p><p><a href="play.html">▶ Play my portfolio</a></p></div></div><div class="card">${C.about[0]}</div>`,
    about: `<h1>About</h1>${C.about.map(p => `<p>${p}</p>`).join('')}<h2>Education</h2>${C.education.map(card).join('')}<h2>Skills</h2>${C.skills.map(card).join('')}`,
    projects: `<h1>Projects</h1>${C.projects.map(p => `<div class="card"><h3>${p.title}</h3>${t(p.description)}${p.video ? `<a href="${p.video}" target="_blank" rel="noopener" title="Watch on YouTube"><img src="${p.image}" alt="${p.title} screenshot"></a><p><a href="${p.video}" target="_blank" rel="noopener">▶ Watch the video on YouTube</a></p>` : `<img src="${p.image}" alt="${p.title} screenshot">`}</div>`).join('')}`
  }[page];
  document.body.innerHTML = nav + `<main>${body}</main>` + footer;
})();
