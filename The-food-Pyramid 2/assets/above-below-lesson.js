"use strict";

const LESSON = {
  title: "Above and Below Adventure",
  subtitle: "Look carefully and choose where things are!",
  sourceNote: "Adapted from project.txt (Above and Below lesson content).",
  objectives: [
    "Understand positional words: above and below.",
    "Describe where objects are in relation to each other.",
    "Talk about the placement of things, people, and shapes."
  ],
  warmupPrompts: [
    "Stretch your arms ABOVE your head!",
    "Touch something BELOW your waist!",
    "Point to something ABOVE your nose!"
  ],
  quizQuestions: [
    {
      prompt: "What is below the dice?",
      options: ["Beach ball", "Teddy bear"],
      answerIndex: 0
    },
    {
      prompt: "What is above the ball?",
      options: ["Cake", "Oil drum"],
      answerIndex: 0
    },
    {
      prompt: "What is above everything?",
      options: ["Beach ball", "Teddy bear"],
      answerIndex: 1
    },
    {
      prompt: "What is below the dice to the left?",
      options: ["Beach ball", "Oil drum"],
      answerIndex: 0
    },
    {
      prompt: "What is above the ball to the right?",
      options: ["Cake", "Dice"],
      answerIndex: 1
    },
    {
      prompt: "What position is bottle?",
      options: ["above the table", "below the table"],
      answerIndex: 0
    },
    {
      prompt: "What position is cone?",
      options: ["above the table", "below the table"],
      answerIndex: 1
    },
    {
      prompt: "What is below the chest of drawers?",
      options: ["Coffee mug", "Football", "shoes"],
      answerIndex: 1
    },
    {
      prompt: "What is above the chest of drawers?",
      options: ["Pillow", "Dart board", "Speaker"],
      answerIndex: 1
    },
    {
      prompt: "What is below the chest of desk?",
      options: ["Pillow", "Box", "Speaker"],
      answerIndex: 2
    }
  ],
  sentencePractice: [
    "The clock is dash the painting on the wall.",
    "The cushion is dash the telescope.",
    "The red box is dash the shelf.",
    "The books are dash the bed."
  ]
};

const PRAISE_LINES = [
  "Awesome spotting!",
  "Great job, little explorer!",
  "Super thinking!",
  "You found it!",
  "Brilliant work!"
];

const ICONS = {
  "Beach ball": "🏖️",
  "Teddy bear": "🧸",
  Cake: "🎂",
  "Oil drum": "🛢️",
  Dice: "🎲",
  "above the table": "⬆️",
  "below the table": "⬇️",
  "Coffee mug": "☕",
  Football: "⚽",
  shoes: "👟",
  Pillow: "🛏️",
  "Dart board": "🎯",
  Speaker: "🔊",
  Box: "📦"
};

const state = {
  stage: "intro",
  warmupIndex: 0,
  questionIndex: 0,
  answered: false,
  selectedChoice: -1,
  feedbackText: "",
  feedbackType: "good",
  score: 0,
  stars: 0,
  practiceIndex: 0,
  practiceChoices: Array(LESSON.sentencePractice.length).fill(""),
  streak: 0
};

const root = document.getElementById("root");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function resetState() {
  state.stage = "intro";
  state.warmupIndex = 0;
  state.questionIndex = 0;
  state.answered = false;
  state.selectedChoice = -1;
  state.feedbackText = "";
  state.feedbackType = "good";
  state.score = 0;
  state.stars = 0;
  state.practiceIndex = 0;
  state.practiceChoices = Array(LESSON.sentencePractice.length).fill("");
  state.streak = 0;
}

function getResultTitle() {
  const ratio = state.score / LESSON.quizQuestions.length;
  if (ratio === 1) return "Perfect Explorer!";
  if (ratio >= 0.8) return "Star Finder!";
  if (ratio >= 0.6) return "Growing Explorer!";
  return "Great Practice!";
}

