const quotes = {
  easy: [
    "The sun is shining bright.",
    "I love to code every day.",
    "Water is clear and fresh.",
    "Birds sing in the morning.",
    "Cats sleep most of the day.",
    "Flowers bloom in the spring.",
    "Books are a source of knowledge.",
    "Ice melts in the summer heat.",
    "Dogs are loyal and friendly animals.",
    "Rainbows appear after the rain stops.",
    "A smile can make someone's day better.",
    "Time waits for no one in this world.",
    "Fresh fruits are healthy for our body.",
    "Morning walks keep the mind fresh.",
    "The stars twinkle brightly at night."
  ],

  medium: [
    `Typing games improve your speed and accuracy. 
    They help in building focus and reducing errors. 
    Regular practice can make you a confident typist.`,

    `Learning JavaScript can be fun and exciting. 
    It allows you to bring interactivity to websites. 
    Start with small projects and grow your skills.`,

    `HTML and CSS create the structure and style of web pages. 
    They are the backbone of web development. 
    Master them to build beautiful websites.`,

    `Reading books opens new worlds of imagination. 
    It improves vocabulary and communication skills. 
    Knowledge gained stays with you for life.`,

    `The internet has changed the way we live. 
    Information is available with just a click. 
    Use it wisely for learning and growth.`,

    `Physical exercise keeps the body healthy and active. 
    It boosts mood and reduces stress levels. 
    Even short walks can make a difference.`,

    `Working in teams builds collaboration skills. 
    Sharing ideas leads to innovative solutions. 
    Respect for others is the key to teamwork.`,

    `The ocean covers most of our planet Earth. 
    It is home to countless marine creatures. 
    Protecting it is our shared responsibility.`,

    `Cloud computing has transformed modern technology. 
    It allows easy access to data from anywhere. 
    Security remains a top priority in this field.`,

    `Time management is crucial for success in life. 
    Planning tasks helps in reducing stress. 
    Discipline ensures you meet your goals.`
  ],

  hard: [
    `Success comes to those who work hard and never give up. 
    Facing challenges with determination builds strength. 
    Perseverance will lead you to your goals.`,

    `Technology evolves rapidly, and adaptation is key. 
    Artificial intelligence is shaping industries worldwide. 
    Staying updated is essential in this fast-paced era.`,

    `Effective communication bridges gaps and builds trust. 
    Listening actively is as important as speaking clearly. 
    Relationships thrive on understanding and respect.`,

    `Scientific research drives innovation in every field. 
    It requires patience, observation, and critical thinking. 
    Every small discovery adds value to humanity.`,

    `Sustainable living is vital for our planet's future. 
    Reducing waste and saving energy helps the environment. 
    Our actions today shape tomorrow's world.`,

    `Programming challenges can boost logical thinking skills. 
    Solving them sharpens problem-solving abilities. 
    They prepare you for complex real-world tasks.`,

    `A growth mindset fosters continuous improvement. 
    Embracing feedback helps in self-development. 
    Learning never truly comes to an end.`,

    `In a global economy, cultural understanding matters. 
    Respect for diversity builds stronger connections. 
    Unity in diversity is a source of strength.`,

    `The human brain is the most complex organ. 
    It controls thought, memory, and emotions. 
    Caring for mental health is equally important.`,

    `Great leaders inspire others to achieve their best. 
    They lead by example and encourage teamwork. 
    Vision and empathy guide their decisions.`
  ]
};

let timer;
let startTime;
let currentQuote = "";

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const levelSelect = document.getElementById("level");

function loadQuote() {
  const level = levelSelect.value;
  const levelQuotes = quotes[level];
  currentQuote = levelQuotes[Math.floor(Math.random() * levelQuotes.length)];
  quoteEl.textContent = currentQuote;
}

function startTest() {
  inputEl.value = "";
  inputEl.disabled = false;
  loadQuote();
  inputEl.focus();
  startTime = new Date();
  clearInterval(timer);
  timer = setInterval(updateStats, 100);
}

function finishTest() {
  clearInterval(timer);
  updateStats();
  inputEl.disabled = true;
}

function updateStats() {
  const elapsedTime = (new Date() - startTime) / 1000 / 60;
  const typedText = inputEl.value.trim();
  const wordsTyped = typedText.length > 0 ? typedText.split(/\s+/).length : 0;
  const wpm = elapsedTime > 0 ? Math.round(wordsTyped / elapsedTime) : 0;
  const correctChars = typedText.split("").filter((char, i) => char === currentQuote[i]).length;
  const accuracy = currentQuote.length > 0 ? Math.round((correctChars / currentQuote.length) * 100) : 0;
  wpmEl.textContent = `WPM: ${wpm}`;
  accuracyEl.textContent = `Accuracy: ${accuracy}%`;
}

function restartTest() {
  inputEl.value = "";
  inputEl.disabled = true;
  quoteEl.textContent = "Loading sentence...";
  wpmEl.textContent = "WPM: 0";
  accuracyEl.textContent = "Accuracy: 0%";
  clearInterval(timer);
}

startBtn.addEventListener("click", startTest);
restartBtn.addEventListener("click", restartTest);

// Press Enter to finish the game
inputEl.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault(); // prevent newline
    finishTest();
  }
});
