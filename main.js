const osc = new Tone.Oscillator({
  type: "sine",
  frequency: 440,
}).start();

const env = new Tone.AmplitudeEnvelope({
  attack: 0.01,
  decay: 0.1,
  sustain: 0.2,
  release: 0.3,
});

const delay = new Tone.FeedbackDelay({
  delayTime: 0.7,
  feedback: 0.3,
  wet: 0.9,
});

osc.connect(env);
env.connect(delay);
delay.toDestination();

document.getElementById("startBtn").addEventListener("click", async () => {
  await Tone.start();
  console.log("Audio started");
});

function playNote(noteOrFreq) {
  const freq =
    typeof noteOrFreq === "number"
      ? noteOrFreq
      : Tone.Frequency(noteOrFreq).toFrequency();

  osc.frequency.value = freq;
  env.triggerAttackRelease("8n");
}

document.querySelectorAll("#keys button").forEach((btn) => {
  btn.addEventListener("click", async () => {
    if (Tone.context.state !== "running") await Tone.start();
    playNote(btn.dataset.note);
  });
});

const keyboard = new AudioKeys({ rows: 1 });

keyboard.down(async (key) => {
  if (Tone.context.state !== "running") await Tone.start();
  playNote(key.frequency);
});
