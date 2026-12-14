const phrases = [
  { arabic: "السلام عليكم", english: "Peace be upon you" },
  { arabic: "صباح الخير", english: "Good morning" },
  { arabic: "مساء الخير", english: "Good evening" },
  { arabic: "كيف حالك؟", english: "How are you?" },
  { arabic: "أنا بخير", english: "I am well" },
  { arabic: "شكرا", english: "Thank you" },
  { arabic: "من فضلك", english: "Please" },
  { arabic: "إلى اللقاء", english: "Goodbye" }
];

let currentIndex = 0;

const arabicElement = document.querySelector("#arabic");
const englishElement = document.querySelector("#english");
const progressElement = document.querySelector("#progress");

function renderPhrase() {
  const phrase = phrases[currentIndex];
  arabicElement.textContent = phrase.arabic;
  englishElement.textContent = phrase.english;
  progressElement.textContent = `${currentIndex + 1} / ${phrases.length}`;
}

function findMSAVoice() {
  const voices = window.speechSynthesis.getVoices();

  return (
    voices.find((voice) => voice.lang.toLowerCase() === "ar-xa") ||
    voices.find((voice) =>
      /Arabic|MSA|Modern Standard/i.test(`${voice.name} ${voice.lang}`)
    ) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith("ar"))
  );
}

function speakPhrase() {
  if (!("speechSynthesis" in window)) {
    alert("Speech synthesis is not supported by this browser.");
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(phrases[currentIndex].arabic);
  utterance.lang = "ar-XA";
  utterance.rate = 0.82;
  utterance.pitch = 1;

  const voice = findMSAVoice();
  if (voice) {
    utterance.voice = voice;
  }

  window.speechSynthesis.speak(utterance);
}

document.querySelector("#speak").addEventListener("click", speakPhrase);
document.querySelector("#previous").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + phrases.length) % phrases.length;
  renderPhrase();
});
document.querySelector("#next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % phrases.length;
  renderPhrase();
});

window.speechSynthesis?.addEventListener("voiceschanged", findMSAVoice);
renderPhrase();
