/* =========================================
   MOODFLIX — script.js
   Mood-Based Entertainment Recommender
   ========================================= */

// ============================================================
// 1. MOOD DATA — All moods with color theme
// ============================================================
const MOODS = [
  { id: 'happy',     name: 'Happy',     emoji: '😄', desc: 'Joyful & upbeat',   color: '#f1c40f', glow: 'rgba(241,196,15,0.3)' },
  { id: 'sad',       name: 'Sad',       emoji: '😢', desc: 'Melancholic',       color: '#3498db', glow: 'rgba(52,152,219,0.3)' },
  { id: 'relaxed',   name: 'Relaxed',   emoji: '😌', desc: 'Calm & peaceful',   color: '#1abc9c', glow: 'rgba(26,188,156,0.3)' },
  { id: 'motivated', name: 'Motivated', emoji: '💪', desc: 'Ready to conquer',  color: '#e67e22', glow: 'rgba(230,126,34,0.3)' },
  { id: 'romantic',  name: 'Romantic',  emoji: '💖', desc: 'Warm & loving',     color: '#e91e63', glow: 'rgba(233,30,99,0.3)'  },
  { id: 'nostalgic', name: 'Nostalgic', emoji: '🌅', desc: 'Fond memories',     color: '#9b59b6', glow: 'rgba(155,89,182,0.3)' },
  { id: 'focused',   name: 'Focused',   emoji: '🎯', desc: 'Sharp & productive',color: '#00bcd4', glow: 'rgba(0,188,212,0.3)'  },
  { id: 'excited',   name: 'Excited',   emoji: '🎉', desc: 'High energy',       color: '#ff5722', glow: 'rgba(255,87,34,0.3)'  },
];

