import { mountAudioRate } from './audio-rate.js?v=0.16.1';
import { mountAudioStudy } from './audio-study.js?v=0.16.1';
import { getStudyMaterial, studyLink } from './study-materials.js?v=0.16.1';
import { mountStudyPlayback, sampleAudio, sentitStudySettings, sentitStudySteps } from './study-playback.js?v=0.16.1';

const study = mountAudioStudy();
const { form, play, progress } = study;
const query = new URLSearchParams(location.search);
const material = getStudyMaterial('sentit', query.get('material'));
const { select: rate } = mountAudioRate(form.querySelector('[data-audio-rate]'));
const phases = document.getElementById('session-phases');
const fragment = document.getElementById('fragment');
const fields = form.elements;
fragment.src = sampleAudio.recording;
fragment.preservesPitch = true;
document.querySelector('#audio-material-name').textContent = material.title;
document.querySelector('#audio-material-code').textContent = material.code;
document.querySelector('#audio-material-summary').textContent = material.summary;
document.querySelector('#audio-material-back').href = studyLink('maquetador', material.code);
for (const { prompt } of material.questions) {
  const item = document.createElement('li');
  item.textContent = prompt;
  document.querySelector('#audio-material-questions').append(item);
}

if (query.has('p') || query.has('ritme') || query.has('jingle') || query.has('sintonia')) {
  const saved = sentitStudySettings(query);
  fields.guided.checked = saved.enabled;
  fields.reading.value = saved.reading;
  fields.listens.value = saved.listens;
  fields.interval.value = saved.interval;
  fields.prepare.checked = saved.prepare;
  fields.repeat.checked = saved.repeat;
  rate.value = saved.rate.toFixed(2);
  fields.jingle.checked = saved.jingle;
  fields.jingleId.value = saved.jingleId;
}

function seconds(input, fallback) {
  return Number.isFinite(input.valueAsNumber) && input.valueAsNumber >= 0 && input.valueAsNumber <= 300
    ? Math.round(input.valueAsNumber) : fallback;
}

function config() {
  return {
    enabled: fields.guided.checked, reading: seconds(fields.reading, 60), interval: seconds(fields.interval, 30),
    listens: Number(fields.listens.value), prepare: fields.prepare.checked, repeat: fields.repeat.checked,
    rate: Number(rate.value), jingle: fields.jingle.checked, jingleId: fields.jingleId.value,
  };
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
  const url = new URL(studyLink('escolta', material.code), document.baseURI);
  if (session.enabled) {
    const repeats = session.listens > 1;
    const mask = Number(Boolean(session.reading && session.prepare)) + 2 * Number(repeats && session.repeat);
    url.searchParams.set('p', [session.reading, session.listens, repeats ? session.interval : 0, mask].join('-'));
  }
  url.searchParams.set('ritme', rate.value);
  if (session.jingle) url.searchParams.set('sintonia', session.jingleId);
  else url.searchParams.set('jingle', '0');
  study.listening(url);
}

const preview = mountStudyPlayback(play, progress, () => sentitStudySteps(config(), { skipWait: true }));
fragment.addEventListener('play', () => preview.stop());
play.addEventListener('click', () => fragment.pause());
form.addEventListener('change', () => { fragment.pause(); preview.stop(); sync(); });
window.addEventListener('pagehide', () => fragment.pause());
sync();
