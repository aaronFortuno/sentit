import { radio } from '../../content/el-senyal-de-la-radio.js';
import { initGuidedPlayer } from '../../guided-player.js';
import { defaultSession, encodeSession, guidedPrompts } from '../../session.js';
import { strings } from '../../locales.js';
import { mountAudioRate } from './audio-rate.js?v=0.13.0';
import { mountAudioStudy } from './audio-study.js?v=0.13.0';

const study = mountAudioStudy();
const { form, play, progress } = study;
const { select: rate } = mountAudioRate(form.querySelector('[data-audio-rate]'));
const phases = document.getElementById('session-phases');
const fragment = document.getElementById('fragment');
const previewText = play.textContent;
const fields = form.elements;
const t = strings.ca;
fragment.src = radio.tracks.body;
fragment.preservesPitch = true;
let preview;

function seconds(input, fallback) {
  return Number.isFinite(input.valueAsNumber) && input.valueAsNumber >= 0 && input.valueAsNumber <= 300
    ? Math.round(input.valueAsNumber) : fallback;
}

function config() {
  return {
    enabled: fields.guided.checked,
    reading: seconds(fields.reading, defaultSession.reading),
    listens: Number(fields.listens.value),
    interval: seconds(fields.interval, defaultSession.interval),
    prepare: fields.prepare.checked,
    repeat: fields.repeat.checked,
    rate: Number(rate.value),
    jingle: fields.jingle.checked,
    jingleId: fields.jingleId.value,
  };
}

function stopExample() {
  preview?.dispose();
  preview = null;
  play.disabled = false;
  play.textContent = previewText;
  progress.textContent = '';
}

function sync() {
  const session = config();
  phases.disabled = !session.enabled;
  phases.hidden = !session.enabled;
  fields.prepare.disabled = !session.reading;
  fields.interval.disabled = session.listens === 1;
  fields.repeat.disabled = session.listens === 1;
  fields.jingleId.disabled = !session.jingle;
  fragment.defaultPlaybackRate = session.rate;
  fragment.playbackRate = session.rate;

  const url = new URL('./', document.baseURI);
  url.searchParams.set('escolta', `ca-${radio.code}`);
  if (session.enabled) url.searchParams.set('p', encodeSession(session));
  if (session.rate !== 1) url.searchParams.set('ritme', rate.value);
  if (session.jingle) url.searchParams.set('sintonia', session.jingleId);
  else url.searchParams.set('jingle', '0');
  study.listening(url);
}

fragment.addEventListener('play', stopExample);
play.addEventListener('click', () => {
  fragment.pause();
  if (!preview) {
    const session = config();
    preview = initGuidedPlayer(radio, session, guidedPrompts(radio), play, ({ action, status, number, busy }) => {
      play.disabled = busy;
      play.textContent = action === 'pause' ? 'Pausa la prova' : action === 'resume' ? 'Continua la prova' : previewText;
      progress.textContent = status === 'sessionListening' ? t.sessionListening(number, session.enabled ? session.listens : 1) : t[status] ?? '';
    }, undefined, { skipWaits: () => true, bindButton: false });
  }
  preview.toggle();
});
form.addEventListener('change', () => { fragment.pause(); stopExample(); sync(); });
window.addEventListener('pagehide', () => { fragment.pause(); stopExample(); });
sync();
