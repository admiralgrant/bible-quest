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
  const LIVE_URL = "https://relying-allowing-filename-implemented.trycloudflare.com";
  const APP_LINK = "https://admiralgrant.github.io/bible-quest";

  // ---------- more questions (all categories grow) ----------
  const MORE_QUESTIONS = {
    ot: [
      ["How many sons did Jacob have?", ["Ten", "Eleven", "Twelve", "Fourteen"], 2],
      ["Who was Jacob's favorite son?", ["Judah", "Joseph", "Benjamin", "Reuben"], 1],
      ["Who succeeded Moses and led Israel into the promised land?", ["Aaron", "Caleb", "Joshua", "Eleazar"], 2],
      ["What was the first plague of Egypt?", ["Frogs", "Darkness", "Water turned to blood", "Locusts"], 2],
      ["Who hid the two spies in Jericho?", ["Rahab", "Ruth", "Deborah", "Jael"], 0],
      ["What did God use to speak to Balaam?", ["A burning bush", "A donkey", "A dream", "A dove"], 1],
      ["Which woman judged Israel under a palm tree?", ["Deborah", "Esther", "Miriam", "Huldah"], 0],
      ["Who was Ruth's mother-in-law?", ["Orpah", "Naomi", "Hannah", "Leah"], 1],
      ["Who was the first king anointed by Samuel?", ["David", "Saul", "Solomon", "Ishbosheth"], 1],
      ["Which of these was a son of Noah?", ["Japheth", "Cain", "Enoch", "Lamech"], 0],
    ],
    psalms: [
      ["Psalm 100: 'Make a joyful noise unto the Lord, all ye…'", ["nations", "lands", "peoples", "angels"], 1],
      ["'The heavens declare the glory of God' opens which Psalm?", ["Psalm 8", "Psalm 19", "Psalm 23", "Psalm 46"], 1],
      ["David wrote Psalm 51 after which sin?", ["Numbering Israel", "His sin with Bathsheba", "Eating the showbread", "Fearing Goliath"], 1],
      ["'As the deer pants for the water, so my soul pants for you' opens which Psalm?", ["Psalm 42", "Psalm 63", "Psalm 84", "Psalm 121"], 0],
      ["'The earth is the Lord's, and everything in it' opens which Psalm?", ["Psalm 1", "Psalm 24", "Psalm 33", "Psalm 100"], 1],
      ["Psalm 90 is attributed to whom?", ["David", "Moses", "Solomon", "Asaph"], 1],
      ["'Be still, and know that I am God' is in which Psalm?", ["Psalm 23", "Psalm 46", "Psalm 91", "Psalm 119"], 1],
      ["What is the shortest Psalm?", ["Psalm 117", "Psalm 119", "Psalm 131", "Psalm 150"], 0],
      ["'Your word I have hidden in my heart' is in which Psalm?", ["Psalm 1", "Psalm 91", "Psalm 119", "Psalm 139"], 2],
      ["'The fool says in his heart, there is no God' opens which Psalm?", ["Psalm 2", "Psalm 14", "Psalm 37", "Psalm 53"], 1],
    ],
    prophets: [
      ["Which prophet saw a valley of dry bones come to life?", ["Isaiah", "Jeremiah", "Ezekiel", "Daniel"], 2],
      ["Which prophet announced that God would send a messenger to prepare the way?", ["Malachi", "Micah", "Zechariah", "Joel"], 0],
      ["Which prophetic book has the most chapters?", ["Jeremiah", "Isaiah", "Ezekiel", "Daniel"], 1],
      ["Which prophet foretold that the Messiah would be born in Bethlehem?", ["Isaiah", "Micah", "Hosea", "Amos"], 1],
      ["Who asked Elijah for a double portion of his spirit?", ["Elisha", "Gehazi", "A company of prophets", "Obadiah"], 0],
      ["Which prophet saw a flying scroll?", ["Zechariah", "Haggai", "Obadiah", "Habakkuk"], 0],
      ["Which prophet wrote at length about 'the day of the Lord'?", ["Amos", "Joel", "Jonah", "Nahum"], 1],
      ["Which prophet foretold a new covenant written on people's hearts?", ["Isaiah", "Jeremiah", "Ezekiel", "Daniel"], 1],
      ["Which prophet was told to eat a scroll that tasted like honey?", ["Ezekiel", "Jeremiah", "John", "Daniel"], 0],
      ["Which prophet challenged the people to 'rebuild my house' after the exile?", ["Zechariah", "Haggai", "Malachi", "Nehemiah"], 1],
    ],
    jesus: [
      ["At about what age did Jesus begin his public ministry?", ["Twenty", "Twenty-five", "Thirty", "Thirty-three"], 2],
      ["Who came to see Jesus at night to ask about being born again?", ["Nicodemus", "Joseph of Arimathea", "Zacchaeus", "Bartimaeus"], 0],
      ["Jesus said: 'I am the bread of…'", ["heaven", "life", "the world", "angels"], 1],
      ["Jesus said: 'I am the good…'", ["shepherd", "teacher", "gate", "servant"], 0],
      ["Jesus said: 'I am the true…'", ["light", "vine", "way", "door"], 1],
      ["How many times did Jesus say we should forgive?", ["Seven times", "Seventy times", "Seventy times seven", "Without number, every time"], 2],
      ["Who anointed Jesus' feet with expensive perfume in Bethany?", ["Martha", "Mary of Bethany", "Mary Magdalene", "Salome"], 1],
      ["Which disciple walked on the water toward Jesus?", ["John", "Peter", "Andrew", "James"], 1],
      ["How long did Jesus fast in the wilderness?", ["Seven days", "Twenty-one days", "Forty days", "Fifty days"], 2],
      ["Who asked Pilate for Jesus' body and buried it in his own tomb?", ["Nicodemus", "Joseph of Arimathea", "Simon of Cyrene", "Cleopas"], 1],
    ],
    nt: [
      ["Who was the first Gentile convert, baptized after Peter's vision?", ["Lydia", "Cornelius", "Sergius Paulus", "The Ethiopian eunuch"], 1],
      ["Which Gospel writer was a physician?", ["Matthew", "Mark", "Luke", "John"], 2],
      ["Which apostle was a tax collector before following Jesus?", ["Peter", "Matthew", "Thomas", "Philip"], 1],
      ["Where were believers first called Christians?", ["Jerusalem", "Antioch", "Rome", "Corinth"], 1],
      ["Who led the Philippian jailer to faith after an earthquake?", ["Peter and John", "Paul and Silas", "Barnabas and Mark", "Timothy and Titus"], 1],
      ["What fell from Paul's eyes after Ananias prayed for him?", ["Darkness", "Scales", "Tears", "A veil"], 1],
      ["Which couple lied to the Holy Spirit about their offering and fell dead?", ["Ananias and Sapphira", "Aquila and Priscilla", "Mary and Martha", "Zacharias and Elizabeth"], 0],
      ["Which book comes right after Romans?", ["2 Corinthians", "1 Corinthians", "Galatians", "Ephesians"], 1],
      ["How many New Testament letters are traditionally attributed to Paul?", ["Nine", "Eleven", "Thirteen", "Fifteen"], 2],
      ["Who was chosen to replace Judas as an apostle?", ["Barnabas", "Matthias", "Silas", "Stephen"], 1],
    ],
    general: [
      ["On which day of creation did God rest?", ["The sixth", "The seventh", "The first", "The last"], 1],
      ["Who was the oldest man recorded in the Bible?", ["Adam", "Methuselah", "Noah", "Enoch"], 1],
      ["What language was most of the New Testament written in?", ["Hebrew", "Aramaic", "Greek", "Latin"], 2],
      ["What language was most of the Old Testament written in?", ["Hebrew", "Aramaic", "Greek", "Egyptian"], 0],
      ["Who was the mother of John the Baptist?", ["Elizabeth", "Mary", "Anna", "Martha"], 0],
      ["Which angel announced Jesus' birth to Mary?", ["Michael", "Gabriel", "Raphael", "Uriel"], 1],
      ["Who was Abraham's son of promise?", ["Ishmael", "Isaac", "Jacob", "Lot"], 1],
      ["Who was Isaac's wife?", ["Rachel", "Rebekah", "Leah", "Sarah"], 1],
      ["How many times did Israel march around Jericho on the seventh day?", ["Three", "Five", "Seven", "Ten"], 2],
      ["What did Jacob's name change to after wrestling with God?", ["Israel", "Judah", "Joseph", "Ephraim"], 0],
    ],
    deep: [
      ["Who was the first person recorded in scripture as being murdered?", ["Cain", "Abel", "Lamech", "Seth"], 1],
      ["'There is a time for everything' comes from which book?", ["Proverbs", "Ecclesiastes", "Job", "Song of Songs"], 1],
      ["Who was the mother of King Solomon?", ["Abigail", "Bathsheba", "Michal", "Abishag"], 1],
      ["Which king was struck with leprosy for burning incense in the temple?", ["Uzziah", "Hezekiah", "Manasseh", "Joash"], 0],
      ["What does 'Golgotha' mean?", ["Hill of sacrifice", "Place of the Skull", "Mount of Olives", "Garden of tombs"], 1],
      ["Which Gospel does NOT record the Sermon on the Mount?", ["Matthew", "Luke", "John", "Mark"], 2],
      ["Which Gospel is the shortest?", ["Matthew", "Mark", "Luke", "John"], 1],
      ["Jesus compared his being lifted up to which Old Testament object?", ["The bronze serpent", "The ark of the covenant", "The tabernacle", "The pillars of cloud"], 0],
      ["Which tribe received no land inheritance because the Lord was their inheritance?", ["Judah", "Levi", "Benjamin", "Dan"], 1],
      ["Caleb's daughter, who asked for springs of water, was named…", ["Achsah", "Abigail", "Adah", "Zipporah"], 0],
    ],
    maps: [
      ["Which sea did the Israelites cross on dry ground?", ["The Dead Sea", "The Red Sea", "The Sea of Galilee", "The Mediterranean"], 1],
      ["From which mountain did Moses view the promised land before he died?", ["Sinai", "Nebo", "Carmel", "Horeb"], 1],
      ["In which city was Paul stoned and left for dead?", ["Derbe", "Lystra", "Iconium", "Philippi"], 1],
      ["What was the capital of the northern kingdom of Israel?", ["Jerusalem", "Samaria", "Bethel", "Shechem"], 1],
      ["How many rivers watered the Garden of Eden?", ["Two", "Three", "Four", "Five"], 2],
      ["How many people were saved on Noah's ark?", ["Six", "Eight", "Ten", "Twelve"], 1],
      ["How old was Methuselah when he died?", ["777", "888", "950", "969"], 3],
      ["How many smooth stones did David pick from the brook?", ["Three", "Five", "Seven", "One"], 1],
      ["About how tall was Goliath?", ["2 metres", "3 metres", "4 metres", "5 metres"], 1],
      ["What was the capital of the southern kingdom of Judah?", ["Samaria", "Jerusalem", "Hebron", "Bethlehem"], 1],
    ],
  };
  Object.entries(MORE_QUESTIONS).forEach(([key, list]) => {
    const existing = new Set(CATEGORIES[key].questions.map((q) => q[0]));
    CATEGORIES[key].questions = CATEGORIES[key].questions.concat(list.filter((q) => !existing.has(q[0])));
  });

  // ---------- difficulty-leveled expansion (level: 1 easy, 2 regular, 3 intermediate, 4 hard) ----------
  const MEGA_QUESTIONS = {
    ot: [
      ["Who was the first man?", ["Adam", "Noah", "Abraham", "Seth"], 0, 1],
      ["What did God create on the first day?", ["Animals", "Light", "The sun", "The sea"], 1, 1],
      ["Who was Adam's first son?", ["Abel", "Cain", "Seth", "Enoch"], 1, 1],
      ["How many days and nights did it rain in the flood?", ["Seven", "Thirty", "Forty", "Fifty"], 2, 1],
      ["Who was Abraham's wife?", ["Rebekah", "Sarah", "Leah", "Hagar"], 1, 1],
      ["What did Joseph's brothers sell him for?", ["Gold", "Twenty pieces of silver", "A coat", "Land"], 1, 1],
      ["Who found baby Moses in the river?", ["Miriam", "Pharaoh's daughter", "Jochebed", "Zipporah"], 1, 1],
      ["What food fell from heaven for Israel?", ["Bread", "Manna", "Figs", "Quail only"], 1, 1],
      ["Who was the mother of Samuel?", ["Hannah", "Peninnah", "Ruth", "Deborah"], 0, 1],
      ["What did David use to defeat Goliath?", ["A sword", "A sling and a stone", "A spear", "A bow"], 1, 1],
      ["Which son of Jacob was sold into slavery?", ["Judah", "Joseph", "Levi", "Benjamin"], 1, 2],
      ["What sign did God give Noah after the flood?", ["A star", "A rainbow", "A dove", "A pillar of fire"], 1, 2],
      ["Who was Jacob's twin brother?", ["Esau", "Laban", "Isaac", "Ishmael"], 0, 2],
      ["Which city's walls fell after Israel marched around it?", ["Jerusalem", "Jericho", "Ai", "Bethel"], 1, 2],
      ["Who was the father of King David?", ["Saul", "Jesse", "Boaz", "Obed"], 1, 2],
      ["Who led Israel across the Red Sea?", ["Aaron", "Moses", "Joshua", "Miriam"], 1, 2],
      ["What did Samson use to defeat a thousand Philistines?", ["A sword", "The jawbone of a donkey", "His bare hands", "A sling"], 1, 2],
      ["Who was the wisest king of Israel?", ["David", "Solomon", "Saul", "Hezekiah"], 1, 2],
      ["What did Esau sell for a bowl of stew?", ["His land", "His birthright", "His flocks", "His blessing"], 1, 2],
      ["Who was Joseph's younger brother?", ["Judah", "Benjamin", "Simeon", "Levi"], 1, 2],
      ["How many plagues struck Egypt?", ["Seven", "Nine", "Ten", "Twelve"], 2, 2],
      ["What did God change Jacob's name to?", ["Judah", "Israel", "Joseph", "Abraham"], 1, 2],
      ["Who was the prophet who confronted King David over Bathsheba?", ["Nathan", "Samuel", "Gad", "Elijah"], 0, 3],
      ["Which judge defeated the Midianites with 300 men and trumpets?", ["Samson", "Gideon", "Jephthah", "Ehud"], 1, 3],
      ["What was the name of the tent where God met with Israel in the wilderness?", ["The temple", "The tabernacle", "The synagogue", "The sanctuary of Shiloh"], 1, 3],
      ["Who succeeded David as king instead of Adonijah?", ["Absalom", "Solomon", "Rehoboam", "Amnon"], 1, 3],
      ["Which prophet's bones revived a dead man who touched them?", ["Elijah", "Elisha", "Isaiah", "Samuel"], 1, 3],
      ["What was the ark of the covenant carried on?", ["A cart always", "Poles on priests' shoulders", "Camels", "A wagon of oxen"], 1, 3],
      ["Which king of Israel was killed in the battle at Mount Gilboa?", ["Saul", "David", "Ahab", "Jehoram"], 0, 4],
      ["What was Uzzah struck down for touching?", ["The altar", "The ark of the covenant", "The bronze serpent", "The showbread"], 1, 4],
      ["Which son of Jacob was promised the scepter would not depart?", ["Judah", "Joseph", "Levi", "Reuben"], 0, 4],
      ["How old was Moses when he died?", ["80", "100", "120", "140"], 2, 4],
      ["What did Melchizedek, king of Salem, offer Abraham?", ["Gold and silver", "Bread and wine", "Oil and grain", "Sheep and goats"], 1, 4],
    ],
    psalms: [
      ["Who is described as our shepherd in Psalm 23?", ["Moses", "The Lord", "David", "An angel"], 1, 1],
      ["Psalm 23: 'He leads me beside…'", ["green pastures", "still waters", "quiet valleys", "flowing rivers"], 1, 1],
      ["What does Psalm 119 celebrate most?", ["Creation", "God's word", "The temple", "The king"], 1, 1],
      ["Psalm 23 says 'The Lord is my shepherd; I shall…'", ["not fear", "not want", "rejoice", "be strong"], 1, 1],
      ["Psalm 121: 'I lift up my eyes to the…'", ["sky", "hills", "temple", "stars"], 1, 1],
      ["How many Psalms are there?", ["100", "120", "150", "180"], 2, 2],
      ["Who wrote most of the Psalms?", ["Solomon", "David", "Moses", "Asaph"], 1, 2],
      ["Psalm 23: 'Even though I walk through the valley of the shadow of death, I will…'", ["fear no evil", "not stumble", "find rest", "see light"], 0, 2],
      ["Psalm 46: 'God is our refuge and…'", ["strength", "comfort", "shield", "song"], 0, 2],
      ["Psalm 1 says the blessed man meditates on God's law…", ["morning and evening", "day and night", "on the Sabbath", "at the temple"], 1, 2],
      ["Psalm 150 tells us to praise God with…", ["silence", "instruments and dancing", "fasting", "pilgrimage"], 1, 2],
      ["Which Psalm begins 'The Lord is my light and my salvation'?", ["Psalm 23", "Psalm 27", "Psalm 51", "Psalm 91"], 1, 2],
      ["Psalm 103: 'Bless the Lord, O my…'", ["heart", "soul", "spirit", "mind"], 1, 2],
      ["Psalm 34: 'O taste and see that the Lord is…'", ["great", "good", "holy", "merciful"], 1, 2],
      ["Which Psalm is called the song of Moses, the man of God?", ["Psalm 23", "Psalm 90", "Psalm 100", "Psalm 137"], 1, 3],
      ["Psalm 119 is divided into sections according to…", ["The 12 tribes", "The Hebrew alphabet", "The feasts", "The commandments"], 1, 3],
      ["Psalm 137 laments captivity beside the rivers of…", ["Egypt", "Babylon", "Assyria", "Persia"], 1, 3],
      ["'Create in me a clean heart, O God' is from which Psalm?", ["Psalm 32", "Psalm 51", "Psalm 103", "Psalm 139"], 1, 3],
      ["Which Psalm is the longest in the Bible?", ["Psalm 90", "Psalm 119", "Psalm 150", "Psalm 78"], 1, 3],
      ["'Unless the Lord builds the house' opens which Psalm?", ["Psalm 127", "Psalm 121", "Psalm 133", "Psalm 23"], 0, 3],
      ["Which Psalm says God knows our thoughts from afar?", ["Psalm 23", "Psalm 139", "Psalm 91", "Psalm 103"], 1, 3],
      ["Which Psalm was sung at the Passover meal?", ["Psalm 23", "Psalms 113-118 (the Hallel)", "Psalm 51", "Psalm 150"], 1, 4],
      ["'My God, my God, why have you forsaken me?' opens which Psalm?", ["Psalm 22", "Psalm 51", "Psalm 69", "Psalm 88"], 0, 4],
      ["Which Psalm is the shortest?", ["Psalm 117", "Psalm 131", "Psalm 150", "Psalm 119"], 0, 4],
      ["How many times does Psalm 136 repeat 'His love endures forever'?", ["7", "12", "26", "40"], 2, 4],
      ["Which Psalm contains the words Jesus quoted on the cross: 'Into your hands I commit my spirit'?", ["Psalm 22", "Psalm 31", "Psalm 69", "Psalm 91"], 1, 4],
      ["Psalm 110 is about…", ["A royal psalm of the priest-king", "The fall of Jerusalem", "The exodus", "The flood"], 0, 4],
      ["Which Psalm describes God's word as sweeter than honey?", ["Psalm 19", "Psalm 119", "Psalm 1", "Psalm 34"], 0, 4],
    ],
    prophets: [
      ["Which prophet was swallowed by a great fish?", ["Jonah", "Elijah", "Amos", "Joel"], 0, 1],
      ["Where did Jonah refuse to go?", ["Babylon", "Nineveh", "Jerusalem", "Tyre"], 1, 1],
      ["Which prophet was taken to heaven in a whirlwind?", ["Elijah", "Elisha", "Enoch", "Isaiah"], 0, 1],
      ["What prophet announced the birth of Jesus to Mary?", ["An angel", "The prophet Simeon", "John the Baptist", "Elizabeth"], 0, 1],
      ["Which prophet rode on a donkey that spoke?", ["Jonah", "Balaam", "Amos", "Hosea"], 1, 1],
      ["What city did Jonah preach to?", ["Jerusalem", "Nineveh", "Babylon", "Tyre"], 1, 1],
      ["Which prophet's name means 'The Lord saves'?", ["Isaiah", "Jeremiah", "Ezekiel", "Daniel"], 0, 2],
      ["Who interpreted Nebuchadnezzar's dream of a great statue?", ["Joseph", "Daniel", "Ezekiel", "Jeremiah"], 1, 2],
      ["Which prophet survived a den of lions?", ["Elijah", "Daniel", "Jeremiah", "Ezekiel"], 1, 2],
      ["Which prophet saw a vision of the valley of dry bones?", ["Isaiah", "Ezekiel", "Daniel", "Zechariah"], 1, 2],
      ["Who was the great prophet at Mount Carmel against the prophets of Baal?", ["Elisha", "Elijah", "Samuel", "Nathan"], 1, 2],
      ["Which prophet predicted the suffering servant of Isaiah 53?", ["Jeremiah", "Isaiah", "Ezekiel", "Zechariah"], 1, 2],
      ["What did the prophet Amos do before being called?", ["A fisherman", "A shepherd and fig farmer", "A tax collector", "A priest"], 1, 3],
      ["Which prophet wrote the shortest book of the Old Testament?", ["Obadiah", "Joel", "Nahum", "Haggai"], 0, 3],
      ["Which prophet saw the vision of the four living creatures by the Chebar river?", ["Daniel", "Ezekiel", "Isaiah", "Zechariah"], 1, 3],
      ["Which minor prophet describes God's complaint against Edom?", ["Jonah", "Obadiah", "Micah", "Nahum"], 1, 3],
      ["Which prophet foretold 'They will look on me, the one they have pierced'?", ["Zechariah", "Micah", "Hosea", "Joel"], 0, 4],
      ["Which prophet announced the 70 weeks prophecy about the Messiah?", ["Ezekiel", "Daniel", "Zechariah", "Haggai"], 1, 4],
      ["Which prophet's book ends with 'lest I come and strike the land with a curse'?", ["Malachi", "Zechariah", "Haggai", "Obadiah"], 0, 4],
      ["Which prophet foretold the sun turning to darkness before the day of the Lord?", ["Joel", "Amos", "Nahum", "Zephaniah"], 0, 4],
      ["Which prophet was commanded to lie on his side for 390 days?", ["Ezekiel", "Jeremiah", "Hosea", "Daniel"], 0, 4],
    ],
    jesus: [
      ["Where was Jesus born?", ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], 1, 1],
      ["Who was Jesus' earthly mother?", ["Elizabeth", "Mary", "Martha", "Anna"], 1, 1],
      ["What was Joseph's trade?", ["Fisherman", "Carpenter", "Shepherd", "Tax collector"], 1, 1],
      ["How many disciples did Jesus choose?", ["10", "12", "7", "15"], 1, 1],
      ["Where did Jesus grow up?", ["Bethlehem", "Nazareth", "Jerusalem", "Cana"], 1, 1],
      ["What did Jesus turn water into at Cana?", ["Wine", "Oil", "Milk", "Honey"], 0, 1],
      ["Who baptized Jesus?", ["Peter", "John the Baptist", "Andrew", "James"], 1, 1],
      ["How did Jesus enter Jerusalem on Palm Sunday?", ["On a horse", "On a donkey", "Walking", "On a chariot"], 1, 1],
      ["What was Jesus' first recorded miracle?", ["Feeding the 5,000", "Water into wine", "Walking on water", "Healing a blind man"], 1, 2],
      ["Who denied Jesus three times?", ["Judas", "Peter", "Thomas", "John"], 1, 2],
      ["How many loaves and fish fed the 5,000?", ["Two loaves and five fish", "Five loaves and two fish", "Seven loaves and a few fish", "One loaf and one fish"], 1, 2],
      ["Who betrayed Jesus for thirty pieces of silver?", ["Peter", "Judas Iscariot", "Caiaphas", "Herod"], 1, 2],
      ["What did Jesus say on the cross: 'Father, forgive them, for they…'", ["know not what they do", "have sinned", "are blind", "did not believe"], 0, 2],
      ["Where did Jesus pray before his arrest?", ["Mount of Olives", "Gethsemane", "Calvary", "The upper room"], 1, 2],
      ["Who rolled away the stone from Jesus' tomb?", ["An angel", "The guards", "The women", "Peter"], 0, 2],
      ["How long was Jesus in the tomb?", ["One day", "Three days", "Seven days", "Forty days"], 1, 2],
      ["Who was the tax collector who climbed a tree to see Jesus?", ["Matthew", "Zacchaeus", "Levi", "Bartimaeus"], 1, 2],
      ["What was the name of the disciple Jesus raised from the dead?", ["Lazarus", "Jairus' son", "The widow's son", "Stephen"], 0, 3],
      ["In the parable of the sower, what does the seed represent?", ["The church", "The word of God", "The Holy Spirit", "Faith"], 1, 3],
      ["Which disciple was also called Didymus?", ["Peter", "Thomas", "Nathaniel", "Philip"], 1, 3],
      ["What did Jesus write on the ground when the adulterous woman was brought?", ["Nothing is recorded", "The law", "The names of accusers", "A prophecy"], 0, 3],
      ["What was the name of the pool where Jesus healed the man of 38 years?", ["Siloam", "Bethesda", "Gihon", "Kidron"], 1, 4],
      ["Who helped carry Jesus' cross?", ["Simon of Cyrene", "Joseph of Arimathea", "A Roman soldier", "John"], 0, 3],
      ["How many times did Jesus appear after his resurrection before ascending?", ["3", "5", "10", "Many times over 40 days"], 3, 4],
      ["On which mountain did Jesus give the Great Commission?", ["Mount of Olives", "A mountain in Galilee", "Mount Sinai", "Mount Zion"], 1, 4],
      ["Which feast was being celebrated at the Last Supper?", ["Tabernacles", "Passover", "Pentecost", "Hanukkah"], 1, 4],
      ["What language did Jesus most likely speak daily?", ["Greek", "Aramaic", "Latin", "Hebrew only"], 1, 4],
      ["Who was the high priest at Jesus' trial?", ["Annas", "Caiaphas", "Gamaliel", "Nicodemus"], 1, 4],
    ],
    nt: [
      ["How many books are in the New Testament?", ["22", "24", "27", "30"], 2, 1],
      ["Who wrote the Acts of the Apostles?", ["Paul", "Luke", "Peter", "Barnabas"], 1, 1],
      ["Which Gospel comes first in the Bible?", ["Mark", "Matthew", "Luke", "John"], 1, 1],
      ["Where was Paul from?", ["Rome", "Tarsus", "Antioch", "Jerusalem"], 1, 1],
      ["Who was the first Christian martyr?", ["James", "Stephen", "Peter", "Silas"], 1, 1],
      ["What was Peter's occupation before following Jesus?", ["Tax collector", "Fisherman", "Carpenter", "Tentmaker"], 1, 1],
      ["What did the apostles receive at Pentecost?", ["Fire from heaven", "The Holy Spirit", "New robes", "Manna"], 1, 1],
      ["Which book describes the armor of God?", ["Romans", "Ephesians", "Galatians", "Colossians"], 1, 1],
      ["Who accompanied Paul on his first missionary journey?", ["Silas", "Barnabas", "Timothy", "Titus"], 1, 1],
      ["Where was Paul shipwrecked?", ["Cyprus", "Malta", "Crete", "Sicily"], 1, 2],
      ["Who was the Roman centurion who became the first Gentile convert?", ["Julius", "Cornelius", "Claudius", "Longinus"], 1, 2],
      ["Which letter is called the epistle of joy?", ["Romans", "Philippians", "Galatians", "Jude"], 1, 2],
      ["Who wrote most of the letters of the New Testament?", ["Peter", "Paul", "John", "James"], 1, 2],
      ["What was Paul's trade?", ["Fisherman", "Tentmaker", "Carpenter", "Scribe"], 1, 2],
      ["Which book of the Bible has the shortest verse, 'Jesus wept'?", ["Matthew", "John", "Mark", "Luke"], 1, 2],
      ["Which woman was a seller of purple in Philippi?", ["Priscilla", "Lydia", "Dorcas", "Phoebe"], 1, 2],
      ["Who was Timothy's grandmother, known for her sincere faith?", ["Eunice", "Lois", "Lydia", "Priscilla"], 1, 2],
      ["How many missionary journeys did Paul make?", ["Two", "Three", "Four", "Five"], 1, 2],
      ["Which Gospel opens with 'In the beginning was the Word'?", ["Matthew", "John", "Mark", "Luke"], 1, 3],
      ["Who wrote the book of Hebrews?", ["Paul", "Unknown — the author is not named", "Barnabas", "Apollos"], 1, 3],
      ["Which epistle says faith without works is dead?", ["Romans", "James", "Hebrews", "1 Peter"], 1, 3],
      ["What was the sign of the covenant in the New Testament?", ["Circumcision", "Baptism", "The rainbow", "The Sabbath"], 1, 3],
      ["Who was the jailer in Philippi converted after the earthquake?", ["A Roman citizen of Philippi", "The Philippian jailer", "Lydia's husband", "A temple guard"], 1, 3],
      ["Which two books begin with a greeting to Theophilus?", ["Luke and Acts", "Romans and Hebrews", "John and Revelation", "Mark and 2 Peter"], 0, 3],
      ["What happened to the apostle John at the end of his life?", ["He was exiled to Patmos", "He was beheaded", "He was crucified upside down", "He was stoned"], 0, 3],
      ["Which council decided Gentile converts need not be circumcised?", ["The Council of Nicaea", "The Jerusalem Council", "The Council of Antioch", "The Roman Council"], 1, 4],
      ["In Revelation, how many churches received letters?", ["Five", "Seven", "Ten", "Twelve"], 1, 4],
      ["Who wrote the Gospel account known for its orderly, researched history?", ["Matthew", "Luke", "Mark", "John"], 1, 4],
    ],
    general: [
      ["How many books are in the whole Bible?", ["39", "55", "66", "73"], 2, 1],
      ["What is the first book of the Bible?", ["Genesis", "Exodus", "Psalms", "Matthew"], 0, 1],
      ["What is the last book of the Bible?", ["Jude", "Revelation", "Malachi", "Acts"], 1, 1],
      ["What do we call the first five books of the Bible?", ["The Pentateuch", "The Gospels", "The Epistles", "The Prophets"], 0, 1],
      ["How many days of creation are described in Genesis?", ["Five", "Six", "Seven", "Ten"], 1, 1],
      ["Who was the strong man whose strength was in his hair?", ["Goliath", "Samson", "Saul", "Hercules"], 1, 1],
      ["What is the shortest verse in the Bible?", ["God is love", "Jesus wept", "Rejoice always", "Pray always"], 1, 2],
      ["What were the names of the two testaments?", ["Old and New", "First and Second", "Law and Grace", "Covenant and Promise"], 0, 2],
      ["How many days did God take to create the heavens and the earth?", ["Three", "Five", "Six", "Seven"], 2, 2],
      ["What day did God rest?", ["The sixth day", "The seventh day", "The first day", "The last day"], 1, 2],
      ["What is the 'good news' of Jesus called?", ["The parable", "The gospel", "The epistle", "The psalm"], 1, 2],
      ["Who are the twelve tribes descended from?", ["Abraham", "Jacob", "Isaac", "Moses"], 1, 2],
      ["Which disciple was a doctor?", ["Matthew", "Luke", "Mark", "John"], 1, 2],
      ["What book records Israel's journey out of Egypt?", ["Genesis", "Exodus", "Numbers", "Deuteronomy"], 1, 2],
      ["Who was the first martyr in the Bible?", ["Stephen", "Abel", "James", "John the Baptist"], 1, 2],
      ["How long did Israel wander in the wilderness?", ["20 years", "30 years", "40 years", "50 years"], 2, 2],
      ["Which city is called the city of David?", ["Jerusalem", "Bethlehem", "Hebron", "Nazareth"], 0, 3],
      ["What does the word 'Bible' mean?", ["The books", "The truth", "The story", "The word"], 0, 3],
      ["Which Gospel was likely written first?", ["Matthew", "Mark", "Luke", "John"], 1, 3],
      ["What does 'Hosanna' mean?", ["Save us, we pray", "Praise the Lord", "Peace be with you", "God is great"], 0, 3],
      ["What does 'Amen' mean?", ["So be it / truly", "Forever", "Praise", "Come, Lord"], 0, 3],
      ["What is the great theme of the book of Ruth?", ["Justice", "Redemption", "Prophecy", "War"], 1, 3],
      ["Which Old Testament book is quoted most in the New Testament?", ["Isaiah", "Psalms", "Genesis", "Deuteronomy"], 1, 4],
      ["What is the approximate span of years covered by the Old Testament?", ["About 1,000 years", "About 2,000 years", "About 4,000 years", "About 6,000 years"], 2, 4],
      ["Which biblical book never mentions God directly?", ["Jonah", "Esther", "Ruth", "Song of Songs"], 1, 4],
      ["What language was the book of Daniel partly written in?", ["Hebrew only", "Aramaic", "Greek", "Latin"], 1, 4],
      ["Who is the most mentioned woman in the Bible by name?", ["Mary", "Sarah", "Esther", "Ruth"], 0, 4],
      ["How many authors wrote the Bible over about 1,500 years?", ["About 20", "About 40", "About 66", "About 100"], 1, 4],
    ],
    deep: [
      ["What did Jesus say to the thief on the cross?", ["Repent and be baptized", "Today you will be with me in paradise", "Your sins are many", "Go in peace"], 1, 3],
      ["Which covenant promised a descendant whose throne would last forever?", ["The Abrahamic covenant", "The Davidic covenant", "The Mosaic covenant", "The Noahic covenant"], 1, 3],
      ["What is the doctrine of Christ's return called?", ["The ascension", "The second coming", "The transfiguration", "The resurrection"], 1, 2],
      ["What does 'propitiation' mean?", ["A prophecy", "Christ's sacrifice turning away God's wrath", "A parable", "The law"], 1, 4],
      ["Which book calls Jesus our great High Priest?", ["Romans", "Hebrews", "James", "Revelation"], 1, 3],
      ["What is the Greek word for 'word' in John 1:1?", ["Rhema", "Logos", "Agape", "Charis"], 1, 4],
      ["In what form did the Holy Spirit descend at Jesus' baptism?", ["Fire", "A dove", "A cloud", "A wind"], 1, 2],
      ["Which Old Testament figure is a 'type' of Christ by being lifted up for healing?", ["The bronze serpent", "The golden calf", "The brazen altar", "The mercy seat"], 0, 4],
      ["What was the veil of the temple a symbol of?", ["God's hidden face", "The separation between God and man", "The law's curse", "The temple's glory"], 1, 3],
      ["What is the 'greatest commandment' according to Jesus?", ["Honor your parents", "Love God with all your heart, soul and mind", "Do not kill", "Keep the Sabbath"], 1, 2],
      ["Which of the following is NOT one of the Ten Commandments?", ["Honor your father and mother", "Remember the Sabbath day", "Love your neighbor as yourself", "You shall not steal"], 2, 3],
      ["What does 'justification by faith' mean?", ["Faith earns salvation", "God declares us righteous through faith in Christ", "Works plus faith save", "Faith is a work"], 1, 3],
      ["How many times does the Bible describe Jesus as our advocate?", ["Once", "Twice", "Three times", "Not at all"], 0, 4],
      ["Which New Testament book describes Jesus as the 'lamb that was slain'?", ["Matthew", "Revelation", "Hebrews", "1 Peter"], 1, 3],
      ["What is the 'fear of the Lord' described as in Proverbs?", ["Dread of punishment", "The beginning of wisdom", "A sign of weakness", "An Old Testament relic"], 1, 2],
      ["Which two Old Testament figures appeared with Jesus at the Transfiguration?", ["Abraham and Isaac", "Moses and Elijah", "Elijah and Elisha", "David and Solomon"], 1, 3],
      ["What does 'grace' mean in the Bible?", ["God's earned favor", "God's unearned favor", "A church ritual", "Mercy only"], 1, 1],
    ],
    maps: [
      ["What is the longest river mentioned in the Bible?", ["The Jordan", "The Euphrates", "The Nile", "The Tigris"], 1, 2],
      ["On what mountain did Moses receive the Ten Commandments?", ["Nebo", "Sinai", "Carmel", "Zion"], 1, 1],
      ["Which sea did Peter walk on toward Jesus?", ["The Dead Sea", "The Sea of Galilee", "The Red Sea", "The Mediterranean"], 1, 1],
      ["What was the hometown of Jesus?", ["Bethlehem", "Nazareth", "Capernaum", "Jericho"], 1, 1],
      ["Where was the tower of Babel built?", ["Egypt", "Shinar", "Assyria", "Canaan"], 1, 3],
      ["Which city was Paul's hometown in Cilicia?", ["Damascus", "Tarsus", "Ephesus", "Troas"], 1, 2],
      ["What mountain was Abraham commanded to sacrifice Isaac on?", ["Moriah", "Sinai", "Carmel", "Ararat"], 0, 3],
      ["Which country did Abraham's family leave to go to Canaan?", ["Egypt", "Ur of the Chaldeans", "Babylon", "Midian"], 1, 2],
      ["Where did the ark come to rest?", ["Mount Sinai", "Mount Ararat", "Mount Nebo", "Mount Hermon"], 1, 2],
      ["What was the ancient name of Israel's northern kingdom capital?", ["Jerusalem", "Samaria", "Shechem", "Bethel"], 1, 2],
      ["How many gates does the New Jerusalem have in Revelation?", ["7", "10", "12", "24"], 2, 3],
      ["Which road did Paul travel on when he met Jesus?", ["The Appian Way", "The Damascus road", "The Jericho road", "The King's Highway"], 1, 2],
      ["Where did the battle of Armageddon get its name?", ["A valley", "The mountain of Megiddo", "A river", "A desert"], 1, 3],
      ["Which sea has no fish because of its salt content?", ["The Red Sea", "The Dead Sea", "The Sea of Galilee", "The Mediterranean"], 1, 2],
      ["Where was Jonah headed when he fled from God?", ["Nineveh", "Tarshish", "Babylon", "Egypt"], 1, 3],
      ["How long was the wall of the New Jerusalem in Revelation?", ["1,200 stadia", "144 cubits", "12,000 furlongs", "100 miles"], 1, 4],
      ["Which two cities were destroyed with Sodom?", ["Gomorrah and Admah", "Gomorrah and Zoar", "Gomorrah and Zeboiim", "Gomorrah and Sidon"], 0, 4],
      ["How far is Bethany from Jerusalem?", ["About 2 miles", "About 10 miles", "About 25 miles", "About 50 miles"], 0, 4],
    ],
  };
  Object.entries(MEGA_QUESTIONS).forEach(([key, list]) => {
    const existing = new Set(CATEGORIES[key].questions.map((q) => q[0]));
    CATEGORIES[key].questions = CATEGORIES[key].questions.concat(list.filter((q) => !existing.has(q[0])));
  });

  // ---------- batch 2 expansion (level: 1 easy, 2 regular, 3 intermediate, 4 hard) ----------
  const MEGA2_QUESTIONS = {
    ot: [
      ["Who was sold into Egypt and became its governor?", ["Joseph", "Benjamin", "Judah", "Levi"], 0, 1],
      ["What did God ask Abraham to sacrifice on Mount Moriah?", ["A lamb", "His son Isaac", "A bull", "His gold"], 1, 1],
      ["Who was the first murderer in the Bible?", ["Abel", "Cain", "Lamech", "Seth"], 1, 1],
      ["Which bird returned to Noah with an olive leaf?", ["A raven", "A dove", "An eagle", "A sparrow"], 1, 1],
      ["Who was Isaac's mother?", ["Sarah", "Hagar", "Rebekah", "Rachel"], 0, 1],
      ["What did Pharaoh dream about that Joseph interpreted?", ["Lions and bears", "Cows and grain", "Eagles and serpents", "Stars and moons"], 1, 2],
      ["Who was the mother of Ishmael?", ["Sarah", "Hagar", "Keturah", "Bilhah"], 1, 2],
      ["Which of Jacob's sons was left behind as a pledge to Egypt?", ["Simeon", "Judah", "Levi", "Naphtali"], 0, 3],
      ["What did Moses' rod become before Pharaoh?", ["A snake", "A branch of almonds", "A staff of gold", "A flame"], 0, 2],
      ["Who took over as Israel's leader after Moses died?", ["Caleb", "Joshua", "Eleazar", "Phinehas"], 1, 1],
      ["Which woman hid Moses for three months?", ["Miriam", "Jochebed", "Shiphrah", "Puah"], 1, 2],
      ["What was the sign of God's covenant with Abraham?", ["The rainbow", "Circumcision", "The sabbath", "The tabernacle"], 1, 3],
      ["Who was king of Salem and priest of God Most High?", ["Melchizedek", "Abimelech", "Jethro", "Balaam"], 0, 3],
      ["Which tribe was set apart for the priesthood?", ["Judah", "Levi", "Benjamin", "Ephraim"], 1, 2],
      ["How did Israel cross the Jordan into the promised land?", ["By a bridge", "On dry ground as the waters parted", "By boats", "Through the wilderness"], 1, 2],
      ["Who was the left-handed judge who delivered Israel?", ["Ehud", "Othniel", "Shamgar", "Barak"], 0, 4],
      ["What Nazirite vow did Samson break first?", ["Drinking wine", "Touching a dead lion", "Cutting his hair", "Eating unclean food"], 1, 4],
      ["Which grandson of Saul was shown kindness by David?", ["Mephibosheth", "Ishbosheth", "Jonathan", "Abner"], 0, 3],
      ["How long did Solomon take to build the temple?", ["Three years", "Seven years", "Twelve years", "Forty years"], 1, 4],
      ["Which king saw the writing on the wall at his feast?", ["Nebuchadnezzar", "Belshazzar", "Darius", "Cyrus"], 1, 3],
    ],
    psalms: [
      ["Psalm 100 says to enter his gates with…", ["silver", "thanksgiving", "offerings", "singing only"], 1, 1],
      ["Psalm 23: 'You prepare a table before me in the presence of…'", ["my enemies", "my friends", "the nations", "my family"], 0, 2],
      ["Psalm 46: 'Be still, and know that I am…'", ["Lord", "God", "King", "Saviour"], 1, 1],
      ["Psalm 121: 'My help comes from the Lord, who made…'", ["the hills", "heaven and earth", "the stars", "the sea"], 1, 2],
      ["Which Psalm opens 'The Lord reigns, let the earth rejoice'?", ["Psalm 93", "Psalm 97", "Psalm 100", "Psalm 145"], 1, 3],
      ["Who wrote Psalm 51, his prayer of repentance?", ["Solomon", "David", "Asaph", "Korah"], 1, 2],
      ["Psalm 91 speaks of abiding under the shadow of…", ["the temple", "the Almighty", "the wings", "the mountain"], 1, 2],
      ["Which Psalm begins 'I will bless the Lord at all times'?", ["Psalm 34", "Psalm 42", "Psalm 63", "Psalm 84"], 0, 3],
      ["Psalm 133 compares unity to oil running down…", ["Aaron's beard", "the altar", "the mountain", "the gates"], 0, 3],
      ["Which Psalm is titled 'A Song of Ascents' in the group 120-134?", ["Psalm 23", "Psalm 121", "Psalm 1", "Psalm 150"], 1, 2],
      ["Psalm 8 says God made man a little lower than…", ["the angels", "the heavens", "the beasts", "the stars"], 0, 2],
      ["Which Psalm contains 'The Lord is gracious and compassionate, slow to anger'?", ["Psalm 103", "Psalm 145", "Psalm 86", "All of these"], 3, 3],
      ["How many psalms are attributed to the sons of Korah?", ["5", "11", "20", "44"], 1, 4],
      ["Psalm 72 is attributed to whom?", ["David", "Solomon", "Moses", "Asaph"], 1, 3],
      ["Which Psalm asks God to 'search me and know my heart'?", ["Psalm 51", "Psalm 139", "Psalm 19", "Psalm 90"], 1, 2],
      ["Psalm 45 is called…", ["A wedding song", "A battle psalm", "A lament", "A psalm of ascent"], 0, 4],
    ],
    prophets: [
      ["Which prophet called down fire from heaven on Mount Carmel?", ["Elisha", "Elijah", "Isaiah", "Jeremiah"], 1, 1],
      ["Which prophet was called the 'weeping prophet'?", ["Isaiah", "Jeremiah", "Ezekiel", "Micah"], 1, 1],
      ["What was Daniel's Babylonian name?", ["Belteshazzar", "Shadrach", "Meshach", "Abednego"], 0, 2],
      ["Which prophet saw a vision of wheels within wheels?", ["Daniel", "Ezekiel", "Isaiah", "Zechariah"], 1, 3],
      ["Which prophet warned Nineveh of destruction?", ["Jonah", "Nahum", "Amos", "Obadiah"], 1, 3],
      ["What was the name of the fish that swallowed Jonah? (recorded)", ["A whale", "A great fish", "A dolphin", "A serpent"], 1, 1],
      ["Which prophet saw the Lord high and lifted up in the temple?", ["Jeremiah", "Isaiah", "Amos", "Hosea"], 1, 2],
      ["What did Isaiah see the seraphim crying?", ["Glory, glory", "Holy, holy, holy", "Worthy, worthy", "Great is the Lord"], 1, 2],
      ["Which prophet's book describes locusts as an army?", ["Amos", "Joel", "Nahum", "Zephaniah"], 1, 3],
      ["Which prophet spoke of the 'desire of all nations' coming?", ["Haggai", "Zechariah", "Malachi", "Micah"], 0, 4],
      ["Which prophet was a shepherd of Tekoa?", ["Amos", "Micah", "Hosea", "Joel"], 0, 3],
      ["Which prophet predicted Cyrus by name, 150+ years before he lived?", ["Isaiah", "Jeremiah", "Ezekiel", "Daniel"], 0, 4],
      ["Which prophet wrote the book of Lamentations?", ["Jeremiah", "Isaiah", "Ezekiel", "Daniel"], 0, 2],
      ["Which prophet foretold the virgin birth in Isaiah 7:14?", ["Isaiah", "Micah", "Hosea", "Zechariah"], 0, 2],
      ["Which prophet's name means 'burden'?", ["Amos", "Hosea", "Nahum", "Habakkuk"], 0, 4],
      ["Which prophet questioned God about injustice and waited on a watchtower?", ["Habakkuk", "Zephaniah", "Joel", "Amos"], 0, 4],
    ],
    jesus: [
      ["What was Jesus' first recorded saying at the temple as a boy?", ["Why did you seek me?", "Did you not know I must be in my Father's house?", "Peace be to you", "I am the light"], 1, 3],
      ["Which disciple was a Zealot?", ["Simon", "Matthew", "Andrew", "Thaddaeus"], 0, 2],
      ["How many baskets of leftovers after feeding the 5,000?", ["Five", "Seven", "Twelve", "Two"], 2, 2],
      ["Who anointed Jesus' feet and wiped them with her hair?", ["Martha", "Mary (the one with the alabaster jar)", "Salome", "Joanna"], 1, 2],
      ["What did Jesus say to Peter after he confessed him as the Christ?", ["Well done, good servant", "On this rock I will build my church", "Follow me", "Feed my sheep"], 1, 2],
      ["Which disciple asked 'Show us the Father'?", ["Thomas", "Philip", "Andrew", "Nathaniel"], 1, 3],
      ["Where did Jesus meet the Samaritan woman?", ["At the temple", "At Jacob's well", "At the Jordan", "In Jericho"], 1, 2],
      ["What did Jesus say to the centurion with great faith?", ["Your faith has saved you", "I have not found such faith in all Israel", "Rise and walk", "Be it done for you"], 1, 3],
      ["Which mountain saw the transfiguration?", ["Sinai", "A high mountain (traditionally Tabor)", "Carmel", "Nebo"], 1, 3],
      ["What was Jesus' cry from the cross in Aramaic?", ["Eli, Eli, lama sabachthani", "Eloi, Eloi", "Abba, Abba", "Maranatha"], 0, 3],
      ["Who was the first person to see the risen Jesus?", ["Peter", "Mary Magdalene", "John", "Mary his mother"], 1, 2],
      ["On the road to Emmaus, Jesus explained…", ["The law of Moses", "The Scriptures concerning himself", "The parables", "The future of Israel"], 1, 2],
      ["How many fish did the disciples catch at Jesus' word after his resurrection?", ["153", "100", "120", "70"], 0, 4],
      ["Which disciple is traditionally believed to have been crucified upside down?", ["Paul", "Peter", "Andrew", "Philip"], 1, 4],
      ["What did Jesus say about the Sabbath?", ["It is abolished", "The Sabbath was made for man", "It belongs to the priests", "Only fasting matters"], 1, 3],
      ["Who was the Roman governor who sentenced Jesus?", ["Pilate", "Herod", "Felix", "Festus"], 0, 1],
    ],
    nt: [
      ["What does the word 'gospel' mean?", ["Good news", "Holy book", "Teaching", "Covenant"], 0, 1],
      ["Which book of the Bible lists the fruit of the Spirit?", ["Romans", "Galatians", "Colossians", "1 John"], 1, 2],
      ["Who wrote the book of Acts as a sequel?", ["Mark", "Luke", "John", "Matthew"], 1, 2],
      ["Where did Paul write the letter to the Romans?", ["Rome", "Corinth", "Ephesus", "Jerusalem"], 1, 4],
      ["Which epistle is addressed to a slave owner about his runaway slave?", ["Titus", "Philemon", "Jude", "2 Timothy"], 1, 3],
      ["Who was Paul's young companion he left in Crete?", ["Timothy", "Titus", "Silas", "Luke"], 1, 3],
      ["How many letters did John write?", ["One", "Two", "Three", "Four"], 2, 3],
      ["Which book describes the 'armor of God' in chapter 6?", ["Ephesians", "Romans", "1 Peter", "James"], 0, 2],
      ["Who was the leader of the Jerusalem church at the council?", ["Peter", "James", "John", "Paul"], 1, 2],
      ["Which epistle is written to the 'elect lady'?", ["2 John", "3 John", "1 Peter", "Jude"], 0, 4],
      ["What was the name of Paul's nephew who saved him from a plot?", ["Timothy", "Paul's sister's son", "Barnabas", "John Mark"], 1, 4],
      ["Which church received the letter that says 'I know your works, you are neither cold nor hot'?", ["Sardis", "Laodicea", "Ephesus", "Pergamum"], 1, 3],
      ["Who wrote 1 and 2 Timothy?", ["Luke", "Paul", "Peter", "Barnabas"], 1, 2],
      ["Which book records the conversion of the Ethiopian eunuch?", ["Luke", "Acts", "Mark", "Romans"], 1, 2],
      ["Who is the 'brother of James' who wrote the shortest epistle?", ["Jude", "Simon", "Silas", "Nathanael"], 0, 3],
      ["What does 'Maranatha' mean?", ["Our Lord, come", "God is love", "Peace to all", "Grace and peace"], 0, 4],
    ],
    general: [
      ["What is the longest book in the Bible?", ["Psalms", "Isaiah", "Genesis", "Jeremiah"], 0, 2],
      ["How many chapters does Psalms have?", ["100", "120", "150", "176"], 2, 2],
      ["What is the longest verse in the Bible?", ["John 11:35", "Esther 8:9", "Psalm 119:105", "Revelation 21:4"], 1, 3],
      ["Which book has the most chapters?", ["Psalms", "Isaiah", "Genesis", "Matthew"], 0, 3],
      ["What is the oldest book in the Bible (by subject)?", ["Genesis", "Job", "Psalms", "Proverbs"], 1, 4],
      ["Which two Old Testament books are named after women?", ["Ruth and Esther", "Ruth and Naomi", "Esther and Judith", "Deborah and Ruth"], 0, 1],
      ["What is the name of the collection of the first five books in Hebrew?", ["Torah", "Talmud", "Mishnah", "Ketuvim"], 0, 3],
      ["Who is the only woman named in the book of Proverbs as a teacher?", ["Bathsheba", "King Lemuel's mother", "Abigail", "The Proverbs 31 woman"], 1, 4],
      ["Which book is a collection of love poetry?", ["Song of Songs", "Psalms", "Proverbs", "Lamentations"], 0, 1],
      ["Which book of history comes right after Judges?", ["Ruth", "1 Samuel", "Joshua", "Esther"], 0, 2],
      ["What are the four Gospels?", ["Matthew, Mark, Luke, John", "Matthew, Mark, Luke, Acts", "Matthew, John, Peter, Luke", "Mark, Luke, John, James"], 0, 1],
      ["Which epistle is placed last in the New Testament before Revelation?", ["Jude", "3 John", "Philemon", "Hebrews"], 0, 3],
      ["How many times did Jesus teach the Lord's Prayer in the Gospels?", ["Once", "Twice", "Three times", "Four times"], 1, 4],
      ["What is the book between Obadiah and Micah?", ["Jonah", "Amos", "Joel", "Nahum"], 0, 3],
      ["Which psalm number sits between 116 and 118?", ["117", "119", "115", "121"], 0, 2],
      ["What was the Bible's original Old Testament language, mostly?", ["Hebrew", "Aramaic", "Greek", "Latin"], 0, 1],
    ],
    deep: [
      ["Which covenant is called the 'covenant of salt' in scripture?", ["The priestly covenant", "The Davidic covenant", "The Noahic covenant", "The new covenant"], 0, 4],
      ["What does 'kenosis' describe?", ["Christ emptying himself", "The outpouring of the Spirit", "The crucifixion", "The ascension"], 0, 4],
      ["Which epistle calls the church 'the pillar and ground of the truth'?", ["Ephesians", "1 Timothy", "Hebrews", "Colossians"], 1, 4],
      ["Who said 'I know that my Redeemer lives'?", ["David", "Job", "Isaiah", "Solomon"], 1, 3],
      ["What is the shortest book in the New Testament?", ["2 John", "3 John", "Philemon", "Jude"], 0, 3],
      ["Which Old Testament chapter is the 'suffering servant' passage?", ["Psalm 22", "Isaiah 53", "Zechariah 12", "Jeremiah 31"], 1, 2],
      ["What does the name 'Emmanuel' mean?", ["God with us", "God is mighty", "God saves", "Prince of peace"], 0, 1],
      ["How many 'I AM' sayings are recorded in John's Gospel?", ["Five", "Seven", "Ten", "Twelve"], 1, 3],
      ["What is the 'eighth day' imagery in Scripture associated with?", ["Circumcision", "New creation", "The flood", "The Sabbath"], 1, 4],
      ["Which prophet saw the Lord as a consuming fire and a jealous God?", ["Moses", "Elijah", "Isaiah", "Daniel"], 0, 4],
      ["What does 'hesed' mean in God's covenant?", ["Wrath", "Steadfast covenant love", "Judgment", "Holiness"], 1, 2],
      ["Which book ends the Old Testament in the Christian canon?", ["Malachi", "Zechariah", "Nehemiah", "Daniel"], 0, 2],
      ["In Hebrews, who is Melchizedek compared to?", ["Abraham", "Christ", "Moses", "Aaron"], 1, 4],
      ["What is the 'great cloud of witnesses' in Hebrews 12?", ["Angels", "The faithful of old", "The apostles", "The martyrs of Rome"], 1, 3],
      ["Which Psalm is quoted most often in the New Testament?", ["Psalm 110", "Psalm 22", "Psalm 2", "Psalm 118"], 0, 4],
      ["What does 'Abba' mean?", ["Father", "Lord", "Master", "King"], 0, 1],
    ],
    maps: [
      ["Where did Elijah go to be fed by ravens?", ["The Kerith brook", "The Jordan", "The Dead Sea", "Mount Carmel"], 0, 3],
      ["What was the ancient name of Bethlehem?", ["Ephrathah", "Zion", "Salem", "Mamre"], 0, 4],
      ["Which sea did the Exodus route NOT cross?", ["The Red Sea", "The Dead Sea", "The Sea of Reeds", "None — it crossed the Red Sea"], 1, 2],
      ["Where did the Philistines live?", ["The coastal plain", "The hill country", "The Jordan valley", "The Negev desert"], 0, 2],
      ["Which city did David capture to make his capital?", ["Jerusalem", "Hebron", "Bethlehem", "Gibeah"], 0, 2],
      ["Where was Paul bitten by a viper?", ["Malta", "Cyprus", "Crete", "Rhodes"], 0, 2],
      ["What river did Naaman wash in seven times?", ["The Jordan", "The Euphrates", "The Abana", "The Pharpar"], 0, 2],
      ["Where did Jesus turn water into wine?", ["Cana of Galilee", "Capernaum", "Bethsaida", "Nain"], 0, 1],
      ["Which city was the hometown of Lazarus, Mary and Martha?", ["Bethany", "Bethlehem", "Jericho", "Emmaus"], 0, 2],
      ["Where was the sermon on the mount preached?", ["A mountain near the Sea of Galilee", "Mount Zion", "Mount Carmel", "The Mount of Olives"], 0, 2],
      ["What was the original name of the city later called Caesarea Philippi?", ["Paneas", "Dan", "Bethsaida", "Chorazin"], 0, 4],
      ["Which region was Job from?", ["Uz", "Edom", "Midian", "Sheba"], 0, 3],
      ["Where did the magi come from?", ["The east", "Egypt", "Arabia", "Persia specifically"], 0, 1],
      ["Which mountain overlooks the Dead Sea where Moses died?", ["Nebo", "Sinai", "Hermon", "Gilead"], 0, 2],
      ["What was the port city from which Jonah sailed?", ["Joppa", "Tyre", "Caesarea", "Acco"], 0, 2],
      ["How many gates did ancient Jerusalem have in Nehemiah's rebuilding?", ["Ten", "Twelve", "Eight", "Seven"], 0, 4],
    ],
  };
  Object.entries(MEGA2_QUESTIONS).forEach(([key, list]) => {
    const existing = new Set(CATEGORIES[key].questions.map((q) => q[0]));
    CATEGORIES[key].questions = CATEGORIES[key].questions.concat(list.filter((q) => !existing.has(q[0])));
  });

  // ---------- batch 3 expansion (level: 1 easy, 2 regular, 3 intermediate, 4 hard) ----------
  const MEGA3_QUESTIONS = {
    ot: [
      ["What did Joseph's brothers find in their grain sacks that alarmed them?", ["Rats", "Their silver", "Letters", "Foreign grain"], 1, 2],
      ["Who was Moses' brother and spokesperson?", ["Aaron", "Joshua", "Hur", "Eleazar"], 0, 1],
      ["Which city did Israel first defeat after Jericho?", ["Ai", "Bethel", "Gibeon", "Hebron"], 0, 2],
      ["Who hid the Israelite spies in Jericho?", ["Rahab", "Ruth", "Deborah", "Jael"], 0, 1],
      ["What did Gideon put out to test God?", ["A staff", "A fleece of wool", "A bowl of water", "A trumpet"], 1, 2],
      ["Which judge was betrayed by Delilah?", ["Gideon", "Samson", "Jephthah", "Abimelech"], 1, 1],
      ["What did Hannah dedicate to God's service?", ["Her house", "Her son Samuel", "Her flocks", "Her fields"], 1, 1],
      ["Who was the second king of Israel?", ["Saul", "David", "Solomon", "Ishbosheth"], 1, 1],
      ["What did Solomon ask God for in his dream?", ["Long life", "Wisdom", "Riches", "Victory"], 1, 2],
      ["Which queen visited Solomon to test his wisdom?", ["The queen of Egypt", "The queen of Sheba", "The queen of Tyre", "The queen of Babylon"], 1, 2],
      ["Who rebuilt the walls of Jerusalem after the exile?", ["Ezra", "Nehemiah", "Zerubbabel", "Joshua the priest"], 1, 2],
      ["What happened to Lot's wife when she looked back?", ["She vanished", "She became a pillar of salt", "She was struck blind", "She turned to stone"], 1, 1],
      ["Who was Joseph's Egyptian master?", ["Pharaoh", "Potiphar", "Reuel", "Jethro"], 1, 2],
      ["Which grandson of Abraham was renamed Israel's father of nations?", ["Ishmael", "Jacob", "Esau", "Isaac"], 1, 1],
      ["How many years did Jacob work for Rachel and Leah?", ["Seven", "Fourteen", "Twenty", "Ten"], 1, 3],
      ["Which brother of Joseph offered himself as surety for Benjamin?", ["Judah", "Reuben", "Simeon", "Levi"], 0, 3],
      ["What was the ark of the covenant's lid called?", ["The mercy seat", "The altar top", "The cover of gold", "The throne"], 0, 3],
      ["Who was struck with leprosy for challenging Moses' authority?", ["Miriam", "Aaron", "Korah", "Dathan"], 0, 3],
      ["Which city refused to join the Gibeonite treaty and was defeated by Joshua?", ["Jericho", "Ai", "Hazor", "Shiloh"], 1, 4],
      ["How long did Nehemiah take to rebuild Jerusalem's wall?", ["21 days", "52 days", "100 days", "7 years"], 1, 4],
    ],
    psalms: [
      ["Psalm 1 contrasts the righteous man with…", ["the foolish", "the wicked", "the proud", "the lazy"], 1, 1],
      ["Psalm 23 says goodness and mercy shall follow me…", ["in the temple", "all the days of my life", "in the valley", "to the gates"], 1, 1],
      ["Which Psalm says 'This is the day that the Lord has made'?", ["Psalm 100", "Psalm 118", "Psalm 150", "Psalm 23"], 1, 1],
      ["Psalm 121 says the Lord neither slumbers nor…", ["sleeps", "rests", "waits", "forgets"], 0, 1],
      ["Which Psalm is the famous 'valley of the shadow of death' psalm?", ["Psalm 22", "Psalm 23", "Psalm 51", "Psalm 90"], 1, 1],
      ["Who are the Psalms of Asaph attributed to?", ["A Levite choir leader", "David's son", "A king", "A prophet of Judah"], 0, 3],
      ["Psalm 137 begins 'By the rivers of Babylon, there we…'", ["danced", "sat down and wept", "built houses", "sang praises"], 1, 2],
      ["Which Psalm is known as the 'Psalm of the two ways'?", ["Psalm 1", "Psalm 2", "Psalm 19", "Psalm 32"], 0, 2],
      ["What does 'Selah' most likely mean?", ["A musical pause or reflection", "Forever", "Praise God", "The end"], 0, 3],
      ["Psalm 90 contrasts God's eternity with man's…", ["wisdom", "brevity", "strength", "glory"], 1, 2],
      ["How many 'Psalms of Ascent' are there (120-134)?", ["10", "12", "15", "20"], 2, 3],
      ["Which Psalm says God's mercies are 'new every morning'?", ["Psalm 23", "Psalm 103", "Lamentations 3 (not a psalm)", "Psalm 118"], 2, 3],
      ["Psalm 139 says we are 'fearfully and wonderfully…'", ["made", "formed", "born", "loved"], 0, 1],
      ["Which Psalm mentions 'the apple of your eye'?", ["Psalm 17", "Psalm 23", "Psalm 91", "Psalm 121"], 0, 4],
      ["Psalm 104 praises God for…", ["Creation", "The law", "The temple", "The covenant"], 0, 2],
      ["Which Psalm is a pure lament of one man, with no praise section?", ["Psalm 88", "Psalm 22", "Psalm 51", "Psalm 42"], 0, 4],
      ["Psalm 2 speaks of the nations raging against…", ["the king of Israel", "the Lord and his Anointed", "the prophets", "the temple"], 1, 3],
      ["Which Psalm mentions 'rocks and mountains' crying out in creation praise?", ["Psalm 148", "Psalm 100", "Psalm 96", "Psalm 8"], 0, 4],
    ],
    prophets: [
      ["Which prophet ran from God's call by boarding a ship?", ["Jonah", "Elijah", "Amos", "Nahum"], 0, 1],
      ["Which prophet performed miracles with a borrowed axe head?", ["Elijah", "Elisha", "Isaiah", "Ezekiel"], 1, 2],
      ["Which prophet's children were named Jezreel, Lo-Ruhamah and Lo-Ammi?", ["Hosea", "Amos", "Micah", "Zephaniah"], 0, 3],
      ["Which prophet saw a basket of summer fruit?", ["Amos", "Joel", "Haggai", "Nahum"], 0, 3],
      ["Which prophet wrote 'He has shown you, O man, what is good'?", ["Micah", "Amos", "Hosea", "Malachi"], 0, 2],
      ["Which prophet confronted the priests about robbing God of tithes?", ["Zechariah", "Malachi", "Haggai", "Joel"], 1, 2],
      ["Which prophet saw a flying scroll and a woman in a basket?", ["Zechariah", "Ezekiel", "Daniel", "Isaiah"], 0, 3],
      ["What did God tell Ezekiel to cook his bread over?", ["Human dung (later changed to cow's)", "Stones", "A coal fire", "The altar"], 0, 4],
      ["Which prophet's vision of the four beasts includes a leopard with four wings?", ["Daniel", "Ezekiel", "Zechariah", "Isaiah"], 0, 3],
      ["Which prophet foretold 'the sun of righteousness' rising with healing?", ["Malachi", "Micah", "Haggai", "Joel"], 0, 4],
      ["Which prophet saw the vision of the almond branch?", ["Jeremiah", "Amos", "Nahum", "Habakkuk"], 0, 4],
      ["Who was the prophetess who saw the child Jesus in the temple?", ["Anna", "Huldah", "Miriam", "Deborah"], 0, 1],
      ["Which prophet was fed by ravens at the brook Kerith?", ["Elijah", "Elisha", "John the Baptist", "Jonah"], 0, 2],
      ["Which prophet's book contains the verse 'the just shall live by his faith'?", ["Habakkuk", "Zephaniah", "Nahum", "Obadiah"], 0, 3],
      ["Which prophet served during the reign of Josiah and saw 'the day of the Lord'?", ["Zephaniah", "Haggai", "Zechariah", "Malachi"], 0, 3],
      ["Which prophet was commanded to marry a woman of unfaithfulness?", ["Hosea", "Isaiah", "Ezekiel", "Amos"], 0, 2],
      ["Which prophet had a vision of a plumb line?", ["Amos", "Micah", "Joel", "Jonah"], 0, 3],
      ["Who was the prophet at the time of the rebuilding of the temple in 520 BC?", ["Haggai", "Malachi", "Joel", "Nahum"], 0, 2],
    ],
    jesus: [
      ["In the parable of the Good Samaritan, who helped the wounded man?", ["A priest", "A Levite", "A Samaritan", "A Roman"], 2, 1],
      ["What did the father give the prodigal son when he returned?", ["A ring, robe and feast", "A field", "Silver", "A warning"], 0, 1],
      ["How many lepers returned to thank Jesus?", ["One", "Two", "Five", "All ten"], 0, 1],
      ["What did Jesus feed the 4,000 with?", ["Seven loaves and a few fish", "Five loaves and two fish", "Twelve loaves", "Manna"], 0, 2],
      ["Who climbed a sycamore tree to see Jesus?", ["Matthew", "Zacchaeus", "Bartimaeus", "Nicodemus"], 1, 1],
      ["What was Bartimaeus' condition?", ["Lame", "Blind", "Deaf", "Leprous"], 1, 1],
      ["In the parable of the talents, how many talents did the unprofitable servant hide?", ["One", "Two", "Five", "Ten"], 0, 2],
      ["What did Jesus say the greatest commandment was second to?", ["The sabbath", "Loving God with all your heart", "Tithing", "Prayer"], 1, 2],
      ["Which miracle happened at the pool of Siloam?", ["A lame man walked", "A man born blind received sight", "Water turned to wine", "A leper was cleansed"], 1, 2],
      ["How many times did Peter deny Jesus?", ["Once", "Twice", "Three times", "Four times"], 2, 1],
      ["What did the rooster do after Peter's denial?", ["Flew away", "Crowed", "Fell silent", "Sang"], 1, 1],
      ["Which parable teaches persistence in prayer?", ["The unjust judge and the widow", "The sower", "The talents", "The pearl"], 0, 3],
      ["What did Jesus write in the dirt at the woman's trial? (Scripture)", ["The law", "Nothing is recorded", "The accusers' sins", "A prophecy"], 1, 2],
      ["Which of these is a Beatitude?", ["Blessed are the rich", "Blessed are the meek", "Blessed are the strong", "Blessed are the rulers"], 1, 2],
      ["What did Jesus tell the rich young ruler to do?", ["Give to the poor and follow him", "Pray harder", "Fast forty days", "Build a synagogue"], 0, 2],
      ["Which miracle involved casting demons into pigs?", ["The Gadarene demoniac", "The Syrophoenician woman", "The boy with a spirit", "Mary Magdalene"], 0, 2],
      ["How many times did Jesus multiply bread and fish?", ["Once", "Twice", "Three times", "Four times"], 1, 3],
      ["Who asked Jesus 'What is truth?'", ["Pilate", "Herod", "Caiaphas", "The centurion"], 0, 3],
    ],
    nt: [
      ["Who replaced Judas as the twelfth apostle?", ["Matthias", "Barnabas", "Silas", "Stephen"], 0, 2],
      ["How many people believed and were baptized at Pentecost?", ["About 1,000", "About 3,000", "About 5,000", "About 10,000"], 1, 2],
      ["Who was the first Christian martyr?", ["Stephen", "James", "Peter", "Paul"], 0, 1],
      ["Who was the Ethiopian official converted by Philip?", ["A eunuch", "A soldier", "A governor", "A priest"], 0, 2],
      ["What happened to Paul on the Damascus road?", ["He fell from a horse and a bright light blinded him", "He saw Jesus in a blinding light", "He met an angel", "He was baptized"], 1, 2],
      ["Who restored Paul's sight in Damascus?", ["Barnabas", "Ananias", "Silas", "Timothy"], 1, 2],
      ["What sorcerer opposed Paul on Cyprus?", ["Simon Magus", "Elymas (Bar-Jesus)", "Balaam", "Alexander"], 1, 3],
      ["Where were believers first called Christians?", ["Jerusalem", "Antioch", "Rome", "Ephesus"], 1, 1],
      ["Who was the silversmith who started a riot against Paul in Ephesus?", ["Demetrius", "Alexander", "Tertullus", "Erastus"], 0, 3],
      ["Before which rulers did Paul testify?", ["Felix, Festus and Agrippa", "Caesar only", "Pilate and Herod", "The Sanhedrin only"], 0, 3],
      ["Where was Paul shipwrecked on the way to Rome?", ["Cyprus", "Malta", "Sicily", "Crete"], 1, 2],
      ["Which chapter of 1 Corinthians is the 'love chapter'?", ["Chapter 13", "Chapter 12", "Chapter 15", "Chapter 8"], 0, 2],
      ["Which verse says 'For by grace you have been saved through faith'?", ["Ephesians 2:8", "Romans 3:23", "John 3:16", "Titus 2:11"], 0, 2],
      ["How many fruits of the Spirit are listed in Galatians 5?", ["Seven", "Nine", "Ten", "Twelve"], 1, 2],
      ["Which book says 'All Scripture is God-breathed'?", ["Romans", "2 Timothy", "Hebrews", "James"], 1, 2],
      ["Who is the author traditionally held for the book of James?", ["James the brother of Jesus", "James the son of Zebedee", "James the Less", "James of Alphaeus"], 0, 3],
      ["Which book opens with 'In the beginning was the Word'?", ["Matthew", "John", "Genesis", "Revelation"], 1, 1],
      ["How many churches are addressed in Revelation chapters 2-3?", ["Five", "Seven", "Nine", "Twelve"], 1, 2],
    ],
    general: [
      ["How many books are in the Old Testament?", ["27", "39", "46", "66"], 1, 1],
      ["What is the longest chapter in the Bible?", ["Psalm 119", "Isaiah 53", "Genesis 1", "Matthew 5"], 0, 2],
      ["What is the middle chapter of the Bible?", ["Psalm 117", "Psalm 118", "Psalm 119", "Proverbs 1"], 1, 3],
      ["Which feast celebrates the deliverance of the Jews in Persia?", ["Passover", "Purim", "Tabernacles", "Firstfruits"], 1, 2],
      ["Which feast remembers Israel's dwelling in tents in the wilderness?", ["Passover", "Tabernacles", "Pentecost", "Unleavened Bread"], 1, 2],
      ["What does the word 'Pentecost' mean?", ["Fifty", "Harvest", "Spirit", "Praise"], 0, 3],
      ["Which two books of the Bible end with a question mark?", ["Jonah and Nahum", "Jonah and Nahum both end with questions", "Job and Jonah", "Malachi and Jonah"], 0, 3],
      ["How many years are covered from Genesis to Revelation?", ["About 1,000", "About 1,500", "About 4,000", "About 6,000"], 2, 3],
      ["Which book comes immediately before Acts?", ["Luke", "John", "Mark", "Matthew"], 1, 2],
      ["What is a 'concordance'?", ["A Bible index of words", "A commentary", "A translation", "A map book"], 0, 2],
      ["Which Old Testament character is mentioned most in the New Testament?", ["Abraham", "Moses", "David", "Elijah"], 1, 3],
      ["What does the word 'Christ' mean?", ["Anointed One", "Saviour", "King", "Teacher"], 0, 1],
      ["How many plagues are described in Revelation?", ["Seven seals, trumpets and bowls", "Ten plagues", "Twelve signs", "Three woes"], 0, 3],
      ["Which Gospel was written by a tax collector?", ["Matthew", "Mark", "Luke", "John"], 0, 2],
      ["What is the shortest book in the Old Testament?", ["Obadiah", "Joel", "Nahum", "Haggai"], 0, 3],
      ["What does 'testament' mean?", ["Covenant", "Book", "Promise", "History"], 0, 2],
      ["Who is the author of the five books of Moses called?", ["The Pentateuch", "The Talmud", "The Apocrypha", "The Septuagint"], 0, 1],
      ["What is the Septuagint?", ["The Greek translation of the Old Testament", "A Roman council", "A Hebrew commentary", "A Gospel harmony"], 0, 4],
    ],
    deep: [
      ["Which Old Testament event foreshadows baptism in 1 Peter 3?", ["The flood", "The exodus", "The Red Sea crossing", "The tabernacle"], 0, 3],
      ["What does 'paraclete' mean?", ["The Comforter/Advocate (Holy Spirit)", "The accuser", "The messenger", "The intercessor only"], 0, 4],
      ["Which doctrine says God knows and chooses his people from eternity?", ["Election", "Adoption", "Justification", "Sanctification"], 0, 3],
      ["What is 'theosis' or 'deification' in Eastern theology?", ["Becoming gods", "Partaking of the divine nature by grace", "Becoming angels", "A heresy about the Trinity"], 1, 4],
      ["Which New Testament book warns against adding to or taking from its words?", ["Revelation", "Hebrews", "Jude", "2 Peter"], 0, 2],
      ["What does 'homoousios' mean?", ["Of the same substance", "Of like substance", "Of two natures", "Of one will"], 0, 4],
      ["Which council affirmed the full deity of Christ against Arianism?", ["Nicaea (325)", "Chalcedon (451)", "Constantinople (381)", "Ephesus (431)"], 0, 3],
      ["What is the 'hypostatic union'?", ["Christ's two natures in one person", "The Trinity's unity", "The union of church and state", "The marriage covenant"], 0, 4],
      ["Which Old Testament figure is explicitly called a type of Christ's resurrection in Jonah's story?", ["Jonah", "Joseph", "Moses", "Isaac"], 0, 2],
      ["What does 'atonement' literally describe?", ["Making amends / covering sin", "A festival", "A sacrifice of praise", "The last supper"], 0, 2],
      ["Which spiritual gift list mentions 'helps' and 'governments'?", ["1 Corinthians 12", "Romans 12", "Ephesians 4", "1 Peter 4"], 0, 4],
      ["What is 'progressive sanctification'?", ["Growing in holiness over a lifetime", "Instant perfection", "A doctrine of angels", "The second blessing"], 0, 3],
      ["Which book records the earliest Christian creed: 'Christ died... was buried... rose again'?", ["1 Corinthians", "Romans", "Acts", "Hebrews"], 0, 3],
      ["What does 'eschatology' study?", ["Last things", "The church", "The law", "Worship"], 0, 2],
      ["Which angel is named in Scripture besides Gabriel and Michael?", ["Raphael", "Uriel", "No other", "Samael"], 2, 4],
      ["What is the 'five solas' of the Reformation?", ["Scripture, faith, grace, Christ, glory", "Baptism, eucharist, penance, orders, unction", "Faith, hope, love, joy, peace", "Creation, fall, redemption, glorification, judgment"], 0, 4],
      ["What does 'ordo salutis' mean?", ["Order of salvation", "Order of worship", "Rule of faith", "Chain of being"], 0, 4],
      ["Which doctrine distinguishes 'general' and 'special' revelation?", ["Revelation", "Inspiration", "Illumination", "Inerrancy"], 0, 3],
    ],
    maps: [
      ["Which sea did Jesus calm with a word?", ["The Sea of Galilee", "The Dead Sea", "The Red Sea", "The Mediterranean"], 0, 1],
      ["Which town was Jesus raised in?", ["Nazareth", "Bethlehem", "Capernaum", "Cana"], 0, 1],
      ["Where did the spies see the cluster of grapes so large two men carried it?", ["Eshcol valley", "Jericho", "Hebron", "The Negev"], 0, 3],
      ["Which mountain did Elijah challenge the prophets of Baal on?", ["Mount Carmel", "Mount Sinai", "Mount Nebo", "Mount Gilboa"], 0, 2],
      ["What river did the Syrian army commander Naaman wash in?", ["The Jordan", "The Euphrates", "The Nile", "The Tigris"], 0, 1],
      ["Where was the temple built?", ["Mount Moriah in Jerusalem", "Mount Sinai", "Mount Carmel", "Mount Hermon"], 0, 2],
      ["Which country did the exodus begin in?", ["Egypt", "Canaan", "Assyria", "Babylon"], 0, 1],
      ["Where did Jacob wrestle with the angel?", ["The ford of Jabbok (Peniel)", "Bethel", "Beersheba", "Shechem"], 0, 3],
      ["Which wilderness did Israel wander in for 40 years?", ["The wilderness of Paran/Zin region", "The wilderness of Shur only", "The Arabian desert", "The Sinai peninsula"], 0, 3],
      ["Where was Moses buried?", ["On Mount Nebo", "On Mount Sinai", "In Hebron", "In the Jordan valley"], 0, 2],
      ["Which city is known as the 'city of palms'?", ["Jericho", "Bethlehem", "Jerusalem", "Ai"], 0, 3],
      ["Where did David hide from Saul in a cave?", ["En Gedi", "Bethlehem", "Gilgal", "Gath"], 0, 3],
      ["Which river did Ezekiel have his vision by?", ["The Chebar", "The Jordan", "The Euphrates", "The Nile"], 0, 3],
      ["Where was the apostle John exiled?", ["Patmos", "Crete", "Cyprus", "Rhodes"], 0, 1],
      ["Which town did the two disciples walk from to Emmaus?", ["Jerusalem", "Bethany", "Jericho", "Nazareth"], 0, 2],
      ["Where did the angel Gabriel appear to Mary?", ["Nazareth", "Bethlehem", "Jerusalem", "Ein Karem"], 0, 1],
      ["Which city was the capital of Assyria?", ["Nineveh", "Babylon", "Ur", "Haran"], 0, 2],
      ["Where did Abraham settle with his tents under the oaks of Mamre?", ["Hebron", "Beersheba", "Shechem", "Bethel"], 0, 3],
    ],
  };
  Object.entries(MEGA3_QUESTIONS).forEach(([key, list]) => {
    const existing = new Set(CATEGORIES[key].questions.map((q) => q[0]));
    CATEGORIES[key].questions = CATEGORIES[key].questions.concat(list.filter((q) => !existing.has(q[0])));
  });

  // ---------- batch 4 expansion (level: 1 easy, 2 regular, 3 intermediate, 4 hard) ----------
  const MEGA4_QUESTIONS = {
    ot: [
      ["Who walked with God and was taken without dying?", ["Enoch", "Elijah", "Moses", "Noah"], 0, 2],
      ["What did God place at Eden's east to guard it?", ["Angels", "Cherubim and a flaming sword", "A wall of fire", "A great chasm"], 1, 2],
      ["What was the name of Cain's city?", ["Enoch", "Nod", "Babel", "Seth"], 0, 4],
      ["How many of each clean animal entered the ark?", ["Two", "Seven pairs", "Ten", "Fourteen pairs"], 1, 3],
      ["Who was the father of many nations, renamed by God?", ["Abram/Abraham", "Isaac", "Jacob", "Lot"], 0, 1],
      ["What did Jacob see in his dream at Bethel?", ["A ladder to heaven with angels", "A burning bush", "A great tree", "A city of gold"], 0, 1],
      ["Which of Jacob's wives was the mother of Joseph?", ["Leah", "Rachel", "Bilhah", "Zilpah"], 1, 2],
      ["Who interpreted Joseph's dreams in prison?", ["Pharaoh", "Joseph", "The chief baker", "Potiphar"], 1, 1],
      ["What was the sign of the Passover on the doorposts?", ["Salt", "Blood of a lamb", "Oil", "Grain"], 1, 1],
      ["What led Israel through the wilderness by day?", ["A pillar of cloud", "A pillar of fire", "An angel", "A star"], 0, 2],
      ["Who held up Moses' hands during the battle with Amalek?", ["Aaron and Hur", "Joshua and Caleb", "Aaron and Miriam", "Jethro"], 0, 3],
      ["What did the spies bring back from Canaan besides grapes?", ["Dates", "Pomegranates and figs", "Olives", "Wheat"], 1, 3],
      ["Who were the only two adult spies to enter the promised land?", ["Caleb and Joshua", "Moses and Aaron", "Joshua and Eleazar", "Caleb and Othniel"], 0, 2],
      ["What happened at the waters of Meribah?", ["Moses struck the rock in anger", "The waters turned sweet", "The Jordan parted", "Manna first fell"], 0, 3],
      ["Who hid the two spies in Jericho?", ["Rahab", "Ruth", "Deborah", "Jael"], 0, 1],
      ["What made the sun stand still in Joshua's battle?", ["Joshua's prayer", "Moses' rod", "The ark", "A trumpet blast"], 0, 2],
      ["Who killed Sisera with a tent peg?", ["Jael", "Deborah", "Ruth", "Miriam"], 0, 2],
      ["What was the name of Ruth's kinsman-redeemer?", ["Boaz", "Obed", "Mahlon", "Elimelech"], 0, 1],
      ["Who was Eli's faithful replacement as judge?", ["Samuel", "Saul", "David", "Nathan"], 0, 1],
      ["What did the Philistines' god Dagon do before the ark?", ["Bowed and broke", "Burned", "Spoke", "Vanished"], 0, 3],
      ["Whose life did David spare in the cave at En Gedi?", ["Saul's", "Absalom's", "Goliath's", "Abner's"], 0, 2],
      ["Who was Nabal's wise wife?", ["Abigail", "Michal", "Bathsheba", "Rizpah"], 0, 2],
      ["How did Solomon decide between the two mothers?", ["Offered to split the baby", "Asked for witnesses", "Cast lots", "Dreamed the answer"], 0, 2],
      ["Who seized Naboth's vineyard for the king?", ["Ahab and Jezebel", "David", "Jeroboam", "Omri"], 0, 3],
      ["How many years were added to Hezekiah's life?", ["10", "15", "20", "7"], 1, 2],
      ["Who found the book of the law during temple repairs?", ["Josiah's workers", "Hezekiah", "Jeremiah", "Ezra"], 0, 3],
      ["Who issued the decree allowing the Jews to return from exile?", ["Cyrus of Persia", "Nebuchadnezzar", "Darius the Mede", "Artaxerxes"], 0, 2],
      ["What did Haman build for Mordecai?", ["A gallows", "A prison", "A pit", "A furnace"], 0, 2],
    ],
    psalms: [
      ["Psalm 23's shepherd leads beside still waters to…", ["restore my soul", "feed my flock", "wash my feet", "test my faith"], 0, 1],
      ["Which Psalm says 'I will praise you, for I am fearfully and wonderfully made'?", ["Psalm 139", "Psalm 100", "Psalm 8", "Psalm 150"], 0, 1],
      ["Psalm 51 was written after David's sin with…", ["Bathsheba", "The census", "Saul", "Nabal"], 0, 2],
      ["Which Psalm begins 'The Lord is my rock, my fortress'?", ["Psalm 18", "Psalm 23", "Psalm 46", "Psalm 91"], 0, 3],
      ["Psalm 37 says the meek shall inherit…", ["the earth", "the kingdom", "blessing", "life"], 0, 2],
      ["Which Psalm says 'I was glad when they said unto me, let us go into the house of the Lord'?", ["Psalm 122", "Psalm 100", "Psalm 84", "Psalm 133"], 0, 3],
      ["Psalm 103 says God removes our sins as far as…", ["east is from west", "north from south", "heaven from earth", "dawn from dusk"], 0, 1],
      ["Which Psalm describes the fool who says there is no God?", ["Psalm 14", "Psalm 53", "Psalm 1", "Both 14 and 53"], 3, 3],
      ["Psalm 42 compares the soul's thirst to…", ["a deer panting for water", "a dry land", "a parched desert", "an empty well"], 0, 2],
      ["Which Psalm begins 'God is our refuge and strength, a very present help in trouble'?", ["Psalm 46", "Psalm 23", "Psalm 91", "Psalm 121"], 0, 1],
      ["Psalm 91 promises protection under his…", ["wings", "tent", "hand", "shield"], 0, 1],
      ["Which Psalm is used at the start of many worship services: 'Make a joyful noise'?", ["Psalm 100", "Psalm 95", "Psalm 150", "Psalm 98"], 0, 2],
      ["Psalm 131 compares the soul to…", ["a weaned child", "a sparrow", "a river", "a mountain"], 0, 4],
      ["Which Psalm says 'As for man, his days are like grass'?", ["Psalm 103", "Psalm 90", "Psalm 39", "Psalm 102"], 0, 3],
      ["Psalm 19 says the heavens declare…", ["the glory of God", "the works of God", "the word of God", "the name of God"], 0, 1],
      ["Which Psalm records 'I said in my haste, all men are liars'?", ["Psalm 116", "Psalm 31", "Psalm 40", "Psalm 56"], 0, 4],
      ["Psalm 23's final promise: 'I will dwell in the house of the Lord…'", ["forever", "for many years", "all my days", "when I die"], 0, 1],
      ["Which Psalm says 'Delight yourself in the Lord and he will give you the desires of your heart'?", ["Psalm 37", "Psalm 23", "Psalm 27", "Psalm 34"], 0, 2],
      ["Psalm 8 asks 'What is man that you are…'", ["mindful of him", "angry with him", "patient with him", "kind to him"], 0, 2],
      ["Which Psalm begins 'Give thanks to the Lord, for he is good'?", ["Psalm 106", "Psalm 107", "Psalm 118", "Psalm 136"], 1, 2],
    ],
    prophets: [
      ["Which prophet was thrown into a cistern by his enemies?", ["Jeremiah", "Isaiah", "Daniel", "Amos"], 0, 2],
      ["Which prophet saw a vision of the temple with water flowing from its threshold?", ["Ezekiel", "Zechariah", "Haggai", "Malachi"], 0, 3],
      ["What was the name of Daniel's three friends in Babylon?", ["Shadrach, Meshach and Abednego", "Hananiah, Mishael and Azariah", "Both are correct", "None of these"], 2, 2],
      ["Which prophet announced that 'the silver is mine and the gold is mine'?", ["Haggai", "Zechariah", "Malachi", "Joel"], 0, 4],
      ["Which prophet saw a vision of a man with a measuring line?", ["Zechariah", "Ezekiel", "Amos", "Jeremiah"], 0, 3],
      ["Which prophet's name means 'the Lord remembers'?", ["Zechariah", "Jeremiah", "Hosea", "Micah"], 0, 3],
      ["Which prophet was a priest as well as a prophet in exile?", ["Ezekiel", "Jeremiah", "Daniel", "Zechariah"], 0, 2],
      ["What was Jonah's message to Nineveh?", ["Forty days and Nineveh shall be overthrown", "Repent or perish", "The flood is coming", "God is coming in judgment"], 0, 2],
      ["Which prophet foretold that Bethlehem would produce a ruler?", ["Micah", "Isaiah", "Hosea", "Amos"], 0, 2],
      ["Which prophet said 'Woe is me, for I am undone'?", ["Isaiah", "Jeremiah", "Ezekiel", "Hosea"], 0, 2],
      ["Which prophet wore an iron yoke as a sign?", ["Jeremiah", "Ezekiel", "Hosea", "Isaiah"], 0, 3],
      ["Which prophet was commanded not to mourn for his wife as a sign?", ["Ezekiel", "Hosea", "Jeremiah", "Amos"], 0, 4],
      ["Which prophet saw a valley of dry bones breathe again?", ["Ezekiel", "Daniel", "Joel", "Zechariah"], 0, 1],
      ["What did Daniel's friends refuse to bow to?", ["A golden image", "A statue of Baal", "The king himself", "A sacred tree"], 0, 1],
      ["Which prophet wrote of 'the day of the Lord' as darkness and not light?", ["Amos", "Joel", "Zephaniah", "Obadiah"], 0, 3],
      ["Which prophet ministered during the exile in Babylon among captives?", ["Ezekiel", "Isaiah", "Micah", "Nahum"], 0, 2],
      ["Which prophet's name means 'the Lord is my God'?", ["Elijah", "Elisha", "Isaiah", "Joel"], 0, 3],
      ["Which prophet saw a vision of the angel of the Lord among myrtle trees?", ["Zechariah", "Haggai", "Malachi", "Ezekiel"], 0, 4],
      ["Which prophet was commanded to take a scroll and write on it?", ["Jeremiah", "Baruch", "Ezekiel", "Isaiah"], 0, 3],
      ["Which prophet's book records 'The Lord is in his holy temple; let all the earth keep silence'?", ["Habakkuk", "Zephaniah", "Nahum", "Joel"], 0, 3],
    ],
    jesus: [
      ["What did Jesus call himself in the 'I AM' sayings? (Which is NOT one)", ["The door", "The true vine", "The great shepherd", "The light of the world"], 2, 2],
      ["In the parable of the lost sheep, how many were left?", ["99", "100", "10", "70"], 0, 1],
      ["What did the woman at the well leave behind when she went to tell the town?", ["Her water jar", "Her shawl", "Her money", "Her veil"], 0, 3],
      ["Which disciple walked on water but began to sink?", ["Peter", "John", "Andrew", "James"], 0, 1],
      ["What did Jesus say about the little children?", ["Let them come to me", "Send them away", "They must fast", "They cannot follow"], 0, 1],
      ["Which miracle raised the widow's son at Nain?", ["Jesus touched the coffin", "Jesus prayed loudly", "Jesus sent the disciples", "Jesus spoke from afar"], 0, 2],
      ["What was the sign over Jesus' cross?", ["King of the Jews", "Son of God", "Prophet of Nazareth", "Saviour"], 0, 1],
      ["Which disciple did Jesus love (traditionally John) at the Last Supper?", ["The one reclining at his side", "Peter", "James", "Thomas"], 0, 2],
      ["What did Jesus wash at the Last Supper?", ["The disciples' feet", "The disciples' hands", "The cups", "The floor"], 0, 1],
      ["How many pieces of silver was Jesus betrayed for?", ["Thirty", "Fifty", "Ten", "One hundred"], 0, 1],
      ["What did Judas do with the money after betraying Jesus?", ["Threw it in the temple", "Bought a field", "Gave it to the poor", "Kept it"], 0, 1],
      ["Who denied knowing Jesus three times?", ["Peter", "John", "Thomas", "Judas"], 0, 1],
      ["What did the soldiers place on Jesus' head?", ["A crown of thorns", "A golden crown", "A helmet", "A linen cloth"], 0, 1],
      ["Who helped carry Jesus' cross?", ["Simon of Cyrene", "A soldier", "Peter", "Barabbas"], 0, 1],
      ["What did Jesus say to the thief on the cross?", ["Today you will be with me in paradise", "Repent", "Your sins are forgiven", "Follow me"], 0, 2],
      ["What did the centurion say at Jesus' death?", ["Surely this was the Son of God", "He was innocent", "The king is dead", "What have we done"], 0, 2],
      ["Who rolled away the stone?", ["An angel", "The guards", "The women", "Peter and John"], 0, 1],
      ["To whom did Jesus first appear after rising?", ["Mary Magdalene", "Peter", "His mother", "John"], 0, 2],
      ["What did Jesus say to Thomas?", ["Reach out your hand", "Do not disbelieve but believe", "Peace be with you", "Both first and second"], 3, 3],
      ["On what day did the Holy Spirit come?", ["Pentecost", "Passover", "Tabernacles", "The Sabbath"], 0, 1],
    ],
    nt: [
      ["What happened at Pentecost?", ["The Spirit came with wind and fire", "An earthquake", "A great rain", "The temple was cleansed"], 0, 1],
      ["What language did the apostles speak at Pentecost?", ["The languages of the nations", "Greek only", "Hebrew only", "Latin"], 0, 2],
      ["Who preached the sermon at Pentecost?", ["Peter", "Paul", "Stephen", "James"], 0, 1],
      ["What did Peter and John heal at the temple gate?", ["A lame man", "A blind man", "A leper", "A deaf man"], 0, 1],
      ["Which gate was the lame man at?", ["Beautiful", "Golden", "Sheep", "Water"], 0, 2],
      ["Who was struck dead for lying about the price of land?", ["Ananias and Sapphira", "Simon and Cleopas", "Aquila and Priscilla", "Judas and Silas"], 0, 2],
      ["Who baptized the Ethiopian eunuch?", ["Philip", "Peter", "Paul", "Barnabas"], 0, 1],
      ["What was the Ethiopian reading when Philip met him?", ["Isaiah", "Psalms", "Genesis", "Jeremiah"], 0, 2],
      ["What did Paul do before his conversion?", ["Persecuted Christians", "Fished", "Collected taxes", "Made tents"], 0, 1],
      ["How did Paul escape Damascus?", ["Lowered in a basket", "Through a gate", "On a horse", "By boat"], 0, 2],
      ["Who was Paul's first missionary partner?", ["Barnabas", "Silas", "Timothy", "Luke"], 0, 1],
      ["What did Paul and Silas do in prison at Philippi?", ["Sang hymns", "Slept", "Planned escape", "Wrote letters"], 0, 1],
      ["What happened at midnight in the Philippian prison?", ["An earthquake", "A fire", "A flood", "A visitation"], 0, 1],
      ["What did the jailer ask Paul?", ["What must I do to be saved?", "Who are you?", "Why are you here?", "Can you heal me?"], 0, 2],
      ["Where did Paul debate the philosophers on Mars Hill?", ["Athens", "Corinth", "Rome", "Ephesus"], 0, 2],
      ["What did Paul find in Athens inscribed on an altar?", ["To an unknown god", "To Zeus", "To all gods", "To wisdom"], 0, 2],
      ["How long did Paul stay in Corinth?", ["18 months", "3 months", "2 years", "6 weeks"], 0, 3],
      ["Who were Paul's fellow tentmakers in Corinth?", ["Aquila and Priscilla", "Silas and Timothy", "Barnabas and Mark", "Luke and Titus"], 0, 2],
      ["What happened to the sorcerer Elymas?", ["He was struck blind", "He was struck dumb", "He fell dead", "He was baptized"], 0, 2],
      ["Which of Paul's letters is the longest?", ["Romans", "1 Corinthians", "Ephesians", "Hebrews"], 0, 2],
    ],
    general: [
      ["How many books did Moses write?", ["Five", "Four", "Six", "Ten"], 0, 1],
      ["What is the first book of the New Testament?", ["Matthew", "Mark", "Luke", "John"], 0, 1],
      ["Which two books record Israel's history after Moses?", ["Joshua and Judges", "Ruth and Esther", "Kings and Chronicles", "Ezra and Nehemiah"], 0, 2],
      ["What does 'Genesis' mean?", ["Beginning", "Exodus", "Covenant", "Creation"], 0, 1],
      ["What does 'Exodus' mean?", ["Departure", "Arrival", "Wandering", "Covenant"], 0, 2],
      ["What does 'Deuteronomy' mean?", ["Second law", "First law", "New covenant", "Teaching"], 0, 3],
      ["Which book tells of the rebuilding of the wall and revival under Ezra?", ["Nehemiah", "Esther", "Ezra only", "Daniel"], 0, 1],
      ["What is the last book of the Old Testament?", ["Malachi", "Zechariah", "Nehemiah", "Esther"], 0, 2],
      ["How many chapters are in the book of Revelation?", ["22", "24", "20", "28"], 0, 2],
      ["Which Gospel has the most chapters?", ["Matthew", "Luke", "John", "Mark"], 1, 3],
      ["What is the shortest Gospel?", ["Mark", "Matthew", "Luke", "John"], 0, 2],
      ["Which book comes after Malachi in the Bible?", ["Matthew", "None — it ends the OT", "Psalms", "Revelation"], 0, 2],
      ["What is the name of the first five books together?", ["The Pentateuch", "The Gospels", "The Writings", "The Prophets"], 0, 1],
      ["Which king wrote most of Proverbs?", ["Solomon", "David", "Hezekiah", "Lemuel"], 0, 1],
      ["Who wrote the book of Ecclesiastes?", ["Solomon (the Preacher)", "David", "Moses", "Job"], 0, 2],
      ["What is the shortest verse in the Bible?", ["Jesus wept", "God is love", "Pray continually", "Rejoice always"], 0, 1],
      ["What is the shortest chapter in the Bible?", ["Psalm 117", "Psalm 23", "John 11", "1 Corinthians 13"], 0, 2],
      ["How many times is the word 'faith' mentioned in Hebrews 11?", ["About 24", "Exactly 12", "About 40", "7"], 0, 4],
      ["What does 'Hosanna' mean?", ["Save now", "Praise the Lord", "Glory to God", "Hallelujah"], 0, 2],
      ["What does 'Hallelujah' mean?", ["Praise the Lord", "God is great", "The Lord saves", "Holy is God"], 0, 1],
    ],
    deep: [
      ["Which covenant promised the land to Abraham's descendants?", ["The Abrahamic covenant", "The Mosaic covenant", "The new covenant", "The priestly covenant"], 0, 1],
      ["What is the Mosaic covenant's central document?", ["The law (Torah)", "The Psalms", "The prophets", "The temple"], 0, 2],
      ["Which covenant promised a new heart?", ["The new covenant", "The Davidic covenant", "The Noahic covenant", "The Mosaic covenant"], 0, 2],
      ["What does 'justification' mean theologically?", ["Being declared righteous", "Being made holy", "Being forgiven only", "Being elected"], 0, 1],
      ["What does 'glorification' mean?", ["Final transformation at resurrection", "Instant perfection now", "Receiving a crown", "Being canonized"], 0, 2],
      ["What is 'original sin'?", ["The inherited sinful condition from Adam", "The first murder", "The first lie", "Adam's excuse"], 0, 2],
      ["What does 'imputation' of Christ's righteousness mean?", ["His righteousness is credited to believers", "His power is transferred", "His law is kept for us", "His crown is shared"], 0, 2],
      ["Which doctrine says the Bible is without error in all it affirms?", ["Inerrancy", "Infallibility", "Inspiration", "Authority"], 0, 3],
      ["What is 'hermeneutics'?", ["The science of interpretation", "The study of heresy", "The study of angels", "The art of preaching"], 0, 2],
      ["What is 'exegesis'?", ["Drawing meaning out of a text", "Reading into a text", "Translating a text", "Memorizing a text"], 0, 3],
      ["What is 'eisegesis'?", ["Reading meaning into a text", "Drawing meaning out", "Correct translation", "Textual criticism"], 0, 3],
      ["Which angel is called the 'archangel' in Jude?", ["Michael", "Gabriel", "Raphael", "Uriel"], 0, 3],
      ["What does 'Satan' mean?", ["The adversary", "The deceiver", "The fallen one", "The tempter"], 0, 2],
      ["What was Satan's original estate according to tradition from Ezekiel 28?", ["An anointed cherub", "An archangel", "A seraph", "A throne bearer"], 0, 3],
      ["What does 'Amen' mean?", ["Truly, so be it", "Forever", "Praise", "Hallelujah"], 0, 1],
      ["What does 'grace' mean?", ["Unmerited favor", "Merit", "Mercy alone", "Justice"], 0, 1],
      ["Which is a fruit of the Spirit, not a gift?", ["Peace", "Healing", "Prophecy", "Tongues"], 0, 1],
      ["What is 'regeneration'?", ["The new birth by the Spirit", "Baptism", "Church membership", "Moral reform"], 0, 2],
      ["What does 'Trinity' mean?", ["Three persons, one God", "Three gods", "One person, three modes", "Three eras of God"], 0, 1],
      ["Which council defined the two natures of Christ in one person?", ["Chalcedon", "Nicaea", "Ephesus", "Trent"], 0, 3],
    ],
    maps: [
      ["Where did the exodus route begin?", ["Rameses in Egypt", "Jerusalem", "Sinai", "Goshen only"], 0, 2],
      ["Which body of water did the exodus NOT cross?", ["The Red Sea", "The Dead Sea", "The Sea of Reeds", "None — all were crossed"], 1, 2],
      ["Where did the Israelites first encamp after crossing the sea?", ["Marah", "Elim", "Sinai", "Rephidim"], 0, 3],
      ["What was the oasis with twelve springs?", ["Elim", "Marah", "Kadesh", "Eshcol"], 0, 3],
      ["Where did the spies set out from?", ["Kadesh Barnea", "Jericho", "Hebron", "Shittim"], 0, 3],
      ["Which mountain did Moses strike for water?", ["Horeb/Sinai", "Nebo", "Carmel", "Hermon"], 0, 2],
      ["Where was the tabernacle first set up in the promised land?", ["Shiloh", "Jerusalem", "Gibeah", "Bethel"], 0, 3],
      ["Which city did David first rule from?", ["Hebron", "Jerusalem", "Bethlehem", "Ziklag"], 0, 2],
      ["What was the ancient name of Jerusalem?", ["Jebus", "Salem", "Zion", "Moriah"], 0, 3],
      ["Where did Solomon's temple stand?", ["Mount Moriah", "Mount Zion", "Mount of Olives", "Mount Scopus"], 0, 2],
      ["Where was Jesus baptized?", ["The Jordan river", "The Sea of Galilee", "The Dead Sea", "The brook Kidron"], 0, 1],
      ["Which city was the home of Mary, Martha and Lazarus?", ["Bethany", "Bethlehem", "Bethsaida", "Jericho"], 0, 2],
      ["Where did the ascension take place?", ["The Mount of Olives", "Mount Zion", "Galilee", "The temple"], 0, 2],
      ["Which city did Philip preach in Samaria?", ["Samaria", "Sychar", "Shechem", "Bethel"], 0, 3],
      ["Where did Peter raise Dorcas (Tabitha)?", ["Joppa", "Lydda", "Caesarea", "Antioch"], 0, 3],
      ["Which city was the Roman capital of Judea?", ["Caesarea", "Jerusalem", "Joppa", "Hebron"], 0, 3],
      ["Where did Paul study under Gamaliel?", ["Jerusalem", "Tarsus", "Athens", "Rome"], 0, 2],
      ["Which island was Paul shipwrecked near?", ["Malta", "Cyprus", "Crete", "Sicily"], 0, 2],
      ["Where did the book of Revelation's author see his visions?", ["Patmos", "Ephesus", "Smyrna", "Rome"], 0, 1],
      ["Which sea lies between Israel and Jordan?", ["The Dead Sea", "The Sea of Galilee", "The Red Sea", "The Mediterranean"], 0, 2],
    ],
  };
  Object.entries(MEGA4_QUESTIONS).forEach(([key, list]) => {
    const existing = new Set(CATEGORIES[key].questions.map((q) => q[0]));
    CATEGORIES[key].questions = CATEGORIES[key].questions.concat(list.filter((q) => !existing.has(q[0])));
  });

  // ---------- batch 5 top-up (level: 1-4) ----------
  const MEGA5_QUESTIONS = {
    prophets: [
      ["Which prophet saw a vision of a valley of very dry bones?", ["Ezekiel", "Daniel", "Isaiah", "Zechariah"], 0, 2],
      ["Which prophet was a shepherd before God called him?", ["Amos", "Micah", "Hosea", "Joel"], 0, 1],
      ["Which prophet was told to 'go, take for yourself a wife of harlotry'?", ["Hosea", "Isaiah", "Ezekiel", "Amos"], 0, 2],
      ["Which prophet spoke of the valley of decision?", ["Joel", "Amos", "Obadiah", "Nahum"], 0, 3],
      ["Which prophet saw a vision of a basket of ripe fruit?", ["Amos", "Jeremiah", "Micah", "Zephaniah"], 0, 3],
    ],
    jesus: [
      ["What did Jesus multiply to feed the 4,000?", ["Seven loaves and a few small fish", "Five loaves and two fish", "Twelve loaves", "Ten loaves"], 0, 2],
    ],
    general: [
      ["Which book of the Bible has exactly one chapter?", ["Philemon, 2 John, 3 John, Jude and Obadiah", "Jude only", "Philemon only", "2 John only"], 0, 3],
    ],
    deep: [
      ["What does 'Christology' study?", ["The person and work of Christ", "The church", "The Holy Spirit", "The end times"], 0, 2],
      ["What does 'pneumatology' study?", ["The Holy Spirit", "The church", "Salvation", "The Bible"], 0, 3],
      ["What does 'ecclesiology' study?", ["The church", "The Holy Spirit", "The law", "The last things"], 0, 2],
      ["What does 'soteriology' study?", ["Salvation", "The church", "The Bible", "Angels"], 0, 2],
      ["What does 'bibliology' study?", ["The doctrine of the Bible", "The doctrine of God", "The doctrine of man", "The doctrine of sin"], 0, 3],
      ["What does 'hamartiology' study?", ["The doctrine of sin", "The doctrine of grace", "The doctrine of angels", "The doctrine of the church"], 0, 4],
    ],
    maps: [
      ["Where did Israel camp at the foot of Mount Sinai?", ["The Sinai wilderness", "Kadesh Barnea", "Rephidim", "Elim"], 0, 2],
      ["Which city was the hometown of the prophet Samuel's family?", ["Ramah", "Shiloh", "Gibeah", "Bethlehem"], 0, 3],
      ["Where did the battle of Jericho take place?", ["By the Jordan near Jericho", "On Mount Carmel", "In the Valley of Elah", "At Ai"], 0, 1],
      ["Where did David fight Goliath?", ["The Valley of Elah", "The Valley of Jezreel", "The Kidron valley", "The plain of Jericho"], 0, 2],
      ["Which city did Jonah sail from before boarding the ship to Tarshish?", ["Joppa", "Tyre", "Sidon", "Acco"], 0, 3],
    ],
  };
  Object.entries(MEGA5_QUESTIONS).forEach(([key, list]) => {
    const existing = new Set(CATEGORIES[key].questions.map((q) => q[0]));
    CATEGORIES[key].questions = CATEGORIES[key].questions.concat(list.filter((q) => !existing.has(q[0])));
  });

  // ---------- batch 6 expansion (toward 2,000; level: 1-4) ----------
  const MEGA6_QUESTIONS = {
    ot: [
      ["What did God create on the fourth day?", ["Fish and birds", "Sun, moon and stars", "Land and sea", "Man"], 1, 1],
      ["What did God create on the fifth day?", ["Birds and sea creatures", "Animals and man", "Light", "Plants"], 0, 1],
      ["What did God create on the sixth day?", ["Animals and mankind", "Sun and moon", "Birds", "Plants only"], 0, 1],
      ["What did God do on the seventh day?", ["Rested", "Created angels", "Made the garden", "Judged"], 0, 1],
      ["From what did God form Adam?", ["Dust of the ground", "Clay and water", "A rib", "Stone"], 0, 1],
      ["From what did God form Eve?", ["Adam's rib", "Dust", "Water", "A tree"], 0, 1],
      ["What did the serpent tell Eve about the fruit?", ["You will not surely die", "It is bitter", "It is forbidden forever", "Eat after sunset"], 0, 1],
      ["What were the names of Noah's three sons?", ["Shem, Ham and Japheth", "Cain, Abel and Seth", "Elam, Asshur and Arphaxad", "Lot, Nahor and Haran"], 0, 2],
      ["How old was Noah when the flood began?", ["600", "500", "120", "950"], 0, 3],
      ["What did God confuse at Babel?", ["Their languages", "Their crops", "Their roads", "Their minds"], 0, 1],
      ["How old was Abraham when God first called him from Haran?", ["75", "50", "100", "90"], 0, 3],
      ["Who was Lot's father?", ["Haran", "Nahor", "Terah", "Abraham"], 0, 4],
      ["Why did Sarah laugh in the tent?", ["God promised her a son in old age", "She saw a joke", "The food was funny", "She was mocking"], 0, 2],
      ["How old was Abraham when Isaac was born?", ["100", "75", "90", "120"], 0, 2],
      ["How old was Sarah when Isaac was born?", ["90", "75", "100", "80"], 0, 3],
      ["Who found a wife for Isaac?", ["Abraham's servant", "Isaac himself", "Rebekah's father", "An angel"], 0, 2],
      ["What did Rebekah give the servant's camels?", ["Water", "Grain", "Milk", "Rest"], 0, 1],
      ["Which son did Isaac intend to bless first?", ["Esau", "Jacob", "Both equally", "Neither"], 0, 1],
      ["How did Jacob trick Isaac into blessing him?", ["Goatskins and Esau's clothes", "A disguise of hair", "A false voice only", "A written note"], 0, 2],
      ["What did Jacob see in his dream at Bethel?", ["Angels ascending and descending a ladder", "A great eagle", "A burning lamp", "A field of wheat"], 0, 1],
      ["What did Laban trick Jacob into doing?", ["Marrying Leah before Rachel", "Working for free", "Selling his flocks", "Leaving the land"], 0, 2],
      ["How long did Jacob serve Laban in total?", ["20 years", "14 years", "7 years", "40 years"], 0, 3],
      ["What was Joseph's coat famous for?", ["Many colours", "Armour", "Gold thread", "Royal purple"], 0, 1],
      ["What was Joseph's first dream?", ["Sheaves bowed to his", "Stars bowed to him", "A river rose", "Birds ate bread"], 0, 1],
      ["Who threw Joseph into the pit?", ["His brothers", "Egyptian guards", "Ishmaelite traders", "Potiphar"], 0, 1],
      ["Who bought Joseph in Egypt?", ["Potiphar", "Pharaoh", "The chief baker", "A priest"], 0, 1],
      ["What did Potiphar's wife do to Joseph?", ["Falsely accused him", "Promoted him", "Freed him", "Adopted him"], 0, 1],
      ["What did the cupbearer dream in prison?", ["A vine with three branches", "Three baskets", "Seven cows", "Seven stars"], 0, 2],
      ["What did the baker dream in prison?", ["Three baskets of bread", "A vine", "Seven ears", "A river"], 0, 1],
      ["How long did the famine last in Joseph's Egypt?", ["Seven years", "Three years", "Ten years", "Forty years"], 0, 2],
      ["In which Egyptian region did Israel settle?", ["Goshen", "Thebes", "Memphis", "On"], 0, 2],
      ["What did Joseph tell his brothers about their evil?", ["God meant it for good", "It was unforgivable", "He would revenge", "It meant nothing"], 0, 2],
      ["Who were the Hebrew midwives who feared God?", ["Shiphrah and Puah", "Miriam and Jochebed", "Deborah and Jael", "Hannah and Ruth"], 0, 3],
      ["Why did Moses flee Egypt?", ["He killed an Egyptian", "He stole bread", "He refused Pharaoh", "He married wrongly"], 0, 2],
      ["Where did Moses flee to?", ["Midian", "Canaan", "Goshen", "Edom"], 0, 2],
      ["Who was Moses' father-in-law?", ["Jethro (Reuel)", "Aaron", "Amram", "Laban"], 0, 2],
      ["What sign did God give Moses at the burning bush?", ["His rod became a snake", "His hand became leprous", "Water became blood", "Both rod and hand signs"], 3, 3],
      ["What did God tell Moses his name was?", ["I AM WHO I AM", "El Shaddai", "Adonai", "The Ancient of Days"], 0, 2],
      ["Who was Aaron's son that became high priest?", ["Eleazar", "Nadab", "Abihu", "Ithamar"], 0, 3],
      ["What happened to Nadab and Abihu?", ["They offered strange fire and died", "They fled Egypt", "They became priests", "They were exiled"], 0, 3],
    ],
    psalms: [
      ["Psalm 3 was written when David fled from…", ["Absalom", "Saul", "Goliath", "Achish"], 0, 3],
      ["Psalm 16 says God's holy one will not…", ["see corruption", "taste death", "be moved", "fall"], 0, 2],
      ["Which Psalm does Peter quote at Pentecost about the resurrection?", ["Psalm 16", "Psalm 22", "Psalm 110", "Psalm 2"], 0, 3],
      ["Psalm 22 says 'they divided my garments and…'", ["cast lots", "burned them", "sold them", "tore them"], 0, 2],
      ["Psalm 22 begins with the words Jesus quoted on the cross:", ["My God, my God", "The Lord is my shepherd", "Out of the depths", "Hear my cry"], 0, 2],
      ["Psalm 24 asks 'Who is this King of…'", ["glory", "Israel", "heaven", "kings"], 0, 2],
      ["Psalm 29 repeats 'the voice of the Lord' how many times?", ["Seven", "Three", "Ten", "Twelve"], 0, 4],
      ["Psalm 32 speaks of the blessedness of…", ["forgiven sin", "riches", "long life", "children"], 0, 2],
      ["Psalm 40 says 'I waited patiently for the…'", ["Lord", "dawn", "harvest", "answer"], 0, 2],
      ["Psalm 50 declares God owns 'the cattle on a thousand…'", ["hills", "fields", "farms", "mountains"], 0, 2],
      ["Psalm 63 was written when David was in…", ["the wilderness of Judah", "Jerusalem", "Egypt", "Babylon"], 0, 3],
      ["Psalm 63 says 'early will I…'", ["seek thee", "wake", "pray", "sing"], 0, 2],
      ["Psalm 69 says 'zeal for your house has…'", ["consumed me", "blessed me", 'kept me', 'filled me'], 0, 3],
      ["Psalm 73 records Asaph's struggle over…", ["the prosperity of the wicked", "his health", "his enemies", "drought"], 0, 3],
      ["Psalm 78 is…", ["a historical psalm of Asaph", "a wedding song", "a song of ascent", "a lament"], 0, 3],
      ["Psalm 84 says 'How lovely are your…'", ["dwelling places", "courts", "gates", "altars"], 0, 2],
      ["Psalm 92 is titled a song for…", ["the Sabbath", "Passover", "Pentecost", "the new moon"], 0, 3],
      ["Psalm 95 warns 'do not harden your…'", ["hearts", "heads", "hands", "ears"], 0, 2],
      ["Psalm 96 says 'sing to the Lord a new…'", ["song", "psalm", "hymn", "praise"], 0, 1],
      ["Psalm 99 says 'the Lord reigns; let the peoples…'", ["tremble", "sing", "bow", "rejoice"], 0, 3],
      ["Psalm 105 and 106 are…", ["history psalms", "royal psalms", "imprecatory psalms", "ascent psalms"], 0, 3],
      ["Psalm 110 says 'The Lord said to my Lord…'", ["sit at my right hand", "stand before me", "judge the earth", "rule the nations"], 0, 2],
      ["Psalm 118 says the stone the builders rejected…", ["has become the cornerstone", "was lost forever", "crushed the builders", "was replaced"], 0, 2],
      ["Psalm 119 has how many verses?", ["176", "150", "100", "119"], 0, 3],
      ["Psalm 127 says children are a heritage from…", ["the Lord", "the fathers", "the temple", "the law"], 0, 2],
      ["Psalm 130 begins 'Out of the depths I cry to you, O…'", ["Lord", "God of Israel", "Most High", "King"], 0, 2],
      ["Psalm 145 is…", ["an acrostic psalm of David", "a song of Moses", "a psalm of Korah", "a lament"], 0, 3],
      ["The final five Psalms (146-150) all begin and end with…", ["Praise the Lord", "Have mercy", "Hear me", "Give thanks"], 0, 2],
      ["Psalm 148 calls all creation to…", ["praise the Lord", "be silent", "witness judgment", "await the king"], 0, 2],
      ["Which Psalm says 'your word is a lamp to my feet'?", ["Psalm 119", "Psalm 23", "Psalm 1", "Psalm 27"], 0, 1],
      ["Psalm 27 says 'The Lord is my light and my…'", ["salvation", "strength", "shield", "song"], 0, 1],
      ["Psalm 42-43 share the refrain 'Why are you cast down, O my…'", ["soul", "heart", "spirit", "mind"], 0, 2],
      ["Psalm 91 says 'A thousand may fall at your side, ten thousand at your…'", ["right hand", "left hand", "feet", "door"], 0, 1],
      ["Psalm 103 says 'as a father pities his children, so the Lord pities…'", ["those who fear him", "all people", "the poor", "the humble"], 0, 2],
      ["Psalm 121 says 'The Lord shall preserve your going out and your coming in from this time forth and…'", ["forevermore", "always", "for a season", "to the end"], 0, 2],
      ["Psalm 139 says 'How precious also are your thoughts to me, O God! How great is the sum of…'", ["them", "your mercies", "your works", "your ways"], 0, 1],
      ["Psalm 150 calls for praise with the loud clashing…", ["cymbals", "gates", "shields", "drums"], 0, 2],
      ["Psalm 116 asks 'What shall I render to the Lord for all his benefits…'", ["toward me", "to Israel", "forever", "in heaven"], 0, 1],
      ["Psalm 46 says 'God is in the midst of her; she shall not be…'", ["moved", "ashamed", "afraid", "forsaken"], 0, 1],
      ["Psalm 34 says 'The angel of the Lord encamps around those who…'", ["fear him", "pray", "fast", "sing"], 0, 2],
    ],
    prophets: [
      ["Which prophet said 'Here am I, send me'?", ["Isaiah", "Jeremiah", "Amos", "Hosea"], 0, 1],
      ["Isaiah 1 promises 'Though your sins are like scarlet, they shall be as white as…'", ["snow", "wool", "light", "clouds"], 0, 2],
      ["Isaiah 40 begins 'Comfort, comfort my…'", ["people", "servants", "children", "prophets"], 0, 2],
      ["Isaiah 40 promises those who wait on the Lord shall renew their…", ["strength", "youth", "faith", "hope"], 0, 2],
      ["Isaiah 55 says God's thoughts are not your…", ["thoughts", "words", "deeds", "dreams"], 0, 2],
      ["Isaiah 11 describes the wolf lying down with the…", ["lamb", "lion", "ox", "child"], 0, 1],
      ["Isaiah 65 promises new heavens and a new…", ["earth", "temple", "Jerusalem", "covenant"], 0, 2],
      ["God told Jeremiah 'Before I formed you in the womb I…'", ["knew you", "chose you", "named you", "blessed you"], 0, 2],
      ["Jeremiah's vision of the potter taught that God…", ["reshapes nations like clay", "destroys all pots", "sells vessels", "collects clay"], 0, 3],
      ["Jeremiah bought a field to show…", ["God would restore Israel", "he was rich", "Babylon would fall", "war was over"], 0, 3],
      ["Jeremiah prophesied the exile would last…", ["70 years", "40 years", "100 years", "7 years"], 0, 2],
      ["Ezekiel was told to act out a siege against…", ["a brick model of Jerusalem", "Babylon", "Tyre", "Egypt"], 0, 3],
      ["Ezekiel called the prophet a…", ["watchman", "shepherd", "soldier", "herald"], 0, 3],
      ["Ezekiel 36 promises 'a new heart and a new…'", ["spirit", "law", "temple", "land"], 0, 2],
      ["Nebuchadnezzar's dream of a great tree meant…", ["his pride would be humbled", "his kingdom would grow", "a famine was coming", "his son would rule"], 0, 3],
      ["Daniel's vision of a ram and a goat represented…", ["Medo-Persia and Greece", "Egypt and Assyria", "Israel and Judah", "Rome and Greece"], 0, 4],
      ["Who explained Daniel's visions to him?", ["Gabriel", "Michael", "An angel of the Lord", "Ezekiel"], 0, 2],
      ["Daniel prayed three times a day facing…", ["Jerusalem", "Babylon", "the east", "the temple"], 0, 2],
      ["Hosea 4 says 'My people are destroyed for lack of…'", ["knowledge", "faith", "love", "prayer"], 0, 2],
      ["Joel 2 promises 'your sons and daughters shall…'", ["prophesy", "reign", "build", "teach"], 0, 2],
      ["Amos 5 says 'Let justice roll down like…'", ["waters", "rain", "a river", "thunder"], 0, 2],
      ["Micah 4 promises swords beaten into…", ["plowshares", "chains", "shields", "gates"], 0, 2],
      ["Zechariah 4 says 'Not by might, nor by power, but by my…'", ["Spirit", "word", "hand", "name"], 0, 2],
      ["Zechariah 6 speaks of a priest-king called the…", ["Branch", "Root", "Shepherd", "Star"], 0, 3],
      ["Malachi 4 promises Elijah before the great day of the…", ["Lord", "judgment", "feast", "harvest"], 0, 2],
      ["Jonah was angry when God spared…", ["Nineveh", "Tarshish", "Israel", "the sailors"], 0, 2],
      ["What plant shaded Jonah, then withered?", ["A gourd/vine", "A fig tree", "An olive tree", "A palm"], 0, 3],
      ["Nahum's book is a prophecy against…", ["Nineveh", "Babylon", "Edom", "Tyre"], 0, 2],
      ["Obadiah's book is a prophecy against…", ["Edom", "Egypt", "Assyria", "Moab"], 0, 2],
      ["Zephaniah prophesied during the reign of…", ["Josiah", "Hezekiah", "Manasseh", "Jehoiakim"], 0, 3],
      ["Haggai urged the people to rebuild…", ["the temple", "the walls", "the palace", "the altar"], 0, 1],
      ["Zechariah saw a golden…", ["lampstand", "throne", "altar", "gate"], 0, 3],
      ["Malachi says God hates…", ["divorce", "fasting", "sacrifice", "feasting"], 0, 3],
      ["Which prophet spoke of a 'rod from the stem of Jesse'?", ["Isaiah", "Jeremiah", "Zechariah", "Micah"], 0, 3],
      ["Isaiah 53 says 'by his stripes we are…'", ["healed", "saved", "freed", "blessed"], 0, 2],
      ["Which prophet saw the Lord's glory fill the temple?", ["Ezekiel", "Isaiah", "Daniel", "Zechariah"], 0, 3],
      ["What did Isaiah place on his lips after seeing the Lord?", ["A live coal", "Honey", "Water", "Salt"], 0, 3],
      ["Jeremiah's secretary who wrote his scroll was…", ["Baruch", "Ebed-Melech", "Gedaliah", "Shaphan"], 0, 3],
      ["Who rescued Jeremiah from the cistern?", ["Ebed-Melech", "Baruch", "Zedekiah", "Gedaliah"], 0, 3],
      ["Ezekiel's wife died as a sign that…", ["the temple would be desecrated", "the exile would end", "Babylon would fall", "he should not mourn"], 0, 4],
    ],
    jesus: [
      ["In the parable of the mustard seed, the seed grows into…", ["a great tree", "a vine", "a bush", "a garden"], 0, 1],
      ["The parable of the leaven teaches…", ["the kingdom grows quietly", "bread is holy", "yeast is sin", "the harvest is near"], 0, 2],
      ["The parable of the hidden treasure compares the kingdom to…", ["a treasure in a field", "a lost coin", "a pearl only", "a king"], 0, 1],
      ["The parable of the pearl describes a merchant who…", ["sold all to buy one pearl", "collected many pearls", "threw pearls to swine", "lost his pearl"], 0, 2],
      ["In the parable of the workers in the vineyard, those hired last received…", ["the same wage", "less pay", "double pay", "nothing"], 0, 2],
      ["In the parable of the ten virgins, the wise ones brought…", ["extra oil", "extra lamps", "wine", "gifts"], 0, 1],
      ["The parable of the sheep and goats separates people by…", ["how they treated the least", "their wealth", "their titles", "their prayers"], 0, 2],
      ["The parable of the rich fool teaches against…", ["greed and trusting riches", "farming", "saving", "building barns"], 0, 2],
      ["The parable of the great banquet pictures…", ["God's invitation rejected", "a wedding", "a fast", "a harvest"], 0, 2],
      ["The parable of the lost coin pictures…", ["God's joy over one sinner", "the law", "the temple tax", "a woman's dowry"], 0, 2],
      ["The parable of the unforgiving servant teaches…", ["forgive as you are forgiven", "collect all debts", "judge quickly", "lend freely"], 0, 2],
      ["The parable of the two sons teaches about…", ["obeying in word vs deed", "inheritance", "farming", "marriage"], 0, 2],
      ["The parable of the wicked tenants pictures…", ["Israel's leaders rejecting the Son", "bad farming", "a vineyard fire", "a rent dispute"], 0, 3],
      ["Which parable teaches that faith as small as a mustard seed moves mountains?", ["The mustard seed faith saying", "The fig tree", "The talents", "The lamp"], 0, 1],
      ["What did Jesus do to the fig tree with no fruit?", ["Cursed it and it withered", "Watered it", "Transplanted it", "Grafted it"], 0, 2],
      ["Who was healed at the pool of Bethesda after 38 years?", ["A lame man", "A blind man", "A leper", "A deaf man"], 0, 2],
      ["What did Jesus heal with mud and spittle?", ["A blind man's eyes", "A leper's skin", "A lame man's legs", "A deaf man's ears"], 0, 2],
      ["Who was Jesus' friend that he raised after four days?", ["Lazarus", "Jairus", "The widow's son", "Malchus"], 0, 1],
      ["What did Jesus do at the wedding in Cana?", ["Turned water into wine", "Fed the guests", "Healed the sick", "Raised the dead"], 0, 1],
      ["How many water pots were filled at Cana?", ["Six", "Two", "Seven", "Twelve"], 0, 3],
      ["What did Jesus calm with 'Peace, be still'?", ["The storm", "The crowd", "The demons", "The Pharisees"], 0, 1],
      ["What did Jesus say to the woman caught in adultery?", ["Neither do I condemn you", "Stone her", "Repent or die", "Leave this city"], 0, 2],
      ["What did Jesus ask for on the cross: 'I…'", ["thirst", "hunger", "rest", "sleep"], 0, 1],
      ["Jesus' last words on the cross were…", ["It is finished", "I am the king", "I will return", "Forgive them"], 0, 2],
      ["To whom did Jesus say 'Woman, behold your son'?", ["Mary and John", "Mary and Peter", "Martha and Lazarus", "Salome and James"], 0, 3],
      ["What happened to the temple veil at Jesus' death?", ["It tore in two", "It caught fire", "It fell", "It glowed"], 0, 1],
      ["What else shook at Jesus' death?", ["The earth", "The sea", "The sky", "The gates"], 0, 1],
      ["Who buried Jesus?", ["Joseph of Arimathea", "Nicodemus", "Peter", "The women"], 0, 1],
      ["What did Nicodemus bring for Jesus' burial?", ["Myrrh and aloes", "Gold", "A shroud only", "Frankincense"], 0, 2],
      ["What was placed at the tomb's entrance?", ["A large stone and a seal", "A wooden door", "A curtain", "Guards only"], 0, 2],
      ["In Gethsemane Jesus' sweat became like…", ["drops of blood", "rain", "tears", "dew"], 0, 2],
      ["Who cut off the high priest's servant's ear?", ["Peter", "John", "James", "Judas"], 0, 2],
      ["What was the servant's name?", ["Malchus", "Marcus", "Mathias", "Menahem"], 0, 3],
      ["What did Jesus do to the servant's ear?", ["Healed it", "Ignored it", "Rebuked Peter only", "Banded it"], 0, 1],
      ["How did Judas betray Jesus?", ["With a kiss", "With silver", "With a letter", "With a sign"], 0, 1],
      ["Who was released instead of Jesus?", ["Barabbas", "Simon", "Gestas", "Dismas"], 0, 2],
      ["What was the sign above Jesus' cross written in?", ["Hebrew, Greek and Latin", "Aramaic only", "Greek only", "Latin only"], 0, 3],
      ["Who was the criminal who defended Jesus on the cross?", ["The penitent thief", "Barabbas", "A soldier", "Joseph"], 0, 1],
      ["After rising, Jesus appeared to two disciples walking to…", ["Emmaus", "Bethany", "Galilee", "Jericho"], 0, 1],
      ["Jesus appeared to the disciples and showed them his…", ["hands and side", "face only", "garments", "feet"], 0, 1],
    ],
    nt: [
      ["What did the Sadducees deny?", ["The resurrection", "The law", "The temple", "The prophets"], 0, 2],
      ["Who advised the council to leave the apostles alone, saying 'if it is of God you cannot overthrow it'?", ["Gamaliel", "Caiaphas", "Annas", "Nicodemus"], 0, 2],
      ["How many men were chosen as the first deacons?", ["Seven", "Twelve", "Three", "Five"], 0, 2],
      ["Which deacon's face shone like an angel's?", ["Stephen", "Philip", "Nicanor", "Prochorus"], 0, 3],
      ["What did Stephen see before he died?", ["Jesus standing at God's right hand", "An angel", "A great light", "The temple veil"], 0, 2],
      ["Who watched the coats of those who stoned Stephen?", ["Saul", "Peter", "John", "Barnabas"], 0, 2],
      ["Which sorcerer tried to buy the Holy Spirit's power?", ["Simon Magus", "Elymas", "Bar-Jesus", "Alexander"], 0, 2],
      ["What did Peter see in his vision on the rooftop?", ["A sheet of unclean animals", "A ladder", "A great fish", "A burning bush"], 0, 1],
      ["What did the voice tell Peter in the vision?", ["Rise, kill and eat", "Stay and pray", "Go to Damascus", "Fast three days"], 0, 1],
      ["Who was the Roman centurion Peter baptized?", ["Cornelius", "Julius", "Claudius", "Longinus"], 0, 1],
      ["What killed Herod Agrippa in Acts 12?", ["Worms after he accepted praise as a god", "A fall", "A plague", "Old age"], 0, 3],
      ["Who went with Paul on his first missionary journey?", ["Barnabas", "Silas", "Timothy", "Luke"], 0, 1],
      ["Which young man fell from a window during Paul's long sermon?", ["Eutychus", "Tychicus", "Epaphras", "Trophimus"], 0, 3],
      ["Where did Eutychus fall asleep?", ["Troas", "Corinth", "Athens", "Miletus"], 0, 3],
      ["Who examined the Scriptures daily in Berea?", ["The Bereans", "The Thessalonians", "The Athenians", "The Corinthians"], 0, 1],
      ["What vision called Paul to Macedonia?", ["A man saying 'Come over'", "A storm", "An angel", "A dream of horses"], 0, 2],
      ["Which city hosted the Areopagus (Mars Hill)?", ["Athens", "Corinth", "Rome", "Ephesus"], 0, 1],
      ["Who was the silversmith who rioted against Paul?", ["Demetrius", "Alexander", "Elymas", "Tertullus"], 0, 2],
      ["What did Paul do at Miletus?", ["Bade the Ephesian elders farewell", "Baptized thousands", "Wrote Romans", "Healed the sick"], 0, 2],
      ["Which king heard Paul and said 'You almost persuade me to become a Christian'?", ["Agrippa", "Felix", "Festus", "Herod"], 0, 2],
      ["Who wrote 'I can do all things through Christ who strengthens me'?", ["Paul (Philippians)", "Peter", "James", "John"], 0, 1],
      ["Which book begins 'In the beginning was the Word'?", ["John", "Genesis", "Matthew", "1 John"], 0, 1],
      ["Who wrote the 'love chapter' 1 Corinthians 13?", ["Paul", "Peter", "Luke", "Apollos"], 0, 1],
      ["Which book says 'For to me, to live is Christ'?", ["Philippians", "Romans", "Galatians", "Ephesians"], 0, 1],
      ["Which book is the 'royal law' of love quoted from: 'Love your neighbour as yourself'?", ["James", "Romans", "Hebrews", "Jude"], 0, 2],
      ["Which book calls Jesus 'the exact representation of God's being'?", ["Hebrews", "Colossians", "Revelation", "John"], 0, 2],
      ["Which book says 'God is light'?", ["1 John", "John", "James", "Ephesians"], 0, 1],
      ["Which book says 'resist the devil and he will flee from you'?", ["James", "1 Peter", "Jude", "Hebrews"], 0, 2],
      ["Which book says 'humble yourselves under the mighty hand of God'?", ["1 Peter", "James", "Hebrews", "Romans"], 0, 2],
      ["Which book says 'earnestly contend for the faith'?", ["Jude", "2 Peter", "1 John", "Titus"], 0, 2],
      ["Which book says 'no prophecy of Scripture is of private interpretation'?", ["2 Peter", "Jude", "Revelation", "1 John"], 0, 2],
      ["Which book describes the 'helmet of salvation'?", ["Ephesians", "Romans", "1 Thessalonians", "Colossians"], 0, 1],
      ["Which book says 'the just shall live by faith'?", ["Romans (and Habakkuk)", "James", "Jude", "2 Peter"], 0, 1],
      ["Who wrote 'I am the Alpha and the Omega' in Revelation?", ["The Lord God (and Jesus)", "An angel", "John", "Michael"], 0, 2],
      ["How many elders surround the throne in Revelation 4?", ["Twenty-four", "Twelve", "Seven", "Fifty"], 0, 2],
      ["How many living creatures are around the throne?", ["Four", "Seven", "Twelve", "Two"], 0, 2],
      ["Who alone was worthy to open the seven-sealed scroll?", ["The Lion who is the Lamb", "An angel", "John", "Michael"], 0, 1],
      ["What number is the mark of the beast?", ["666", "777", "999", "616 only"], 0, 2],
      ["What is the last chapter of the Bible about?", ["The river of life and the new Jerusalem", "Judgment only", "The fall of Babylon", "The millennium"], 0, 1],
      ["Which book says 'Come, Lord Jesus' as its final prayer?", ["Revelation", "Jude", "1 John", "Hebrews"], 0, 1],
    ],
    general: [
      ["How many chapters are in the Bible?", ["1,189", "1,000", "929", "1,500"], 0, 3],
      ["How many chapters are in Genesis?", ["50", "40", "66", "24"], 0, 2],
      ["How many chapters are in Exodus?", ["40", "50", "27", "34"], 0, 2],
      ["How many chapters are in Matthew?", ["28", "24", "21", "16"], 0, 2],
      ["How many chapters are in Isaiah?", ["66", "52", "60", "70"], 0, 3],
      ["Which is the longest book of the New Testament?", ["Luke (by verses)", "Matthew", "Acts", "Romans"], 0, 3],
      ["What is the first verse of the Bible?", ["In the beginning God created the heavens and the earth", "In the beginning was the Word", "Hear O Israel", "The Lord is my shepherd"], 0, 1],
      ["What is the last verse of the Bible about?", ["The grace of the Lord Jesus be with you all", "The end of the age", "Judgment day", "The new city"], 0, 1],
      ["Which feast involved unleavened bread?", ["Passover", "Purim", "Trumpets", "Dedication"], 0, 1],
      ["Which feast celebrated the first harvest?", ["Firstfruits", "Tabernacles", "Trumpets", "Purim"], 0, 2],
      ["Which feast is the Day of Atonement?", ["Yom Kippur", "Rosh Hashanah", "Sukkot", "Shavuot"], 0, 2],
      ["Which feast remembers the dedication of the temple (John 10)?", ["Hanukkah (Dedication)", "Purim", "Passover", "Trumpets"], 0, 2],
      ["How often was the Year of Jubilee?", ["Every 50 years", "Every 7 years", "Every 100 years", "Every 49 years"], 0, 3],
      ["How often was the sabbath year for the land?", ["Every 7 years", "Every 50 years", "Every 10 years", "Every 12 years"], 0, 3],
      ["What is a cubit roughly?", ["The length from elbow to fingertips", "A foot", "A handspan", "A stride"], 0, 2],
      ["What is a talent in the Bible?", ["A large weight of money", "A skill only", "A coin of little value", "A measure of oil"], 0, 2],
      ["Which animal is called the king of beasts in Scripture?", ["The lion", "The eagle", "The bear", "The horse"], 0, 1],
      ["Which animal does Jesus mention with the camel and the needle's eye?", ["The camel", "The ox", "The donkey", "The sheep"], 0, 1],
      ["Who was the first woman named in the Bible?", ["Eve", "Sarah", "Mary", "Lilith"], 0, 1],
      ["Which woman is described as a seller of purple?", ["Lydia", "Priscilla", "Dorcas", "Phoebe"], 0, 2],
      ["Who was Phoebe?", ["A deaconess commended by Paul", "A queen", "A prophetess", "A martyr"], 0, 3],
      ["Who was Paul's co-worker often named before her husband?", ["Priscilla", "Lydia", "Lois", "Eunice"], 0, 2],
      ["Which woman hid the spies and was saved with her family?", ["Rahab", "Jael", "Deborah", "Tamar"], 0, 1],
      ["Which woman judged Israel and sang a victory song?", ["Deborah", "Miriam", "Huldah", "Anna"], 0, 1],
      ["Which woman is famous for her prayer and her son Samuel?", ["Hannah", "Sarah", "Rebecca", "Leah"], 0, 1],
      ["Which woman saved her people from destruction in Persia?", ["Esther", "Ruth", "Vashti", "Zeresh"], 0, 1],
      ["Which woman said 'your people shall be my people'?", ["Ruth", "Naomi", "Orpah", "Tamar"], 0, 1],
      ["Which woman was the only female judge AND prophetess in Judges?", ["Deborah", "Jael", "Huldah", "Miriam"], 0, 1],
      ["Which woman is the Proverbs 31 ideal?", ["A wife of noble character", "A warrior queen", "A priestess", "A merchant's daughter"], 0, 1],
      ["What does 'B.C.' and 'A.D.' refer to?", ["Before Christ and Anno Domini (in the year of our Lord)", "Before Church and After David", "Bible chapters and apostles' days", "Before Covenant and After Dispensation"], 0, 2],
      ["How many years are there between the Testaments (silent period)?", ["About 400", "About 70", "About 1,000", "About 100"], 0, 3],
      ["Who ruled Judea at Jesus' birth?", ["Herod the Great", "Pilate", "Caesar only", "Agrippa"], 0, 2],
      ["What was the language of the Roman Empire in the New Testament era?", ["Greek (common) and Latin", "Hebrew only", "Aramaic only", "English"], 0, 2],
      ["What is a parable?", ["An earthly story with a heavenly meaning", "A proverb", "A law", "A prophecy"], 0, 1],
      ["What is a proverb?", ["A short wise saying", "A long story", "A psalm", "A covenant"], 0, 1],
      ["Which book is a collection of 150 songs and prayers?", ["Psalms", "Proverbs", "Song of Songs", "Lamentations"], 0, 1],
      ["Which book is a dialogue about suffering?", ["Job", "Ecclesiastes", "Jonah", "Ruth"], 0, 1],
      ["Which book is about the vanity of life without God?", ["Ecclesiastes", "Proverbs", "Job", "Song of Songs"], 0, 1],
      ["Which book is a love poem?", ["Song of Songs", "Psalms", "Proverbs", "Ruth"], 0, 1],
      ["What are the twelve minor prophets sometimes called?", ["The Twelve", "The Small Books", "The Twelve Apostles", "The Short Prophets"], 0, 1],
    ],
    deep: [
      ["What is a 'theophany'?", ["A visible manifestation of God", "A theory about God", "A heresy", "A prayer"], 0, 2],
      ["What is a 'Christophany'?", ["A pre-incarnate appearance of Christ", "A vision of angels", "A council", "A creed"], 0, 3],
      ["What does 'Shekinah' refer to?", ["The glory presence of God", "A sacrifice", "A feast", "A priest's garment"], 0, 3],
      ["What is 'anthropomorphism'?", ["Describing God in human terms", "Worshipping humans", "Denying God's humanity", "A Christological error"], 0, 3],
      ["What is 'common grace'?", ["God's kindness to all people", "Saving grace", "A sacrament", "Church favour"], 0, 2],
      ["What is 'irresistible grace' in Reformed theology?", ["Grace that effectively draws the elect", "Grace everyone accepts", "A Catholic doctrine", "Grace that can be lost"], 0, 3],
      ["What is 'foreknowledge'?", ["God's knowing beforehand", "God's planning only", "Human foresight", "Prophecy"], 0, 2],
      ["What is 'apostasy'?", ["Falling away from the faith", "A church split", "A mission trip", "An ordination"], 0, 2],
      ["What is 'backsliding'?", ["A believer's spiritual decline", "Losing salvation", "A physical fall", "Church exit"], 0, 2],
      ["What is 'conviction' of sin?", ["The Spirit's work of convincing of sin", "A court verdict", "A guilty feeling only", "A confession"], 0, 1],
      ["What is 'legalism'?", ["Salvation by rule-keeping", "Grace teaching", "Church law", "Moral freedom"], 0, 2],
      ["What is 'antinomianism'?", ["Rejecting moral law under grace", "Keeping all law", "Roman law", "Church discipline"], 0, 2],
      ["What is 'dispensationalism'?", ["A system dividing history into dispensations", "A sacrament", "A creed", "A Bible translation"], 0, 3],
      ["What is 'covenant theology'?", ["A system seeing covenants as Scripture's structure", "A political treaty", "A marriage doctrine", "A monastic rule"], 0, 3],
      ["What is the 'rapture' as commonly taught?", ["The catching up of believers", "The second coming itself", "The resurrection of the wicked", "The ascension of Christ"], 0, 3],
      ["What is the 'tribulation' in prophecy teaching?", ["A period of great distress before the end", "A Roman tax", "A church fast", "A pilgrimage"], 0, 2],
      ["What is 'eternal security' (OSAS)?", ["The doctrine that true believers are kept forever", "A promise of wealth", "A church rule", "A Catholic dogma"], 0, 2],
      ["What is 'transubstantiation'?", ["The Catholic view that bread and wine become Christ's body and blood", "A Protestant view", "A baptism mode", "An ordination rite"], 0, 3],
      ["What is 'consubstantiation'?", ["Luther's view of Christ's presence with the elements", "The Catholic view", "The memorial view", "A marriage doctrine"], 0, 3],
      ["What is the 'memorial view' of the Lord's supper?", ["Bread and wine remember Christ", "They become Christ", "They heal", "They forgive"], 0, 2],
      ["What is 'paedobaptism'?", ["Infant baptism", "Believer's baptism only", "Baptism by immersion only", "No baptism"], 0, 2],
      ["What is 'credobaptism'?", ["Believer's baptism", "Infant baptism", "Sprinkling", "Proxy baptism"], 0, 2],
      ["What is 'episcopal' church government?", ["Rule by bishops", "Rule by elders", "Rule by the congregation", "Rule by the state"], 0, 2],
      ["What is 'presbyterian' church government?", ["Rule by elders", "Rule by bishops", "Rule by congregation", "Rule by deacons only"], 0, 2],
      ["What is 'congregational' church government?", ["Rule by the local congregation", "Rule by bishops", "Rule by elders only", "Rule by synods"], 0, 2],
      ["What is 'apostolic succession'?", ["The teaching that bishops descend from the apostles", "A line of prophets", "A missionary order", "A list of popes"], 0, 3],
      ["What does 'sola fide' mean?", ["Faith alone", "Scripture alone", "Grace alone", "Christ alone"], 0, 1],
      ["What does 'solus Christus' mean?", ["Christ alone", "Faith alone", "Glory alone", "Grace alone"], 0, 1],
      ["What does 'soli Deo gloria' mean?", ["Glory to God alone", "Faith alone", "Christ alone", "Scripture alone"], 0, 1],
      ["What is 'textual criticism'?", ["Comparing manuscripts to establish the original text", "Criticizing the Bible", "Literary review", "Hermeneutics"], 0, 3],
      ["What are 'autographs' in bibliology?", ["The original manuscripts", "Famous writers", "Signatures", "Commentaries"], 0, 2],
      ["What is 'general revelation'?", ["God revealed through creation", "The Bible only", "Prophecy", "Church teaching"], 0, 2],
      ["What is 'special revelation'?", ["God revealed through Scripture and Christ", "Nature", "Reason only", "Tradition"], 0, 2],
      ["What is 'illumination'?", ["The Spirit helping believers understand Scripture", "Church lighting", "Baptism", "A vision"], 0, 2],
      ["What is the 'perspicuity' of Scripture?", ["Its clarity for salvation", "Its mystery", "Its length", "Its poetry"], 0, 3],
      ["What is the 'sufficiency' of Scripture?", ["It contains all needed for salvation and godliness", "It covers all science", "It replaces all books", "It is short"], 0, 3],
      ["What is 'penal substitution'?", ["Christ bore the penalty in our place", "The church pays fines", "A Roman law", "A Jewish custom"], 0, 3],
      ["What is 'expiation'?", ["The removal of sin's guilt", "Turning away wrath", "A sacrifice of praise", "A feast"], 0, 2],
      ["What is 'double imputation'?", ["Our sin to Christ; his righteousness to us", "Two judgments", "Twin covenants", "Double baptism"], 0, 3],
      ["What is Christ's 'active obedience'?", ["His perfect life credited to believers", "His death only", "His miracles", "His teaching"], 0, 3],
      ["What is Christ's 'passive obedience'?", ["His suffering and death for sin", "His obedience in life", "His fasting", "His baptism"], 0, 3],
    ],
    maps: [
      ["What is the sea Jesus walked on?", ["The Sea of Galilee", "The Dead Sea", "The Red Sea", "The Aegean"], 0, 1],
      ["What is the other name of the Sea of Galilee?", ["Lake Gennesaret", "The Salt Sea", "The Western Sea", "The Great Sea"], 0, 2],
      ["Which city was Peter's hometown?", ["Bethsaida", "Capernaum", "Nazareth", "Jerusalem"], 0, 3],
      ["Which city was called Jesus' own city?", ["Capernaum", "Nazareth", "Bethlehem", "Bethany"], 0, 2],
      ["Where did Mary Magdalene come from?", ["Magdala", "Bethany", "Nazareth", "Cana"], 0, 2],
      ["Which mountain did Moses view the promised land from?", ["Nebo", "Sinai", "Carmel", "Hermon"], 0, 1],
      ["What was the highest mountain in Israel?", ["Hermon", "Carmel", "Nebo", "Tabor"], 0, 2],
      ["Where did the Sermon on the Mount happen?", ["Near Capernaum by the sea", "In Jerusalem", "At Sinai", "In Nazareth"], 0, 2],
      ["Which town was on the road from Jerusalem to Jericho (Good Samaritan)?", ["The road between them", "Bethany", "Emmaus", "Gaza"], 0, 2],
      ["Where did Philip meet the Ethiopian official?", ["The road to Gaza", "Samaria", "Damascus", "Joppa"], 0, 2],
      ["Which town was Saul traveling to when he met Jesus?", ["Damascus", "Tarsus", "Jerusalem", "Antioch"], 0, 1],
      ["Which city did Jonah flee toward?", ["Tarshish", "Nineveh", "Babylon", "Tyre"], 0, 2],
      ["What was the capital of the Northern Kingdom?", ["Samaria", "Jerusalem", "Bethel", "Shechem"], 0, 1],
      ["What was the capital of the Southern Kingdom?", ["Jerusalem", "Samaria", "Hebron", "Lachish"], 0, 1],
      ["Where did Elijah defeat the prophets of Baal?", ["Mount Carmel", "Mount Sinai", "Mount Hermon", "Mount Tabor"], 0, 1],
      ["Where did the battle of Armageddon take its name?", ["Megiddo", "Jerusalem", "Babylon", "Nineveh"], 0, 2],
      ["Where did Ruth glean?", ["Fields of Boaz near Bethlehem", "Fields of Naomi", "The vineyards of Timnah", "The plains of Moab"], 0, 2],
      ["Where was David anointed king?", ["Bethlehem", "Jerusalem", "Hebron", "Gilgal"], 0, 1],
      ["Where did Goliath challenge Israel?", ["The Valley of Elah", "The Valley of Aijalon", "The plain of Megiddo", "The fields of Gibeon"], 0, 2],
      ["Where did the Ark of the Covenant rest after its return?", ["Kiriath-Jearim", "Shiloh", "Jerusalem", "Gibeah"], 0, 4],
      ["Which town did the ark eventually come to under David?", ["Jerusalem", "Shiloh", "Bethel", "Mizpah"], 0, 2],
      ["Where did Solomon build his palace and temple?", ["Jerusalem", "Hebron", "Shechem", "Megiddo"], 0, 1],
      ["Where was the apostle Paul born?", ["Tarsus", "Damascus", "Jerusalem", "Antioch"], 0, 1],
      ["Where did Paul write several prison letters?", ["Rome", "Ephesus", "Corinth", "Philippi"], 0, 2],
      ["Which island did John receive Revelation on?", ["Patmos", "Crete", "Cyprus", "Malta"], 0, 1],
      ["Which sea is the saltiest body of water on earth?", ["The Dead Sea", "The Red Sea", "The Mediterranean", "The Galilee"], 0, 1],
      ["What river flowed through the Garden of Eden?", ["A river dividing into four heads", "The Jordan", "The Nile", "The Tigris"], 0, 2],
      ["Where did Abram first settle in Canaan?", ["Shechem", "Jerusalem", "Hebron", "Beersheba"], 0, 3],
      ["Where was the tabernacle during Eli's time?", ["Shiloh", "Gibeah", "Bethel", "Gilgal"], 0, 3],
      ["Where did the Gibeonites live?", ["Gibeon", "Ai", "Jericho", "Hazor"], 0, 1],
      ["Where did the battle of Deborah and Barak take place?", ["Mount Tabor and the Kishon river", "Mount Carmel", "The Valley of Elah", "The plains of Moab"], 0, 3],
      ["Where did Samson set the foxes on fire?", ["Philistine fields", "Jerusalem", "Gaza", "Bethlehem"], 0, 2],
      ["Where did Samson die?", ["The temple of Dagon in Gaza", "Jerusalem", "Timnah", "Zorah"], 0, 2],
      ["Where was Jesus transfigured?", ["A high mountain (traditionally Tabor)", "Mount Zion", "The Mount of Olives", "Mount Carmel"], 0, 2],
      ["Where did the first Pentecost happen?", ["Jerusalem", "Galilee", "Antioch", "Rome"], 0, 1],
      ["Where was Cornelius from?", ["Caesarea", "Joppa", "Antioch", "Damascus"], 0, 2],
      ["Where did Peter raise Tabitha?", ["Joppa", "Lydda", "Caesarea", "Samaria"], 0, 1],
      ["Where did Paul heal the lame man who then leaped?", ["Lystra", "Iconium", "Derbe", "Antioch"], 0, 3],
      ["Where did the city of refuge concept place six cities?", ["Across Israel for accidental killers", "In Egypt", "In Babylon", "On the coast"], 0, 2],
      ["What region was to the east of the Jordan?", ["Gilead", "Galilee", "Philistia", "Edom"], 0, 2],
    ],
  };
  Object.entries(MEGA6_QUESTIONS).forEach(([key, list]) => {
    const existing = new Set(CATEGORIES[key].questions.map((q) => q[0]));
    CATEGORIES[key].questions = CATEGORIES[key].questions.concat(list.filter((q) => !existing.has(q[0])));
  });

  // normalize difficulty levels: [q, options, answer] -> [q, options, answer, level]
  const DEFAULT_LEVEL = { deep: 3, maps: 3 };
  Object.entries(CATEGORIES).forEach(([key, c]) => {
    const dl = DEFAULT_LEVEL[key] || 2;
    c.questions = c.questions.map((q) => (q.length > 3 ? q : q.concat(dl)));
  });
  const LEVELS = { 1: "Easy", 2: "Regular", 3: "Intermediate", 4: "Hard" };
  const levelCounts = (key) => {
    const counts = { mixed: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
    CATEGORIES[key].questions.forEach((q) => { counts[q[3]]++; counts.mixed++; });
    return counts;
  };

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
    scramble: $("scramble"), result: $("result"), board: $("board"),
    verse: $("verse"), group: $("group"), room: $("room"),
    auth: $("auth"), profile: $("profile"), pricing: $("pricing"), levels: $("levels"), complete: $("complete"),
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
  document.querySelectorAll(".back").forEach((b) => {
    b.addEventListener("click", () => show(b.dataset.back));
  });

  // ---------- premium icon system (inline SVG, no dependencies) ----------
  const ICON_PATHS = {
    sparkles: 'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z M20 3v4 M22 5h-4',
    type: 'M4 7V4h16v3 M9 20h6 M12 4v16',
    book: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
    mic: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z M19 10v2a7 7 0 0 1-14 0v-2 M12 18v3',
    ticket: 'M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z M13 5v2 M13 17v2 M13 11v2',
    user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    eye: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    eyeoff: 'M9.88 9.88a3 3 0 1 0 4.24 4.24 M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68 M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61 M2 2l20 20',
    copy: 'M9 9h13v13H9z M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
    share: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8 M16 6l-4-4-4 4 M12 2v13',
    flame: 'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z',
    lock: 'M5 11h14v11H5z M7 11V7a5 5 0 0 1 10 0v4',
    church: 'M3 10.5 12 4l9 6.5 M5 9.5V21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5 M12 12v5 M10.25 14.5h3.5',
    trophy: 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6 M18 9h1.5a2.5 2.5 0 0 0 0-5H18 M4 22h16 M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22 M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22 M18 2H6v7a6 6 0 0 0 12 0V2Z',
    chevron: 'm15 18-6-6 6-6',
  };
  const IC = (name, cls = "ic") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;

  // swap back buttons to chevron icons (IC must be declared first)
  document.querySelectorAll(".back").forEach((b) => {
    b.innerHTML = `${IC("chevron", "ic")} Back`;
  });

  // ---------- Quiz ----------
  const premiumState = { packs: [], churchPack: null, plan: 'free' };
  const loadPacks = async () => {
    if (!authToken) return;
    try { premiumState.plan = 'free'; const d = await api('/packs'); Object.assign(premiumState, d); }
    catch (e) { /* offline / not signed in */ }
  };
  const showLevels = (key) => {
    const c = CATEGORIES[key];
    $("lvlEyebrow").textContent = c.label;
    $("lvlTitle").textContent = "Choose your level";
    const counts = levelCounts(key);
    const wrap = $("lvlList");
    wrap.innerHTML = "";
    const opts = [["mixed", "Mixed", "A blend of every level"], [1, "Easy", "A gentle start"], [2, "Regular", "The classic experience"], [3, "Intermediate", "For growing students"], [4, "Hard", "For the deep ones"]];
    opts.forEach(([val, name, sub]) => {
      const btn = document.createElement("button");
      btn.className = "cat-btn";
      btn.innerHTML = `<span><b>${name}</b><br><span class="mode-sub">${sub}</span></span><span>${counts[val]} questions</span>`;
      btn.addEventListener("click", () => startQuiz(key, val));
      wrap.appendChild(btn);
    });
    show("levels");
  };
  const recentKey = (catKey) => `deeper_recent_${catKey}`;
  const recentPlayed = (catKey) => {
    try { return JSON.parse(localStorage.getItem(recentKey(catKey)) || "[]"); } catch { return []; }
  };
  const markPlayed = (catKey, questions) => {
    try {
      const prev = recentPlayed(catKey);
      const next = prev.concat(questions.map((q) => q.q)).slice(-40);
      localStorage.setItem(recentKey(catKey), JSON.stringify(next));
    } catch { /* storage unavailable */ }
  };
  const renderCategories = () => {
    const wrap = $("categories");
    wrap.innerHTML = "";
    Object.entries(CATEGORIES).forEach(([key, c]) => {
      const btn = document.createElement("button");
      btn.className = "cat-btn";
      btn.innerHTML = `<span>${c.label}</span><span>${c.questions.length} questions</span>`;
      btn.addEventListener("click", () => showLevels(key));
      wrap.appendChild(btn);
    });
    // premium + church packs (server-gated)
    if (authToken) {
      premiumState.packs.forEach((p) => {
        const btn = document.createElement("button");
        btn.className = "cat-btn" + (p.locked ? " locked" : "");
        btn.innerHTML = `<span>${p.locked ? IC("lock", "ic-sm") : IC("sparkles", "ic-sm")} ${p.title}</span><span>${p.count} questions</span>`;
        btn.addEventListener("click", () => p.locked ? show("pricing") : startPremium(p.key));
        wrap.appendChild(btn);
      });
      if (premiumState.churchPack) {
        const btn = document.createElement("button");
        btn.className = "cat-btn";
        const c = premiumState.churchPack;
        btn.innerHTML = `<span>${IC("church", "ic-sm")} ${c.title}</span><span>${c.count ? c.count + " questions" : "empty"}</span>`;
        btn.addEventListener("click", () => {
          if (!c.count) {
            alert("No church questions yet. The church admin adds them from Profile → Your Church. Members: ask your church admin to add some.");
            return;
          }
          startPremium("church");
        });
        wrap.appendChild(btn);
      }
    }
  };
  const startPremium = async (key) => {
    try {
      const d = await api(`/packs/${key}/questions`);
      const picks = shuffle(d.questions).slice(0, 10).map(([q, options, a]) => ({ q, options, a, cat: key }));
      if (!picks.length) { alert("No questions in this pack yet."); return; }
      quiz.questions = picks;
      quiz.idx = 0; quiz.score = 0; quiz.correct = 0; quiz.streak = 0; quiz.bestStreak = 0; quiz.mode = key;
      show("quiz"); renderQuestion();
    } catch (e) {
      if (e.status === 403) { show("pricing"); } else { alert(e.message); }
    }
  };

  const startQuiz = (catKey, level) => {
    const bank = CATEGORIES[catKey].questions;
    const pool = level === "mixed" ? bank : bank.filter((q) => q[3] === level);
    // avoid repeating the last set played in this category when possible
    const recent = new Set(recentPlayed(catKey));
    let fresh = shuffle(pool.filter((q) => !recent.has(q[0])));
    if (fresh.length < 10) fresh = fresh.concat(shuffle(pool.filter((q) => recent.has(q[0]))));
    const picks = fresh.slice(0, 10).map(([q, options, a, lvl]) => ({ q, options, a, cat: catKey, lvl }));
    markPlayed(catKey, picks);
    quiz = { questions: picks, idx: 0, score: 0, correct: 0, streak: 0, bestStreak: 0, timer: null, timeLeft: 0 };
    show("quiz");
    renderQuestion();
  };

  const renderQuestion = () => {
    const q = quiz.questions[quiz.idx];
    const packTitle = premiumState.packs.find((p) => p.key === q.cat)?.title
      || (q.cat === "church" ? "My Church" : null);
    const label = CATEGORIES[q.cat]?.label || packTitle || "Deeper";
    $("qProgress").textContent = `Question ${quiz.idx + 1} of ${quiz.questions.length}`;
    $("qStreak").innerHTML = `${IC("flame", "ic-sm")} Streak ${quiz.streak}`;
    $("qCategory").textContent = label + (q.lvl ? ` · ${LEVELS[q.lvl]}` : "");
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
    // release any stuck tap/hover focus so the highlight never carries into the next question
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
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
      else {
        opts.querySelectorAll(".opt").forEach((b) => b.classList.remove("correct", "wrong"));
        renderQuestion();
      }
    }, right ? 700 : 1400);
  };

  const endQuiz = () => {
    saveBest(quiz.score);
    track("quiz", { mode: quiz.questions[0]?.cat || null, score: quiz.score, correct: quiz.correct, total: quiz.questions.length });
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
    $("rAd").classList.toggle("hidden", premiumState.plan !== "free");
    $("rAgain").onclick = () => show("pick");
    show("result");
  };

  // ---------- Scramble ----------
  const SCRAMBLE_EXTRA = [
    ["GRACE", "God's unearned favour", 1],
    ["FAITH", "The substance of things hoped for", 1],
    ["HOPE", "An anchor for the soul", 1],
    ["LOVE", "The greatest of these", 1],
    ["PEACE", "What Jesus leaves with us", 1],
    ["CROSS", "Where Jesus died", 1],
    ["MIRACLE", "A supernatural work of God", 2],
    ["PRAYER", "Talking with God", 2],
    ["PRAISE", "Singing God's goodness", 2],
    ["HEAVEN", "Where God dwells", 2],
    ["GLORY", "God's radiant majesty", 2],
    ["SAVIOR", "What Jesus is to us", 2],
    ["APOSTLE", "One sent out", 3],
    ["BAPTISM", "The sign of new life", 3],
    ["COVENANT", "A sacred promise", 3],
    ["DISCIPLE", "A follower of Jesus", 3],
    ["GOSPEL", "The good news", 2],
    ["HOLINESS", "Being set apart for God", 3],
    ["MERCY", "Not getting what we deserve", 2],
    ["PROPHECY", "A word from God about the future", 3],
    ["SALVATION", "Being saved through Christ", 3],
    ["SANCTIFY", "To make holy", 3],
    ["SHEPHERD", "What the Lord is to us in Psalm 23", 3],
    ["WORSHIP", "Giving God all the glory", 2],
    ["BETHEL", "House of God", 3],
    ["EMMANUEL", "God with us", 3],
    ["JEREMIAH", "The weeping prophet", 3],
    ["MESSIAH", "The Anointed One", 3],
    ["PHILIPPI", "The church Paul planted with Lydia", 4],
    ["TABERNACLE", "Israel's tent of meeting", 4],
  ];
  const SCRAMBLE_ALL = SCRAMBLE_WORDS.concat(SCRAMBLE_EXTRA).map(([w, h, lvl]) =>
    [w, h, lvl || (w.length <= 4 ? 1 : w.length <= 6 ? 2 : w.length <= 7 ? 3 : 4)]);
  const scrambleLevelCounts = () => {
    const counts = { mixed: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
    SCRAMBLE_ALL.forEach(([, , lvl]) => { counts[lvl]++; counts.mixed++; });
    return counts;
  };
  const showScrambleLevels = () => {
    $("lvlEyebrow").textContent = "Word Scramble";
    $("lvlTitle").textContent = "Choose your level";
    const counts = scrambleLevelCounts();
    const wrap = $("lvlList");
    wrap.innerHTML = "";
    [["mixed", "Mixed", "A blend of every level"], [1, "Easy", "Short, familiar words"], [2, "Regular", "The classic challenge"], [3, "Intermediate", "Longer words"], [4, "Hard", "The deep ones"]].forEach(([val, name, sub]) => {
      const btn = document.createElement("button");
      btn.className = "cat-btn";
      btn.innerHTML = `<span><b>${name}</b><br><span class="mode-sub">${sub}</span></span><span>${counts[val]} words</span>`;
      btn.addEventListener("click", () => startScramble(val));
      wrap.appendChild(btn);
    });
    show("levels");
  };
  let lastScrambleLevel = "mixed";
  const startScramble = (level = lastScrambleLevel) => {
    lastScrambleLevel = level;
    const pool = level === "mixed" ? SCRAMBLE_ALL : SCRAMBLE_ALL.filter(([, , lvl]) => lvl === level);
    // avoid repeating the last words played
    let recentWords = [];
    try { recentWords = JSON.parse(localStorage.getItem("deeper_recent_scramble") || "[]"); } catch { }
    const recentSet = new Set(recentWords);
    let fresh = shuffle(pool.filter(([w]) => !recentSet.has(w)));
    if (fresh.length < 10) fresh = fresh.concat(shuffle(pool.filter(([w]) => recentSet.has(w))));
    const words = fresh.slice(0, 10).map(([w, h]) => [w, h]);
    try { localStorage.setItem("deeper_recent_scramble", JSON.stringify(recentWords.concat(words.map(([w]) => w)).slice(-40))); } catch { }
    scramble = { words, idx: 0, score: 0, letters: [], guess: "", hintUsed: false, busy: false };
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
    track("scramble", { mode: "scramble", score: scramble.score, correct: scramble.idx, total: scramble.words.length });
    soundWin();
    $("rModeLabel").textContent = "Word Scramble Complete";
    $("rGrade").textContent = scramble.score >= 80 ? "Word Master!" : scramble.score >= 50 ? "Well done!" : "Keep practicing!";
    $("rText").textContent = `You untangled ${scramble.words.length} words from the Word and scored ${scramble.score} points.`;
    $("rScore").textContent = String(scramble.score);
    $("rCorrect").textContent = `${scramble.words.length} words`;
    $("rStreak").textContent = "—";
    $("rAd").classList.toggle("hidden", premiumState.plan !== "free");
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

  // ---------- Word Board (Scrabble-style, Bible dictionary) ----------
  const LETTER_VALUES = { a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8, k: 5, l: 1, m: 3, n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1, u: 1, v: 4, w: 4, x: 8, y: 4, z: 10 };
  const LETTER_COUNTS = { a: 9, b: 2, c: 2, d: 4, e: 12, f: 2, g: 3, h: 2, i: 9, j: 1, k: 1, l: 4, m: 2, n: 6, o: 8, p: 2, q: 1, r: 6, s: 4, t: 6, u: 4, v: 2, w: 2, x: 1, y: 2, z: 1 };
  const BONUS = (() => {
    const b = Array.from({ length: 15 }, () => Array(15).fill(null));
    const set = (cells, type) => cells.forEach(([r, c]) => { b[r][c] = type; });
    set([[0,0],[0,7],[0,14],[7,0],[7,14],[14,0],[14,7],[14,14]], "TW");
    set([[1,1],[2,2],[3,3],[4,4],[10,10],[11,11],[12,12],[13,13],[1,13],[2,12],[3,11],[4,10],[10,4],[11,3],[12,2],[13,1]], "DW");
    set([[1,5],[1,9],[5,1],[5,5],[5,9],[5,13],[9,1],[9,5],[9,9],[9,13],[13,5],[13,9]], "TL");
    set([[0,3],[0,11],[2,6],[2,8],[3,0],[3,7],[3,14],[6,2],[6,6],[6,8],[6,12],[7,3],[7,11],[8,2],[8,6],[8,8],[8,12],[11,0],[11,7],[11,14],[12,6],[12,8],[14,3],[14,11]], "DL");
    b[7][7] = "STAR";
    return b;
  })();
  const BONUS_LABEL = { TW: "3W", DW: "2W", TL: "3L", DL: "2L", STAR: "★" };
  let board = null;
  let boardDict = null;

  function loadBoardDict() {
    return new Promise((res, rej) => {
      if (boardDict) return res(boardDict);
      const s = document.createElement("script");
      s.src = "bible-words.js";
      s.onload = () => {
        try {
          const list = window.DEEPER_WORDS || "";
          boardDict = new Set(list.split("\n"));
          res(boardDict);
        } catch (e) { rej(e); }
      };
      s.onerror = () => rej(new Error("Word list failed to load. Check your connection."));
      document.head.appendChild(s);
    });
  }
  function makeBag() {
    const bag = [];
    for (const [ch, n] of Object.entries(LETTER_COUNTS)) for (let i = 0; i < n; i++) bag.push(ch);
    return shuffle(bag);
  }
  function cellKey(r, c) { return r + "," + c; }
  function renderBoard() {
    const el = $("bdBoard");
    el.innerHTML = "";
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        const cell = document.createElement("div");
        const b = BONUS[r][c];
        const tile = board.grid[r][c];
        cell.className = "bd-cell" + (b ? " bd-" + b : "") + (board.newSet.has(cellKey(r, c)) ? " bd-new" : "") + (tile ? " bd-tile tv" + LETTER_VALUES[tile.ch] : "");
        cell.dataset.rc = cellKey(r, c);
        if (tile) {
          cell.innerHTML = `<b>${tile.ch.toUpperCase()}</b><span>${LETTER_VALUES[tile.ch]}</span>`;
        } else if (b) {
          cell.innerHTML = `<span class="bd-bonus">${BONUS_LABEL[b]}</span>`;
        }
        el.appendChild(cell);
      }
    }
    el.querySelectorAll(".bd-cell").forEach((cell) => cell.addEventListener("click", () => {
      if (board.over) return;
      const [r, c] = cell.dataset.rc.split(",").map(Number);
      const key = cellKey(r, c);
      if (board.grid[r][c]) {
        // return a tile placed this turn to the rack
        if (board.newSet.has(key)) {
          board.rack.push(board.grid[r][c].ch);
          board.grid[r][c] = null;
          board.newSet.delete(key);
          board.sel = null;
          $("bdMsg").textContent = "";
          renderBoard();
        }
      } else if (board.sel !== null && board.rack[board.sel]) {
        const ch = board.rack.splice(board.sel, 1)[0];
        board.grid[r][c] = { ch };
        board.newSet.add(key);
        board.sel = null;
        $("bdMsg").textContent = "";
        renderBoard();
      }
    }));
    // rack
    $("bdRack").innerHTML = board.rack.map((ch, i) =>
      `<button class="b-tile tv${LETTER_VALUES[ch]}${board.sel === i ? " b-sel" : ""}" data-i="${i}"><b>${ch.toUpperCase()}</b><span>${LETTER_VALUES[ch]}</span></button>`).join("");
    $("bdRack").querySelectorAll(".b-tile").forEach((t) => t.addEventListener("click", () => {
      if (board.over) return;
      board.sel = board.sel === Number(t.dataset.i) ? null : Number(t.dataset.i);
      renderBoard();
    }));
    $("bdScore").textContent = board.score + " pts";
    $("bdTiles").textContent = board.bag.length + " tiles";
    $("bdWords").innerHTML = board.words.map((w) => `<span class="b-wchip">${w}</span>`).join("");
    $("bdSwap").textContent = `New tiles (${board.swaps} left)`;
  }
  function collectRuns() {
    const runs = [];
    const seen = new Set();
    const cells = [...board.newSet].map((k) => k.split(",").map(Number));
    for (const [r, c] of cells) {
      // horizontal
      let c0 = c; while (c0 > 0 && board.grid[r][c0 - 1]) c0--;
      let c1 = c; while (c1 < 14 && board.grid[r][c1 + 1]) c1++;
      const hKey = "h" + r + "," + c0;
      if (c1 - c0 >= 1 && !seen.has(hKey)) {
        seen.add(hKey);
        const run = [];
        for (let cc = c0; cc <= c1; cc++) run.push({ r, c: cc, ch: board.grid[r][cc].ch, isNew: board.newSet.has(cellKey(r, cc)) });
        runs.push(run);
      }
      // vertical
      let r0 = r; while (r0 > 0 && board.grid[r0 - 1][c]) r0--;
      let r1 = r; while (r1 < 14 && board.grid[r1 + 1][c]) r1++;
      const vKey = "v" + r0 + "," + c;
      if (r1 - r0 >= 1 && !seen.has(vKey)) {
        seen.add(vKey);
        const run = [];
        for (let rr = r0; rr <= r1; rr++) run.push({ r: rr, c, ch: board.grid[rr][c].ch, isNew: board.newSet.has(cellKey(rr, c)) });
        runs.push(run);
      }
    }
    return runs;
  }
  function submitBoard() {
    if (!board.newSet.size) { $("bdMsg").textContent = "Place some tiles first."; $("bdMsg").className = "feedback bad"; return; }
    const cells = [...board.newSet].map((k) => k.split(",").map(Number));
    const sameRow = cells.every(([r]) => r === cells[0][0]);
    const sameCol = cells.every(([, c]) => c === cells[0][1]);
    if (!sameRow && !sameCol) { $("bdMsg").textContent = "Tiles must be in one straight line."; $("bdMsg").className = "feedback bad"; return; }
    if (sameRow) {
      const r = cells[0][0];
      const cs = cells.map(([, c]) => c).sort((a, b) => a - b);
      for (let c = cs[0]; c <= cs[cs.length - 1]; c++) {
        if (!board.newSet.has(cellKey(r, c)) && !board.grid[r][c]) { $("bdMsg").textContent = "No gaps — place tiles side by side."; $("bdMsg").className = "feedback bad"; return; }
      }
    } else {
      const c = cells[0][1];
      const rs = cells.map(([r]) => r).sort((a, b) => a - b);
      for (let r = rs[0]; r <= rs[rs.length - 1]; r++) {
        if (!board.newSet.has(cellKey(r, c)) && !board.grid[r][c]) { $("bdMsg").textContent = "No gaps — place tiles side by side."; $("bdMsg").className = "feedback bad"; return; }
      }
    }
    let anyExisting = false;
    outer: for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        if (board.grid[r][c] && !board.newSet.has(cellKey(r, c))) { anyExisting = true; break outer; }
      }
    }
    if (!anyExisting) {
      if (!board.newSet.has("7,7")) { $("bdMsg").textContent = "The first word must cover the centre star."; $("bdMsg").className = "feedback bad"; return; }
    } else {
      const touches = cells.some(([r, c]) => [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([dr, dc]) => {
        const rr = r + dr, cc = c + dc;
        return rr >= 0 && rr < 15 && cc >= 0 && cc < 15 && board.grid[rr][cc] && !board.newSet.has(cellKey(rr, cc));
      }));
      if (!touches) { $("bdMsg").textContent = "New tiles must touch words already on the board."; $("bdMsg").className = "feedback bad"; return; }
    }
    const runs = collectRuns();
    for (const run of runs) {
      const word = run.map((x) => x.ch).join("");
      if (!boardDict.has(word)) { $("bdMsg").textContent = `"${word.toUpperCase()}" isn't a word found in the Bible.`; $("bdMsg").className = "feedback bad"; return; }
    }
    // score
    let total = 0;
    const found = [];
    for (const run of runs) {
      let base = 0, mult = 1;
      for (const x of run) {
        let v = LETTER_VALUES[x.ch];
        if (x.isNew) {
          const b = BONUS[x.r][x.c];
          if (b === "DL") v *= 2;
          else if (b === "TL") v *= 3;
          else if (b === "DW" || b === "STAR") mult *= 2;
          else if (b === "TW") mult *= 3;
        }
        base += v;
      }
      total += base * mult;
      found.push(run.map((x) => x.ch).join(""));
    }
    if (cells.length === 7) total += 50;
    board.score += total;
    board.words.push(...found);
    board.newSet.clear();
    board.sel = null;
    while (board.rack.length < 7 && board.bag.length) board.rack.push(board.bag.pop());
    $("bdMsg").textContent = `+${total} points`;
    $("bdMsg").className = "feedback good";
    renderBoard();
    if (!board.rack.length && !board.bag.length) endBoard();
  }
  const startBoard = async () => {
    $("bdMsg").textContent = "";
    try { await loadBoardDict(); } catch (e) { $("bdMsg").textContent = e.message; $("bdMsg").className = "feedback bad"; return; }
    board = { grid: Array.from({ length: 15 }, () => Array(15).fill(null)), bag: makeBag(), rack: [], newSet: new Set(), sel: null, score: 0, words: [], swaps: 1, over: false };
    // test hook
    try {
      const seed = localStorage.getItem("deeper_board_seed");
      if (seed) {
        const seedLetters = seed.toLowerCase().split("").filter((c) => LETTER_VALUES[c]);
        for (const ch of seedLetters) {
          const bi = board.bag.indexOf(ch);
          if (bi >= 0) board.bag.splice(bi, 1);
        }
        board.rack = seedLetters;
        localStorage.removeItem("deeper_board_seed");
      }
    } catch { }
    while (board.rack.length < 7 && board.bag.length) board.rack.push(board.bag.pop());
    renderBoard();
    show("board");
  };
  const endBoard = () => {
    if (!board || board.over) return;
    board.over = true;
    const n = board.words.length;
    const best = board.words.reduce((a, b) => (b.length > a.length ? b : a), "");
    saveBest(board.score);
    track("board", { mode: "board", score: board.score, correct: n, total: n });
    soundWin();
    $("rModeLabel").textContent = "Word Board Complete";
    $("rGrade").textContent = board.score >= 100 ? "Word Master!" : board.score >= 50 ? "Great words!" : board.score >= 20 ? "Nice start!" : "Keep building!";
    $("rText").textContent = n
      ? `You played ${n} word${n === 1 ? "" : "s"} on the board${best ? ` — best word: ${best.toUpperCase()}` : ""}.`
      : "The game ended before a word landed. Tap Play again and go again!";
    $("rScore").textContent = String(board.score);
    $("rCorrect").textContent = `${n} word${n === 1 ? "" : "s"}`;
    $("rStreak").textContent = best ? best.toUpperCase() : "—";
    $("rAd").classList.toggle("hidden", premiumState.plan !== "free");
    $("rAgain").onclick = () => startBoard();
    show("result");
  };
  $("bdClear").addEventListener("click", () => {
    if (!board || board.over) return;
    for (const k of [...board.newSet]) {
      const [r, c] = k.split(",").map(Number);
      board.rack.push(board.grid[r][c].ch);
      board.grid[r][c] = null;
    }
    board.newSet.clear();
    board.sel = null;
    $("bdMsg").textContent = "";
    renderBoard();
  });
  $("bdShuffle").addEventListener("click", () => {
    if (!board || board.over) return;
    board.rack = shuffle(board.rack);
    renderBoard();
  });
  $("bdSwap").addEventListener("click", () => {
    if (!board || board.over || board.swaps < 1) return;
    board.bag.push(...board.rack);
    board.rack = [];
    board.bag = shuffle(board.bag);
    board.swaps -= 1;
    while (board.rack.length < 7 && board.bag.length) board.rack.push(board.bag.pop());
    $("bdMsg").textContent = "";
    renderBoard();
  });
  $("bdEnd").addEventListener("click", endBoard);
  $("bdSubmit").addEventListener("click", submitBoard);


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
    const shareData = { title: "Deeper — Verse of the Day", text: `${out}\n\nPlay Deeper — dive deeper into the consciousness of God's word: ${APP_LINK}` };
    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(`${out}\n${APP_LINK}`).then(() => { $("vCopyOk").textContent = "Copied with the Deeper link ✓"; });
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
    const lvl = $("gLevelPick").value;
    let pool = CATEGORIES[key].questions;
    if (lvl !== "mixed") pool = pool.filter((q) => q[3] === Number(lvl));
    const picks = shuffle(pool).slice(0, 5).map(([q, options, a]) => ({ q, options, a }));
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
    const alias = $("gJoinAlias").value.trim();
    const name = alias || $("gJoinName").value.trim();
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
            el.innerHTML = `<span><span class="rank-badge">${i === 0 ? IC("trophy", "ic-xs") : i + 1 + "."}</span>${p.name} — ${p.score}</span>`;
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
          el.innerHTML = `<span><span class="rank-badge">${i === 0 ? IC("trophy", "ic-xs") : i + 1 + "."}</span>${p.name} — ${p.score}</span>`;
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
      el.innerHTML = `<span>${IC("user", "ic-sm")} ${p}</span>`;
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

  // ---------- accounts, stats and tracking ----------
  const TOKEN_KEY = "deeper_token";
  const THEME_KEY = "deeper_theme";
  const applyTheme = (t) => {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(THEME_KEY, t); } catch { }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === "light" ? "#f7f1e3" : "#1c1130";
  };
  const toggleTheme = () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  $("hTheme").addEventListener("click", toggleTheme);
  $("aTheme").addEventListener("click", toggleTheme);
  const USER_KEY = "deeper_user";
  const QUEUE_KEY = "deeper_queue";
  let authToken = localStorage.getItem(TOKEN_KEY) || null;
  let authUser = (() => { try { return JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch { return null; } })();

  const api = async (path, options = {}) => {
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    if (authToken) headers.Authorization = `Bearer ${authToken}`;
    const res = await fetch(`${LIVE_URL}${path}`, { ...options, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || "Request failed"), { status: res.status, data });
    return data;
  };

  const queueEvent = (event) => {
    try {
      const q = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
      q.push({ ...event, queuedAt: Date.now() });
      localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
    } catch (e) { /* storage unavailable */ }
    flushQueue();
  };
  const flushQueue = async () => {
    if (!authToken || !navigator.onLine) return;
    try {
      const q = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
      if (!q.length) return;
      const remaining = [];
      for (const ev of q) {
        try { await api("/events", { method: "POST", body: JSON.stringify(ev) }); }
        catch { remaining.push(ev); }
      }
      localStorage.setItem(QUEUE_KEY, JSON.stringify(remaining));
    } catch (e) { /* n/a */ }
  };
  window.addEventListener("online", flushQueue);

  const track = (kind, extra = {}) => {
    if (!authToken) return; // not signed in, nothing to attribute
    queueEvent({ kind, ...extra });
  };

  const setAuth = (token, user) => {
    authToken = token; authUser = user;
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  };
  const clearAuth = () => {
    authToken = null; authUser = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  const requireAuth = (next) => {
    if (authToken) { next(); return; }
    show("auth");
    $("aMsg").textContent = "Sign in to play. Your scores and stats are saved to your account.";
  };
  $("hGuestSignin").addEventListener("click", (e) => { e.preventDefault(); show("auth"); });

  // show/hide password eyes
  document.querySelectorAll(".pw-eye").forEach((eye) => {
    eye.addEventListener("click", () => {
      const input = $(eye.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      eye.innerHTML = show ? IC("eyeoff") : IC("eye");
      eye.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });

  // auth screen handlers
  $("aTabLogin").addEventListener("click", () => {
    $("aTabLogin").classList.add("active"); $("aTabRegister").classList.remove("active");
    $("aLogin").classList.remove("hidden"); $("aRegister").classList.add("hidden");
  });
  $("aTabRegister").addEventListener("click", () => {
    $("aTabRegister").classList.add("active"); $("aTabLogin").classList.remove("active");
    $("aRegister").classList.remove("hidden"); $("aLogin").classList.add("hidden");
  });
  $("aLoginBtn").addEventListener("click", async () => {
    $("aMsg").textContent = "";
    try {
      const d = await api("/auth/login", { method: "POST", body: JSON.stringify({ email: $("aEmail").value.trim(), password: $("aPassword").value }) });
      setAuth(d.token, d.user);
      $("aMsg").textContent = "";
      boot();
    } catch (e) {
      if (e.status === 403 && e.data?.needs_verification) {
        $("aVerify").classList.remove("hidden");
        $("aMsg").textContent = "Verify your email first, then sign in.";
      } else {
        $("aMsg").textContent = e.message;
      }
    }
  });
  $("aRegBtn").addEventListener("click", async () => {
    $("aMsg").textContent = "";
    const email = $("aRegEmail").value.trim();
    const password = $("aRegPassword").value;
    const first_name = $("aFirstName").value.trim();
    const middle_name = $("aMiddleName").value.trim();
    const last_name = $("aLastName").value.trim();
    if (!first_name || !last_name) { $("aMsg").textContent = "First name and last name are required."; return; }
    try {
      const d = await api("/auth/register", { method: "POST", body: JSON.stringify({ email, password, first_name, middle_name, last_name }) });
      if (d.needs_verification) {
        $("aVerify").classList.remove("hidden");
        $("aMsg").textContent = "Account created. Check your inbox for the verification link.";
        return;
      }
      // verification suspended: sign straight in
      const login = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      setAuth(login.token, login.user);
      $("aMsg").textContent = "";
      boot();
    } catch (e) { $("aMsg").textContent = e.message; }
  });
  $("aResend").addEventListener("click", async () => {
    const email = ($("aEmail").value || $("aRegEmail").value).trim();
    try {
      const d = await api("/auth/resend", { method: "POST", body: JSON.stringify({ email }) });
      $("aMsg").textContent = d.note || "Verification email sent again.";
    } catch (e) { $("aMsg").textContent = e.message; }
  });

  // verification link landing (#verify=TOKEN)
  const verifyFromHash = async () => {
    const m = location.hash.match(/verify=([a-f0-9]+)/);
    if (!m) return;
    try {
      const d = await api(`/auth/verify?token=${m[1]}`);
      history.replaceState(null, "", location.pathname);
      show("auth");
      $("aMsg").textContent = `Email verified for ${d.email}. Sign in now ✓`;
      $("aVerify").classList.add("hidden");
    } catch (e) {
      show("auth");
      $("aMsg").textContent = e.message;
    }
  };

  // profile
  const openProfile = async () => {
    show("profile");
    try {
      const me = await api("/me");
      const fullName = [me.user.first_name, me.user.last_name].filter(Boolean).join(" ");
      $("pName").textContent = fullName || me.user.pseudonym || me.user.email;
      $("pGames").textContent = String(me.stats.games);
      const bestVals = Object.values(me.stats.best || {});
      $("pBest").textContent = bestVals.length ? String(Math.max(...bestVals)) : "—";
      const plan = me.user.plan || "free";
      const planLabel = plan === "free" ? "Free plan" : plan === "church_monthly" ? "Church plan" : "Premium";
      const exp = me.user.plan_expires_at ? ` until ${new Date(me.user.plan_expires_at).toLocaleDateString()}` : "";
      $("pPlan").innerHTML = `<span><b>${planLabel}</b>${exp}</span>` +
        (me.user.email_verified ? "" : '<span><span class="warn-chip">Email not verified</span></span>');
      $("pUpgrade").style.display = plan === "free" ? "" : "none";
      $("pAdmin").classList.toggle("hidden", !me.user.is_admin);
      if (me.church) {
        const c = me.church;
        $("pChurch").innerHTML = `<p class="q-cat">YOUR CHURCH</p>
          <span><b>${c.name}</b> · ${c.members} members · ${c.games} games</span>
          ${c.is_admin ? `<span>Invite code: <b>${c.code}</b> — share with members to join.</span>
          <input id="cQ" placeholder="Your question" /><input id="cO1" placeholder="Option 1" /><input id="cO2" placeholder="Option 2" /><input id="cO3" placeholder="Option 3" /><input id="cO4" placeholder="Option 4" /><input id="cA" placeholder="Correct option 1-4" />
          <button id="cAddBtn" class="gold-btn">Add question to church pack</button>
          <button id="cDelBtn" class="ghost-btn">Remove last question</button>` : `<span>Joined via code <b>${c.code}</b></span>`}`;
        $("pChurch").classList.remove("hidden");
        if (c.is_admin) {
          $("cAddBtn").addEventListener("click", async () => {
            const options = [$("cO1").value, $("cO2").value, $("cO3").value, $("cO4").value];
            const answer = Number($("cA").value) - 1;
            try {
              await api("/church/questions", { method: "POST", body: JSON.stringify({ question: $("cQ").value, options, answer }) });
              alert("Question added to your church pack ✅");
              openProfile();
            } catch (e) { alert(e.message); }
          });
          $("cDelBtn").addEventListener("click", async () => {
            try {
              const d = await api("/packs/church/questions");
              const list = d.questions;
              if (!list.length) { alert("No questions yet."); return; }
              const ids = await api("/packs/church/ids");
              await api(`/church/questions/${ids[ids.length - 1]}`, { method: "DELETE" });
              alert("Last question removed.");
              openProfile();
            } catch (e) { alert(e.message); }
          });
        }
      } else {
        $("pChurch").classList.add("hidden");
      }
      const s = await api("/stats");
      const labels = { quiz: "Quiz games", scramble: "Scramble games", group_hosted: "Group games hosted", group_played: "Group games played" };
      const rows = Object.entries(s.by_mode || {}).map(([k, v]) => `${labels[k] || k}: ${v}`);
      $("pGlobal").innerHTML = rows.length
        ? rows.map((r) => `<div class="g-q"><span>${r}</span></div>`).join("")
        : '<div class="g-q"><span>No games yet. Be the first!</span></div>';
      const lb = await api("/leaderboard");
      $("pBoard").innerHTML = lb.board.length
        ? lb.board.map((b, i) => `<div class="g-q"><span><span class="rank-badge">${i === 0 ? IC("trophy", "ic-xs") : i + 1 + "."}</span>${b.name} — ${b.games} games</span></div>`).join("")
        : '<div class="g-q"><span>Leaderboard fills as games are played.</span></div>';
    } catch (e) {
      $("pName").textContent = "Could not load profile";
      $("pGlobal").innerHTML = "";
      $("pBoard").innerHTML = "";
    }
  };
  $("hProfile").addEventListener("click", openProfile);
  $("pLogout").addEventListener("click", () => {
    clearAuth();
    $("hGuest").classList.add("hidden");
    $("aMsg").textContent = "You've been signed out. Until next time!";
    $("aMsg").className = "feedback good";
    show("auth");
  });
  $("aBrowse").addEventListener("click", () => {
    $("hGuest").classList.remove("hidden");
    setGreeting({ user: { first_name: null } });
    show("home");
    renderHome();
  });

  // edit profile reopens the completion screen
  $("pEdit").addEventListener("click", async () => {
    try {
      const me = await api("/me");
      const u = me.user;
      $("cFirst").value = u.first_name || "";
      $("cMiddle").value = u.middle_name || "";
      $("cLast").value = u.last_name || "";
      $("cPhone").value = u.phone || "";
      $("cCountry").value = u.country || "";
      $("cCity").value = u.city || "";
      $("cChurch").value = u.church_name || "";
      $("cReferral").value = u.referral_source || "";
      $("cLang").value = u.preferred_language || "";
      $("cMsg").textContent = "";
      show("complete");
    } catch (e) { alert(e.message); }
  });

  // ---- plan / pricing / paystack ----
  $("pUpgrade").addEventListener("click", () => show("pricing"));
  $("cJoinBtn").addEventListener("click", async () => {
    try {
      await api("/church/join", { method: "POST", body: JSON.stringify({ code: $("cCode").value }) });
      alert("Joined! Your church pack is now in the quiz categories.");
      openProfile();
    } catch (e) { alert(e.message); }
  });
  const buyPlan = async (planKey) => {
    $("priceMsg").textContent = "Starting payment…";
    try {
      const d = await api("/checkout", { method: "POST", body: JSON.stringify({ plan: planKey, church_name: $("cName").value || null }) });
      window.location.href = d.authorization_url;
    } catch (e) {
      if (e.status === 503 && e.data?.demo) {
        // payments not configured yet: demo activate so the flow can be tested
        const ok = confirm("Paystack keys are not configured yet. Activate a DEMO plan to test the flow?");
        if (!ok) { $("priceMsg").textContent = ""; return; }
        try {
          await api("/demo-activate", { method: "POST", body: JSON.stringify({ plan: planKey, church_name: $("cName").value || null }) });
          alert("Demo plan activated ✅ (no real payment)");
          openProfile();
        } catch (e2) { $("priceMsg").textContent = e2.message; }
      } else {
        $("priceMsg").textContent = e.message;
      }
    }
  };
  document.querySelectorAll("[data-plan]").forEach((b) => b.addEventListener("click", () => buyPlan(b.dataset.plan)));
  // payment return (#paid=REFERENCE)
  const paidFromHash = async () => {
    const m = location.hash.match(/paid=([A-Za-z0-9_-]+)/);
    if (!m) return;
    history.replaceState(null, "", location.pathname);
    try {
      const d = await api(`/paystack/verify?reference=${m[1]}`);
      show("profile");
      openProfile();
      alert(`Payment confirmed ✅ Your ${d.plan} plan is active.`);
    } catch (e) {
      show("profile");
      openProfile();
      alert("We could not confirm the payment yet: " + e.message);
    }
  };

  // ---- greeting + profile completion ----
  const greetTime = () => {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  };
  const setGreeting = (me) => {
    // greet by FIRST NAME only — pseudonym is for public play, never the greeting
    const name = me.user.first_name || "";
    $("hGreet").textContent = name ? `${greetTime()}, ${name}` : `${greetTime()}, friend`;
  };
  const maybeCompleteProfile = (me) => {
    // popup for users missing required names, or once for optional fields
    const optionalMissing = !me.user.phone && !me.user.country && !me.user.city && !me.user.church_name && !me.user.referral_source;
    const needsPrompt = !me.user.first_name || !me.user.last_name || optionalMissing;
    if (!needsPrompt) return;
    try { if (localStorage.getItem("deeper_profile_skipped")) return; } catch { }
    const u = me.user;
    $("cFirst").value = u.first_name || "";
    $("cMiddle").value = u.middle_name || "";
    $("cLast").value = u.last_name || "";
    $("cPhone").value = u.phone || "";
    $("cCountry").value = u.country || "";
    $("cCity").value = u.city || "";
    $("cChurch").value = u.church_name || "";
    $("cReferral").value = u.referral_source || "";
    $("cLang").value = u.preferred_language || "";
    $("cMsg").textContent = "";
    show("complete");
  };
  $("cSkip").addEventListener("click", () => {
    try { localStorage.setItem("deeper_profile_skipped", "1"); } catch { }
    show("home");
    renderHome();
  });
  $("cSave").addEventListener("click", async () => {
    $("cMsg").textContent = "";
    if (!$("cFirst").value.trim() || !$("cLast").value.trim()) {
      $("cMsg").textContent = "First name and last name are required.";
      $("cMsg").className = "feedback bad";
      return;
    }
    try {
      const d = await api("/profile", { method: "POST", body: JSON.stringify({
        first_name: $("cFirst").value, middle_name: $("cMiddle").value, last_name: $("cLast").value,
        phone: $("cPhone").value, country: $("cCountry").value, city: $("cCity").value,
        church_name: $("cChurch").value, referral_source: $("cReferral").value,
        preferred_language: $("cLang").value,
      }) });
      const me = await api("/me");
      setGreeting(me);
      $("cMsg").textContent = "Saved ✓ Welcome to Deeper!";
      setTimeout(() => { show("home"); renderHome(); }, 700);
    } catch (e) { $("cMsg").textContent = e.message; $("cMsg").className = "feedback bad"; }
  });

  // boot: verify link first, then auth gate
  const boot = async () => {
    await verifyFromHash();
    await paidFromHash();
    if (authToken) {
      $("hGuest").classList.add("hidden");
      flushQueue();
      loadPacks();
      let me = null;
      try { me = await api("/me"); } catch (e) { /* offline */ }
      show("home");
      renderHome();
      if (me) {
        setGreeting(me);
        maybeCompleteProfile(me);
      }
    } else {
      $("hGuest").classList.remove("hidden");
      setGreeting({ user: { first_name: null } });
      show("home");
      renderHome();
      try {
        const s = await api("/stats");
        const labels = { quiz: "quiz games", scramble: "scramble games", group_hosted: "group games" };
        const rows = Object.entries(s.by_mode || {}).map(([k, v]) => `${v} ${labels[k] || k}`).join(" · ");
        $("aStats").innerHTML = `<div class="g-q"><span><b>${s.all_games}</b> games played all-time${rows ? " · " + rows : ""}</span></div>`;
      } catch (e) { $("aStats").innerHTML = ""; }
    }
  };

  // gate the mode cards behind sign-in
  document.querySelectorAll(".mode-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mode;
      const go = () => {
        if (mode === "quiz") { renderCategories(); show("pick"); }
        else if (mode === "scramble") { showScrambleLevels(); }
        else if (mode === "board") { startBoard(); }
        else if (mode === "verse") { showVerse(); }
        else if (mode === "group") { show("group"); }
      };
      if (!authToken) { requireAuth(go); } else { go(); }
    });
  });

  boot();
})();
