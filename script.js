/* ══════════════════════════════════════════════════════════
   § A  DEEP DIVE DATA
══════════════════════════════════════════════════════════ */
const DEEP_DIVE = {

  /* ── Slide 1: Pitch / Intro ── */
  "intro-hero": {
    tag: "❤️ The Heart",
    title: "Hero Splendor: Emotional & Nostalgic",
    explain: "Strategy: Selling a feeling and a relationship, not just a product. Unlike most vehicle ads that focus on mileage, speed, or technical specs, this ad is slow, soulful, and deeply human. It acts as a montage of everyday life, using a melodic jingle to drive the narrative. It doesn't scream at the viewer to buy the bike; instead, it shows the bike as a silent participant in life's most precious moments.",
    exIcon: "🏍️",
    example: "The taglines 'A friendship of miles' and 'May our journeys together continue' beautifully position the Splendor not as a machine, but as a trusted, reliable family member.",
    tip: "It is iconic because it tapped perfectly into middle-class resilience and nostalgia, cementing it as the undisputed common man's companion."
  },
  "intro-fevi": {
    tag: "🧠 The Mind",
    title: "Fevikwik: Humorous & Functional",
    explain: "Strategy: The 'Problem-Solution' format wrapped in sharp, visual comedy. This is the polar opposite of the Splendor ad. It is fast, under 30 seconds, and relies purely on wit. Instead of pulling at heartstrings, it delivers a punchline.",
    exIcon: "⚡",
    example: "The premise of a scrap dealer secretly using Fevikwik to fix and wear the broken sunglasses, sandals, and earrings her customers throw away is a masterclass in 'Show, Don't Tell.'",
    tip: "This ad is iconic because it communicates the core functional benefit of the product — instant, powerful adhesion — without using a single piece of technical jargon. It relies entirely on cultural nuances."
  },
  "intro-ching": {
    tag: "🎬 The Senses",
    title: "Ching's Secret: Cinematic & Pop-Culture",
    explain: "Strategy: 'Advertainment' (Advertising + Entertainment) and sheer spectacle. This isn't a traditional 30-second TV commercial; it's a massive 8-minute short film. It boasts a huge budget, a superstar cast, and a massive director. It completely abandons traditional advertising rules, opting instead for high-octane action, a spoof-like storyline, and an extravagant musical number.",
    exIcon: "🌶️",
    example: "By making a literal blockbuster movie out of an ad, Ching's forces the audience to actively want to watch it.",
    tip: "It is iconic because the loud, over-the-top, spicy, and unabashedly spectacular nature of the video perfectly mirrors the actual product."
  },

  /* ── Slide 3: Promotion ── */
  "promo-comm": { tag: "📢 Promotion Basics", title: "Why Promotion = Communication", explain: "Promotion is not just advertising. It is every deliberate action a company takes to send a message to its potential customers. This includes everything from a street-side banner to a personalized Instagram story. The goal is always two-way: get the customer's attention and move them toward a purchase decision.", exIcon: "📡", example: "When Amul releases a topical billboard about a trending news story, they are communicating their brand personality — witty, relatable, and Indian — without selling a single product directly.", tip: "Think of promotion as the 'voice' of your brand. Consistency across all touchpoints (online, offline, events) builds stronger recall than any single expensive campaign." },
  "promo-ipr": { tag: "🎯 The Three Objectives", title: "Inform → Persuade → Remind", explain: "Every promotion has one of three goals. INFORM is used for new products (brand awareness stage). PERSUADE is used when competitors exist — you argue why your product is better. REMIND is the most underrated: it targets existing loyal customers to ensure they don't drift to a competitor out of habit or boredom.", exIcon: "🥤", example: "Coca-Cola spends billions each year on summer campaigns — not to tell people what Coke is (everyone knows), but purely to REMIND them that Coke = refreshment. A masterclass in the Remind strategy.", tip: "Most students focus on advertising as persuasion, but Reminder promotion (retargeting ads, loyalty emails) has the highest ROI because it targets people already willing to buy." },
  "promo-sales": { tag: "📊 Business Impact", title: "How Promotion Drives Sales & Awareness", explain: "Promotion has a dual impact. In the short term, it spikes sales (especially during promotional events). In the long term, repeated promotions build brand awareness — the degree to which consumers recognize a brand. High awareness means customers think of YOU first in their category.", exIcon: "📈", example: "When Tanishq (Tata Jewelry) ran inclusive advertising showing a mixed-faith family, it was controversial but dramatically increased brand awareness among younger audiences — proving awareness cuts both ways.", tip: "Track two metrics: Sales Lift (did revenue go up during the campaign?) and Aided Recall (do consumers recognize the brand when prompted?). Both matter more than just click-through rates." },
  "promo-4p": { tag: "🔄 Marketing Mix", title: "Promotion in the 4Ps Framework", explain: "The Marketing Mix (Product, Price, Place, Promotion) was developed by E. Jerome McCarthy. Promotion is the 4th P and is often the most visible. Critically, promotion only works when aligned with the other 3Ps — a great ad for a bad product at the wrong price will fail.", exIcon: "🧩", example: "Apple's promotion strategy only works because the Product (iPhone) is premium, the Price signals exclusivity, and the Place (Apple Stores) creates an experience. Change any P, and the promotion stops working.", tip: "For exam questions: always analyze promotion IN CONTEXT of the other 3Ps. Examiners love integration — show you understand that promotion is a system, not a standalone tactic." },

  /* ── Slide 4: Sales Promotion ── */
  "sp-shortterm": { tag: "⚡ Sales Promotion", title: "Why 'Short-Term' Is the Key Phrase", explain: "Sales promotion is explicitly time-bound. Unlike advertising that builds brand equity over years, sales promotion generates an immediate spike in transactions. This is why brands use it strategically — too much promotion trains customers to wait for discounts, eroding perceived value.", exIcon: "🛒", example: "Flipkart Big Billion Days runs for 5–6 days and generates revenue equivalent to weeks of normal sales. The temporary nature creates a burst — but Flipkart must then return to normal pricing or risk devaluing its products.", tip: "Never run continuous sales promotions. Use them 3–4 times a year at strategic moments (festivals, season-end, new product launches) to maintain urgency without training customers to expect permanent discounts." },
  "sp-urgency": { tag: "⏰ Psychological Trigger", title: "The Science of Urgency", explain: "Urgency works through loss aversion — the psychological principle that the pain of losing something is twice as powerful as the pleasure of gaining it. 'Limited time' framing activates this. Countdown timers, stock indicators ('Only 3 left!'), and flash sales all exploit this cognitive bias ethically.", exIcon: "🧠", example: "Amazon's Lightning Deals show a countdown timer and percentage claimed. This single UI element, backed by scarcity psychology, increases click-through rates by 40–60% compared to standard product listings.", tip: "When designing any sales promotion, always specify a clear end date and communicate it prominently. 'Sale ends Sunday midnight' outperforms 'Sale happening now' — the deadline is the conversion engine." },
  "sp-price": { tag: "💰 Customer Segmentation", title: "Targeting Price-Sensitive Buyers", explain: "Price-sensitive customers are those whose purchase decision is significantly influenced by price. They are not necessarily low-income; they may simply be rational maximizers who compare value. Sales promotions speak directly to this segment. The challenge is to attract them without alienating premium buyers.", exIcon: "🎯", example: "FMCG brands like HUL offer both a regular pack of Dove shampoo AND a 'value pack' at a discount. This captures price-sensitive buyers in Tier 2/3 cities without lowering the premium image of the regular pack.", tip: "Differentiate your promotions by channel. Offer discounts on e-commerce (where price comparison is easy) while maintaining full price in physical stores (where experience drives purchase). This protects your brand while capturing both segments." },

  /* ── Slide 5: Advertising ── */
  "ad-paid": { tag: "💳 Advertising Economics", title: "Paid Media: What You Pay For", explain: "'Paid' is the defining characteristic of advertising. Unlike PR (earned media) or social content (owned media), advertising guarantees placement, timing, and reach — but at a cost. The cost comes in CPM (Cost Per Thousand impressions), CPC (Cost Per Click), or CPV (Cost Per View) models.", exIcon: "💰", example: "A 30-second Superbowl ad slot costs $7M USD. Brands pay it because they can mathematically demonstrate ROI: 113M viewers × brand premium uplift = positive return for large brands like Pepsi or Budweiser.", tip: "Always calculate ROAS (Return On Ad Spend). If you spend ₹10,000 on a Facebook campaign and generate ₹40,000 in sales, your ROAS is 4x. This makes advertising justify itself with data." },
  "ad-reach": { tag: "🌍 Scale of Advertising", title: "Mass Reach: Advertising's Superpower", explain: "No other promotional tool reaches millions of people simultaneously. A single Prime Time TV ad in India reaches 100–200 million people. A viral YouTube ad can reach a billion. This scale justifies the high cost — cost-per-person is often fractions of a rupee.", exIcon: "📡", example: "Fevicol's legendary 'Sarkari Naukri' ad (government employee stuck to his chair) was seen by 200M+ viewers in one IPL season. The reach meant that overnight, Fevicol ownership in the 25–45 male segment jumped 12 points.", tip: "For exams: distinguish between Reach (how many unique people saw it) and Frequency (how many times each person saw it). Effective advertising optimizes both — too low reach is invisible, too high frequency becomes annoying." },
  "ad-brand": { tag: "🏆 Brand Building", title: "Advertising as Long-Term Brand Investment", explain: "Brand awareness is an asset — it reduces customer acquisition cost over time because people actively seek out brands they recognize. Advertising's long-term role is to build this awareness and, more importantly, brand associations (what feelings and values the brand triggers).", exIcon: "🎨", example: "Tanvir Khan's 'Daag Acche Hain' (Stains Are Good) by Surf Excel completely changed the brand's positioning. Over a decade of consistent advertising, it moved Surf Excel from a detergent to a brand that celebrates childhood adventure. Pure brand building.", tip: "David Aaker's Brand Equity Model (exam favourite!): Brand Awareness → Perceived Quality → Brand Associations → Brand Loyalty. Advertising primarily drives the first two. PR and social proof drive the last two." },
  "ad-control": { tag: "🎛️ Message Control", title: "Full Control: Advertising's Hidden Advantage", explain: "In advertising, you write every word, choose every image, pick the music, and decide exactly when and where it appears. Unlike PR (where journalists reframe your story) or social media (where users respond freely), advertising delivers your message exactly as intended.", exIcon: "✍️", example: "When Hindustan Unilever launched 'Dove Real Beauty', they had complete control over casting non-model women, writing copy about genuine beauty, and choosing publication channels. That precision created a globally celebrated campaign.", tip: "Control is a double-edged sword. Use it to craft emotionally resonant, honest messages. Audiences detect inauthenticity immediately — overly controlled, 'corporate-feeling' ads have 60% lower engagement than those that feel genuine." },

  /* ── Slide 6: PR ── */
  "pr-image": { tag: "🌟 PR Fundamentals", title: "Image: What People Think When You're Not in the Room", explain: "Jeff Bezos said: 'Your brand is what people say about you when you're not in the room.' PR is the discipline of shaping that conversation. It works across media relations, community engagement, events, and increasingly, digital platforms. A strong image makes every other form of promotion more effective.", exIcon: "🏢", example: "Tata Group has cultivated an image of ethics and nation-building over 100+ years. This image means that when Tata launches a new product — Tata Punch, Tata Motors EVs — customers trust it before trying it. Image is an economic asset.", tip: "For exams: distinguish between Corporate Image (reputation of the company as a whole) and Product Image (reputation of a specific product). They are related but managed separately — a company can have a strong image even if a single product fails." },
  "pr-trust": { tag: "🤝 The Trust Economy", title: "Why Trust > Advertising Spend", explain: "The Edelman Trust Barometer (annual global study) consistently shows that 63% of consumers trust businesses that align with their values, while only 38% trust traditional advertising. PR builds trust because it relies on third-party validation — news coverage, reviews, word-of-mouth — which audiences inherently find more credible than paid ads.", exIcon: "💎", example: "When Patanjali entered the consumer goods market, Baba Ramdev's public image (a yoga guru → trustworthy health authority) acted as a massive PR asset. Early Patanjali products sold purely on trust, with minimal advertising spend.", tip: "Earned media (PR coverage in newspapers, TV, online) has 5–10x the credibility of equivalent paid advertising because it comes from a perceived neutral third party. Pitch story ideas to journalists — every piece of earned coverage reduces your paid advertising budget need." },
  "pr-unpaid": { tag: "🆓 Earned vs Paid Media", title: "'Not Paid' Doesn't Mean 'Free'", explain: "PR is often misunderstood as 'free advertising.' It is not. While you don't buy ad space, PR requires significant investment in: PR agencies (fees), events (costs), press kits, media relations, crisis management, and executive communications training. The difference is HOW the message is delivered — through third-party validation, not direct payment for placement.", exIcon: "💡", example: "Apple rarely 'advertises' new iPhone features in traditional media. Instead, they brief journalists at exclusive press events, generate tens of thousands of unboxing videos and reviews. The coverage is 'unpaid' placement but Apple invests millions in that ecosystem.", tip: "Track PR ROI using AVE (Advertising Value Equivalency) — what would it cost to buy equivalent media space? A front-page Times of India story has an AVE of ₹50–80 lakhs. This justifies PR agency retainer costs." },
  "pr-long": { tag: "⏳ Long-Term Thinking", title: "PR Works in Decades, Not Days", explain: "Sales promotions work in hours. Advertising works in weeks. PR works in years. Brand credibility built through consistent PR activity — CSR, community relations, ethical practices, transparent communication — compounds over time like a financial investment.", exIcon: "🌱", example: "Infosys has spent 40+ years building a reputation for ethical business practices, education philanthropy (Infosys Foundation), and governance. This reputation now allows them to attract top talent at lower salary premiums than competitors — a direct financial benefit of long-term PR.", tip: "In any PR strategy, think in 3 time horizons: Reactive (how you respond to today's news), Proactive (campaigns you create this quarter), and Foundational (reputation initiatives that play out over years). Examiners love this framework." },

  /* ── Slide 7: Digital Marketing ── */
  "dm-internet": { tag: "🌐 Digital Ecosystem", title: "The Internet as a Marketing Platform", explain: "Digital marketing encompasses all marketing conducted using electronic devices and the internet. This includes search engines, social media, email, websites, mobile apps, and increasingly, AI-powered personalization. Unlike traditional marketing, digital platforms are bidirectional — brands AND consumers can initiate contact.", exIcon: "📡", example: "In India, 650M+ internet users scroll through an average of 1.5 hours of social media daily. Brands like Mamaearth built ₹1,000+ crore businesses almost exclusively through digital platforms — Facebook ads, influencer marketing, and D2C websites.", tip: "The key digital marketing frameworks for exams: RACE (Reach, Act, Convert, Engage) and the PESO Model (Paid, Earned, Shared, Owned media). Learn these and you can analyze any brand's digital strategy systematically." },
  "dm-cost": { tag: "💸 Cost Efficiency", title: "Why Digital Marketing Beats Traditional on ROI", explain: "Traditional advertising CPM (Cost Per Thousand impressions) in Indian newspapers: ₹800–2,000. Facebook/Instagram CPM: ₹40–120. Google Search CPC: ₹5–50 per click. Digital's cost advantage is enormous. Add targeting precision (you reach only people likely to buy), and the ROI advantage becomes 5–10x over traditional media for most product categories.", exIcon: "📊", example: "boAt (audio electronics) grew from ₹0 to ₹3,500 crore in revenue using almost entirely digital marketing — primarily Instagram and YouTube ads targeted at 18–35 year old music lovers. Their customer acquisition cost is a fraction of what Bose or Sony spend.", tip: "Calculate CPA (Cost Per Acquisition) for digital campaigns. If you spend ₹1,00,000 on Google Ads and acquire 200 customers, CPA = ₹500. Compare against your product's LTV (Lifetime Value) — if LTV is ₹5,000, this is a strong campaign." },
  "dm-realtime": { tag: "⚡ Speed & Measurement", title: "Real-Time: Digital's Game-Changing Advantage", explain: "Traditional marketing results are measured quarterly — a TV campaign's impact takes months to show in sales data. Digital is different: you see results in hours. Click rates, conversion rates, cost-per-click — all update in real time. This allows rapid iteration (A/B testing) and immediate budget reallocation from underperforming to overperforming campaigns.", exIcon: "📈", example: "Zomato famously changed their Facebook ad creative 14 times in a single day during a monsoon campaign, optimizing in real time based on click data. The final creative performed 8x better than the first version. Impossible with TV or print.", tip: "The most powerful skill in digital marketing is A/B testing. Change ONE variable (headline, image, CTA button color), run both versions to equal traffic, measure performance. Repeat weekly. This compound improvement is what separates expert digital marketers." },
  "dm-data": { tag: "📊 Data-Driven Strategy", title: "Marketing That Learns From Itself", explain: "Every digital interaction generates data: what users click, how long they stay, what they buy, what they abandon, which devices they use. Modern digital marketing uses this data to create feedback loops — the more you run campaigns, the smarter your targeting becomes. This is why Facebook ads improve with time as the algorithm learns.", exIcon: "🧠", example: "Netflix uses viewing data to decide not just which content to recommend, but which content to PRODUCE. Their decision to commission 'Sacred Games' was driven by data showing Indian thriller consumption patterns — marketing analytics directly driving product creation.", tip: "For exams and interviews: learn the marketing funnel metrics. TOFU (Top of Funnel): impressions, reach. MOFU (Middle): clicks, email sign-ups, engagement. BOFU (Bottom): conversions, revenue, ROI. Each funnel stage has different KPIs." },

  /* ── Slide 9: Zomato Case Study ── */
  "cs-adv": { tag: "📺 Zomato x Advertising", title: "How Zomato's Ads Became Culture", explain: "Zomato's advertising strategy broke convention. Instead of appetite-appeal food imagery (the industry standard), they focused on relatable human moments around food — hunger, convenience, Monday blues. Their agency TBWA India created campaigns that felt more like observations than advertisements, making them shareable and culturally relevant.", exIcon: "🎬", example: "Zomato's 'Har Ghar Zomato' campaign during COVID reframed the brand from luxury delivery to essential service. TV and digital ads showed delivery partners as essential workers — humanizing the brand at exactly the right moment. Result: 35% increase in brand consideration.", tip: "Zomato's secret is 'Cultural Fit Advertising' — ads that reference current events, memes, and shared experiences. This requires a fast-moving, empowered creative team. For brands: give your agency access to real-time data and approve campaigns in hours, not weeks." },
  "cs-sp": { tag: "🏷️ Zomato x Sales Promotion", title: "Zomato Gold: The Subscription Promotion Model", explain: "Zomato Gold is one of India's most sophisticated sales promotion instruments — a paid subscription (₹300/month) that unlocks discounts at partner restaurants. It inverts traditional sales promotion: instead of giving away discounts freely, Zomato makes customers PAY for the right to receive discounts, creating committed, high-frequency users.", exIcon: "💰", example: "Zomato Gold users order 2.8x more frequently than non-Gold users. The subscription fee covers the discount cost AND generates incremental volume that restaurants wouldn't otherwise see. Everyone wins — Zomato gets loyalty, restaurants get volume, users feel special.", tip: "Subscription-based promotions (like Amazon Prime, Swiggy One, Zomato Gold) are now the most defensible form of sales promotion because they create habitual purchase loops. Traditional one-off discounts are transactional; subscription promotions are relational." },
  "cs-pr": { tag: "🌍 Zomato x Public Relations", title: "Feeding India: PR That Became Identity", explain: "Zomato's 'Feeding India' initiative (now Blinkit Cares) began as a CSR-led PR initiative and evolved into a core part of Zomato's corporate identity. By integrating surplus food redistribution and partner welfare into their brand story, Zomato created PR that is also genuinely positive impact — the gold standard of modern purpose-led PR.", exIcon: "🤝", example: "During COVID-19, Zomato's PR team pivoted instantly: delivery partner safety kits, no-contact delivery, free food programs for healthcare workers. Each initiative was genuine AND communicated through social media, generating massive earned media without a single paid placement.", tip: "The best PR in 2024 is 'Purpose PR' — authentic social impact work that naturally generates media coverage because it IS genuinely newsworthy. Fake CSR (logo on a tree plantation photo) is increasingly detected and backfires. Authenticity is the PR minimum." },
  "cs-dm": { tag: "📲 Zomato x Digital", title: "The Meme Marketing Playbook", explain: "Zomato's social media strategy — particularly on Twitter/X and Instagram — is studied in B-schools globally. Their formula: hire social media managers who actually ARE the brand's target audience (young, urban, hungry), give them creative freedom, and respond to trends in under 2 hours. The result is content that feels like a friend, not a corporation.", exIcon: "🐦", example: "When cricket legend MS Dhoni retired, Zomato tweeted (translated): 'Please don't retire — if you also stay home and order, deliveries will get late.' Irreverent, fast, topical. 200K+ likes. Zero ad spend.", tip: "The Zomato Digital Framework: (1) Monitor trends in real-time via Twitter trending & Google Trends. (2) Develop 3 creative angles in 30 minutes. (3) Pick the sharpest, post within 2 hours. (4) Never delete. The 2-hour window matters — most brands take 2 days." }
};