function renderTopbar() {
  const stageMap = {
    intro: "Welcome",
    objectives: "Goals",
    warmup: "Move Time",
    quiz: "Quiz Game",
    practice: "Word Practice",
    result: "Celebration"
  };
  const stageLabel = stageMap[state.stage] || "Lesson";
  return `
    <header class="lesson-topbar">
      <div class="lesson-brand">
        <div class="brand-badge">⬆️⬇️</div>
        <div>
          <h1>Above &amp; Below</h1>
          <p>${escapeHtml(stageLabel)}</p>
        </div>
      </div>
      <div class="topbar-right">
        <div class="pill">⭐ Stars: ${state.stars}</div>
        <div class="pill gold">🏅 Score: ${state.score}/${LESSON.quizQuestions.length}</div>
      </div>
    </header>
  `;
}

function renderIntro() {
  return `
    <article class="card">
      <div class="hero-emoji">🚀</div>
      <h2 class="title">${escapeHtml(LESSON.title)}</h2>
      <p class="subtitle">${escapeHtml(LESSON.subtitle)}</p>
      <p class="source-note">${escapeHtml(LESSON.sourceNote)}</p>
      <div class="button-row">
        <button class="primary-btn" id="start-adventure">Start Adventure</button>
      </div>
    </article>
  `;
}

function renderObjectives() {
  const items = LESSON.objectives
    .map((line) => `<li><span>✅</span><span>${escapeHtml(line)}</span></li>`)
    .join("");

  return `
    <article class="card">
      <div class="hero-emoji">🧭</div>
      <h2 class="title">What we will learn</h2>
      <p class="subtitle">Let us practice our position words together.</p>
      <ul class="objective-list">${items}</ul>
      <div class="button-row">
        <button class="primary-btn" id="to-warmup">Let us move!</button>
      </div>
    </article>
  `;
}

function renderWarmup() {
  const total = LESSON.warmupPrompts.length;
  const current = state.warmupIndex + 1;
  const progress = (current / total) * 100;
  const prompt = LESSON.warmupPrompts[state.warmupIndex];
  const buttonLabel = current === total ? "Start the question game" : "I did it!";

  return `
    <article class="card">
      <div class="hero-emoji">🤸</div>
      <h2 class="title">Move and say!</h2>
      <p class="subtitle">${escapeHtml(prompt)}</p>
      <div class="progress-wrap">
        <div class="progress-meta">
          <span>Warm-up ${current} of ${total}</span>
          <span>${Math.round(progress)}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${progress}%"></div>
        </div>
      </div>
      <div class="button-row">
        <button class="primary-btn" id="warmup-next">${escapeHtml(buttonLabel)}</button>
      </div>
    </article>
  `;
}

function renderQuiz() {
  const q = LESSON.quizQuestions[state.questionIndex];
  const total = LESSON.quizQuestions.length;
  const current = state.questionIndex + 1;
  const progress = (current / total) * 100;

  const options = q.options
    .map((option, idx) => {
      const isCorrect = state.answered && idx === q.answerIndex;
      const isWrong = state.answered && idx === state.selectedChoice && idx !== q.answerIndex;
      const disabledClass = state.answered ? "disabled" : "";
      const stateClass = isCorrect ? "correct" : isWrong ? "wrong" : "";
      const icon = ICONS[option] || "✨";
      return `
        <button
          class="choice-btn ${disabledClass} ${stateClass}"
          data-choice-index="${idx}"
          ${state.answered ? "disabled" : ""}
        >
          <span class="choice-inner">
            <span class="choice-icon">${icon}</span>
            <span>${escapeHtml(option)}</span>
          </span>
        </button>
      `;
    })
    .join("");

  let feedbackBlock = "";
  if (state.answered) {
    feedbackBlock = `
      <div class="feedback ${state.feedbackType === "good" ? "good" : "try"}">
        ${escapeHtml(state.feedbackText)}
      </div>
      <div class="button-row">
        <button class="primary-btn" id="quiz-next">
          ${current === total ? "Try sentence cards" : "Next question"}
        </button>
      </div>
    `;
  }

  return `
    <article class="card">
      <div class="question-chip">Question ${current} of ${total}</div>
      <h2 class="question-text">${escapeHtml(q.prompt)}</h2>
      <div class="choice-grid">${options}</div>
      <div class="progress-wrap">
        <div class="progress-meta">
          <span>Quiz progress</span>
          <span>${Math.round(progress)}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${progress}%"></div>
        </div>
      </div>
      ${feedbackBlock}
    </article>
  `;
}

