const courses = {
  spanish: {
    name: "Spanish",
    lessons: [
      {
        id: "basics",
        title: "Friendly Basics",
        description: "Greetings, gratitude, and useful everyday phrases.",
        words: [
          { native: "hello", target: "hola", hint: "A friendly greeting" },
          { native: "thank you", target: "gracias", hint: "Use after receiving help" },
          { native: "please", target: "por favor", hint: "A polite request" },
          { native: "goodbye", target: "adios", hint: "A farewell" }
        ]
      },
      {
        id: "food",
        title: "Cafe Order",
        description: "Words for ordering and talking about food.",
        words: [
          { native: "water", target: "agua", hint: "A drink" },
          { native: "coffee", target: "cafe", hint: "A morning order" },
          { native: "bread", target: "pan", hint: "Served with meals" },
          { native: "bill", target: "cuenta", hint: "Ask for this at the end" }
        ]
      },
      {
        id: "travel",
        title: "Travel Moves",
        description: "Navigate streets, hotels, and transit.",
        words: [
          { native: "station", target: "estacion", hint: "Transit stop" },
          { native: "ticket", target: "boleto", hint: "Needed for the train" },
          { native: "street", target: "calle", hint: "A road in town" },
          { native: "hotel", target: "hotel", hint: "A place to stay" }
        ]
      }
    ],
    grammar: [
      { title: "Noun Gender", body: "Most nouns are masculine or feminine, and articles usually agree with them.", examples: ["el cafe", "la cuenta", "un boleto"] },
      { title: "Polite Requests", body: "Put por favor after a request, or use quisiera for a softer order.", examples: ["Agua, por favor", "Quisiera cafe"] },
      { title: "Simple Verbs", body: "Present tense endings change with the subject, but set phrases are useful early.", examples: ["yo quiero", "tu quieres", "necesito ayuda"] }
    ]
  },
  french: {
    name: "French",
    lessons: [
      {
        id: "basics",
        title: "Polite Starters",
        description: "Greetings and common courtesy.",
        words: [
          { native: "hello", target: "bonjour", hint: "Daytime greeting" },
          { native: "thank you", target: "merci", hint: "Use after receiving help" },
          { native: "please", target: "s'il vous plait", hint: "Formal polite request" },
          { native: "goodbye", target: "au revoir", hint: "A farewell" }
        ]
      },
      {
        id: "food",
        title: "Bistro Words",
        description: "Food and drink vocabulary.",
        words: [
          { native: "water", target: "eau", hint: "A drink" },
          { native: "coffee", target: "cafe", hint: "A morning order" },
          { native: "bread", target: "pain", hint: "Served with meals" },
          { native: "bill", target: "addition", hint: "Ask for this at the end" }
        ]
      },
      {
        id: "travel",
        title: "City Travel",
        description: "Useful words for moving around.",
        words: [
          { native: "station", target: "gare", hint: "Train location" },
          { native: "ticket", target: "billet", hint: "Needed for transit" },
          { native: "street", target: "rue", hint: "A road in town" },
          { native: "hotel", target: "hotel", hint: "A place to stay" }
        ]
      }
    ],
    grammar: [
      { title: "Articles", body: "French nouns use articles like le, la, and les, which agree with noun gender and number.", examples: ["le cafe", "la rue", "les billets"] },
      { title: "Formal Speech", body: "Vous is the safer polite form with strangers, while tu is informal.", examples: ["s'il vous plait", "comment allez-vous", "merci beaucoup"] },
      { title: "Adjective Placement", body: "Many adjectives come after nouns, though common short adjectives often come before.", examples: ["un cafe chaud", "une grande gare", "un bon billet"] }
    ]
  },
  japanese: {
    name: "Japanese",
    lessons: [
      {
        id: "basics",
        title: "First Phrases",
        description: "Friendly phrases for everyday starts.",
        words: [
          { native: "hello", target: "konnichiwa", hint: "Daytime greeting" },
          { native: "thank you", target: "arigato", hint: "Use after receiving help" },
          { native: "please", target: "onegaishimasu", hint: "Polite request" },
          { native: "goodbye", target: "sayonara", hint: "A farewell" }
        ]
      },
      {
        id: "food",
        title: "Counter Order",
        description: "Helpful food and drink words.",
        words: [
          { native: "water", target: "mizu", hint: "A drink" },
          { native: "tea", target: "ocha", hint: "Common drink" },
          { native: "rice", target: "gohan", hint: "Meal staple" },
          { native: "bill", target: "okaikei", hint: "Ask at the end" }
        ]
      },
      {
        id: "travel",
        title: "Transit Basics",
        description: "Navigate a trip through town.",
        words: [
          { native: "station", target: "eki", hint: "Transit stop" },
          { native: "ticket", target: "kippu", hint: "Needed for the train" },
          { native: "street", target: "dori", hint: "A road or avenue" },
          { native: "hotel", target: "hoteru", hint: "A place to stay" }
        ]
      }
    ],
    grammar: [
      { title: "Particles", body: "Particles mark the role of words in a sentence, so word order is more flexible.", examples: ["wa marks topic", "o marks object", "ni marks direction"] },
      { title: "Politeness", body: "Polite endings like desu and masu are helpful for daily conversation.", examples: ["mizu desu", "onegaishimasu", "arigato gozaimasu"] },
      { title: "No Plurals", body: "Nouns usually do not change form for plural meaning; context carries the number.", examples: ["eki", "kippu", "hoteru"] }
    ]
  }
};

