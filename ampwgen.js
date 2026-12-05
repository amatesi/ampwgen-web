const SEPARATORS = ["-", "=", "@", "#", "$", "_", ":", ","];
const SYMBOLS = "!#%+@:=?*";

function randomInt(maxExclusive) {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new Error("maxExclusive must be a positive integer");
  }
  const maxUint32 = 0x100000000;
  const limit = maxUint32 - (maxUint32 % maxExclusive);
  const buf = new Uint32Array(1);

  let value;
  do {
    crypto.getRandomValues(buf);
    value = buf[0];
  } while (value >= limit);

  return value % maxExclusive;
}

function capitalizeWord(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function pickSeparator(mode) {
  if (mode === "random") {
    return SEPARATORS[randomInt(SEPARATORS.length)];
  }
  return SEPARATORS.includes(mode) ? mode : "-";
}

function generatePassphrase(wordCount, sepMode) {
  const count = Math.min(6, Math.max(1, Number(wordCount) || 3));
  const sep = pickSeparator(sepMode);
  const chosenWords = [];

  for (let i = 0; i < count; i++) {
    const word = WORDS[randomInt(WORDS.length)];
    chosenWords.push(capitalizeWord(word));
  }

  // Random 4-digit number from 1000 to 9999
  const digits = String(randomInt(9000) + 1000);

  // 3 random symbols
  let tailSymbols = "";
  for (let i = 0; i < 3; i++) {
    tailSymbols += SYMBOLS[randomInt(SYMBOLS.length)];
  }

  return `${chosenWords.join(sep)}${digits}${tailSymbols}`;
}

function updateUiState() {
  const slider = document.getElementById("outupdate_txt");
  const rangeValue = document.getElementById("rangeValue");
  const mfaWarning = document.getElementById("mfa_warning");
  const sepSelect = document.getElementById("sep_select");
  const textArea = document.getElementById("text_area");

  const length = Number(slider.value);
  rangeValue.textContent = String(length);
  mfaWarning.style.display = length <= 2 ? "block" : "none";

  textArea.value = generatePassphrase(length, sepSelect.value);
}

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("outupdate_txt");
  const sepSelect = document.getElementById("sep_select");
  const populateBtn = document.getElementById("populate_button");
  const copyBtn = document.getElementById("copy_button");
  const textArea = document.getElementById("text_area");
  const copyToast = document.getElementById("copy_toast");

  updateUiState();

  slider.addEventListener("input", updateUiState);
  sepSelect.addEventListener("change", updateUiState);
  populateBtn.addEventListener("click", updateUiState);

  textArea.addEventListener("click", () => {
    textArea.select();
  });

  let copyToastTimer = null;

  copyBtn.addEventListener("click", async () => {
    clearTimeout(copyToastTimer);
    try {
      await navigator.clipboard.writeText(textArea.value);
      copyToast.textContent = "Copied to clipboard!";
      copyToastTimer = setTimeout(() => {
        copyToast.textContent = "";
      }, 1200);
    } catch (err) {
      copyToast.textContent = "Copy failed—select text and press Ctrl/Cmd+C";
    }
  });
});

const logo = document.getElementById("logo");
if (logo) {
  const hoverQuotes = [
    "Four random words are hard to guess and easy to remember—unless you write them on a sticky note labeled 'Definitely Not Passwords'.",
    "Generated 100% locally via crypto.getRandomValues(). No cloud, no telemetry, and no battery staples were harmed.",
    "Correct horse battery staple, except you don't have to roll physical dice at your desk.",
    "Because 'Tr0ub4dor&3' is easy for a GPU to guess and impossible for a human to type on a phone.",
    "Tip: pick the comma separator so that if anyone ever dumps your password breach into a CSV, it splits into four separate columns.",
    "Includes an optional comma separator, thoughtfully designed to break whoever exports your password to CSV.",
    "Using commas in your passphrase: technically valid entropy, emotionally devastating for unquoted CSV parsers.",
    "1 word (~13 bits): roughly as secure as yelling your password across a crowded coffee shop, minus the cardio.",
    "2 words (~26 bits): fine for your smart toaster or an MFA-protected login; a mild warm-up stretch for an angry GPU.",
    "3 words (~39 bits): ~500 billion combinations—plenty sturdy for everyday accounts without turning login day into a typing exam.",
    "4 words (~52 bits): peak gigabrain territory—~4.5 quadrillion combinations and still easier to type than 'Tr0ub4dor&3'.",
    "5 words (~65 bits): ~37 quintillion combinations—at this point the weakest link in your threat model is a $5 wrench.",
    "6 words (~78 bits): ~288 sextillion combinations—even if humanity turns Jupiter into a giant GPU cluster, the sun burns out first."
  ];

  const pickLogoQuote = () => {
    const idx = Math.floor(Math.random() * hoverQuotes.length);
    logo.title = hoverQuotes[idx];
  };

  pickLogoQuote();
  logo.addEventListener("mouseenter", pickLogoQuote);
}