/* ══════════════════════════════════════════════════════════
   § B  NARRATION SCRIPTS
══════════════════════════════════════════════════════════ */
const NARRATIONS = [
  /* Slide 1 – Pitch */
  "Welcome. Before we study the theory of marketing, let us first experience it. Today we are going to deconstruct three iconic Indian advertisements. Hero Splendor targets the heart through emotion and nostalgia. Fevikwik targets the mind through quick wit and humour. And Ching's Secret targets the senses through pure cinematic spectacle. Click each card to watch the ads and open their deep dive analysis.",
  /* Slide 2 – Title */
  "Welcome to the Marketing Promotions and Digital Marketing Basics masterclass. This presentation covers the four pillars of promotion — Sales Promotion, Advertising, Public Relations, and Digital Marketing. Click any bullet point on any slide for a deep dive explanation with real-world examples and expert tips.",
  /* Slide 3 – What is Promotion */
  "Promotion is the most visible element of the marketing mix. It serves three core objectives. First, to Inform — telling customers about a new product or service. Second, to Persuade — convincing them your offering is better than alternatives. Third, to Remind — keeping your brand top-of-mind for existing customers. Coca-Cola's summer campaigns are the world's best example of Reminder promotion.",
  /* Slide 4 – Sales Promotion */
  "Sales Promotion uses short-term incentives to trigger immediate purchase decisions. The key psychological engine is urgency — limited time creates loss aversion. From Flipkart's Big Billion Days to buy-one-get-one offers, every sales promotion exploits the fear of missing out. Click each bullet to learn how top brands implement these strategies.",
  /* Slide 5 – Advertising */
  "Advertising is paid, non-personal communication. Its greatest advantage is scale — a single Prime Time ad in India reaches over one hundred million people. Nike's Just Do It campaign demonstrates advertising's power to transcend product promotion and become cultural currency. Advertising builds brand equity that pays dividends for decades.",
  /* Slide 6 – Public Relations */
  "Public Relations is the art of building and maintaining a positive reputation without buying media space. Unlike advertising, PR relies on third-party validation — a newspaper covering your CSR initiative is ten times more credible than an ad you placed. Tata's century of ethical business practice shows how PR compounds into an invaluable corporate asset.",
  /* Slide 7 – Digital Marketing */
  "Digital Marketing has fundamentally changed the economics of promotion. With Facebook ads reaching audiences for one-tenth the cost of traditional media, and real-time data enabling instant campaign optimization, even small businesses can now compete with established brands. boAt built a three thousand five hundred crore rupee business almost entirely through digital channels.",
  /* Slide 8 – Comparison */
  "Let's compare all four tools side by side. Sales Promotion wins on immediate sales impact but risks training customers to expect discounts. Advertising wins on reach and brand building but requires significant budget. Public Relations wins on credibility and long-term reputation at lower direct cost. Digital Marketing wins on precision targeting, measurement, and scalability.",
  /* Slide 9 – Case Study */
  "Zomato is the perfect case study in omnichannel marketing. They simultaneously run witty television and YouTube ads, operate Zomato Gold as a loyalty-driven sales promotion, conduct Feeding India as a genuine CSR and PR program, and maintain one of the most celebrated social media presences in Indian marketing. Click each card to understand the strategy behind each tool.",
  /* Slide 10 – Quiz */
  "Time to test your knowledge! Each question presents a real-world marketing scenario. Identify which promotional tool is being used. Take your time — the explanations after each answer are as valuable as getting it right. Click Voice for a narrated experience.",
  /* Slide 11 – Summary */
  "Excellent work completing this masterclass. Your five key takeaways are: Promotion is the communication engine of business. Sales Promotion creates short-term urgency and sales spikes. Advertising builds mass awareness and long-term brand equity. Public Relations builds trust and credibility through earned media. Digital Marketing is the modern, data-driven, cost-effective frontier. Apply these tools in combination for maximum impact."
];