const storageKey = "lingualane-progress-v1";
const today = new Date().toISOString().slice(0, 10);

let state = loadState();
let currentLanguage = state.currentLanguage || "spanish";
let selectedLessonId = courses[currentLanguage].lessons[0].id;
let cardIndex = 0;
let quizItem = null;
let quizAnswered = false;

const el = (id) => document.getElementById(id);

function loadState() {
  const fallback = {
    currentLanguage: "spanish",
    learned: {},
    completedLessons: {},
    quiz: {},
    streak: { count: 0, lastPracticeDate: null },
    customWords: {}
  };

  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(storageKey)) };
  } catch {
    return fallback;
  }
}

function saveState() {
  state.currentLanguage = currentLanguage;
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function course() {
  return courses[currentLanguage];
}

function courseWords() {
  const lessonWords = course().lessons.flatMap((lesson) =>
    lesson.words.map((word) => ({ ...word, lessonId: lesson.id, custom: false }))
  );
  return [...lessonWords, ...customWords()];
}

function customWords() {
  return (state.customWords[currentLanguage] || []).map((word, index) => ({
    ...word,
    lessonId: "custom",
    custom: true,
    customIndex: index
  }));
}

function wordKey(word) {
  return `${currentLanguage}:${word.lessonId}:${word.native}:${word.target}`;
}

function languageBucket(collection) {
  collection[currentLanguage] ||= {};
  return collection[currentLanguage];
}

function markPractice() {
  const streak = state.streak || { count: 0, lastPracticeDate: null };
  if (streak.lastPracticeDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);
  streak.count = streak.lastPracticeDate === yesterdayKey ? streak.count + 1 : 1;
  streak.lastPracticeDate = today;
  state.streak = streak;
}

function setView(viewName) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelectorAll(".nav-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === viewName));
  el(`${viewName}View`).classList.add("active");
  el("viewTitle").textContent = viewName[0].toUpperCase() + viewName.slice(1);
}

function renderDashboard() {
  const words = courseWords();
  const learnedCount = words.filter((word) => languageBucket(state.learned)[wordKey(word)]).length;
  const quizStats = languageBucket(state.quiz);
  const answered = quizStats.answered || 0;
  const correct = quizStats.correct || 0;
  const accuracy = answered ? Math.round((correct / answered) * 100) : 0;

  el("todayLabel").textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "short", day: "numeric" }).format(new Date());
  el("dailyGreeting").textContent = `Practice ${course().name} today`;
  el("wordsLearnedStat").textContent = learnedCount;
  el("courseWordCount").textContent = `${words.length} in this course`;
  el("accuracyStat").textContent = `${accuracy}%`;
  el("quizCountStat").textContent = `${answered} questions answered`;
  el("streakStat").textContent = state.streak?.count || 0;

  const nextLesson = course().lessons.find((lesson) => !languageBucket(state.completedLessons)[lesson.id]) || course().lessons[0];
  el("suggestedLessonTitle").textContent = nextLesson.title;
  el("openSuggestedBtn").dataset.lessonId = nextLesson.id;
  el("suggestedLessonWords").innerHTML = nextLesson.words
    .map((word) => `<div class="word-chip"><span>${word.native}</span><strong>${word.target}</strong></div>`)
    .join("");
}