function formatSentenceWithBlank(sentence, word) {
  const safeWord = word ? escapeHtml(word) : "_____";
  const html = escapeHtml(sentence).replace("dash", `<span class="blank">${safeWord}</span>`);
  return html;
}

function renderPractice() {
  const total = LESSON.sentencePractice.length;
  const current = state.practiceIndex + 1;
  const selectedWord = state.practiceChoices[state.practiceIndex];
  const sentence = LESSON.sentencePractice[state.practiceIndex];
  const progress = (current / total) * 100;
  const selectionNote = selectedWord
    ? `Nice language practice! You said: ${selectedWord}.`
    : "Pick a word and read the sentence out loud.";

  return `
    <article class="card">
      <div class="hero-emoji">🗣️</div>
      <h2 class="title">Complete the sentence</h2>
      <p class="subtitle">Choose a word from the card.</p>
      <p class="sentence-display">${formatSentenceWithBlank(sentence, selectedWord)}</p>
      <div class="word-row">
        <button class="word-btn ${selectedWord === "above" ? "selected" : ""}" data-word="above">
          above
        </button>
        <button class="word-btn ${selectedWord === "below" ? "selected" : ""}" data-word="below">
          below
        </button>
      </div>
      <p class="mini-note">${escapeHtml(selectionNote)}</p>
      <div class="progress-wrap">
        <div class="progress-meta">
          <span>Sentence card ${current} of ${total}</span>
          <span>${Math.round(progress)}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${progress}%"></div>
        </div>
      </div>
      <div class="button-row">
        <button class="primary-btn" id="practice-next" ${selectedWord ? "" : "disabled"}>
          ${current === total ? "See my celebration" : "Next sentence"}
        </button>
      </div>
    </article>
  `;
}

function renderResult() {
  const total = LESSON.quizQuestions.length;
  const percent = Math.round((state.score / total) * 100);
  const title = getResultTitle();
  const practiced = state.practiceChoices.filter(Boolean).length;

  return `
    <article class="card">
      <div class="hero-emoji">🎉</div>
      <h2 class="title">${escapeHtml(title)}</h2>
      <p class="subtitle">You finished your Above and Below lesson.</p>

      <div class="summary-grid">
        <section class="summary-box">
          <h3>Quiz score</h3>
          <p>${state.score} / ${total} correct (${percent}%)</p>
        </section>
        <section class="summary-box">
          <h3>Sentence cards</h3>
          <p>${practiced} cards practiced</p>
        </section>
        <section class="summary-box">
          <h3>Stars earned</h3>
          <p>${state.stars} shiny stars</p>
        </section>
      </div>

      <p class="mini-note">Words to remember: above means up, below means down.</p>
      <div class="button-row">
        <button class="primary-btn" id="play-again">Play again</button>
      </div>
    </article>
  `;
}

function renderStage() {
  if (state.stage === "intro") return renderIntro();
  if (state.stage === "objectives") return renderObjectives();
  if (state.stage === "warmup") return renderWarmup();
  if (state.stage === "quiz") return renderQuiz();
  if (state.stage === "practice") return renderPractice();
  return renderResult();
}

function render() {
  if (!root) return;
  root.innerHTML = `
    <main class="lesson-shell">
      ${renderTopbar()}
      <section class="screen">${renderStage()}</section>
      <div class="sparkles" id="sparkles"></div>
    </main>
  `;
  bindEvents();
}