/* ══════════════════════════════════════════════════════════
   § C  QUIZ DATA
══════════════════════════════════════════════════════════ */
const QUESTIONS = [
  { q: "Which promotion type is this?", sc: "McDonald's runs a 'Buy 1 McAloo Tikki, Get 1 FREE — today only!' deal.", opts: ["Sales Promotion", "Advertising", "Public Relations", "Digital Marketing"], ans: 0, exp: "✅ Sales Promotion! A BOGO (Buy One Get One) is a classic short-term incentive to drive immediate purchases." },
  { q: "Identify the promotional tool:", sc: "Tata Steel issues a press statement: '1 Million trees planted under our Green India CSR drive.'", opts: ["Advertising", "Digital Marketing", "Public Relations", "Sales Promotion"], ans: 2, exp: "✅ Public Relations! CSR announcements build a positive image without paid advertising space." },
  { q: "What strategy is used here?", sc: "A YouTuber with 3M subscribers posts a sponsored 'honest review' of boAt earphones.", opts: ["PR", "Sales Promotion", "Advertising", "Digital Marketing"], ans: 3, exp: "✅ Digital Marketing! Influencer marketing on YouTube is a key digital marketing strategy." },
  { q: "Spot the promotion type:", sc: "Asian Paints airs a 30-second emotional commercial on Star Sports during the IPL.", opts: ["Public Relations", "Digital Marketing", "Advertising", "Sales Promotion"], ans: 2, exp: "✅ Advertising! A paid TV commercial during a high-viewership event is textbook advertising." },
  { q: "What is Zomato doing?", sc: "Zomato tweets a funny meme about Monday blues — it goes viral with 80K likes.", opts: ["Sales Promotion", "Advertising", "PR", "Digital Marketing"], ans: 3, exp: "✅ Digital Marketing! Viral social media content marketing is a powerful digital strategy." }
];

