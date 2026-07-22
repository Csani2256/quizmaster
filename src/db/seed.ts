import { db } from "./index";
import { categories, subcategories, questionTypes, questions } from "./schema";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database with ALL topics...");

  // ═══════════════════════════════════════════════════════════════════
  // CATEGORIES - 8 diverse topics
  // ═══════════════════════════════════════════════════════════════════
  const catData = [
    { name: "Geography", slug: "geography", description: "Rivers, mountains, cities, countries and natural wonders", color: "#3b82f6", icon: "globe" },
    { name: "History", slug: "history", description: "Ancient civilizations, wars, revolutions and famous figures", color: "#f59e0b", icon: "scroll" },
    { name: "Science", slug: "science", description: "Physics, chemistry, biology, astronomy and discoveries", color: "#10b981", icon: "atom" },
    { name: "Literature", slug: "literature", description: "Books, authors, poems, plays and literary movements", color: "#8b5cf6", icon: "book-open" },
    { name: "Arts", slug: "arts", description: "Painting, sculpture, architecture and art history", color: "#ec4899", icon: "palette" },
    { name: "Sports", slug: "sports", description: "Olympics, records, famous athletes and sports history", color: "#ef4444", icon: "trophy" },
    { name: "Music", slug: "music", description: "Composers, instruments, genres and music history", color: "#06b6d4", icon: "music" },
    { name: "Technology", slug: "technology", description: "Inventions, computers, internet and tech pioneers", color: "#6366f1", icon: "cpu" },
  ];

  const insertedCategories = [];
  for (const cat of catData) {
    const result = await db.insert(categories).values(cat).onConflictDoNothing().returning();
    if (result.length > 0) insertedCategories.push(result[0]);
    else {
      const existing = await db.select().from(categories).where(eq(categories.slug, cat.slug));
      insertedCategories.push(existing[0]);
    }
  }

  const findCat = (slug: string) => insertedCategories.find(c => c.slug === slug)!.id;

  // ═══════════════════════════════════════════════════════════════════
  // SUBCATEGORIES - 4 per category = 32 total
  // ═══════════════════════════════════════════════════════════════════
  const subData = [
    // Geography
    { categoryId: findCat("geography"), name: "Rivers & Water", slug: "rivers-water" },
    { categoryId: findCat("geography"), name: "Mountains & Peaks", slug: "mountains-peaks" },
    { categoryId: findCat("geography"), name: "Cities & Capitals", slug: "cities-capitals" },
    { categoryId: findCat("geography"), name: "Countries & Borders", slug: "countries-borders" },
    // History
    { categoryId: findCat("history"), name: "Ancient Civilizations", slug: "ancient-civilizations" },
    { categoryId: findCat("history"), name: "World Wars", slug: "world-wars" },
    { categoryId: findCat("history"), name: "Famous Figures", slug: "famous-figures" },
    { categoryId: findCat("history"), name: "Revolutions", slug: "revolutions" },
    // Science
    { categoryId: findCat("science"), name: "Physics", slug: "physics" },
    { categoryId: findCat("science"), name: "Chemistry", slug: "chemistry" },
    { categoryId: findCat("science"), name: "Biology", slug: "biology" },
    { categoryId: findCat("science"), name: "Astronomy", slug: "astronomy" },
    // Literature
    { categoryId: findCat("literature"), name: "Classic Novels", slug: "classic-novels" },
    { categoryId: findCat("literature"), name: "Authors", slug: "authors" },
    { categoryId: findCat("literature"), name: "Shakespeare", slug: "shakespeare" },
    { categoryId: findCat("literature"), name: "Poetry", slug: "poetry" },
    // Arts
    { categoryId: findCat("arts"), name: "Renaissance Art", slug: "renaissance-art" },
    { categoryId: findCat("arts"), name: "Modern Art", slug: "modern-art" },
    { categoryId: findCat("arts"), name: "Architecture", slug: "architecture" },
    { categoryId: findCat("arts"), name: "Famous Paintings", slug: "famous-paintings" },
    // Sports
    { categoryId: findCat("sports"), name: "Olympics", slug: "olympics" },
    { categoryId: findCat("sports"), name: "Football / Soccer", slug: "football" },
    { categoryId: findCat("sports"), name: "Records & Achievements", slug: "records" },
    { categoryId: findCat("sports"), name: "Sports History", slug: "sports-history" },
    // Music
    { categoryId: findCat("music"), name: "Classical Composers", slug: "classical-composers" },
    { categoryId: findCat("music"), name: "Instruments", slug: "instruments" },
    { categoryId: findCat("music"), name: "Music Genres", slug: "music-genres" },
    { categoryId: findCat("music"), name: "Rock & Pop", slug: "rock-pop" },
    // Technology
    { categoryId: findCat("technology"), name: "Inventions", slug: "inventions" },
    { categoryId: findCat("technology"), name: "Computers & Internet", slug: "computers-internet" },
    { categoryId: findCat("technology"), name: "Space Technology", slug: "space-tech" },
    { categoryId: findCat("technology"), name: "Tech Pioneers", slug: "tech-pioneers" },
  ];

  const insertedSubcategories = [];
  for (const sub of subData) {
    const result = await db.insert(subcategories).values(sub).onConflictDoNothing().returning();
    if (result.length > 0) insertedSubcategories.push(result[0]);
    else {
      const existing = await db.select().from(subcategories).where(eq(subcategories.slug, sub.slug));
      insertedSubcategories.push(existing[0]);
    }
  }

  const findSub = (slug: string) => insertedSubcategories.find(s => s.slug === slug)!.id;

  // ═══════════════════════════════════════════════════════════════════
  // QUESTION TYPES - 8 cognitive skills
  // ═══════════════════════════════════════════════════════════════════
  const typeData = [
    { name: "Identification", slug: "identification", description: "Identify a person, place, or fact" },
    { name: "Location", slug: "location", description: "Determine where or when something is" },
    { name: "Comparison", slug: "comparison", description: "Compare sizes, dates, or quantities" },
    { name: "Unique Feature", slug: "unique-feature", description: "Identify special characteristics" },
    { name: "Association", slug: "association", description: "Match related concepts" },
    { name: "Cause & Effect", slug: "cause-effect", description: "Understand why things happened" },
    { name: "Superlative", slug: "superlative", description: "Largest, smallest, first, last" },
    { name: "Cross-Category", slug: "cross-category", description: "Connect different concepts" },
  ];

  const insertedTypes = [];
  for (const t of typeData) {
    const result = await db.insert(questionTypes).values(t).onConflictDoNothing().returning();
    if (result.length > 0) insertedTypes.push(result[0]);
    else {
      const existing = await db.select().from(questionTypes).where(eq(questionTypes.slug, t.slug));
      insertedTypes.push(existing[0]);
    }
  }

  const findType = (slug: string) => insertedTypes.find(t => t.slug === slug)!.id;

  // ═══════════════════════════════════════════════════════════════════
  // QUESTIONS - 64 total (2 per subcategory, each with DIFFERENT type)
  // ═══════════════════════════════════════════════════════════════════
  const questionData = [
    // ═══════════════════ GEOGRAPHY ═══════════════════
    {
      categoryId: findCat("geography"), subcategoryId: findSub("rivers-water"), questionTypeId: findType("location"),
      questionText: "Which capital city does the Danube River flow through?",
      options: ["Vienna", "Prague", "Warsaw", "Budapest"],
      correctAnswer: "Budapest", difficulty: 1, points: 10,
      explanation: "The Danube flows through Vienna, Bratislava, Budapest, and Belgrade."
    },
    {
      categoryId: findCat("geography"), subcategoryId: findSub("rivers-water"), questionTypeId: findType("superlative"),
      questionText: "Which is the deepest lake in the world?",
      options: ["Lake Superior", "Lake Baikal", "Lake Tanganyika", "Crater Lake"],
      correctAnswer: "Lake Baikal", difficulty: 2, points: 15,
      explanation: "Lake Baikal in Siberia is the deepest at 1,642 meters."
    },
    {
      categoryId: findCat("geography"), subcategoryId: findSub("mountains-peaks"), questionTypeId: findType("location"),
      questionText: "In which country is Mount Olympus located?",
      options: ["Italy", "Turkey", "Greece", "Bulgaria"],
      correctAnswer: "Greece", difficulty: 1, points: 10,
      explanation: "Mount Olympus is in Greece, home of the gods in mythology."
    },
    {
      categoryId: findCat("geography"), subcategoryId: findSub("mountains-peaks"), questionTypeId: findType("association"),
      questionText: "Which mountain range separates Europe from Asia?",
      options: ["The Alps", "The Himalayas", "The Ural Mountains", "The Pyrenees"],
      correctAnswer: "The Ural Mountains", difficulty: 1, points: 10,
      explanation: "The Ural Mountains are the accepted boundary between Europe and Asia."
    },
    {
      categoryId: findCat("geography"), subcategoryId: findSub("cities-capitals"), questionTypeId: findType("unique-feature"),
      questionText: "Which city is famous for being located on two continents simultaneously?",
      options: ["Dubai", "Istanbul", "Cairo", "Singapore"],
      correctAnswer: "Istanbul", difficulty: 1, points: 10,
      explanation: "Istanbul spans both Europe and Asia, divided by the Bosphorus."
    },
    {
      categoryId: findCat("geography"), subcategoryId: findSub("cities-capitals"), questionTypeId: findType("superlative"),
      questionText: "Which is the highest capital city above sea level?",
      options: ["Quito", "La Paz", "Kathmandu", "Lhasa"],
      correctAnswer: "La Paz", difficulty: 2, points: 15,
      explanation: "La Paz, Bolivia is the highest capital at approximately 3,640 meters."
    },
    {
      categoryId: findCat("geography"), subcategoryId: findSub("countries-borders"), questionTypeId: findType("identification"),
      questionText: "Which country has the longest coastline in the world?",
      options: ["Russia", "Australia", "Canada", "Indonesia"],
      correctAnswer: "Canada", difficulty: 2, points: 15,
      explanation: "Canada has the longest coastline at ~202,080 km due to its many islands."
    },
    {
      categoryId: findCat("geography"), subcategoryId: findSub("countries-borders"), questionTypeId: findType("comparison"),
      questionText: "Which island nation is the largest by land area?",
      options: ["Japan", "Madagascar", "Indonesia", "Great Britain"],
      correctAnswer: "Indonesia", difficulty: 2, points: 15,
      explanation: "Indonesia spans over 17,000 islands and is the largest island nation."
    },

    // ═══════════════════ HISTORY ═══════════════════
    {
      categoryId: findCat("history"), subcategoryId: findSub("ancient-civilizations"), questionTypeId: findType("location"),
      questionText: "Which ancient civilization built the pyramids at Giza?",
      options: ["Mesopotamia", "Ancient Egypt", "Inca Empire", "Ancient Greece"],
      correctAnswer: "Ancient Egypt", difficulty: 1, points: 10,
      explanation: "The Great Pyramids of Giza were built by the Ancient Egyptians around 2560 BCE."
    },
    {
      categoryId: findCat("history"), subcategoryId: findSub("ancient-civilizations"), questionTypeId: findType("superlative"),
      questionText: "Which was the largest empire in history by land area?",
      options: ["Roman Empire", "Mongol Empire", "British Empire", "Ottoman Empire"],
      correctAnswer: "British Empire", difficulty: 2, points: 15,
      explanation: "The British Empire at its peak covered about 35.5 million km², about a quarter of Earth's land."
    },
    {
      categoryId: findCat("history"), subcategoryId: findSub("world-wars"), questionTypeId: findType("cause-effect"),
      questionText: "What event directly triggered the start of World War I?",
      options: ["The sinking of the Lusitania", "The assassination of Archduke Franz Ferdinand", "The invasion of Poland", "The Russian Revolution"],
      correctAnswer: "The assassination of Archduke Franz Ferdinand", difficulty: 1, points: 10,
      explanation: "The assassination in Sarajevo on June 28, 1914 triggered a chain of alliances that led to war."
    },
    {
      categoryId: findCat("history"), subcategoryId: findSub("world-wars"), questionTypeId: findType("association"),
      questionText: "Which country switched sides from Axis to Allies in 1943?",
      options: ["Japan", "Italy", "Spain", "Romania"],
      correctAnswer: "Italy", difficulty: 2, points: 15,
      explanation: "Italy surrendered to the Allies in September 1943 and declared war on Germany."
    },
    {
      categoryId: findCat("history"), subcategoryId: findSub("famous-figures"), questionTypeId: findType("identification"),
      questionText: "Who was the first person to circumnavigate the globe?",
      options: ["Christopher Columbus", "Ferdinand Magellan", "Vasco da Gama", "Marco Polo"],
      correctAnswer: "Ferdinand Magellan", difficulty: 2, points: 15,
      explanation: "Magellan's expedition (1519-1522) was the first to circumnavigate Earth, though he died mid-voyage."
    },
    {
      categoryId: findCat("history"), subcategoryId: findSub("famous-figures"), questionTypeId: findType("unique-feature"),
      questionText: "What made Cleopatra VII unique among Egyptian pharaohs?",
      options: ["She was the first female pharaoh", "She was the last active pharaoh of Egypt", "She built the Great Pyramid", "She conquered Rome"],
      correctAnswer: "She was the last active pharaoh of Egypt", difficulty: 2, points: 15,
      explanation: "Cleopatra VII was the last active ruler of the Ptolemaic Kingdom of Egypt before Roman annexation."
    },
    {
      categoryId: findCat("history"), subcategoryId: findSub("revolutions"), questionTypeId: findType("cause-effect"),
      questionText: "What was the main cause of the French Revolution in 1789?",
      options: ["Religious conflict", "Economic inequality and famine", "Foreign invasion", "Plague outbreak"],
      correctAnswer: "Economic inequality and famine", difficulty: 1, points: 10,
      explanation: "Widespread famine, high taxes on commoners, and extravagant royal spending sparked the revolution."
    },
    {
      categoryId: findCat("history"), subcategoryId: findSub("revolutions"), questionTypeId: findType("location"),
      questionText: "In which year did the Russian Revolution begin?",
      options: ["1905", "1914", "1917", "1921"],
      correctAnswer: "1917", difficulty: 1, points: 10,
      explanation: "The February Revolution in 1917 overthrew Tsar Nicholas II, followed by the October Bolshevik Revolution."
    },

    // ═══════════════════ SCIENCE ═══════════════════
    {
      categoryId: findCat("science"), subcategoryId: findSub("physics"), questionTypeId: findType("identification"),
      questionText: "Who formulated the theory of general relativity?",
      options: ["Isaac Newton", "Albert Einstein", "Niels Bohr", "Galileo Galilei"],
      correctAnswer: "Albert Einstein", difficulty: 1, points: 10,
      explanation: "Einstein published his theory of general relativity in 1915, revolutionizing our understanding of gravity."
    },
    {
      categoryId: findCat("science"), subcategoryId: findSub("physics"), questionTypeId: findType("superlative"),
      questionText: "What is the fastest speed possible in the universe?",
      options: ["Speed of sound", "Speed of light", "Speed of electricity", "Infinite speed"],
      correctAnswer: "Speed of light", difficulty: 1, points: 10,
      explanation: "The speed of light in a vacuum (299,792 km/s) is the universal speed limit according to Einstein."
    },
    {
      categoryId: findCat("science"), subcategoryId: findSub("chemistry"), questionTypeId: findType("identification"),
      questionText: "Which element has the chemical symbol 'Au'?",
      options: ["Silver", "Aluminum", "Gold", "Argon"],
      correctAnswer: "Gold", difficulty: 1, points: 10,
      explanation: "'Au' comes from the Latin word 'aurum' meaning gold."
    },
    {
      categoryId: findCat("science"), subcategoryId: findSub("chemistry"), questionTypeId: findType("unique-feature"),
      questionText: "What makes water (H₂O) unique among common substances?",
      options: ["It is the only liquid at room temperature", "It expands when it freezes", "It is the heaviest liquid", "It cannot conduct electricity"],
      correctAnswer: "It expands when it freezes", difficulty: 2, points: 15,
      explanation: "Most substances contract when freezing, but water expands, making ice less dense than liquid water."
    },
    {
      categoryId: findCat("science"), subcategoryId: findSub("biology"), questionTypeId: findType("identification"),
      questionText: "What is the powerhouse of the cell?",
      options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
      correctAnswer: "Mitochondria", difficulty: 1, points: 10,
      explanation: "Mitochondria generate ATP, the cell's energy currency, through cellular respiration."
    },
    {
      categoryId: findCat("science"), subcategoryId: findSub("biology"), questionTypeId: findType("association"),
      questionText: "Which animal is most closely related to humans genetically?",
      options: ["Gorilla", "Orangutan", "Chimpanzee", "Bonobo"],
      correctAnswer: "Chimpanzee", difficulty: 2, points: 15,
      explanation: "Humans and chimpanzees share about 98.7% of their DNA."
    },
    {
      categoryId: findCat("science"), subcategoryId: findSub("astronomy"), questionTypeId: findType("superlative"),
      questionText: "What is the largest planet in our solar system?",
      options: ["Saturn", "Jupiter", "Neptune", "Earth"],
      correctAnswer: "Jupiter", difficulty: 1, points: 10,
      explanation: "Jupiter is so large that over 1,300 Earths could fit inside it."
    },
    {
      categoryId: findCat("science"), subcategoryId: findSub("astronomy"), questionTypeId: findType("unique-feature"),
      questionText: "What makes Venus unique among the planets?",
      options: ["It is the coldest planet", "It rotates backwards (retrograde rotation)", "It has the most moons", "It is made entirely of gas"],
      correctAnswer: "It rotates backwards (retrograde rotation)", difficulty: 2, points: 15,
      explanation: "Venus rotates in the opposite direction of most planets, so the Sun rises in the west."
    },

    // ═══════════════════ LITERATURE ═══════════════════
    {
      categoryId: findCat("literature"), subcategoryId: findSub("classic-novels"), questionTypeId: findType("identification"),
      questionText: "Who wrote '1984'?",
      options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
      correctAnswer: "George Orwell", difficulty: 1, points: 10,
      explanation: "George Orwell published '1984' in 1949, a dystopian novel about totalitarian surveillance."
    },
    {
      categoryId: findCat("literature"), subcategoryId: findSub("classic-novels"), questionTypeId: findType("location"),
      questionText: "In which country is 'One Hundred Years of Solitude' set?",
      options: ["Mexico", "Colombia", "Argentina", "Spain"],
      correctAnswer: "Colombia", difficulty: 2, points: 15,
      explanation: "Gabriel García Márquez's novel is set in the fictional town of Macondo, inspired by Colombia."
    },
    {
      categoryId: findCat("literature"), subcategoryId: findSub("authors"), questionTypeId: findType("unique-feature"),
      questionText: "What is unique about Agatha Christie's literary achievement?",
      options: ["She wrote the longest novel", "She is the best-selling fiction author of all time", "She only wrote poetry", "She wrote in 10 languages"],
      correctAnswer: "She is the best-selling fiction author of all time", difficulty: 2, points: 15,
      explanation: "Agatha Christie has sold over 2 billion copies, surpassed only by the Bible and Shakespeare."
    },
    {
      categoryId: findCat("literature"), subcategoryId: findSub("authors"), questionTypeId: findType("association"),
      questionText: "Which author created the detective Sherlock Holmes?",
      options: ["Edgar Allan Poe", "Arthur Conan Doyle", "Agatha Christie", "Dorothy L. Sayers"],
      correctAnswer: "Arthur Conan Doyle", difficulty: 1, points: 10,
      explanation: "Arthur Conan Doyle created Sherlock Holmes in 1887 with 'A Study in Scarlet'."
    },
    {
      categoryId: findCat("literature"), subcategoryId: findSub("shakespeare"), questionTypeId: findType("identification"),
      questionText: "Which Shakespeare play features the characters Romeo and Juliet?",
      options: ["Hamlet", "Macbeth", "Romeo and Juliet", "Othello"],
      correctAnswer: "Romeo and Juliet", difficulty: 1, points: 10,
      explanation: "'Romeo and Juliet' (c. 1594-1596) is Shakespeare's most famous tragedy about star-crossed lovers."
    },
    {
      categoryId: findCat("literature"), subcategoryId: findSub("shakespeare"), questionTypeId: findType("superlative"),
      questionText: "Which is Shakespeare's longest play?",
      options: ["Hamlet", "King Lear", "Richard III", "Othello"],
      correctAnswer: "Hamlet", difficulty: 3, points: 20,
      explanation: "Hamlet is Shakespeare's longest play with approximately 30,557 words."
    },
    {
      categoryId: findCat("literature"), subcategoryId: findSub("poetry"), questionTypeId: findType("identification"),
      questionText: "Who wrote 'The Raven'?",
      options: ["Walt Whitman", "Edgar Allan Poe", "Emily Dickinson", "Robert Frost"],
      correctAnswer: "Edgar Allan Poe", difficulty: 1, points: 10,
      explanation: "Edgar Allan Poe published 'The Raven' in 1845, his most famous poem."
    },
    {
      categoryId: findCat("literature"), subcategoryId: findSub("poetry"), questionTypeId: findType("unique-feature"),
      questionText: "What makes a haiku unique?",
      options: ["It must rhyme", "It has exactly 17 syllables in a 5-7-5 pattern", "It is always about love", "It must be at least 100 lines"],
      correctAnswer: "It has exactly 17 syllables in a 5-7-5 pattern", difficulty: 1, points: 10,
      explanation: "Traditional Japanese haiku consists of 17 syllables in three phrases of 5, 7, and 5 syllables."
    },

    // ═══════════════════ ARTS ═══════════════════
    {
      categoryId: findCat("arts"), subcategoryId: findSub("renaissance-art"), questionTypeId: findType("identification"),
      questionText: "Who painted the Mona Lisa?",
      options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
      correctAnswer: "Leonardo da Vinci", difficulty: 1, points: 10,
      explanation: "Leonardo da Vinci painted the Mona Lisa between 1503 and 1519."
    },
    {
      categoryId: findCat("arts"), subcategoryId: findSub("renaissance-art"), questionTypeId: findType("location"),
      questionText: "In which city can you find the Sistine Chapel ceiling painted by Michelangelo?",
      options: ["Florence", "Rome", "Venice", "Milan"],
      correctAnswer: "Rome", difficulty: 1, points: 10,
      explanation: "The Sistine Chapel is in Vatican City, Rome, famous for Michelangelo's ceiling frescoes."
    },
    {
      categoryId: findCat("arts"), subcategoryId: findSub("modern-art"), questionTypeId: findType("identification"),
      questionText: "Which artist is famous for painting soup cans?",
      options: ["Jackson Pollock", "Andy Warhol", "Pablo Picasso", "Salvador Dalí"],
      correctAnswer: "Andy Warhol", difficulty: 1, points: 10,
      explanation: "Andy Warhol's 'Campbell's Soup Cans' (1962) became an icon of Pop Art."
    },
    {
      categoryId: findCat("arts"), subcategoryId: findSub("modern-art"), questionTypeId: findType("unique-feature"),
      questionText: "What is Cubism known for?",
      options: ["Painting only cubes", "Showing multiple perspectives at once", "Using only primary colors", "Painting very small pictures"],
      correctAnswer: "Showing multiple perspectives at once", difficulty: 2, points: 15,
      explanation: "Cubism, pioneered by Picasso and Braque, breaks objects into geometric forms from multiple viewpoints."
    },
    {
      categoryId: findCat("arts"), subcategoryId: findSub("architecture"), questionTypeId: findType("identification"),
      questionText: "Who designed the Sydney Opera House?",
      options: ["Frank Lloyd Wright", "Jørn Utzon", "Zaha Hadid", "Le Corbusier"],
      correctAnswer: "Jørn Utzon", difficulty: 2, points: 15,
      explanation: "Danish architect Jørn Utzon won the design competition in 1957."
    },
    {
      categoryId: findCat("arts"), subcategoryId: findSub("architecture"), questionTypeId: findType("superlative"),
      questionText: "What is the tallest building in the world?",
      options: ["Shanghai Tower", "Burj Khalifa", "Empire State Building", "Eiffel Tower"],
      correctAnswer: "Burj Khalifa", difficulty: 1, points: 10,
      explanation: "The Burj Khalifa in Dubai stands at 828 meters (2,717 feet)."
    },
    {
      categoryId: findCat("arts"), subcategoryId: findSub("famous-paintings"), questionTypeId: findType("location"),
      questionText: "Where is the painting 'The Starry Night' displayed?",
      options: ["Louvre, Paris", "Museum of Modern Art (MoMA), New York", "Uffizi Gallery, Florence", "National Gallery, London"],
      correctAnswer: "Museum of Modern Art (MoMA), New York", difficulty: 2, points: 15,
      explanation: "Van Gogh's 'The Starry Night' (1889) is at MoMA in New York City."
    },
    {
      categoryId: findCat("arts"), subcategoryId: findSub("famous-paintings"), questionTypeId: findType("association"),
      questionText: "Which painting is also known as 'La Gioconda'?",
      options: ["The Last Supper", "The Scream", "The Mona Lisa", "The Birth of Venus"],
      correctAnswer: "The Mona Lisa", difficulty: 2, points: 15,
      explanation: "'La Gioconda' is the Italian name for the Mona Lisa, meaning 'the jocund one'."
    },

    // ═══════════════════ SPORTS ═══════════════════
    {
      categoryId: findCat("sports"), subcategoryId: findSub("olympics"), questionTypeId: findType("location"),
      questionText: "Where were the first modern Olympic Games held in 1896?",
      options: ["Paris", "London", "Athens", "Rome"],
      correctAnswer: "Athens", difficulty: 1, points: 10,
      explanation: "The first modern Olympics were held in Athens, Greece, birthplace of the ancient Games."
    },
    {
      categoryId: findCat("sports"), subcategoryId: findSub("olympics"), questionTypeId: findType("superlative"),
      questionText: "Which country has won the most total Olympic medals?",
      options: ["China", "Russia", "Great Britain", "United States"],
      correctAnswer: "United States", difficulty: 2, points: 15,
      explanation: "The USA leads with over 2,500 total Olympic medals across Summer and Winter Games."
    },
    {
      categoryId: findCat("sports"), subcategoryId: findSub("football"), questionTypeId: findType("identification"),
      questionText: "Which country has won the most FIFA World Cup titles?",
      options: ["Germany", "Argentina", "Italy", "Brazil"],
      correctAnswer: "Brazil", difficulty: 1, points: 10,
      explanation: "Brazil has won the FIFA World Cup 5 times (1958, 1962, 1970, 1994, 2002)."
    },
    {
      categoryId: findCat("sports"), subcategoryId: findSub("football"), questionTypeId: findType("unique-feature"),
      questionText: "What is unique about the FIFA World Cup trophy?",
      options: ["It is made of solid gold", "The winning country keeps it permanently", "It must be returned before the next tournament", "It is the oldest sports trophy"],
      correctAnswer: "It must be returned before the next tournament", difficulty: 2, points: 15,
      explanation: "Winners receive a replica; the original trophy remains FIFA property and must be returned."
    },
    {
      categoryId: findCat("sports"), subcategoryId: findSub("records"), questionTypeId: findType("superlative"),
      questionText: "Who holds the record for the most Olympic gold medals?",
      options: ["Usain Bolt", "Michael Phelps", "Simone Biles", "Carl Lewis"],
      correctAnswer: "Michael Phelps", difficulty: 1, points: 10,
      explanation: "Michael Phelps won 23 Olympic gold medals in swimming between 2004 and 2016."
    },
    {
      categoryId: findCat("sports"), subcategoryId: findSub("records"), questionTypeId: findType("comparison"),
      questionText: "Which marathon is the oldest annual marathon in the world?",
      options: ["New York City Marathon", "London Marathon", "Boston Marathon", "Berlin Marathon"],
      correctAnswer: "Boston Marathon", difficulty: 2, points: 15,
      explanation: "The Boston Marathon began in 1897, making it the world's oldest annual marathon."
    },
    {
      categoryId: findCat("sports"), subcategoryId: findSub("sports-history"), questionTypeId: findType("cause-effect"),
      questionText: "Why was the 1916 Olympic Games cancelled?",
      options: ["Financial crisis", "World War I", "Plague outbreak", "Political boycott"],
      correctAnswer: "World War I", difficulty: 2, points: 15,
      explanation: "The 1916 Berlin Olympics were cancelled due to World War I."
    },
    {
      categoryId: findCat("sports"), subcategoryId: findSub("sports-history"), questionTypeId: findType("identification"),
      questionText: "Which sport is known as 'America's pastime'?",
      options: ["Football", "Basketball", "Baseball", "Hockey"],
      correctAnswer: "Baseball", difficulty: 1, points: 10,
      explanation: "Baseball has been called America's pastime since the mid-19th century."
    },

    // ═══════════════════ MUSIC ═══════════════════
    {
      categoryId: findCat("music"), subcategoryId: findSub("classical-composers"), questionTypeId: findType("identification"),
      questionText: "Who composed the Four Seasons?",
      options: ["Johann Sebastian Bach", "Wolfgang Amadeus Mozart", "Antonio Vivaldi", "Ludwig van Beethoven"],
      correctAnswer: "Antonio Vivaldi", difficulty: 2, points: 15,
      explanation: "Vivaldi composed 'The Four Seasons' (Le quattro stagioni) around 1720."
    },
    {
      categoryId: findCat("music"), subcategoryId: findSub("classical-composers"), questionTypeId: findType("unique-feature"),
      questionText: "What is unique about Beethoven's Ninth Symphony?",
      options: ["It is the shortest symphony", "It was the first major symphony with vocal soloists", "It has no finale", "It was written in one day"],
      correctAnswer: "It was the first major symphony with vocal soloists", difficulty: 2, points: 15,
      explanation: "Beethoven's 9th (1824) was the first major symphony to include a choir and vocal soloists in the finale."
    },
    {
      categoryId: findCat("music"), subcategoryId: findSub("instruments"), questionTypeId: findType("identification"),
      questionText: "Which instrument has 88 keys?",
      options: ["Organ", "Harpsichord", "Piano", "Accordion"],
      correctAnswer: "Piano", difficulty: 1, points: 10,
      explanation: "A standard modern piano has 88 keys: 52 white and 36 black."
    },
    {
      categoryId: findCat("music"), subcategoryId: findSub("instruments"), questionTypeId: findType("association"),
      questionText: "Which instrument is Yo-Yo Ma famous for playing?",
      options: ["Violin", "Cello", "Piano", "Flute"],
      correctAnswer: "Cello", difficulty: 1, points: 10,
      explanation: "Yo-Yo Ma is a world-renowned cellist, born in Paris to Chinese parents."
    },
    {
      categoryId: findCat("music"), subcategoryId: findSub("music-genres"), questionTypeId: findType("location"),
      questionText: "Jazz originated in which American city?",
      options: ["Chicago", "New York", "New Orleans", "Memphis"],
      correctAnswer: "New Orleans", difficulty: 1, points: 10,
      explanation: "Jazz emerged in New Orleans in the late 19th and early 20th centuries."
    },
    {
      categoryId: findCat("music"), subcategoryId: findSub("music-genres"), questionTypeId: findType("unique-feature"),
      questionText: "What defines reggae music's distinctive rhythm?",
      options: ["Fast tempo", "Offbeat rhythm (skank)", "No drums", "Only acoustic instruments"],
      correctAnswer: "Offbeat rhythm (skank)", difficulty: 2, points: 15,
      explanation: "Reggae's signature 'skank' guitar rhythm emphasizes the offbeat (the 'and' of each beat)."
    },
    {
      categoryId: findCat("music"), subcategoryId: findSub("rock-pop"), questionTypeId: findType("identification"),
      questionText: "Which band is known as the 'Fab Four'?",
      options: ["The Rolling Stones", "The Beatles", "Led Zeppelin", "Pink Floyd"],
      correctAnswer: "The Beatles", difficulty: 1, points: 10,
      explanation: "The Beatles (John, Paul, George, Ringo) were nicknamed the Fab Four."
    },
    {
      categoryId: findCat("music"), subcategoryId: findSub("rock-pop"), questionTypeId: findType("superlative"),
      questionText: "What is the best-selling album of all time?",
      options: ["Thriller by Michael Jackson", "Back in Black by AC/DC", "The Dark Side of the Moon by Pink Floyd", "Bat Out of Hell by Meat Loaf"],
      correctAnswer: "Thriller by Michael Jackson", difficulty: 1, points: 10,
      explanation: "Michael Jackson's 'Thriller' (1982) has sold over 70 million copies worldwide."
    },

    // ═══════════════════ TECHNOLOGY ═══════════════════
    {
      categoryId: findCat("technology"), subcategoryId: findSub("inventions"), questionTypeId: findType("identification"),
      questionText: "Who invented the telephone?",
      options: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Guglielmo Marconi"],
      correctAnswer: "Alexander Graham Bell", difficulty: 1, points: 10,
      explanation: "Bell was awarded the first US patent for the telephone in 1876."
    },
    {
      categoryId: findCat("technology"), subcategoryId: findSub("inventions"), questionTypeId: findType("location"),
      questionText: "In which year was the World Wide Web invented?",
      options: ["1985", "1989", "1993", "1995"],
      correctAnswer: "1989", difficulty: 2, points: 15,
      explanation: "Tim Berners-Lee invented the World Wide Web at CERN in 1989."
    },
    {
      categoryId: findCat("technology"), subcategoryId: findSub("computers-internet"), questionTypeId: findType("identification"),
      questionText: "Who co-founded Apple Computer with Steve Jobs?",
      options: ["Bill Gates", "Steve Wozniak", "Paul Allen", "Mark Zuckerberg"],
      correctAnswer: "Steve Wozniak", difficulty: 1, points: 10,
      explanation: "Steve Wozniak and Steve Jobs founded Apple in 1976 in a garage."
    },
    {
      categoryId: findCat("technology"), subcategoryId: findSub("computers-internet"), questionTypeId: findType("unique-feature"),
      questionText: "What makes quantum computers different from classical computers?",
      options: ["They are smaller", "They use quantum bits (qubits) that can be 0 and 1 simultaneously", "They don't need electricity", "They only use binary code"],
      correctAnswer: "They use quantum bits (qubits) that can be 0 and 1 simultaneously", difficulty: 2, points: 15,
      explanation: "Qubits exploit superposition, allowing quantum computers to process certain problems exponentially faster."
    },
    {
      categoryId: findCat("technology"), subcategoryId: findSub("space-tech"), questionTypeId: findType("superlative"),
      questionText: "What was the first artificial satellite launched into space?",
      options: ["Explorer 1", "Vostok 1", "Sputnik 1", "Apollo 11"],
      correctAnswer: "Sputnik 1", difficulty: 1, points: 10,
      explanation: "The Soviet Union launched Sputnik 1 on October 4, 1957, starting the Space Race."
    },
    {
      categoryId: findCat("technology"), subcategoryId: findSub("space-tech"), questionTypeId: findType("cause-effect"),
      questionText: "Why did the Apollo 13 mission fail to land on the Moon?",
      options: ["Astronaut illness", "Oxygen tank explosion", "Fuel shortage", "Communication failure"],
      correctAnswer: "Oxygen tank explosion", difficulty: 1, points: 10,
      explanation: "An oxygen tank exploded two days into the mission, forcing the crew to abort and return to Earth."
    },
    {
      categoryId: findCat("technology"), subcategoryId: findSub("tech-pioneers"), questionTypeId: findType("identification"),
      questionText: "Who is known as the 'father of the computer'?",
      options: ["Alan Turing", "Charles Babbage", "John von Neumann", "Ada Lovelace"],
      correctAnswer: "Charles Babbage", difficulty: 2, points: 15,
      explanation: "Charles Babbage designed the Analytical Engine in the 1830s, a mechanical general-purpose computer."
    },
    {
      categoryId: findCat("technology"), subcategoryId: findSub("tech-pioneers"), questionTypeId: findType("association"),
      questionText: "Ada Lovelace is famous for what achievement in computing?",
      options: ["Building the first computer", "Writing the first algorithm intended for a machine", "Inventing the internet", "Creating the first programming language"],
      correctAnswer: "Writing the first algorithm intended for a machine", difficulty: 2, points: 15,
      explanation: "Ada Lovelace wrote the first algorithm for Babbage's Analytical Engine, making her the first computer programmer."
    },
  ];

  let inserted = 0;
  for (const q of questionData) {
    try {
      await db.insert(questions).values(q).onConflictDoNothing();
      inserted++;
    } catch (e) {
      console.log("Skipping duplicate:", q.questionText.substring(0, 40));
    }
  }

  console.log(`✅ Seeded ${inserted} questions across 8 categories!`);
  console.log("✅ Each question uses a unique (subcategory + question type) combination!");
  console.log("✅ Topics: Geography, History, Science, Literature, Arts, Sports, Music, Technology");
}

seed().catch(console.error);
