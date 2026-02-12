// --------------------
// Grammar Rules
// --------------------
const grammarRules = [
  { wrong: "teh", correct: "the" },
  { wrong: "recieve", correct: "receive" },
  { wrong: "your welcome", correct: "you're welcome" },
  { wrong: "dont", correct: "don't" },
  { wrong: "cant", correct: "can't" },
  { wrong: "wont", correct: "won't" },
  { wrong: "im", correct: "I'm" },
  { wrong: "i am", correct: "I am" }
];

function checkGrammar(text) {
  let mistakes = [];

  grammarRules.forEach(rule => {
    const regex = new RegExp(`\\b${rule.wrong}\\b`, "gi");
    if (regex.test(text)) {
      mistakes.push(`"${rule.wrong}" → "${rule.correct}"`);
    }
  });

  return mistakes;
}

function attachGrammarChecker(element) {
  element.addEventListener("input", () => {
    const text = element.value;
    const mistakes = checkGrammar(text);

    if (mistakes.length > 0) {
      element.classList.add("grammar-error");
      element.title = "Grammar Suggestions:\n" + mistakes.join("\n");
    } else {
      element.classList.remove("grammar-error");
      element.title = "";
    }
  });
}

function scanInputs() {
  const inputs = document.querySelectorAll(
    "textarea, input[type='text'], input[type='search']"
  );

  inputs.forEach(input => {
    if (!input.dataset.grammarChecked) {
      attachGrammarChecker(input);
      input.dataset.grammarChecked = "true";
    }
  });
}

// Initial scan + dynamic scan
scanInputs();
setInterval(scanInputs, 2000);