/* ══════════════════════════════════════════════════════════
   § D  STATE
══════════════════════════════════════════════════════════ */
const S = {
  cur: 1, total: 11,
  autoPlay: false, autoInterval: 5000, autoRaf: null, autoStart: null,
  voiceOn: false, voiceLocked: false,
  darkMode: false,
  quizScore: 0, quizCur: 0, quizAnswered: false,
  settingsOpen: false,
  activeModal: null,
  currentUtt: null,
  narrateWords: [], narrateWordIdx: 0, narrateRaf: null, narrateStart: null,
  transition: 'morph',
};

/* ══════════════════════════════════════════════════════════
   § E  SLIDE NAVIGATION
══════════════════════════════════════════════════════════ */
function goSlide(n, fwd) {
  if (n < 1 || n > S.total || n === S.cur) return;
  if (S.voiceLocked) return;
  const forward = fwd !== undefined ? fwd : n > S.cur;
  const prev = document.getElementById('s' + S.cur);
  const next = document.getElementById('s' + n);
  prev.classList.remove('state-active');
  prev.classList.add(forward ? 'state-exit-left' : 'state-exit-right');
  setTimeout(() => {
    prev.classList.remove('state-exit-left', 'state-exit-right', 'state-idle', 'state-idle-left');
    prev.classList.add('state-idle');
  }, 700);
  next.classList.remove('state-idle', 'state-idle-left', 'state-active');
  next.classList.add(forward ? 'state-idle' : 'state-idle-left');
  void next.offsetWidth;
  next.classList.remove('state-idle', 'state-idle-left');
  next.classList.add('state-active');
  S.cur = n;
  updateHUD();
  playClick();
  if (S.voiceOn) narrateSlide(n);
  if (S.autoPlay && !S.voiceOn) { cancelAnimationFrame(S.autoRaf); S.autoStart = performance.now(); tickAuto(); }
}