function sparkleBurst(count = 16) {
  const sparkles = document.getElementById("sparkles");
  if (!sparkles) return;

  const colors = ["#ffcf4d", "#8e7dff", "#ff7bc5", "#40d4b4", "#7ac0ff"];

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    const x = `${Math.round((Math.random() - 0.5) * 320)}px`;
    const y = `${Math.round((Math.random() - 0.65) * 260)}px`;
    const r = `${Math.round((Math.random() - 0.5) * 540)}deg`;
    const left = `${30 + Math.random() * 40}%`;
    const top = `${45 + Math.random() * 18}%`;
    piece.className = "sparkle";
    piece.style.setProperty("--x", x);
    piece.style.setProperty("--y", y);
    piece.style.setProperty("--r", r);
    piece.style.left = left;
    piece.style.top = top;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    sparkles.appendChild(piece);
    window.setTimeout(() => {
      piece.remove();
    }, 930);
  }
}

function handleChoice(index) {
  if (state.answered) return;
  const question = LESSON.quizQuestions[state.questionIndex];
  state.answered = true;
  state.selectedChoice = index;

  if (index === question.answerIndex) {
    state.score += 1;
    state.stars += 2;
    state.streak += 1;
    state.feedbackType = "good";
    state.feedbackText = PRAISE_LINES[(state.questionIndex + state.streak) % PRAISE_LINES.length];
    render();
    sparkleBurst(18);
    return;
  }

  state.streak = 0;
  state.feedbackType = "try";
  state.feedbackText = `Nice try! The answer is ${question.options[question.answerIndex]}.`;
  render();
}

function bindEvents() {
  const startButton = document.getElementById("start-adventure");
  if (startButton) {
    startButton.addEventListener("click", () => {
      state.stage = "objectives";
      render();
    });
  }

  const warmupButton = document.getElementById("to-warmup");
  if (warmupButton) {
    warmupButton.addEventListener("click", () => {
      state.stage = "warmup";
      render();
    });
  }

  const warmupNext = document.getElementById("warmup-next");
  if (warmupNext) {
    warmupNext.addEventListener("click", () => {
      state.stars += 1;
      if (state.warmupIndex < LESSON.warmupPrompts.length - 1) {
        state.warmupIndex += 1;
        render();
        sparkleBurst(12);
        return;
      }
      state.stage = "quiz";
      render();
      sparkleBurst(16);
    });
  }

  document.querySelectorAll("[data-choice-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.getAttribute("data-choice-index"));
      handleChoice(index);
    });
  });

  const quizNext = document.getElementById("quiz-next");
  if (quizNext) {
    quizNext.addEventListener("click", () => {
      if (!state.answered) return;
      if (state.questionIndex < LESSON.quizQuestions.length - 1) {
        state.questionIndex += 1;
        state.answered = false;
        state.selectedChoice = -1;
        state.feedbackText = "";
        render();
        return;
      }
      state.stage = "practice";
      state.answered = false;
      state.selectedChoice = -1;
      state.feedbackText = "";
      render();
      sparkleBurst(22);
    });
  }

  document.querySelectorAll("[data-word]").forEach((button) => {
    button.addEventListener("click", () => {
      const word = button.getAttribute("data-word");
      const existing = state.practiceChoices[state.practiceIndex];
      if (!existing) {
        state.stars += 1;
      }
      state.practiceChoices[state.practiceIndex] = word || "";
      render();
      sparkleBurst(10);
    });
  });

  const practiceNext = document.getElementById("practice-next");
  if (practiceNext) {
    practiceNext.addEventListener("click", () => {
      const chosen = state.practiceChoices[state.practiceIndex];
      if (!chosen) return;
      if (state.practiceIndex < LESSON.sentencePractice.length - 1) {
        state.practiceIndex += 1;
        render();
        return;
      }
      state.stage = "result";
      render();
      sparkleBurst(28);
    });
  }

  const playAgain = document.getElementById("play-again");
  if (playAgain) {
    playAgain.addEventListener("click", () => {
      resetState();
      render();
    });
  }
}

render();
