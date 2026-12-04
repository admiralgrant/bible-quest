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
    deep: {
      label: "Deep Waters (hard)",
      questions: [
        ["Which council settled the question of circumcision for Gentile believers?", ["The Council of Nicea", "The Jerusalem Council", "The Council of Chalcedon", "The Council of Rome"], 1],
        ["Melchizedek, who blessed Abram, was king of which city?", ["Jerusalem", "Salem", "Hebron", "Sodom"], 1],
        ["Which book calls Jesus 'the exact representation of his being'?", ["Romans", "Colossians", "Hebrews", "Revelation"], 2],
        ["Which prophet declared that God 'is slow to anger and great in power'?", ["Joel", "Nahum", "Habakkuk", "Amos"], 1],
        ["Who explained the scriptures to the Ethiopian eunuch on the desert road?", ["Peter", "Barnabas", "Philip", "Stephen"], 2],
        ["Which book of the Bible never mentions God by name?", ["Song of Songs", "Esther", "Obadiah", "Philemon"], 1],
        ["In Galatians, Paul opposed which apostle 'to his face' in Antioch?", ["James", "John", "Peter", "Barnabas"], 2],
        ["Who was struck mute until his son John was born?", ["Zechariah", "Simeon", "Elizabeth", "Joseph"], 0],
        ["Which king's dream of a great statue did Daniel interpret?", ["Belshazzar", "Darius", "Nebuchadnezzar", "Cyrus"], 2],
        ["Who was Jethro, who advised Moses on delegation?", ["His brother", "His father-in-law", "His uncle", "A Midianite king"], 1],
        ["'Behold, I make all things new' appears in which chapter?", ["Isaiah 65", "Revelation 21", "2 Corinthians 5", "Ezekiel 36"], 1],
        ["The Urim and Thummim were used by whom to discern God's will?", ["The king", "The high priest", "The elders", "The scribes"], 1],
        ["Which patriarch gave the blessing 'God Almighty bless you and make you fruitful' to Jacob?", ["Abraham", "Isaac", "Melchizedek", "Laban"], 1],
      ],
    },
    maps: {
      label: "Maps & Numbers (hard)",
      questions: [
        ["How many days did the twelve spies explore the land of Canaan?", ["Seven", "Twelve", "Forty", "Seventy"], 2],
        ["In which city was the apostle Paul born, giving him Roman citizenship?", ["Rome", "Tarsus", "Antioch", "Ephesus"], 1],
        ["How many books are in the New Testament?", ["22", "27", "29", "39"], 1],
        ["On which sea did Jesus walk on the water?", ["The Dead Sea", "The Red Sea", "The Sea of Galilee", "The Mediterranean"], 2],
        ["On which mountain did Elijah face the prophets of Baal?", ["Sinai", "Carmel", "Horeb", "Zion"], 1],
        ["How many years did Jacob work for Laban in total?", ["Seven", "Ten", "Fourteen", "Twenty"], 2],
        ["Which river did Naaman wash in seven times to be healed?", ["Euphrates", "Nile", "Jordan", "Tigris"], 2],
        ["How many plagues struck Egypt?", ["Seven", "Nine", "Ten", "Twelve"], 2],
        ["How many days and nights did rain fall in the great flood?", ["Seven", "Thirty", "Forty", "Fifty"], 2],
        ["On which island was Paul shipwrecked?", ["Crete", "Cyprus", "Malta", "Sicily"], 2],
        ["For how many pieces of silver was Joseph sold by his brothers?", ["Ten", "Twenty", "Thirty", "Fifty"], 1],
        ["On which mountain did Moses receive the Ten Commandments?", ["Carmel", "Sinai", "Nebo", "Moriah"], 1],
        ["How many years did Israel wander in the wilderness?", ["Thirty-eight", "Forty", "Forty-two", "Fifty"], 1],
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

  // ---------- Live room server ----------
  const LIVE_URL = "https://written-film-relationships-oakland.trycloudflare.com";

  // ---------- Verse of the day ----------
  const VERSES = [
    ["Psalm 119:105", "Your word is a lamp to my feet and a light to my path."],
    ["Psalm 23:1", "The Lord is my shepherd; I shall not want."],
    ["Psalm 91:1", "He who dwells in the shelter of the Most High will rest in the shadow of the Almighty."],
    ["Isaiah 40:31", "But those who hope in the Lord will renew their strength. They will soar on wings like eagles."],
    ["Isaiah 65:17", "Behold, I will create new heavens and a new earth."],
    ["Jeremiah 29:11", "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future."],
    ["Habakkuk 3:19", "The Sovereign Lord is my strength; he makes my feet like the feet of a deer, he enables me to tread on the heights."],
    ["Philippians 4:13", "I can do all things through Christ who strengthens me."],
    ["Philippians 4:6-7", "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus."],
    ["John 3:16", "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."],
    ["Proverbs 3:5-6", "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight."],
    ["Isaiah 41:10", "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand."],
    ["Joshua 1:9", "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go."],
    ["Romans 8:28", "And we know that in all things God works for the good of those who love him, who have been called according to his purpose."],
    ["Psalm 46:1", "God is our refuge and strength, an ever-present help in trouble."],
    ["Matthew 11:28", "Come to me, all you who are weary and burdened, and I will give you rest."],
    ["Hebrews 11:1", "Now faith is confidence in what we hope for and assurance about what we do not see."],
    ["Psalm 34:8", "Taste and see that the Lord is good; blessed is the one who takes refuge in him."],
    ["Psalm 121:1-2", "I lift up my eyes to the mountains, where does my help come from? My help comes from the Lord, the Maker of heaven and earth."],
    ["Micah 6:8", "He has shown you, O mortal, what is good. And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God."],
    ["Zephaniah 3:17", "The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing."],
    ["Ephesians 2:8-9", "For it is by grace you have been saved, through faith, and this is not from yourselves, it is the gift of God."],
    ["Colossians 3:23", "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters."],
    ["2 Timothy 1:7", "For God has not given us a spirit of fear, but of power and of love and of a sound mind."],
    ["James 1:5", "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you."],
    ["1 Peter 5:7", "Cast all your anxiety on him because he cares for you."],
    ["1 John 4:19", "We love because he first loved us."],
    ["Revelation 21:4", "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away."],
    ["Psalm 37:4", "Take delight in the Lord, and he will give you the desires of your heart."],
    ["Matthew 6:33", "But seek first his kingdom and his righteousness, and all these things will be given to you as well."],
    ["John 14:6", "I am the way and the truth and the life. No one comes to the Father except through me."],
    ["Romans 5:8", "But God demonstrates his own love for us in this: while we were still sinners, Christ died for us."],
    ["2 Corinthians 5:17", "Therefore, if anyone is in Christ, the new creation has come: the old has gone, the new is here!"],
    ["Psalm 139:14", "I praise you because I am fearfully and wonderfully made; your works are wonderful, I know that full well."],
    ["Numbers 6:24-26", "The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace."],
    ["Galatians 6:9", "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up."],
    ["Isaiah 53:5", "But he was pierced for our transgressions, he was crushed for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed."],
    ["Psalm 27:1", "The Lord is my light and my salvation, whom shall I fear? The Lord is the stronghold of my life, of whom shall I be afraid?"],
    ["Lamentations 3:22-23", "Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness."],
    ["Psalm 118:24", "This is the day the Lord has made; let us rejoice and be glad in it."],
  ];

  // ---------- DOM ----------
  const $ = (id) => document.getElementById(id);
  const screens = {
    home: $("home"), pick: $("pick"), quiz: $("quiz"),
    scramble: $("scramble"), result: $("result"),
    verse: $("verse"), group: $("group"), room: $("room"),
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
      const mode = btn.dataset.mode;
      if (mode === "quiz") { renderCategories(); show("pick"); }
      else if (mode === "scramble") { startScramble(); }
      else if (mode === "verse") { showVerse(); }
      else if (mode === "group") { show("group"); }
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
    scramble.busy = false;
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

  // ---------- Verse of the day ----------
  const showVerse = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const day = Math.floor((now - start) / 864e5);
    const [ref, text] = VERSES[day % VERSES.length];
    $("vDate").textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("vText").textContent = `“${text}”`;
    $("vRef").textContent = ref;
    $("vCopyOk").textContent = "";
    show("verse");
  };
  $("vCopy").addEventListener("click", () => {
    const out = `${$("vText").textContent} — ${$("vRef").textContent}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(out).then(() => { $("vCopyOk").textContent = "Copied to clipboard ✓"; });
    } else {
      const ta = document.createElement("textarea");
      ta.value = out; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta);
      $("vCopyOk").textContent = "Copied to clipboard ✓";
    }
  });
  $("vShare").addEventListener("click", () => {
    const out = `${$("vText").textContent} — ${$("vRef").textContent}`;
    if (navigator.share) {
      navigator.share({ text: out }).catch(() => {});
    } else {
      $("vCopyOk").textContent = "Share not supported here. Use Copy instead.";
    }
  });

  // ---------- Group quiz (live) ----------
  const group = { role: null, code: null, name: null, ws: null, questions: [], answered: false };
  const renderGList = () => {
    const wrap = $("gQList");
    wrap.innerHTML = "";
    if (group.questions.length === 0) {
      wrap.innerHTML = '<p class="feedback">No questions yet. Add your own below, or pull 5 from a category.</p>';
      return;
    }
    group.questions.forEach((q, i) => {
      const el = document.createElement("div");
      el.className = "g-q";
      const optTxt = q.options.map((o, oi) => (oi === q.a ? `<b>${o}</b>` : o)).join(" · ");
      el.innerHTML = `<span>${i + 1}. ${q.q}<br><span class="mode-sub">${optTxt}</span></span><button class="rm" data-i="${i}">✕</button>`;
      el.querySelector(".rm").addEventListener("click", () => {
        group.questions.splice(i, 1);
        renderGList();
      });
      wrap.appendChild(el);
    });
  };
  const renderGRadios = () => {
    const wrap = $("gRadios");
    wrap.innerHTML = "";
    [0, 1, 2, 3].forEach((i) => {
      const lab = document.createElement("label");
      lab.innerHTML = `<input type="radio" name="gCorrect" value="${i}" ${i === 0 ? "checked" : ""}> Option ${i + 1}`;
      wrap.appendChild(lab);
    });
  };
  $("gHost").addEventListener("click", () => {
    $("gHostPanel").classList.remove("hidden");
    $("gJoinPanel").classList.add("hidden");
    renderGList(); renderGRadios();
  });
  $("gJoin").addEventListener("click", () => {
    $("gJoinPanel").classList.remove("hidden");
    $("gHostPanel").classList.add("hidden");
  });
  $("gAddQ").addEventListener("click", () => {
    const q = $("gQText").value.trim();
    const opts = [...document.querySelectorAll(".g-opt")].map((i) => i.value.trim());
    if (!q || opts.some((o) => !o)) { $("gErr").textContent = "Fill in the question and all four options."; return; }
    const a = Number(document.querySelector('input[name="gCorrect"]:checked')?.value || 0);
    group.questions.push({ q, options: opts, a });
    $("gQText").value = "";
    document.querySelectorAll(".g-opt").forEach((i) => { i.value = ""; });
    $("gErr").textContent = "";
    renderGList();
  });
  $("gBankPick").addEventListener("change", (e) => {
    const key = e.target.value;
    if (!key) return;
    const picks = shuffle(CATEGORIES[key].questions).slice(0, 5).map(([q, options, a]) => ({ q, options, a }));
    group.questions = group.questions.concat(picks);
    e.target.value = "";
    renderGList();
  });
  $("gCreate").addEventListener("click", async () => {
    if (group.questions.length === 0) { $("gErr").textContent = "Add at least one question first."; return; }
    $("gErr").textContent = "";
    const name = $("gHostName").value.trim() || "Host";
    try {
      const res = await fetch(`${LIVE_URL}/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hostName: name, questions: group.questions }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || "Could not create room");
      group.role = "host"; group.code = d.code; group.name = name;
      enterRoom();
    } catch (err) { $("gErr").textContent = err.message; }
  });
  $("gJoinBtn").addEventListener("click", () => {
    const code = $("gJoinCode").value.trim().toUpperCase();
    const name = $("gJoinName").value.trim();
    if (!code || !name) { $("gJoinErr").textContent = "Enter the room code and your name."; return; }
    group.role = "player"; group.code = code; group.name = name;
    enterRoom();
  });
  const enterRoom = () => {
    show("room");
    $("rRoomCode").textContent = `Room ${group.code}`;
    $("rStatus").textContent = "Connecting…";
    const wsUrl = LIVE_URL.replace(/^https/, "wss") + `/room?code=${encodeURIComponent(group.code)}&name=${encodeURIComponent(group.name)}&role=${group.role}`;
    let ws;
    try { ws = new WebSocket(wsUrl); } catch (e) {
      $("rStatus").textContent = "Live mode needs a modern browser with internet access.";
      return;
    }
    group.ws = ws; group.answered = false;
    ws.onopen = () => { $("rStatus").textContent = group.role === "host" ? "Lobby — share the code!" : "Connected ✓"; };
    ws.onerror = () => { $("rStatus").textContent = "Connection problem. Check your internet."; };
    ws.onclose = (ev) => {
      if (ev.code === 4000) { alert("Room not found. Check the code with your host."); show("group"); }
      else if (ev.code === 4001) { alert("That game has already started."); show("group"); }
      else { show("home"); }
    };
    ws.onmessage = (raw) => {
      const m = JSON.parse(raw.data);
      if (m.t === "host-welcome") {
        $("rLobby").classList.remove("hidden");
        $("rPlay").classList.add("hidden");
        $("rStatus").textContent = `You are the host · Room ${m.code}`;
        $("rLobbyText").textContent = `${m.questions} question(s) ready. Share the code: ${m.code}`;
        renderLobby(m.players);
        $("rStart").classList.toggle("hidden", m.players.length === 0);
      } else if (m.t === "joined") {
        $("rStatus").textContent = `Joined ${m.hostName}'s game ✓`;
        $("rLobby").classList.remove("hidden");
        $("rPlay").classList.add("hidden");
        $("rLobbyText").textContent = "You are in. Wait for the host to start.";
        $("rStart").classList.add("hidden");
      } else if (m.t === "state") {
        if (group.role === "host") {
          renderLobby(m.players);
          $("rStart").classList.toggle("hidden", m.players.length === 0);
          if (m.started) { $("rLobby").classList.add("hidden"); }
        }
      } else if (m.t === "q") {
        $("rLobby").classList.add("hidden");
        $("rPlay").classList.remove("hidden");
        $("rResults").classList.add("hidden");
        $("rEnd").classList.add("hidden");
        $("rProgress").textContent = `Question ${m.i + 1} of ${m.total}`;
        $("rQText").textContent = m.q;
        group.answered = false;
        $("rAnswered").textContent = group.role === "host" ? "" : "";
        $("rWait").textContent = group.role === "host" ? "Players are answering…" : "Pick your answer!";
        $("rWait").className = "feedback";
        const wrap = $("rOptions");
        wrap.innerHTML = "";
        m.options.forEach((text, i) => {
          const b = document.createElement("button");
          b.className = "opt";
          b.textContent = text;
          if (group.role === "player") {
            b.addEventListener("click", () => {
              if (group.answered) return;
              group.answered = true;
              wrap.querySelectorAll(".opt").forEach((x, xi) => { if (xi !== i) x.classList.add("r-opt-locked"); });
              b.classList.add("correct");
              $("rWait").textContent = "Answer locked in ✓";
              group.ws.send(JSON.stringify({ t: "answer", choice: i }));
            });
          } else {
            b.style.pointerEvents = "none";
          }
        });
      } else if (m.t === "answered") {
        $("rAnswered").textContent = `${m.total}/${m.players} answered`;
      } else if (m.t === "results") {
        $("rResults").classList.remove("hidden");
        const q = group.questions.length ? null : null; // server sends correct + tally
        const tallyWrap = $("rTally");
        tallyWrap.innerHTML = "";
        m.tally.forEach((n, i) => {
          const el = document.createElement("div");
          el.className = `g-q ${i === m.correct ? "" : "r-opt-locked"}`;
          el.innerHTML = `<span>${i + 1}. ${n} answer(s) ${i === m.correct ? "✓ correct" : ""}</span>`;
          tallyWrap.appendChild(el);
        });
        const stWrap = $("rStandings");
        stWrap.innerHTML = "";
        m.standings.forEach((p, i) => {
          const el = document.createElement("div");
          el.className = "g-q";
          el.innerHTML = `<span><span class="rank-badge">${i + 1}.</span>${p.name} — ${p.score}</span>`;
          stWrap.appendChild(el);
        });
        $("rNext").classList.toggle("hidden", group.role !== "host");
        $("rNext").textContent = m.over ? "Finish game" : "Next question";
        $("rWait").textContent = "";
        if (m.over) {
          $("rEnd").classList.remove("hidden");
          $("rNext").classList.add("hidden");
          const fin = $("rFinal");
          fin.innerHTML = "";
          m.standings.forEach((p, i) => {
            const el = document.createElement("div");
            el.className = "g-q";
            el.innerHTML = `<span><span class="rank-badge">${i === 0 ? "🏆" : i + 1 + "."}</span>${p.name} — ${p.score}</span>`;
            fin.appendChild(el);
          });
        }
      } else if (m.t === "end") {
        $("rResults").classList.add("hidden");
        $("rEnd").classList.remove("hidden");
        const fin = $("rFinal");
        fin.innerHTML = "";
        m.standings.forEach((p, i) => {
          const el = document.createElement("div");
          el.className = "g-q";
          el.innerHTML = `<span><span class="rank-badge">${i === 0 ? "🏆" : i + 1 + "."}</span>${p.name} — ${p.score}</span>`;
          fin.appendChild(el);
        });
      } else if (m.t === "host-left") {
        alert("The host ended the game.");
        show("home");
      }
    };
  };
  const renderLobby = (players) => {
    const wrap = $("rPlayers");
    wrap.innerHTML = "";
    if (players.length === 0) {
      wrap.innerHTML = '<p class="feedback">No players yet. Share the room code!</p>';
      return;
    }
    players.forEach((p) => {
      const el = document.createElement("div");
      el.className = "g-q";
      el.innerHTML = `<span>👤 ${p}</span>`;
      wrap.appendChild(el);
    });
  };
  $("rStart").addEventListener("click", () => {
    group.ws && group.ws.send(JSON.stringify({ t: "start" }));
  });
  $("rNext").addEventListener("click", () => {
    group.ws && group.ws.send(JSON.stringify({ t: "next" }));
  });
  $("rLeave").addEventListener("click", () => {
    if (group.ws) group.ws.close();
    show("home");
  });
  $("rAgain2").addEventListener("click", () => {
    if (group.ws) group.ws.close();
    show("home");
  });

  renderHome();
})();