function updateHUD() {
  const { cur, total } = S;
  document.getElementById('progressFill').style.width = (cur / total * 100) + '%';
  document.getElementById('slideInfo').textContent = cur + ' / ' + total;
  document.getElementById('btnPrev').disabled = cur === 1;
  document.getElementById('btnNext').disabled = cur === total;
  document.querySelectorAll('.nav-dot').forEach((d, i) => d.classList.toggle('active', i === cur - 1));
  if (S.voiceOn) {
    document.getElementById('narrateSlideLabel').textContent = `🎙️  Slide ${cur} of ${total}`;
  }
}

function buildDots() {
  const row = document.getElementById('dotsRow');
  row.innerHTML = '';
  for (let i = 1; i <= S.total; i++) {
    const d = document.createElement('div');
    d.className = 'nav-dot' + (i === 1 ? ' active' : '');
    d.title = 'Slide ' + i;
    d.onclick = () => { playOpen(); goSlide(i); };
    row.appendChild(d);
  }
}

/* ══════════════════════════════════════════════════════════
   § F  DEEP DIVE MODAL
══════════════════════════════════════════════════════════ */
document.addEventListener('click', e => {
  // prevent link clicks from triggering the deep-dive
  if (e.target.closest('.b-card-link') || e.target.closest('.pitch-watch-btn')) return;
  const card = e.target.closest('.b-card[data-key]');
  if (card) { playOpen(); openModal(card.dataset.key); }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') goSlide(S.cur + 1);
  if (e.key === 'ArrowLeft')  goSlide(S.cur - 1);
});