function renderLessons() {
  const completed = languageBucket(state.completedLessons);
  el("lessonList").innerHTML = course().lessons
    .map((lesson) => {
      const active = lesson.id === selectedLessonId ? " active" : "";
      const done = completed[lesson.id] ? "Complete" : `${lesson.words.length} words`;
      return `<button class="lesson-button${active}" type="button" data-lesson-id="${lesson.id}">
        <strong>${lesson.title}</strong>
        <span>${lesson.description}</span>
        <span class="pill">${done}</span>
      </button>`;
    })
    .join("");

  const lesson = course().lessons.find((item) => item.id === selectedLessonId) || course().lessons[0];
  selectedLessonId = lesson.id;
  el("lessonDetailTitle").textContent = lesson.title;
  el("markLessonBtn").textContent = completed[lesson.id] ? "Completed" : "Mark Complete";
  el("lessonWordTable").innerHTML = lesson.words
    .map((word) => {
      const learned = languageBucket(state.learned)[wordKey({ ...word, lessonId: lesson.id })];
      return `<div class="word-row">
        <span>${word.native}</span>
        <strong>${word.target}</strong>
        <button class="ghost-button learn-word-btn" type="button" data-word-key="${wordKey({ ...word, lessonId: lesson.id })}">
          ${learned ? "Learned" : "Learn"}
        </button>
      </div>`;
    })
    .join("");
}

function renderFlashcard() {
  const words = courseWords();
  const knownCount = words.filter((word) => languageBucket(state.learned)[wordKey(word)]).length;
  const word = words[cardIndex % Math.max(words.length, 1)];
  const percent = words.length ? Math.round((knownCount / words.length) * 100) : 0;

  el("deckStatus").textContent = `${knownCount} of ${words.length} cards learned`;
  el("deckMeter").style.width = `${percent}%`;

  if (!word) {
    el("cardPrompt").textContent = "No cards yet";
    el("cardAnswer").textContent = "Add vocabulary";
    el("cardHint").textContent = "Use the dashboard form";
    el("cardContext").textContent = "";
    return;
  }

  el("flashcard").classList.remove("flipped");
  el("cardPrompt").textContent = word.native;
  el("cardAnswer").textContent = word.target;
  el("cardHint").textContent = word.hint || "Tap to reveal";
  el("cardContext").textContent = word.custom ? "Custom vocabulary" : course().lessons.find((lesson) => lesson.id === word.lessonId)?.title || "";
}

function buildQuizQuestion() {
  const words = courseWords();
  if (!words.length) {
    quizItem = null;
    return;
  }

  const answer = words[Math.floor(Math.random() * words.length)];
  const distractors = words
    .filter((word) => word.target !== answer.target)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [...distractors, answer].sort(() => Math.random() - 0.5);
  quizItem = { answer, options };
  quizAnswered = false;
}

function renderQuiz() {
  if (!quizItem) buildQuizQuestion();
  const stats = languageBucket(state.quiz);
  el("quizScorePill").textContent = `${stats.correct || 0} / ${stats.answered || 0}`;

  if (!quizItem) {
    el("quizQuestion").textContent = "Add vocabulary to start a quiz";
    el("quizOptions").innerHTML = "";
    return;
  }

  el("quizQuestion").textContent = `What is "${quizItem.answer.native}" in ${course().name}?`;
  el("quizFeedback").textContent = "";
  el("quizOptions").innerHTML = quizItem.options
    .map((word) => `<button class="quiz-option" type="button" data-answer="${word.target}">${word.target}</button>`)
    .join("");
}

function renderGrammar() {
  el("grammarGrid").innerHTML = course().grammar
    .map((item) => `<article class="grammar-card">
      <h3>${item.title}</h3>
      <p>${item.body}</p>
      <ul>${item.examples.map((example) => `<li>${example}</li>`).join("")}</ul>
    </article>`)
    .join("");
}

function renderProgress() {
  const words = courseWords();
  const learnedCount = words.filter((word) => languageBucket(state.learned)[wordKey(word)]).length;
  const completedLessons = Object.values(languageBucket(state.completedLessons)).filter(Boolean).length;
  const quizStats = languageBucket(state.quiz);
  const vocabPercent = words.length ? Math.round((learnedCount / words.length) * 100) : 0;
  const lessonPercent = Math.round((completedLessons / course().lessons.length) * 100);
  const quizPercent = quizStats.answered ? Math.round(((quizStats.correct || 0) / quizStats.answered) * 100) : 0;

  el("progressHeadline").textContent = `${course().name}: ${vocabPercent}% vocabulary learned`;
  el("vocabProgressBar").style.width = `${vocabPercent}%`;
  el("lessonProgressBar").style.width = `${lessonPercent}%`;
  el("quizProgressBar").style.width = `${quizPercent}%`;
  el("vocabProgressText").textContent = `${vocabPercent}%`;
  el("lessonProgressText").textContent = `${lessonPercent}%`;
  el("quizProgressText").textContent = `${quizPercent}%`;
}

