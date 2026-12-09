// Shared audio. Put these files in /assets:
//   re-zero-return-by-death.mp3 · Snowdin Town [vYyLL9QstbI].mp3 · undertale-select-sound.mp3
// - Return by Death plays when you switch between the classic site and the playable game
// - Select sound is exposed as SFX.select() for the game menus
// - Snowdin Town loops in the playable game only (press M to mute)
(() => {
  const A = name => encodeURI('assets/' + name);
  const mode = document.getElementById('game') ? 'play' : 'classic';
  let muted = sessionStorage.getItem('muted') === '1';

  // Browsers may block sound until the first key press or click, so retry once on that.
  const play = a => a.play().catch(() => {
    const go = () => { removeEventListener('keydown', go); removeEventListener('pointerdown', go); a.play().catch(() => {}); };
    addEventListener('keydown', go); addEventListener('pointerdown', go);
  });

  const prev = sessionStorage.getItem('mode');
  sessionStorage.setItem('mode', mode);
  if (prev && prev !== mode && !muted) play(new Audio(A('re-zero-return-by-death.mp3')));

  const sel = new Audio(A('undertale-select-sound.mp3'));
  let bgm = null;
  if (mode === 'play') {
    bgm = new Audio(A('Snowdin Town [vYyLL9QstbI].mp3'));
    bgm.loop = true; bgm.volume = 0.35; bgm.muted = muted;
    play(bgm);
    addEventListener('keydown', e => {
      if (e.key.toLowerCase() !== 'm') return;
      muted = !muted; bgm.muted = muted; sessionStorage.setItem('muted', muted ? '1' : '0');
    });
  }

  window.SFX = {
    select() { if (muted) return; const a = sel.cloneNode(); a.volume = 0.6; a.play().catch(() => {}); }
  };
})();
