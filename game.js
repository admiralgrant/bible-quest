/* Bible Quest — quiz + word scramble game. Plain JS, no dependencies. */
(function () {
  "use strict";

  // ---------- Question bank ----------
  const CATEGORIES = {
    ot: {
      label: "Old Testament Stories",
      questions: [
        ["Who built the ark to survive the great flood?", ["Noah", "Moses", "Abraham", "Jacob"], 0],
        ["How many days did God use to create the heavens and the earth before resting?", ["Five", "Six", "Seven", "Ten"], 1],
        ["What is the first book of the Bible?", ["Exodus", "Psalms", "Genesis", "Leviticus"], 2],
        ["Who led the Israelites out of slavery in Egypt?", ["Joshua", "Moses", "Aaron", "Caleb"], 1],
        ["How many commandments were on the tablets given at Mount Sinai?", ["Five", "Seven", "Ten", "Twelve"], 2],
        ["Who was thrown into the lions' den and came out unharmed?", ["Daniel", "Elijah", "Joseph", "Samuel"], 0],
        ["Who was swallowed by a great fish after running from God's call?", ["Job", "Jonah", "Joel", "Amos"], 1],
        ["Who defeated Goliath with a sling and a stone?", ["Saul", "David", "Samson", "Gideon"], 1],
        ["Whose walls fell after the Israelites marched around them for seven days?", ["Babylon", "Jericho", "Nineveh", "Gaza"], 1],
        ["Who was sold into slavery by his brothers and later became governor of Egypt?", ["Joseph", "Benjamin", "Reuben", "Judah"], 0],
        ["With whom did God make a covenant sealed by a rainbow?", ["Abraham", "Noah", "Moses", "Isaac"], 1],
        ["Who lost his strength when his hair was cut?", ["Gideon", "Samson", "Ehud", "Barak"], 1],
      ],
    },
    psalms: {
      label: "Psalms & Wisdom",
      questions: [
        ['Psalm 23 begins: "The Lord is my shepherd, I shall not…"', ["fear", "want", "fall", "wander"], 1],
        ["Who wrote the majority of the Psalms?", ["Solomon", "David", "Asaph", "Moses"], 1],
        ["What is the longest chapter in the Bible?", ["Psalm 23", "Psalm 91", "Psalm 119", "Isaiah 53"], 2],
        ['Psalm 91: "He who dwells in the shelter of the…"', ["Most High", "Holy One", "King of Kings", "Almighty God"], 0],
        ['Psalm 119: "Your word is a lamp to my feet and a light to my…"', ["path", "soul", "heart", "eyes"], 0],
        ["Who is traditionally credited with writing the book of Proverbs?", ["David", "Solomon", "Ezra", "Job"], 1],
        ['"The fear of the Lord is the beginning of…"', ["wisdom", "strength", "peace", "joy"], 0],
        ["Which book asks why the righteous suffer?", ["Ecclesiastes", "Job", "Lamentations", "Song of Songs"], 1],
        ['"Trust in the Lord with all your heart and lean not on your own…"', ["power", "wisdom", "understanding", "strength"], 2],
        ['Psalm 121: "I lift up my eyes to the hills. Where does my help come from?"', ["The temple", "The Lord", "My family", "My strength"], 1],
      ],
    },
    prophets: {
      label: "Prophets & Promises",
      questions: [
        ["Isaiah 65 speaks of God creating a new heavens and a new…", ["temple", "earth", "covenant", "city"], 1],
        ['Habakkuk: "The righteous shall live by…"', ["faith", "works", "the law", "sacrifice"], 0],
        ['"For unto us a child is born, unto us a son is given" comes from which book?', ["Jeremiah", "Isaiah", "Ezekiel", "Micah"], 1],
        ["Which prophet saw the Lord seated on a throne, high and lifted up?", ["Jeremiah", "Isaiah", "Daniel", "Hosea"], 1],
        ["Who was taken up to heaven in a chariot of fire?", ["Elijah", "Elisha", "Enoch", "Isaiah"], 0],
        ["Which prophet spent a night in the lions' den under King Darius?", ["Daniel", "Ezekiel", "Amos", "Zechariah"], 0],
        ["Who wrote the book of Lamentations, weeping over Jerusalem?", ["Isaiah", "Jeremiah", "Ezekiel", "Micah"], 1],
        ["Which prophet married Gomer as a picture of God's faithful love?", ["Joel", "Amos", "Hosea", "Jonah"], 2],
        ["God told this prophet he was called before he was formed in the womb:", ["Jeremiah", "Daniel", "Samuel", "Ezekiel"], 0],
        ["Which prophet promised a day when the lame would leap like a deer?", ["Isaiah", "Malachi", "Zephaniah", "Haggai"], 0],
      ],
    },
    jesus: {
      label: "The Life of Jesus",
      questions: [
        ["Where was Jesus born?", ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], 1],
        ["How many disciples did Jesus choose?", ["Ten", "Eleven", "Twelve", "Seventy"], 2],
        ["What was Jesus' first recorded miracle?", ["Walking on water", "Turning water into wine", "Healing a leper", "Feeding the 5,000"], 1],
        ["Who baptized Jesus in the Jordan River?", ["Peter", "John the Baptist", "Andrew", "Philip"], 1],
        ["Jesus fed 5,000 people with…", ["Seven loaves and two fish", "Five loaves and two fish", "Five loaves and five fish", "Manna from heaven"], 1],
        ["Who betrayed Jesus for thirty pieces of silver?", ["Peter", "Thomas", "Judas Iscariot", "Matthew"], 2],
        ["Who denied knowing Jesus three times before the rooster crowed?", ["John", "James", "Peter", "Andrew"], 2],
        ["On what day did Jesus rise from the dead?", ["The first day", "The second day", "The third day", "The seventh day"], 2],
        ['The shortest verse in the Bible is: "Jesus…"', ["prayed", "wept", "slept", "sang"], 1],
        ["What is the first Gospel in the New Testament?", ["Mark", "Matthew", "Luke", "John"], 1],
        ["Jesus grew up in which town?", ["Bethlehem", "Nazareth", "Jericho", "Bethany"], 1],
        ["Which apostle doubted the resurrection until he saw Jesus' hands?", ["Thomas", "Philip", "Bartholomew", "James"], 0],
      ],
    },
    nt: {
      label: "New Testament & Parables",
      questions: [
        ["In the parable of the Good Samaritan, who helped the wounded man?", ["A priest", "A Levite", "A Samaritan", "A merchant"], 2],
        ["In the parable of the lost sheep, the shepherd leaves ninety-nine to find…", ["two lost sheep", "one lost sheep", "a lost coin", "a lost son"], 1],
        ["The seed in Jesus' parable of the sower fell on how many kinds of ground?", ["Two", "Three", "Four", "Five"], 2],
        ["Which apostle wrote most of the letters in the New Testament?", ["Peter", "Paul", "John", "James"], 1],
        ["The book of Acts tells the story of…", ["The end times", "The early church", "The life of Jesus", "The exile"], 1],
        ["Where was Paul when he encountered Jesus on the road?", ["Jerusalem", "Damascus", "Antioch", "Rome"], 1],
        ["Which of these is a fruit of the Spirit?", ["Pride", "Patience", "Riches", "Fame"], 1],
        ["Who was the first Christian martyr, stoned while Saul looked on?", ["Peter", "Stephen", "Philip", "Barnabas"], 1],
        ["What is the last book of the Bible?", ["Jude", "Revelation", "Hebrews", "Malachi"], 1],
        ['Jesus said He is "the way, the truth and the…"', ["light", "life", "vine", "door"], 1],
      ],
    },
    general: {
      label: "General Bible Knowledge",
      questions: [
        ["How many books are in the Bible?", ["39", "66", "72", "100"], 1],
        ["How many books are in the Old Testament?", ["27", "39", "50", "66"], 1],
        ["Which woman became queen and saved her people from destruction?", ["Ruth", "Esther", "Deborah", "Miriam"], 1],
        ["Who was the first king of Israel?", ["David", "Solomon", "Saul", "Samuel"], 2],
        ["What did God provide for the Israelites to eat in the wilderness?", ["Manna", "Dates", "Figs", "Bread from Egypt"], 0],
        ["Which of these was one of the twelve sons of Jacob?", ["Caleb", "Judah", "Joshua", "Boaz"], 1],
        ["Who was the mother of Samuel?", ["Hannah", "Ruth", "Sarah", "Rachel"], 0],
        ["What gift did the wise men NOT bring to Jesus?", ["Gold", "Frankincense", "Myrrh", "Silver"], 3],
        ["Who interpreted Pharaoh's dreams of seven fat and seven thin cows?", ["Moses", "Joseph", "Daniel", "Aaron"], 1],
        ["What does 'Emmanuel' mean?", ["God is great", "God with us", "King of peace", "Light of the world"], 1],
      ],
    },
  };

  // ---------- Scramble bank ----------
  const SCRAMBLE_WORDS = [
    ["NOAH", "He built the ark"],
    ["MOSES", "He parted the Red Sea"],
    ["DAVID", "The shepherd boy who became king"],
    ["DANIEL", "He survived the lions' den"],
    ["JESUS", "The Son of God"],
    ["MARY", "The mother of Jesus"],
    ["PAUL", "The apostle to the Gentiles"],
    ["PETER", "The rock on whom the church was built"],
    ["GENESIS", "The first book"],
    ["PSALMS", "The songbook of the Bible"],
    ["FAITH", "The substance of things hoped for"],
    ["GRACE", "Unmerited favor"],
    ["BETHLEHEM", "City of David's birth"],
    ["GALILEE", "Where Jesus turned water into wine"],
    ["SAMSON", "His strength was in his hair"],
    ["ESTHER", "The queen who saved her people"],
    ["RUTH", "She said 'your people shall be my people'"],
    ["ISAIAH", "The prophet of the suffering servant"],
    ["JORDAN", "The river where Jesus was baptized"],
    ["GOLIATH", "The giant defeated by a stone"],
    ["JERUSALEM", "The city of the temple"],
    ["HOSANNA", "The shout on Palm Sunday"],
    ["PENTECOST", "When the Holy Spirit came"],
    ["RESURRECT", "He is risen"],
  ];

  // ---------- DOM ----------
  const $ = (id) => document.getElementById(id);
  const screens = {
    home: $("home"), pick: $("pick"), quiz: $("quiz"),
    scramble: $("scramble"), result: $("result"),
  };
  const show = (name) => {
    Object.values(screens).forEach((s) => s.classList.add("hidden"));
    screens[name].classList.remove("hidden");
    window.scrollTo({ top: 0 });
  };

  // ---------- Audio (tiny synth, no assets) ----------
  let audioCtx = null;
  const beep = (freq, dur = 0.12, type = "sine", vol = 0.14) => {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.value = vol;
      o.connect(g); g.connect(audioCtx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      o.stop(audioCtx.currentTime + dur);
    } catch (e) { /* audio unavailable */ }
  };
  const soundGood = () => { beep(660); setTimeout(() => beep(880), 90); };
  const soundBad = () => beep(220, 0.22, "sawtooth", 0.08);
  const soundWin = () => { beep(523); setTimeout(() => beep(659), 120); setTimeout(() => beep(784), 240); };

  // ---------- State ----------
  let quiz = { questions: [], idx: 0, score: 0, correct: 0, streak: 0, bestStreak: 0, timer: null, timeLeft: 0 };
  let scramble = { words: [], idx: 0, score: 0, letters: [], guess: "", hintUsed: false, busy: false };

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const bestScore = () => Number(localStorage.getItem("biblequest_best") || 0);
  const saveBest = (s) => {
    if (s > bestScore()) localStorage.setItem("biblequest_best", String(s));
    $("bestScore").textContent = String(bestScore());
  };

  // ---------- Home ----------
  const renderHome = () => { $("bestScore").textContent = bestScore() || "—"; };
  document.querySelectorAll(".mode-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.mode === "quiz") { renderCategories(); show("pick"); }
      else { startScramble(); }
    });
  });
  document.querySelectorAll(".back").forEach((b) => {
    b.addEventListener("click", () => show(b.dataset.back));
  });

  // ---------- Quiz ----------
  const renderCategories = () => {
    const wrap = $("categories");
    wrap.innerHTML = "";
    Object.entries(CATEGORIES).forEach(([key, c]) => {
      const btn = document.createElement("button");
      btn.className = "cat-btn";
      btn.innerHTML = `<span>${c.label}</span><span>${c.questions.length} questions</span>`;
      btn.addEventListener("click", () => startQuiz(key));
      wrap.appendChild(btn);
    });
  };

  const startQuiz = (catKey) => {
    const bank = CATEGORIES[catKey].questions;
    const picks = shuffle(bank).slice(0, 10).map(([q, options, a]) => ({ q, options, a, cat: catKey }));
    quiz = { questions: picks, idx: 0, score: 0, correct: 0, streak: 0, bestStreak: 0, timer: null, timeLeft: 0 };
    show("quiz");
    renderQuestion();
  };

  const renderQuestion = () => {
    const q = quiz.questions[quiz.idx];
    $("qProgress").textContent = `Question ${quiz.idx + 1} of ${quiz.questions.length}`;
    $("qStreak").textContent = `🔥 Streak ${quiz.streak}`;
    $("qCategory").textContent = CATEGORIES[q.cat].label;
    $("qText").textContent = q.q;
    const opts = $("qOptions");
    opts.innerHTML = "";
    q.options.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "opt";
      b.textContent = text;
      b.addEventListener("click", () => answer(i, b, opts));
      opts.appendChild(b);
    });
    startTimer();
  };

  const startTimer = () => {
    clearInterval(quiz.timer);
    quiz.timeLeft = 15;
    const bar = $("timerBar");
    bar.style.width = "100%";
    quiz.timer = setInterval(() => {
      quiz.timeLeft -= 0.1;
      bar.style.width = `${Math.max(0, (quiz.timeLeft / 15) * 100)}%`;
      if (quiz.timeLeft <= 0) {
        clearInterval(quiz.timer);
        answer(-1, null, $("qOptions"));
      }
    }, 100);
  };

  const answer = (chosen, btn, opts) => {
    clearInterval(quiz.timer);
    const q = quiz.questions[quiz.idx];
    const right = chosen === q.a;
    const all = [...opts.children];
    all.forEach((b, i) => { b.disabled = true; if (i === q.a) b.classList.add("correct"); });
    if (chosen >= 0 && !right) { btn.classList.add("wrong"); }
    if (right) {
      quiz.score += 10 + quiz.streak * 2;
      quiz.correct += 1;
      quiz.streak += 1;
      quiz.bestStreak = Math.max(quiz.bestStreak, quiz.streak);
      soundGood();
    } else {
      quiz.streak = 0;
      soundBad();
    }
    setTimeout(() => {
      quiz.idx += 1;
      if (quiz.idx >= quiz.questions.length) endQuiz();
      else renderQuestion();
    }, right ? 700 : 1400);
  };

  const endQuiz = () => {
    saveBest(quiz.score);
    soundWin();
    $("rModeLabel").textContent = "Quiz Complete";
    const pct = Math.round((quiz.correct / quiz.questions.length) * 100);
    const grade = pct >= 90 ? "Excellent!" : pct >= 70 ? "Well done!" : pct >= 50 ? "Good effort!" : "Keep studying!";
    $("rGrade").textContent = grade;
    $("rText").textContent = `You got ${quiz.correct} of ${quiz.questions.length} right (${pct}%). ${
      pct >= 90 ? "You know the Word deeply." : pct >= 70 ? "Strong knowledge, keep growing." : pct >= 50 ? "A good foundation to build on." : "Every journey into the Word begins somewhere. Try again!"}`;
    $("rScore").textContent = String(quiz.score);
    $("rCorrect").textContent = `${quiz.correct}/${quiz.questions.length}`;
    $("rStreak").textContent = String(quiz.bestStreak);
    $("rAgain").onclick = () => show("pick");
    show("result");
  };

  // ---------- Scramble ----------
  const startScramble = () => {
    scramble = { words: shuffle(SCRAMBLE_WORDS).slice(0, 10), idx: 0, score: 0, letters: [], guess: "", hintUsed: false, busy: false };
    show("scramble");
    renderScramble();
  };

  const renderScramble = () => {
    scramble.hintUsed = false;
    scramble.guess = "";
    const [word, hint] = scramble.words[scramble.idx];
    scramble.letters = shuffle(word.split(""));
    // avoid a shuffle that accidentally equals the answer
    if (scramble.letters.join("") === word && word.length > 3) scramble.letters.reverse();
    $("sProgress").textContent = `Word ${scramble.idx + 1} of ${scramble.words.length}`;
    $("sScore").textContent = `Score ${scramble.score}`;
    $("sHint").textContent = "";
    $("sFeedback").textContent = "";
    $("sFeedback").className = "feedback";
    $("sGuessText").textContent = "";
    $("sGuessText").className = "empty";
    const wrap = $("sLetters");
    wrap.innerHTML = "";
    scramble.letters.forEach((ch, i) => {
      const el = document.createElement("button");
      el.className = "letter";
      el.textContent = ch;
      el.addEventListener("click", () => pickLetter(i));
      wrap.appendChild(el);
    });
  };

  const pickLetter = (i) => {
    if (scramble.busy) return;
    const el = $("sLetters").children[i];
    if (el.classList.contains("used")) return;
    el.classList.add("used");
    scramble.guess += scramble.letters[i];
    const g = $("sGuessText");
    g.textContent = scramble.guess;
    g.classList.remove("empty");
    beep(440, 0.05, "sine", 0.06);
  };

  const clearGuess = () => {
    scramble.guess = "";
    [...$("sLetters").children].forEach((el) => el.classList.remove("used"));
    $("sGuessText").textContent = "";
    $("sGuessText").className = "empty";
  };

  const checkScramble = () => {
    if (scramble.busy || !scramble.guess) return;
    const [word, hint] = scramble.words[scramble.idx];
    const fb = $("sFeedback");
    scramble.busy = true;
    if (scramble.guess === word) {
      const bonus = scramble.hintUsed ? 5 : 10;
      scramble.score += bonus;
      fb.textContent = `Correct! ${word} — ${hint.toLowerCase()}. +${bonus}`;
      fb.className = "feedback good";
      soundGood();
      setTimeout(() => {
        scramble.idx += 1;
        if (scramble.idx >= scramble.words.length) endScramble();
        else renderScramble();
      }, 1300);
    } else {
      fb.textContent = "Not quite. Try again or use a hint.";
      fb.className = "feedback bad";
      soundBad();
      scramble.busy = false;
    }
  };

  const useHint = () => {
    if (scramble.busy) return;
    scramble.hintUsed = true;
    const [word, hint] = scramble.words[scramble.idx];
    $("sHint").textContent = `💡 ${hint}`;
    // reveal first letter
    const firstIdx = scramble.letters.findIndex((ch) => ch === word[0]);
    if (firstIdx >= 0 && !$("sLetters").children[firstIdx].classList.contains("used")) {
      pickLetter(firstIdx);
    }
  };

  const endScramble = () => {
    saveBest(Math.max(bestScore(), scramble.score));
    soundWin();
    $("rModeLabel").textContent = "Word Scramble Complete";
    $("rGrade").textContent = scramble.score >= 80 ? "Word Master!" : scramble.score >= 50 ? "Well done!" : "Keep practicing!";
    $("rText").textContent = `You untangled ${scramble.words.length} words from the Word and scored ${scramble.score} points.`;
    $("rScore").textContent = String(scramble.score);
    $("rCorrect").textContent = `${scramble.words.length} words`;
    $("rStreak").textContent = "—";
    $("rAgain").onclick = () => startScramble();
    show("result");
  };

  $("sClear").addEventListener("click", clearGuess);
  $("sSubmit").addEventListener("click", checkScramble);
  $("sHintBtn").addEventListener("click", useHint);
  document.addEventListener("keydown", (e) => {
    if (!screens.scramble.classList.contains("hidden")) {
      if (e.key === "Backspace") clearGuess();
      if (e.key === "Enter") checkScramble();
    }
  });

  // attach category to each question at load
  Object.entries(CATEGORIES).forEach(([key, c]) => {
    c.questions.forEach((q) => { q.cat = key; });
  });

  renderHome();
})();