document.getElementById('modalBackdrop').addEventListener('click', closeModal);

function openModal(key) {
  const d = DEEP_DIVE[key];
  if (!d) return;
  document.getElementById('modalTag').textContent        = d.tag;
  document.getElementById('modalTitle').textContent      = d.title;
  document.getElementById('modalExplainText').textContent = d.explain;
  document.getElementById('modalExIcon').textContent     = d.exIcon;
  document.getElementById('modalExText').textContent     = d.example;
  document.getElementById('modalProTipText').textContent = d.tip;
  document.getElementById('modalBackdrop').classList.add('open');
  document.getElementById('clayModal').classList.add('open');
  S.activeModal = key;
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
  document.getElementById('clayModal').classList.remove('open');
  S.activeModal = null;
}

/* ══════════════════════════════════════════════════════════
   § G  VOICE NARRATION
══════════════════════════════════════════════════════════ */
function toggleVoice() {
  S.voiceOn = !S.voiceOn;
  const btn = document.getElementById('btnVoice');
  btn.innerHTML = S.voiceOn ? '🔇 <span>Mute</span>' : '🔊 <span>Voice</span>';
  btn.classList.toggle('active', S.voiceOn);
  const els = ['narrateOverlay', 'speakerBlob', 'captionsBox', 'narrateBarWrap', 'narrateSlideLabel'];
  els.forEach(id => document.getElementById(id).classList.toggle('show', S.voiceOn));
  if (S.voiceOn) narrateSlide(S.cur); else stopNarrate();
}

function narrateSlide(n) {
  stopNarrate();
  const text = NARRATIONS[n - 1] || '';
  if (!text) return;
  updateNarrateSlideLabel(n);
  const words = text.split(/\s+/);
  const cap = document.getElementById('captionText');
  cap.innerHTML = words.map((w, i) => `<span class="cap-word pending" data-wi="${i}">${w}</span>`).join(' ');
  S.narrateWords = words;
  S.narrateWordIdx = 0;
  const utt = new SpeechSynthesisUtterance(text);
  utt.rate = 0.88; utt.pitch = 1.02; utt.lang = 'en-IN';
  const allVoices = speechSynthesis.getVoices();
  const pref = allVoices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('female'))
            || allVoices.find(v => v.lang.startsWith('en-IN'))
            || allVoices.find(v => v.lang.startsWith('en'));
  if (pref) utt.voice = pref;
  const totalDur = (text.length / 14) * 1000;
  const wordDurs = words.map(w => Math.max(150, (w.length / text.length) * totalDur));
  let elapsed = 0;
  const wordTimings = wordDurs.map(d => { const t = elapsed; elapsed += d; return t; });
  S.narrateStart = performance.now();
  function animLoop() {
    const now = performance.now() - S.narrateStart;
    let wi = S.narrateWordIdx;
    while (wi < wordTimings.length - 1 && now > wordTimings[wi + 1]) wi++;
    if (wi !== S.narrateWordIdx) {
      S.narrateWordIdx = wi;
      document.querySelectorAll('.cap-word').forEach((el, i) => {
        el.classList.toggle('done', i < wi);
        el.classList.toggle('active', i === wi);
        el.classList.toggle('pending', i > wi);
      });
    }
    const pct = Math.min(now / elapsed * 100, 100);
    document.getElementById('narrateBar').style.width = pct + '%';
    scrollActiveWord();
    S.narrateRaf = requestAnimationFrame(animLoop);
  }
  utt.onstart = () => {
    document.getElementById('speakerBlob').classList.add('speaking');
    S.narrateStart = performance.now();
    animLoop();
  };
  utt.onend = () => {
    cancelAnimationFrame(S.narrateRaf);
    S.voiceLocked = false;
    document.getElementById('speakerBlob').classList.remove('speaking');
    document.getElementById('narrateBar').style.width = '100%';
    if (S.autoPlay && S.cur < S.total) {
      setTimeout(() => { goSlide(S.cur + 1); }, 600);
    }
  };
  S.voiceLocked = true;
  S.currentUtt = utt;
  speechSynthesis.speak(utt);
}