// ============================================================
// 2. RECOMMENDATION DATA
// Each entry: { type, title, genre, rating, emoji, desc, why }
// ============================================================
const DATA = {
  happy: {
    movies: [
      { type:'movie', title:'The Secret Life of Walter Mitty', genre:'Adventure / Comedy', rating:'7.3', emoji:'✈️',
        desc:'A daydreamer escapes his routine to live an extraordinary life across the globe.',
        why:'Its infectious optimism and breathtaking scenery perfectly fuel a joyful mindset.' },
      { type:'movie', title:'La La Land', genre:'Romance / Musical', rating:'8.0', emoji:'🎭',
        desc:'Two dreamers fall in love while chasing their passions in sun-drenched Los Angeles.',
        why:'The vibrant colours, catchy music, and hopeful story match your happy energy.' },
      { type:'movie', title:'Yes Man', genre:'Comedy', rating:'6.8', emoji:'😁',
        desc:'A man who says no to everything starts saying yes — and his life transforms.',
        why:'Pure fun and spontaneous joy, perfect when you want to laugh and feel alive.' },
    ],
    music: [
      { type:'music', title:'Happy — Pharrell Williams', genre:'Pop / Soul', rating:'9.2', emoji:'🎵',
        desc:'An infectious anthem that made the whole world dance with pure, unfiltered joy.',
        why:'Nothing amplifies happiness like the song literally called "Happy".' },
      { type:'music', title:'Good as Hell — Lizzo', genre:'Pop / R&B', rating:'9.0', emoji:'🪄',
        desc:'A self-love powerhouse packed with uplifting energy and feel-good vibes.',
        why:'Lizzo\'s confidence and positivity are contagious on a happy day.' },
      { type:'music', title:'Shake It Off — Taylor Swift', genre:'Pop', rating:'8.7', emoji:'🩰',
        desc:'A breezy pop banger about letting go of negativity and dancing it all away.',
        why:'The perfect soundtrack for embracing your inner carefree self.' },
    ],
    books: [
      { type:'book', title:'The Hitchhiker\'s Guide to the Galaxy', genre:'Sci-Fi / Humor', rating:'8.5', emoji:'📖',
        desc:'An absurdly funny adventure through space — 42 reasons to smile on every page.',
        why:'Douglas Adams\' genius wit keeps a happy reader in perpetual laughter.' },
      { type:'book', title:'Big Magic — Elizabeth Gilbert', genre:'Self-Help / Creativity', rating:'8.1', emoji:'✨',
        desc:'A joyful guide to living a life driven by curiosity and creative courage.',
        why:'Gilbert\'s enthusiasm for creativity perfectly matches your light, happy mood.' },
      { type:'book', title:'The Alchemist — Paulo Coelho', genre:'Fiction / Philosophy', rating:'8.4', emoji:'🌟',
        desc:'A shepherd boy\'s quest for treasure becomes a universal story of following your heart.',
        why:'Its optimism and message that the universe conspires in your favour is pure joy.' },
    ],
  },

  sad: {
    movies: [
      { type:'movie', title:'Eternal Sunshine of the Spotless Mind', genre:'Drama / Sci-Fi', rating:'8.3', emoji:'🌧️',
        desc:'A couple erases each other from memory — and discovers love worth remembering.',
        why:'It validates your feelings while showing that beautiful things can come from pain.' },
      { type:'movie', title:'Good Will Hunting', genre:'Drama', rating:'8.3', emoji:'🍂',
        desc:'A janitor genius navigates trauma and finds the courage to break free with help from a therapist.',
        why:'Deeply emotional and healing — it reminds you that you\'re not alone.' },
      { type:'movie', title:'The Pursuit of Happyness', genre:'Drama / Biography', rating:'8.0', emoji:'💼',
        desc:'A true story of a homeless father who refuses to give up on his dreams.',
        why:'Cathartic tears turn into hope — a beautiful journey through sadness to light.' },
    ],
    music: [
      { type:'music', title:'Someone Like You — Adele', genre:'Soul / Pop', rating:'9.4', emoji:'🎙️',
        desc:'A heartbreaking ballad about letting go of someone you still love.',
        why:'Adele\'s voice is a warm hug for a sad heart — you won\'t feel alone.' },
      { type:'music', title:'Fix You — Coldplay', genre:'Alternative / Rock', rating:'9.1', emoji:'🕯️',
        desc:'A gentle promise that even in your darkest moments, someone is there.',
        why:'This song doesn\'t rush your sadness — it sits with you through it all.' },
      { type:'music', title:'The Night We Met — Lord Huron', genre:'Indie Folk', rating:'8.9', emoji:'🌙',
        desc:'A hauntingly beautiful song about longing and bittersweet memories.',
        why:'A perfect companion when you need music that truly understands you.' },
    ],
    books: [
      { type:'book', title:'The Fault in Our Stars — John Green', genre:'YA / Romance', rating:'8.1', emoji:'⭐',
        desc:'Two teenagers with cancer fall in love, sharing beauty and heartbreak with breathtaking honesty.',
        why:'Sometimes reading something sadder than your own story helps you feel understood.' },
      { type:'book', title:'When Breath Becomes Air — Paul Kalanithi', genre:'Memoir', rating:'9.0', emoji:'🌸',
        desc:'A neurosurgeon faces terminal illness and asks: what makes life worth living?',
        why:'This memoir transforms sadness into gratitude and meaning — deeply healing.' },
      { type:'book', title:'A Little Life — Hanya Yanagihara', genre:'Literary Fiction', rating:'8.8', emoji:'🌿',
        desc:'Four friends navigate trauma, friendship, and survival in New York over decades.',
        why:'A profound companion for sadness — it makes you feel deeply seen and less alone.' },
    ],
  },

  relaxed: {
    movies: [
      { type:'movie', title:'Chef', genre:'Drama / Comedy', rating:'7.3', emoji:'🍳',
        desc:'A chef quits his job to run a food truck, rediscovering his passion and family.',
        why:'Cozy food scenes, gentle storytelling, and warm vibes — ideal for unwinding.' },
      { type:'movie', title:'Julie & Julia', genre:'Biography / Drama', rating:'7.0', emoji:'🧑‍🍳',
        desc:'Two women separated by 50 years bond over a shared love of Julia Child\'s cooking.',
        why:'Calm, heartwarming, and delicious — exactly what a relaxed evening deserves.' },
      { type:'movie', title:'Lost in Translation', genre:'Drama', rating:'7.7', emoji:'🏯',
        desc:'Two strangers find quiet connection amid the beautiful chaos of Tokyo at night.',
        why:'Slow, atmospheric, and deeply comforting — perfect for a peaceful state of mind.' },
    ],
    music: [
      { type:'music', title:'Sunset Lover — Petit Biscuit', genre:'Electronic / Ambient', rating:'9.0', emoji:'🌅',
        desc:'A dreamy electronic track that sounds like golden hour feels.',
        why:'This song is the audio equivalent of lying in a hammock at dusk.' },
      { type:'music', title:'Bloom — The Paper Kites', genre:'Indie Folk', rating:'9.2', emoji:'🌸',
        desc:'A soft, acoustic love song that floats like a warm breeze.',
        why:'Gentle strumming and whispered vocals make it perfect relaxation material.' },
      { type:'music', title:'Clair de Lune — Debussy', genre:'Classical', rating:'9.8', emoji:'🎹',
        desc:'One of the most beautiful piano pieces ever composed — pure liquid serenity.',
        why:'Let Debussy carry your mind somewhere completely calm and beautiful.' },
    ],
    books: [
      { type:'book', title:'Educated — Tara Westover', genre:'Memoir', rating:'8.8', emoji:'📚',
        desc:'A woman who never attended school earns a PhD from Cambridge — gripping and beautiful.',
        why:'Engaging enough to keep you absorbed, gentle enough not to overwhelm.' },
      { type:'book', title:'The Little Prince — Antoine de Saint-Exupéry', genre:'Classic / Fable', rating:'9.1', emoji:'🌹',
        desc:'A pilot meets a mysterious little prince who reveals life\'s most important lessons.',
        why:'Short, philosophical, and endlessly peaceful — reads like a warm cup of tea.' },
      { type:'book', title:'Ikigai — Héctor García', genre:'Self-Help / Philosophy', rating:'8.3', emoji:'🌿',
        desc:'The Japanese secret to a long and happy life — living with purpose and calm.',
        why:'Softly inspiring, it pairs beautifully with a relaxed and open mind.' },
    ],
  },

  motivated: {
    movies: [
      { type:'movie', title:'Rocky', genre:'Drama / Sports', rating:'8.1', emoji:'🥊',
        desc:'An underdog boxer gets one shot at the world heavyweight championship.',
        why:'The ultimate "rise up" story — guaranteed to set your blood on fire.' },
      { type:'movie', title:'The Social Network', genre:'Biography / Drama', rating:'7.7', emoji:'💻',
        desc:'The relentless, obsessive birth of Facebook and the price of ambition.',
        why:'Fast-paced and electrifying — it will make you want to build something great.' },
      { type:'movie', title:'Whiplash', genre:'Drama / Music', rating:'8.5', emoji:'🥁',
        desc:'A jazz drummer and a tyrannical instructor push each other beyond human limits.',
        why:'Possibly the most intense "pursue greatness" film ever made. Buckle up.' },
    ],
    music: [
      { type:'music', title:'Eye of the Tiger — Survivor', genre:'Rock', rating:'9.3', emoji:'🐯',
        desc:'The iconic pump-up anthem that defined an era of grit and determination.',
        why:'Still unmatched as a motivational ignition switch, decades later.' },
      { type:'music', title:'Lose Yourself — Eminem', genre:'Hip-Hop / Rap', rating:'9.6', emoji:'🎤',
        desc:'Eminem\'s Oscar-winning masterpiece about seizing your one shot at success.',
        why:'When you need to move mountains, let Eminem remind you of what\'s possible.' },
      { type:'music', title:'Stronger — Kanye West', genre:'Hip-Hop / Electronic', rating:'9.1', emoji:'⚡',
        desc:'Sampling Daft Punk, Kanye builds a relentless banger about becoming invincible.',
        why:'Perfect for pushing through the wall when things get hard.' },
    ],
    books: [
      { type:'book', title:'Atomic Habits — James Clear', genre:'Self-Help / Productivity', rating:'9.2', emoji:'⚙️',
        desc:'Tiny changes, remarkable results — the science of building habits that stick.',
        why:'When you\'re motivated, this book gives you the exact blueprint to channel it.' },
      { type:'book', title:'Can\'t Hurt Me — David Goggins', genre:'Memoir / Self-Help', rating:'9.5', emoji:'💪',
        desc:'A former Navy SEAL rewrites the limits of human endurance through sheer will.',
        why:'Goggins will shatter every excuse you\'ve ever made and reset your ceiling.' },
      { type:'book', title:'The 5 AM Club — Robin Sharma', genre:'Self-Help', rating:'8.0', emoji:'🌄',
        desc:'Own your morning, elevate your life — the formula used by world-class performers.',
        why:'Feeds directly into motivated energy with actionable rituals for peak performance.' },
    ],
  },

  romantic: {
    movies: [
      { type:'movie', title:'Before Sunrise', genre:'Romance / Drama', rating:'8.1', emoji:'🌹',
        desc:'Two strangers spend one night walking and talking through Vienna — pure, timeless romance.',
        why:'Beautifully intimate and conversation-driven, it captures love in its purest form.' },
      { type:'movie', title:'Amélie', genre:'Romance / Comedy', rating:'8.3', emoji:'🎠',
        desc:'A whimsical Parisian waitress orchestrates love for others while discovering her own.',
        why:'Impossibly charming and magical — the most romantic film France ever made.' },
      { type:'movie', title:'The Notebook', genre:'Romance / Drama', rating:'7.8', emoji:'🕊️',
        desc:'A timeless love story told across decades — passion, separation, and reunion.',
        why:'The definitive romantic epic for when you want to feel all the feelings.' },
    ],
    music: [
      { type:'music', title:'All of Me — John Legend', genre:'R&B / Soul', rating:'9.5', emoji:'🎹',
        desc:'A breathtaking ode to loving every imperfect corner of someone completely.',
        why:'The perfect backdrop for romantic feelings — warmth poured into every note.' },
      { type:'music', title:'La Vie en Rose — Édith Piaf', genre:'French / Jazz', rating:'9.4', emoji:'🌷',
        desc:'The Parisian anthem of seeing life through rose-coloured glasses when in love.',
        why:'There is simply nothing more romantic than Piaf\'s voice on this song.' },
      { type:'music', title:'At Last — Etta James', genre:'Soul / R&B', rating:'9.6', emoji:'🎷',
        desc:'One of the greatest love songs ever recorded — timeless, warm, and intoxicating.',
        why:'Etta James could make anyone feel like they\'ve just fallen in love.' },
    ],
    books: [
      { type:'book', title:'Pride and Prejudice — Jane Austen', genre:'Classic Romance', rating:'9.0', emoji:'🪶',
        desc:'Elizabeth Bennet and Mr. Darcy\'s pride and misunderstanding give way to love.',
        why:'The gold standard of romance — witty, passionate, and endlessly satisfying.' },
      { type:'book', title:'The Notebook — Nicholas Sparks', genre:'Romance / Drama', rating:'8.0', emoji:'📓',
        desc:'A handwritten notebook carries decades of the greatest love story ever told.',
        why:'Deeply romantic and emotional — exactly what your heart craves right now.' },
      { type:'book', title:'Normal People — Sally Rooney', genre:'Contemporary Romance', rating:'8.4', emoji:'💬',
        desc:'Connell and Marianne orbit each other for years in a complex, electric romance.',
        why:'Rooney writes intimacy and desire with startling precision — utterly absorbing.' },
    ],
  },

  nostalgic: {
    movies: [
      { type:'movie', title:'Stand By Me', genre:'Drama / Adventure', rating:'8.1', emoji:'🚂',
        desc:'Four boys walk the railroad to find a dead body — and discover themselves along the way.',
        why:'Captures the bittersweet ache of childhood summers that never quite return.' },
      { type:'movie', title:'Cinema Paradiso', genre:'Drama / Romance', rating:'8.5', emoji:'🎞️',
        desc:'A filmmaker revisits his childhood friendship with a projectionist in a Sicilian village.',
        why:'One of cinema\'s greatest love letters to memory, youth, and the power of film.' },
      { type:'movie', title:'The Sandlot', genre:'Comedy / Sport', rating:'7.8', emoji:'⚾',
        desc:'A summer of baseball, mischief, and friendship in 1962 America.',
        why:'Instantly transports you back to a simpler, golden version of childhood.' },
    ],
    music: [
      { type:'music', title:'Yesterday — The Beatles', genre:'Classic Rock / Pop', rating:'9.7', emoji:'🎸',
        desc:'Paul McCartney\'s achingly beautiful meditation on loss and longing.',
        why:'Nothing captures nostalgia like The Beatles — this song IS the feeling.' },
      { type:'music', title:'Summer of \'69 — Bryan Adams', genre:'Rock', rating:'9.2', emoji:'☀️',
        desc:'An electrifying celebration of the best days of one\'s life.',
        why:'Makes you remember your own best summers and smile at every single one.' },
      { type:'music', title:'Vienna — Billy Joel', genre:'Soft Rock / Pop', rating:'9.1', emoji:'🎹',
        desc:'A timeless reminder to slow down — life has a rhythm meant to be savoured.',
        why:'Nostalgic and wise, it connects past, present, and future in three perfect minutes.' },
    ],
    books: [
      { type:'book', title:'To Kill a Mockingbird — Harper Lee', genre:'Classic Fiction', rating:'9.0', emoji:'🐦',
        desc:'Young Scout Finch watches her father defend a Black man in Depression-era Alabama.',
        why:'A timeless coming-of-age story that glows with the warmth of remembered childhood.' },
      { type:'book', title:'The Perks of Being a Wallflower — S. Chbosky', genre:'YA Fiction', rating:'8.7', emoji:'🌼',
        desc:'Charlie\'s letters from high school capture the vivid pain and magic of adolescence.',
        why:'Achingly real — reading it is like reopening a treasured old journal.' },
      { type:'book', title:'Where the Crawdads Sing — Delia Owens', genre:'Mystery / Fiction', rating:'8.6', emoji:'🦉',
        desc:'A wild girl raised in the North Carolina marshes navigates love, loss, and survival.',
        why:'The rich setting and tender coming-of-age story are deeply nostalgic and beautiful.' },
    ],
  },

  focused: {
    movies: [
      { type:'movie', title:'Inception', genre:'Sci-Fi / Thriller', rating:'8.8', emoji:'🌀',
        desc:'A thief enters people\'s dreams to steal secrets — and faces his greatest mission.',
        why:'Demands your full attention and rewards it with mind-bending brilliance.' },
      { type:'movie', title:'The Imitation Game', genre:'Biography / Drama', rating:'8.0', emoji:'♟️',
        desc:'Alan Turing races to crack the Nazi Enigma code and change the course of WWII.',
        why:'A film about focus, genius, and solving the impossible — highly aligned.' },
      { type:'movie', title:'A Beautiful Mind', genre:'Biography / Drama', rating:'8.2', emoji:'🧠',
        desc:'Nobel laureate John Nash battles schizophrenia while making groundbreaking discoveries.',
        why:'A reminder of what focused brilliance can achieve — deeply inspiring.' },
    ],
    music: [
      { type:'music', title:'Experience — Ludovico Einaudi', genre:'Neoclassical', rating:'9.7', emoji:'🎻',
        desc:'A minimal, building piano piece that reaches a transcendent emotional peak.',
        why:'The perfect focus music — no lyrics, all feeling, total concentration.' },
      { type:'music', title:'Time — Hans Zimmer', genre:'Soundtrack / Orchestral', rating:'9.8', emoji:'⏱️',
        desc:'The haunting Inception theme — 4 minutes of pure escalating intensity.',
        why:'Puts your brain in "deep work" mode like almost nothing else.' },
      { type:'music', title:'Lo-fi Hip Hop Radio', genre:'Lo-fi / Instrumental', rating:'9.0', emoji:'🎧',
        desc:'Chill, looping beats designed specifically to help you study and focus.',
        why:'The undisputed king of productivity music — proven to boost deep concentration.' },
    ],
    books: [
      { type:'book', title:'Deep Work — Cal Newport', genre:'Productivity / Non-Fiction', rating:'9.3', emoji:'🔭',
        desc:'The rules for focused success in a distracted world — essential reading.',
        why:'Meta-perfect: a book about focus, read when you\'re in a focused mood.' },
      { type:'book', title:'Thinking, Fast and Slow — Daniel Kahneman', genre:'Psychology / Non-Fiction', rating:'9.1', emoji:'🧩',
        desc:'Nobel laureate Kahneman reveals the two systems that drive how humans think.',
        why:'Deeply engaging for an analytical mind in a focused, curious state.' },
      { type:'book', title:'The Power of Now — Eckhart Tolle', genre:'Spirituality / Self-Help', rating:'8.6', emoji:'🧘',
        desc:'A guide to spiritual enlightenment through present-moment awareness.',
        why:'Sharpens attention and eliminates mental clutter — ideal for a focused mind.' },
    ],
  },

  excited: {
    movies: [
      { type:'movie', title:'Mad Max: Fury Road', genre:'Action / Sci-Fi', rating:'8.1', emoji:'🔥',
        desc:'Non-stop, relentless, breathtaking action across a post-apocalyptic wasteland.',
        why:'Pure adrenaline — the greatest action movie of the modern era, full stop.' },
      { type:'movie', title:'Spider-Man: Into the Spider-Verse', genre:'Animation / Action', rating:'8.4', emoji:'🕷️',
        desc:'Miles Morales discovers there are many Spider-Men — and he might be the greatest.',
        why:'Explosively creative and impossibly fun — it matches your every excited pulse.' },
      { type:'movie', title:'Top Gun: Maverick', genre:'Action / Drama', rating:'8.3', emoji:'✈️',
        desc:'Maverick returns to train a new generation of pilots for a dangerous mission.',
        why:'High-octane, heart-pumping, and genuinely thrilling — perfectly calibrated for excitement.' },
    ],
    music: [
      { type:'music', title:'Thunderstruck — AC/DC', genre:'Hard Rock', rating:'9.5', emoji:'⚡',
        desc:'One of rock\'s greatest opening riffs — instantly charges any atmosphere.',
        why:'Few songs can match energy that\'s already high; this one levels it up.' },
      { type:'music', title:'Blinding Lights — The Weeknd', genre:'Synth-pop', rating:'9.4', emoji:'🌃',
        desc:'A retro-futuristic, pulsing anthem that feels like driving at 200mph at night.',
        why:'The synth build and driving rhythm match excited energy perfectly.' },
      { type:'music', title:'Can\'t Stop the Feeling — Justin Timberlake', genre:'Pop / Funk', rating:'9.0', emoji:'💃',
        desc:'The most danceable, irresistible piece of sunshine ever put to music.',
        why:'Excitement turned into music — impossible not to move when this plays.' },
    ],
    books: [
      { type:'book', title:'Ready Player One — Ernest Cline', genre:'Sci-Fi / Adventure', rating:'8.0', emoji:'🕹️',
        desc:'A gamer races through a virtual world hunt for an Easter egg that will inherit a fortune.',
        why:'An energetic, fast-moving thrill ride that keeps you glued to every page.' },
      { type:'book', title:'The Martian — Andy Weir', genre:'Sci-Fi / Thriller', rating:'9.0', emoji:'🚀',
        desc:'An astronaut stranded alone on Mars uses science to survive against all odds.',
        why:'Smart, funny, and gripping — the perfect book when you\'re buzzing with energy.' },
      { type:'book', title:'Dune — Frank Herbert', genre:'Sci-Fi / Epic', rating:'9.2', emoji:'🏜️',
        desc:'A young noble enters a deadly world of politics, prophecy, and giant sandworms.',
        why:'Epic in every sense — a universe so vast it\'ll fuel your excitement for weeks.' },
    ],
  },
};