function renderAll() {
  renderDashboard();
  renderLessons();
  renderFlashcard();
  renderQuiz();
  renderGrammar();
  renderProgress();
}

document.querySelectorAll(".nav-tab").forEach((tab) => {
  tab.addEventListener("click", () => setView(tab.dataset.view));
});

el("languageSelect").addEventListener("change", (event) => {
  currentLanguage = event.target.value;
  selectedLessonId = course().lessons[0].id;
  cardIndex = 0;
  quizItem = null;
  saveState();
  renderAll();
});

el("startPracticeBtn").addEventListener("click", () => {
  setView("flashcards");
  renderFlashcard();
});

el("openSuggestedBtn").addEventListener("click", (event) => {
  selectedLessonId = event.currentTarget.dataset.lessonId;
  setView("lessons");
  renderLessons();
});

el("lessonList").addEventListener("click", (event) => {
  const button = event.target.closest(".lesson-button");
  if (!button) return;
  selectedLessonId = button.dataset.lessonId;
  renderLessons();
});

el("lessonWordTable").addEventListener("click", (event) => {
  const button = event.target.closest(".learn-word-btn");
  if (!button) return;
  languageBucket(state.learned)[button.dataset.wordKey] = true;
  markPractice();
  saveState();
  renderAll();
});

el("markLessonBtn").addEventListener("click", () => {
  languageBucket(state.completedLessons)[selectedLessonId] = true;
  const lesson = course().lessons.find((item) => item.id === selectedLessonId);
  lesson.words.forEach((word) => {
    languageBucket(state.learned)[wordKey({ ...word, lessonId: lesson.id })] = true;
  });
  markPractice();
  saveState();
  renderAll();
});

el("flashcard").addEventListener("click", () => el("flashcard").classList.toggle("flipped"));
el("flashcard").addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    el("flashcard").classList.toggle("flipped");
  }
});

el("nextCardBtn").addEventListener("click", () => {
  cardIndex += 1;
  renderFlashcard();
});

el("againBtn").addEventListener("click", () => {
  cardIndex += 1;
  renderFlashcard();
});

el("knowBtn").addEventListener("click", () => {
  const word = courseWords()[cardIndex % courseWords().length];
  if (!word) return;
  languageBucket(state.learned)[wordKey(word)] = true;
  cardIndex += 1;
  markPractice();
  saveState();
  renderAll();
});

el("quizOptions").addEventListener("click", (event) => {
  const button = event.target.closest(".quiz-option");
  if (!button || quizAnswered || !quizItem) return;

  quizAnswered = true;
  const correct = button.dataset.answer === quizItem.answer.target;
  const stats = languageBucket(state.quiz);
  stats.answered = (stats.answered || 0) + 1;
  stats.correct = (stats.correct || 0) + (correct ? 1 : 0);

  document.querySelectorAll(".quiz-option").forEach((option) => {
    option.disabled = true;
    if (option.dataset.answer === quizItem.answer.target) option.classList.add("correct");
  });
  if (!correct) button.classList.add("wrong");

  if (correct) {
    languageBucket(state.learned)[wordKey(quizItem.answer)] = true;
  }

  el("quizFeedback").textContent = correct
    ? "Correct. Nicely done."
    : `Not quite. The answer is ${quizItem.answer.target}.`;
  markPractice();
  saveState();
  renderDashboard();
  renderProgress();
});

el("nextQuizBtn").addEventListener("click", () => {
  buildQuizQuestion();
  renderQuiz();
});

el("wordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.customWords[currentLanguage] ||= [];
  state.customWords[currentLanguage].push({
    native: el("nativeWordInput").value.trim(),
    target: el("targetWordInput").value.trim(),
    hint: el("hintInput").value.trim() || "Custom word"
  });
  event.currentTarget.reset();
  saveState();
  renderAll();
});

el("exportBtn").addEventListener("click", () => {
  el("exportOutput").value = JSON.stringify(state, null, 2);
});

el("clearBtn").addEventListener("click", () => {
  const confirmed = window.confirm("Clear all local LinguaLane progress?");
  if (!confirmed) return;
  localStorage.removeItem(storageKey);
  state = loadState();
  currentLanguage = state.currentLanguage;
  selectedLessonId = course().lessons[0].id;
  cardIndex = 0;
  quizItem = null;
  el("languageSelect").value = currentLanguage;
  renderAll();
});

el("resetDailyBtn").addEventListener("click", () => {
  state.streak = { count: 0, lastPracticeDate: null };
  saveState();
  renderAll();
});

el("languageSelect").value = currentLanguage;
renderAll();