function scrollActiveWord() {
  const active = document.querySelector('.cap-word.active');
  if (active) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function stopNarrate() {
  speechSynthesis.cancel();
  cancelAnimationFrame(S.narrateRaf);
  S.voiceLocked = false;
  document.getElementById('speakerBlob').classList.remove('speaking');
  document.getElementById('narrateBar').style.width = '0%';
}

function updateNarrateSlideLabel(n) {
  const label = document.getElementById('narrateSlideLabel');
  const titles = [
    'Deconstructing Ads', 'Title', 'What is Promotion?', 'Sales Promotion',
    'Advertising', 'Public Relations', 'Digital Marketing',
    'Comparison', 'Case Study', 'Quiz', 'Summary'
  ];
  label.textContent = `🎙️  Slide ${n}: ${titles[n - 1] || ''}`;
}

/* ══════════════════════════════════════════════════════════
   § H  AUTO-PLAY
══════════════════════════════════════════════════════════ */
function toggleAuto() { S.autoPlay ? stopAuto() : startAuto(); }
function startAuto() {
  S.autoPlay = true;
  document.getElementById('autoIcon').textContent = '⏸';
  document.getElementById('btnAuto').classList.add('active');
  S.autoStart = performance.now();
  if (!S.voiceOn) tickAuto();
}
function stopAuto() {
  S.autoPlay = false;
  document.getElementById('autoIcon').textContent = '▶';
  document.getElementById('btnAuto').classList.remove('active');
  cancelAnimationFrame(S.autoRaf);
  setRing(0);
}
function tickAuto() {
  if (!S.autoPlay || S.voiceOn) return;
  const pct = Math.min((performance.now() - S.autoStart) / S.autoInterval, 1);
  setRing(pct);
  if (pct >= 1) {
    if (S.cur < S.total) { goSlide(S.cur + 1); S.autoStart = performance.now(); }
    else stopAuto();
  }
  S.autoRaf = requestAnimationFrame(tickAuto);
}
function setRing(p) { document.getElementById('autoRing').style.strokeDashoffset = 126 - (126 * p); }
function setAutoInterval(ms, btn) {
  S.autoInterval = ms;
  // scope to the auto-interval row only (parent .panel-row siblings)
  btn.closest('.panel-row').querySelectorAll('.panel-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

/* ══════════════════════════════════════════════════════════
   § I-b  TRANSITION STYLE
══════════════════════════════════════════════════════════ */
function setTransition(type, btn) {
  S.transition = type;
  document.getElementById('deck').setAttribute('data-transition', type);
  // highlight only within the transition button group
  document.querySelectorAll('#transitionBtns .panel-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

/* ══════════════════════════════════════════════════════════
   § I  DARK MODE + SETTINGS
══════════════════════════════════════════════════════════ */
function toggleDark() {
  S.darkMode = !S.darkMode;
  document.documentElement.setAttribute('data-theme', S.darkMode ? 'dark' : 'light');
  const btn = document.getElementById('btnDark');
  btn.innerHTML = S.darkMode ? '☀️ <span>Light</span>' : '🌙 <span>Dark</span>';
  btn.classList.toggle('active', S.darkMode);
}
function toggleSettings() {
  S.settingsOpen = !S.settingsOpen;
  document.getElementById('settingsPanel').classList.toggle('open', S.settingsOpen);
  document.getElementById('btnSettings').classList.toggle('active', S.settingsOpen);
}
function closeSettings() {
  S.settingsOpen = false;
  document.getElementById('settingsPanel').classList.remove('open');
  document.getElementById('btnSettings').classList.remove('active');
}
function setSpeed(v) {
  const spd = 1 / parseFloat(v);
  document.documentElement.style.setProperty('--spd', spd.toFixed(2));
  document.getElementById('speedLbl').textContent = parseFloat(v).toFixed(1) + '×';
}
document.addEventListener('click', e => {
  if (!e.target.closest('#settingsPanel') && !e.target.closest('#btnSettings')) closeSettings();
});

/* ══════════════════════════════════════════════════════════
   § J  SOUND (Web Audio)
══════════════════════════════════════════════════════════ */
let _audioCtx = null;
const audioCtx = () => (_audioCtx = _audioCtx || new (window.AudioContext || window.webkitAudioContext)());
const mkOsc = (freq, type, dur, vol = 0.06) => {
  try {
    const ctx = audioCtx(), o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = type; o.frequency.value = freq;
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.start(t); o.stop(t + dur);
  } catch (e) { }
};
const playClick   = () => mkOsc(660, 'sine', 0.12, 0.05);
const playOpen    = () => { [523, 659].forEach((f, i) => setTimeout(() => mkOsc(f, 'sine', 0.18, 0.06), i * 80)) };
const playCorrect = () => { [523, 659, 784].forEach((f, i) => setTimeout(() => mkOsc(f, 'sine', 0.22, 0.07), i * 110)) };
const playWrong   = () => mkOsc(200, 'sawtooth', 0.28, 0.05);

/* ══════════════════════════════════════════════════════════
   § K  TOUCH + KEYBOARD
══════════════════════════════════════════════════════════ */
let tx = 0, ty = 0;
document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; });
document.addEventListener('touchend', e => {
  if (S.activeModal) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) { dx < 0 ? goSlide(S.cur + 1) : goSlide(S.cur - 1); }
});
function toggleFullscreen() { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }

/* ══════════════════════════════════════════════════════════
   § L  QUIZ ENGINE
══════════════════════════════════════════════════════════ */
function qzLoad() {
  const i = S.quizCur, q = QUESTIONS[i];
  const pct = Math.round((i / QUESTIONS.length) * 100);
  document.getElementById('qzNum').textContent = `${i + 1} / ${QUESTIONS.length}`;
  document.getElementById('qzPbar').style.width = pct + '%';
  document.getElementById('qzPct').textContent = pct;
  document.getElementById('qzQ').textContent = q.q;
  document.getElementById('qzSc').textContent = q.sc;
  document.getElementById('qzFb').className = 'quiz-fb';
  document.getElementById('qzNext').className = 'quiz-next-btn';
  S.quizAnswered = false;
  const opts = document.getElementById('qzOpts');
  opts.innerHTML = '';
  q.opts.forEach((o, j) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt'; btn.textContent = o;
    btn.setAttribute('data-qi', j);
    opts.appendChild(btn);
  });
}
document.getElementById('quizCard')?.addEventListener('click', e => {
  const opt = e.target.closest('.quiz-opt[data-qi]');
  if (opt) qzCheck(parseInt(opt.dataset.qi));
});
document.addEventListener('click', e => {
  const opt = e.target.closest('#qzOpts .quiz-opt[data-qi]');
  if (opt) qzCheck(parseInt(opt.dataset.qi));
});
function qzCheck(sel) {
  if (S.quizAnswered) return;
  S.quizAnswered = true;
  const q = QUESTIONS[S.quizCur];
  document.querySelectorAll('#qzOpts .quiz-opt').forEach((b, i) => {
    b.disabled = true;
    if (i === q.ans) b.classList.add('correct');
    else if (i === sel) b.classList.add('wrong');
  });
  const isOk = sel === q.ans;
  if (isOk) { S.quizScore++; document.getElementById('qzScore').textContent = S.quizScore; playCorrect(); }
  else playWrong();
  const fb = document.getElementById('qzFb');
  fb.textContent = isOk ? q.exp : `❌ Not quite! ${q.exp}`;
  fb.className = 'quiz-fb show ' + (isOk ? 'c' : 'w');
  const nxt = document.getElementById('qzNext');
  nxt.textContent = S.quizCur < QUESTIONS.length - 1 ? 'Next →' : '🏆 Results';
  nxt.className = 'quiz-next-btn visible';
}
function qzNextQ() { S.quizCur++; S.quizCur < QUESTIONS.length ? qzLoad() : qzShowResults(); }
function qzShowResults() {
  const s = S.quizScore, total = QUESTIONS.length, pct = Math.round(s / total * 100);
  document.getElementById('qzPbar').style.width = '100%';
  document.getElementById('qzPct').textContent = '100';
  const em = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📖';
  const msg = pct >= 80 ? 'Outstanding! You have mastered marketing promotions!' : pct >= 60 ? 'Good work! Review the topics you missed.' : 'Keep going — revisit the chapters above.';
  document.getElementById('quizCard').innerHTML = `<div class="quiz-result"><div class="qr-em">${em}</div><div class="qr-score">${s}/${total}</div><div style="font-family:'Nunito',sans-serif;font-weight:900;font-size:1.4rem;color:var(--accent);margin-bottom:.3rem">${pct}%</div><div class="qr-msg">${msg}</div><button class="qr-retry" onclick="qzRestart()">🔄 Try Again</button></div>`;
}
function qzRestart() {
  S.quizCur = 0; S.quizScore = 0;
  document.getElementById('qzScore').textContent = '0';
  document.getElementById('quizCard').innerHTML = `
    <div style="font-family:'Nunito',sans-serif;font-weight:900;font-size:.7rem;color:var(--accent);letter-spacing:.08em;text-transform:uppercase" id="qzQ"></div>
    <div class="quiz-scenario" id="qzSc"></div>
    <div class="quiz-opts" id="qzOpts"></div>
    <div class="quiz-fb" id="qzFb"></div>
    <div class="quiz-nav"><div class="quiz-score-lbl">Progress: <span id="qzPct">0</span>%</div><button class="quiz-next-btn" id="qzNext" onclick="qzNextQ()">Next →</button></div>`;
  qzLoad();
}

/* ══════════════════════════════════════════════════════════
   § M  INIT
══════════════════════════════════════════════════════════ */
(function init() {
  buildDots();
  for (let i = 2; i <= S.total; i++) document.getElementById('s' + i).classList.add('state-idle');
  qzLoad();
  if ('ontouchstart' in window) document.getElementById('btnNext').title = 'Swipe to navigate';
})();