// ============================================================
// 3. QUIZ DATA
// ============================================================
const QUIZ = [
  {
    question: 'How was your day today?',
    step: 'Question 1 of 3',
    options: [
      { icon: '☀️', text: 'Great — full of energy!', tags: ['happy', 'excited', 'motivated'] },
      { icon: '🌧️', text: 'Rough — feeling low',     tags: ['sad', 'nostalgic'] },
      { icon: '🌤️', text: 'Okay — just coasting',    tags: ['relaxed', 'focused'] },
      { icon: '💕', text: 'Wonderful — heart is full', tags: ['romantic', 'happy'] },
    ],
  },
  {
    question: 'What\'s your energy level right now?',
    step: 'Question 2 of 3',
    options: [
      { icon: '🔥', text: 'High — let\'s go!',     tags: ['excited', 'motivated'] },
      { icon: '🕯️', text: 'Low — just vibing',    tags: ['relaxed', 'sad'] },
      { icon: '🎯', text: 'Steady — locked in',   tags: ['focused', 'motivated'] },
      { icon: '🌙', text: 'Dreamy — nostalgic',   tags: ['nostalgic', 'romantic'] },
    ],
  },
  {
    question: 'What kind of content feels right?',
    step: 'Question 3 of 3',
    options: [
      { icon: '⚡', text: 'Thrilling & action-packed', tags: ['excited', 'motivated'] },
      { icon: '🌸', text: 'Calm & cozy',              tags: ['relaxed', 'happy'] },
      { icon: '💔', text: 'Deep & emotional',          tags: ['sad', 'romantic', 'nostalgic'] },
      { icon: '🧠', text: 'Thought-provoking',         tags: ['focused'] },
    ],
  },
];

