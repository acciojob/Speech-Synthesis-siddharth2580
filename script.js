const msg = new SpeechSynthesisUtterance();
let voices = [];
const voicesDropdown = document.querySelector('[name="voice"]');
const options = document.querySelectorAll('[type="range"], [name="text"]');
const speakButton = document.querySelector('#speak');
const stopButton = document.querySelector('#stop');
const textArea = document.querySelector('[name="text"]');

function populateVoices() {
  if (typeof speechSynthesis === 'undefined') {
    voicesDropdown.innerHTML = '<option value="">No voices available</option>';
    return;
  }

  voices = speechSynthesis.getVoices() || [];

  if (voices.length === 0) {
    voicesDropdown.innerHTML = '<option value="">No voices available</option>';
    return;
  }

  voicesDropdown.innerHTML =
    '<option value="">Select A Voice</option>' +
    voices
      .map(
        (voice, idx) =>
          `<option value="${idx}">${voice.name} (${voice.lang})</option>`
      )
      .join('');

  if (!msg.voice) {
    msg.voice = voices[0];
  }
}

function setVoice() {
  const selectedIndex = parseInt(this.value, 10);
  if (!isNaN(selectedIndex) && voices[selectedIndex]) {
    msg.voice = voices[selectedIndex];
    toggle(true);
  }
}

function setOption() {
  if (this.type === 'range') {
    msg[this.name] = parseFloat(this.value);
  } else {
    msg[this.name] = this.value;
  }
}

function toggle(startOver = true) {
  if (typeof speechSynthesis === 'undefined') return;

  const currentText = textArea ? textArea.value : (msg.text || '');
  if (!currentText || currentText.trim() === '') {
    speechSynthesis.cancel();
    return;
  }

  msg.text = currentText;
  speechSynthesis.cancel();

  if (startOver) {
    speechSynthesis.speak(msg);
  }
}

function stopSpeech() {
  if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.cancel();
  }
}

const rateInput = document.querySelector('[name="rate"]');
const pitchInput = document.querySelector('[name="pitch"]');
if (rateInput) msg.rate = parseFloat(rateInput.value) || 1;
if (pitchInput) msg.pitch = parseFloat(pitchInput.value) || 1;
if (textArea) msg.text = textArea.value;

populateVoices();
if (typeof speechSynthesis !== 'undefined' && speechSynthesis.addEventListener) {
  speechSynthesis.addEventListener('voiceschanged', populateVoices);
}

voicesDropdown.addEventListener('change', setVoice);
options.forEach((option) => {
  option.addEventListener('input', setOption);
  option.addEventListener('change', setOption);
});
speakButton.addEventListener('click', () => toggle(true));
stopButton.addEventListener('click', stopSpeech);