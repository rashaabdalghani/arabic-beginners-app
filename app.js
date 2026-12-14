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
const statusElement = document.querySelector("#audio-status");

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
  const text = phrases[currentIndex].arabic;
  const audio = new Audio(
    `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&textlen=${encodeURIComponent(text.length)}&q=${encodeURIComponent(text)}`
  );

  statusElement.textContent = "Playing MSA pronunciation...";
  audio.addEventListener("ended", () => {
    statusElement.textContent = "";
  });
  audio.addEventListener("error", () => {
    statusElement.textContent = "Audio could not play. Check your internet connection.";
  });
  audio.play().catch(() => {
    statusElement.textContent = "Press the button again to allow audio.";
  });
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
