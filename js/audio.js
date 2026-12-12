// Shared audio. Put these files in /assets:
//   Flowey Dialogue Sound Effect (Undertale Character Voice Beeps) [A9D_Uu5WoHQ].mp3 (typing blips) ·
//   re-zero-return-by-death.mp3 · Snowdin Town [vYyLL9QstbI].mp3 · undertale-select-sound.mp3 · Menu (Full) [q2IYscs_8uY].mp3
// - Return by Death plays when you switch between the classic site and the playable game
// - Select sound is exposed as SFX.select() for the game menus
// - Menu (Full) loops on the start screen, Snowdin Town loops in the playable game (M = mute)
// - A small "♪" tag (bottom-right) shows whether music is playing, muted, or waiting for a key press
(() => {
  const A = name => encodeURI('assets/' + name);
  const page = document.getElementById('game') ? 'play' : document.getElementById('menu') ? 'menu' : 'classic';
  // Sound is ON by default. Pressing M mutes for this visit; the start screen always resets it to ON.
  if (page === 'menu') sessionStorage.removeItem('muted');
  let muted = sessionStorage.getItem('muted') === '1';

  // Browsers block sound until the first key press/click, so retry on that.
  const UNLOCK = ['keydown', 'pointerdown', 'pointerup', 'touchend', 'click'];
  const play = (a, onState) => {
    const p = a.play();
    if (!p) return;
    p.then(() => onState && onState('on')).catch(() => {
      onState && onState('blocked');
      const go = () => { UNLOCK.forEach(t => removeEventListener(t, go)); a.play().then(() => onState && onState('on')).catch(() => {}); };
      UNLOCK.forEach(t => addEventListener(t, go));
    });
  };

  if (page !== 'menu') { // the start screen is neither mode, so it never triggers Return by Death
    const prev = sessionStorage.getItem('mode');
    sessionStorage.setItem('mode', page);
    if (prev && prev !== page && !muted) play(new Audio(A('re-zero-return-by-death.mp3')));
  }

  const sel = new Audio(A('undertale-select-sound.mp3'));
  // Typing blips: created on first use, loops while a dialogue box is typing out, stops when the box finishes.
  let talk = null;
  const getTalk = () => talk || (talk = Object.assign(new Audio(A('Flowey Dialogue Sound Effect (Undertale Character Voice Beeps) [A9D_Uu5WoHQ].mp3')), { loop: true, volume: 0.5, muted }));
  const track = { play: ['Snowdin Town [vYyLL9QstbI].mp3', 0.35], menu: ['Menu (Full) [q2IYscs_8uY].mp3', 0.5] }[page];
  if (track) {
    const bgm = new Audio(A(track[0]));
    bgm.loop = true; bgm.volume = track[1]; bgm.muted = muted;
    let state = 'blocked', tag = null;
    const show = s => {
      state = s || state;
      if (!tag) {
        tag = document.createElement('div');
        tag.style.cssText = "position:fixed;right:10px;bottom:8px;font:8px 'Press Start 2P',monospace;color:#aaa;z-index:9";
        document.body.appendChild(tag);
      }
      tag.textContent = muted ? '♪ MUTED (M)' : state === 'blocked' ? '♪ PRESS ANY KEY' : '♪ M: MUTE';
    };
    show();
    play(bgm, show);
    addEventListener('keydown', e => {
      if (e.key.toLowerCase() !== 'm') return;
      muted = !muted; bgm.muted = muted; if (talk) talk.muted = muted; sessionStorage.setItem('muted', muted ? '1' : '0'); show();
    });
  }

  window.SFX = {
    select() { if (muted) return; const a = sel.cloneNode(); a.volume = 0.6; a.play().catch(() => {}); },
    talkStart() { if (muted) return; const t = getTalk(); t.currentTime = 0; t.play().catch(() => {}); },
    talkStop() { if (talk) talk.pause(); }
  };
})();