// ============================================================
// 4. STATE
// ============================================================
let currentMood = null;
let currentFilter = 'all';
let currentRecs = [];
let quizAnswers = [];
let quizStep = 0;
let favorites = JSON.parse(localStorage.getItem('moodflix_favorites') || '[]');

// ============================================================
// 5. INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  renderMoodGrid();
  setupFilterTabs();
  setupNavSearch();
  renderTimeBanner();
  setupQuiz();
  updateFavCount();
  setupScrollReveal();
  setupNavScroll();
  setupHamburger();
});

// ============================================================
// 6. PARTICLES
// ============================================================
function createParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-duration: ${6 + Math.random() * 10}s;
      animation-delay: ${Math.random() * 10}s;
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
      opacity: ${0.2 + Math.random() * 0.6};
    `;
    container.appendChild(p);
  }
}

// ============================================================
// 7. NAVBAR SCROLL + HAMBURGER
// ============================================================
function setupNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
  });
}
function setupHamburger() {
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
  });
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ============================================================
// 8. TIME BANNER
// ============================================================
function renderTimeBanner() {
  const hour = new Date().getHours();
  let msg = '';
  if (hour >= 5  && hour < 12) msg = '☀️ Good morning! Perfect time for motivating content.';
  else if (hour >= 12 && hour < 17) msg = '🌤️ Afternoon energy — pick something exciting!';
  else if (hour >= 17 && hour < 21) msg = '🌆 Evening unwinding — cozy picks await you.';
  else                               msg = '🌙 Night owl mode — calm & dreamy content for tonight.';
  document.getElementById('timeBanner').textContent = msg;
}

// ============================================================
// 9. MOOD GRID
// ============================================================
function renderMoodGrid() {
  const grid = document.getElementById('moodGrid');
  grid.innerHTML = MOODS.map(m => `
    <div class="mood-card scroll-reveal"
         style="--mood-color:${m.color}; --mood-glow:${m.glow}"
         onclick="selectMood('${m.id}')">
      <span class="mood-emoji">${m.emoji}</span>
      <div class="mood-name">${m.name}</div>
      <div class="mood-desc">${m.desc}</div>
    </div>
  `).join('');
}

// ============================================================
// 10. SELECT MOOD
// ============================================================
function selectMood(moodId) {
  currentMood = moodId;
  currentFilter = 'all';

  // Highlight active mood card
  document.querySelectorAll('.mood-card').forEach(c => c.classList.remove('active'));
  const cards = document.querySelectorAll('.mood-card');
  const idx = MOODS.findIndex(m => m.id === moodId);
  if (cards[idx]) cards[idx].classList.add('active');

  // Build flat recommendations list
  const d = DATA[moodId];
  currentRecs = [...d.movies, ...d.music, ...d.books];

  // Update UI labels
  const mood = MOODS.find(m => m.id === moodId);
  document.getElementById('recLabel').textContent = `${mood.emoji} ${mood.name} mood`;
  document.getElementById('recTitle').textContent = `Your ${mood.name} Recommendations`;

  // Show section
  document.getElementById('recommendations').style.display = 'block';

  // Reset tabs
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-filter="all"]').classList.add('active');

  // Render cards
  renderCards(currentRecs);

  // Smooth scroll
  setTimeout(() => {
    document.getElementById('recommendations').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// ============================================================
// 11. RENDER CARDS
// ============================================================
function renderCards(list) {
  const grid = document.getElementById('cardsGrid');
  const empty = document.getElementById('emptyState');

  if (!list || list.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  grid.innerHTML = list.map((item, i) => buildCard(item, i)).join('');
  // Re-attach fav state
  updateCardFavStates();
}

function buildCard(item, i) {
  const typeBadgeMap = { movie: '🎬 Movie', music: '🎵 Music', book: '📚 Book' };
  return `
    <div class="rec-card" style="animation-delay:${i * 0.07}s">
      <div class="card-poster">
        <div class="card-poster-emoji">${item.emoji}</div>
        <div class="card-type-badge ${item.type}">${typeBadgeMap[item.type]}</div>
        <div class="card-rating">⭐ ${item.rating}</div>
      </div>
      <div class="card-body">
        <div class="card-genre">${item.genre}</div>
        <div class="card-title">${item.title}</div>
        <div class="card-desc">${item.desc}</div>
        <div class="card-why">${item.why}</div>
        <div class="card-actions">
          <button class="fav-btn" data-title="${item.title}" onclick="toggleFav(this, ${JSON.stringify(item).replace(/"/g,'&quot;')})">
            Save
          </button>
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// 12. FILTER TABS
// ============================================================
function setupFilterTabs() {
  document.getElementById('filterTabs').addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    const filter = btn.dataset.filter;
    currentFilter = filter;

    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtered = filter === 'all'
      ? currentRecs
      : currentRecs.filter(r => r.type === filter);
    renderCards(filtered);
  });
}

