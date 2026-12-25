// Says Portuguese aloud with the phone's own Brazilian voice. Some devices don't have one.
const Speech = (() => {
  const synth = window.speechSynthesis;
  if (synth) synth.getVoices();  // the first call only starts loading them
  // Apple lists its joke and robot voices beside the real ones, in the same language.
  const ROBOT = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i, GOOD = /premium|enhanced|natural|neural|google|luciana|fernanda|felipe/i;
  function brazilian(voices) {
    const ours = voices.filter(v => /^pt[-_]br/i.test(v.lang)), rank = v => ROBOT.test(v.name) ? 2 : GOOD.test(v.name) ? 0 : 1;
    return ours.sort((a, b) => rank(a) - rank(b))[0];
  }
  function say(text, onFail, rate = .9) {
    const voices = synth ? synth.getVoices() : [], voice = brazilian([...voices]);
    if (!synth || (voices.length && !voice)) return onFail();
    synth.cancel();
    const line = new SpeechSynthesisUtterance(text);
    line.lang = "pt-BR";
    line.rate = rate;
    if (voice) line.voice = voice;
    line.onerror = e => { if (!/interrupted|canceled/.test(e.error)) onFail(); };
    synth.speak(line);
  }
  const stop = () => { if (synth) synth.cancel(); };
  // The two links under a sentence, and what they do. `instead` is shown when there's no voice.
  const links = `<div class="hear"><button data-rate=".9">hear it</button><button data-rate=".6">slower</button></div>`;
  function listen(root, text, instead = "No Brazilian voice on this device.") {
    const row = root.querySelector(".hear"), fail = () => { if (row.isConnected) row.innerHTML = `<p class="say">${instead}</p>`; };
    row.querySelectorAll("[data-rate]").forEach(b => b.onclick = () => say(text, fail, Number(b.dataset.rate)));
    return () => say(text, fail);
  }
  return { say, stop, links, listen };
})();