// ============================================================
// 13. SEARCH
// ============================================================
function setupNavSearch() {
  document.getElementById('searchInput').addEventListener('input', e => {
    const query = e.target.value.trim().toLowerCase();
    if (!currentMood) return;

    const notice = document.getElementById('searchNotice');
    const noticeText = document.getElementById('searchNoticeText');

    if (!query) {
      notice.style.display = 'none';
      renderCards(currentRecs);
      return;
    }

    const results = currentRecs.filter(r =>
      r.title.toLowerCase().includes(query) ||
      r.genre.toLowerCase().includes(query) ||
      r.desc.toLowerCase().includes(query)
    );

    notice.style.display = 'flex';
    noticeText.textContent = `Search: "${e.target.value}" — ${results.length} result${results.length !== 1 ? 's' : ''}`;
    renderCards(results);

    // Scroll to recommendations if not visible
    document.getElementById('recommendations').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('searchNotice').style.display = 'none';
  if (currentMood) {
    const filtered = currentFilter === 'all' ? currentRecs : currentRecs.filter(r => r.type === currentFilter);
    renderCards(filtered);
  }
}

// ============================================================
// 14. BACK BUTTON
// ============================================================
function backToMoods() {
  document.getElementById('recommendations').style.display = 'none';
  document.querySelectorAll('.mood-card').forEach(c => c.classList.remove('active'));
  currentMood = null;
  document.getElementById('moods').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================================
// 15. FAVORITES
// ============================================================
function toggleFav(btn, item) {
  const idx = favorites.findIndex(f => f.title === item.title);
  if (idx === -1) {
    favorites.push(item);
    btn.classList.add('saved');
    btn.textContent = 'Saved';
    showToast(`❤ Added "${item.title}" to favorites`);
  } else {
    favorites.splice(idx, 1);
    btn.classList.remove('saved');
    btn.textContent = 'Save';
    showToast(`Removed "${item.title}" from favorites`);
  }
  localStorage.setItem('moodflix_favorites', JSON.stringify(favorites));
  updateFavCount();
}

function updateCardFavStates() {
  document.querySelectorAll('.fav-btn').forEach(btn => {
    const title = btn.dataset.title;
    if (favorites.some(f => f.title === title)) {
      btn.classList.add('saved');
      btn.textContent = 'Saved';
    } else {
      btn.classList.remove('saved');
      btn.textContent = 'Save';
    }
  });
}

function updateFavCount() {
  const count = favorites.length;
  document.getElementById('navFavCount').textContent = count;
}

function openFavorites() {
  const modal = document.getElementById('favModal');
  const list  = document.getElementById('favList');
  modal.style.display = 'flex';

  if (favorites.length === 0) {
    list.innerHTML = `
      <div class="fav-empty">
        <p>💔</p>
        <p>No favorites yet. Start saving content you love!</p>
      </div>`;
    return;
  }

  list.innerHTML = favorites.map(item => `
    <div class="fav-item">
      <div class="fav-item-emoji">${item.emoji}</div>
      <div class="fav-item-info">
        <div class="fav-item-title">${item.title}</div>
        <div class="fav-item-meta">${item.genre} · ⭐ ${item.rating}</div>
      </div>
      <button class="fav-remove" onclick="removeFavFromModal('${item.title.replace(/'/g,"\\'")}')">✕</button>
    </div>
  `).join('');
}

function closeFavorites() {
  document.getElementById('favModal').style.display = 'none';
}

function removeFavFromModal(title) {
  favorites = favorites.filter(f => f.title !== title);
  localStorage.setItem('moodflix_favorites', JSON.stringify(favorites));
  updateFavCount();
  openFavorites(); // Re-render
  updateCardFavStates();
  showToast('Removed from favorites');
}

// Close modal on overlay click
document.getElementById('favModal').addEventListener('click', function(e) {
  if (e.target === this) closeFavorites();
});

// Favorites nav button
document.getElementById('favBtn').addEventListener('click', e => {
  e.preventDefault();
  openFavorites();
});

// ============================================================
// 16. QUIZ
// ============================================================
function setupQuiz() {
  quizAnswers = [];
  quizStep = 0;
  renderQuizStep();
}

function renderQuizStep() {
  if (quizStep >= QUIZ.length) {
    showQuizResult();
    return;
  }
  const q = QUIZ[quizStep];
  const progress = ((quizStep) / QUIZ.length) * 100;
  document.getElementById('quizProgressFill').style.width = progress + '%';

  document.getElementById('quizContent').innerHTML = `
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-step">${q.step}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-option" onclick="answerQuiz(${i})">
          <span class="opt-icon">${opt.icon}</span>
          <span>${opt.text}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function answerQuiz(optionIndex) {
  quizAnswers.push(QUIZ[quizStep].options[optionIndex].tags);
  quizStep++;
  renderQuizStep();
}

function showQuizResult() {
  // Tally mood scores
  const scores = {};
  quizAnswers.flat().forEach(tag => {
    scores[tag] = (scores[tag] || 0) + 1;
  });
  const detectedMood = Object.keys(scores).sort((a, b) => scores[b] - scores[a])[0] || 'happy';
  const mood = MOODS.find(m => m.id === detectedMood);

  document.getElementById('quizProgressFill').style.width = '100%';
  document.getElementById('quizContent').innerHTML = '';

  const resultDiv = document.getElementById('quizResult');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
    <div class="quiz-result-inner">
      <div class="quiz-result-emoji">${mood.emoji}</div>
      <h3>You're feeling ${mood.name}!</h3>
      <p>${mood.desc} — we've got the perfect picks for you.</p>
      <button class="btn-primary" onclick="selectMood('${mood.id}'); document.getElementById('quizResult').style.display='none'; resetQuiz();">
        See ${mood.name} Recommendations
      </button>
      <br/><br/>
      <button class="btn-outline" onclick="resetQuiz()">Retake Quiz</button>
    </div>
  `;
}

function resetQuiz() {
  quizAnswers = [];
  quizStep = 0;
  document.getElementById('quizResult').style.display = 'none';
  renderQuizStep();
  document.getElementById('quizProgressFill').style.width = '0%';
}

// ============================================================
// 17. TOAST NOTIFICATION
// ============================================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============================================================
// 18. SCROLL REVEAL
// ============================================================
function setupScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  // Observe existing elements
  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

  // Re-observe when new mood cards are added (mutation observer)
  const mo = new MutationObserver(() => {
    document.querySelectorAll('.scroll-reveal:not(.visible)').forEach(el => observer.observe(el));
  });
  mo.observe(document.body, { childList: true, subtree: true });
}
