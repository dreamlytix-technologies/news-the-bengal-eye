import type { Category, NewsArticle, Comment } from "@/types";

export const categories: Category[] = [
  {
    slug: "sports",
    name: "Sports",
    color: "#DC2626",
    bgColor: "#FEF2F2",
    description: "Cricket, football and sports news across India",
    articleCount: 128,
  },
  {
    slug: "technology",
    name: "Technology",
    color: "#2563EB",
    bgColor: "#EFF6FF",
    description: "AI, startups, digital infrastructure and the tech revolution shaping India",
    articleCount: 95,
  },
  {
    slug: "politics",
    name: "Politics",
    color: "#E67E22",
    bgColor: "#FFF7ED",
    description: "Parliament, governance, policy and the political landscape of India",
    articleCount: 112,
  },
  {
    slug: "social-media",
    name: "Social Media",
    color: "#7C3AED",
    bgColor: "#F5F3FF",
    description: "Viral stories, trends and social media buzz",
    articleCount: 76,
  },
  {
    slug: "local-news",
    name: "Local News",
    color: "#059669",
    bgColor: "#ECFDF5",
    description: "District news, city updates and local stories",
    articleCount: 203,
  },
];

export const newsArticles: NewsArticle[] = [
  // ── FEATURED / BREAKING ──
  {
    id: "1",
    slug: "india-digital-economy-summit-2025",
    title: "India Digital Economy Summit Draws Global Investors, Pledges $4 Billion in Tech Investment",
    excerpt:
      "The landmark three-day summit in New Delhi concluded with unprecedented commitments from 47 countries, signalling India's dominance as Asia's premier digital economy destination.",
    content: `<p>NEW DELHI — The curtain came down on India's most ambitious Digital Economy Summit on Thursday, with Finance Minister Nirmala Sitharaman announcing record-breaking investment pledges totalling $4.1 billion from global technology firms and sovereign wealth funds.</p>

<p>The three-day event, held at Vigyan Bhawan, New Delhi, brought together over 2,400 delegates from 47 nations, including senior executives from Microsoft, Google, Samsung, and Alibaba Cloud, alongside policy makers from the European Union and ASEAN bloc.</p>

<h2>Key Highlights of the Summit</h2>
<p>Prime Minister Narendra Modi, in his keynote address, outlined India's vision for becoming a $1 trillion digital economy by 2031, citing the country's demographic dividend of 1.4 billion people — with a median age of 28 — as its greatest technological asset.</p>

<p>"We are not just building infrastructure. We are building the digital backbone of a new India," the Prime Minister declared to thunderous applause from the assembled delegates.</p>

<p>Among the major announcements, Microsoft committed to establishing its largest South Asian data centre in Pune, a move expected to create 12,000 direct and indirect jobs over five years. Google separately pledged to expand its internet initiative to 500 additional rural panchayats, bringing high-speed connectivity to an estimated 15 million previously unconnected citizens.</p>

<h2>Startup Ecosystem Gains Momentum</h2>
<p>The summit's startup pavilion showcased 120 Indian tech companies, with three firms — logistics platform DelhiNow, agritech startup GreenHarvest India, and fintech innovator PhonePe Pro — securing Series B funding rounds during the event itself.</p>

<p>Industry analysts from McKinsey & Company presented data showing India's technology sector grew 34% year-on-year in 2024, cementing its position as the fastest-growing major tech economy in the world.</p>`,
    category: categories[1],
    author: "Priya Krishnamurthy",
    authorAvatar: "https://picsum.photos/seed/author1/100/100",
    authorBio: "Senior Technology Correspondent at The Bengal Eye, covering digital economy and startup ecosystem since 2018.",
    date: "2025-03-20",
    image: "https://picsum.photos/seed/summit/1200/675",
    views: 87420,
    isFeatured: true,
    isBreaking: true,
    tags: ["digital economy", "investment", "technology", "india"],
    readTime: 7,
  },

  // ── POLITICS ──
  {
    id: "2",
    slug: "pm-infrastructure-plan-2025",
    title: "PM Modi Unveils ₹25 Lakh Crore Infrastructure Masterplan, Promises 50,000 km New Highways",
    excerpt: "The ambitious 10-year National Infrastructure Pipeline targets all 28 states, with a focus on connectivity between economic zones and border trade routes.",
    content: `<p>NEW DELHI — Prime Minister Narendra Modi on Wednesday unveiled India's most comprehensive infrastructure development plan in the nation's recent history, a ₹25 lakh crore programme that promises to reshape the country's road, rail, and waterway networks over the next decade.</p>

<p>Speaking at a national planning conference attended by all Chief Ministers and senior officials, the Prime Minister said the "Viksit Bharat Infrastructure 2035" plan was designed to ensure no district remained isolated from the national transport grid.</p>

<h2>Roads, Railways and Waterways</h2>
<p>The plan allocates ₹11 lakh crore for road construction, including the completion of three major east-west expressways linking Chennai, Nagpur, and Ahmedabad. A further ₹6.8 lakh crore has been earmarked for railway modernisation, including electrification of all major routes and construction of new Vande Bharat corridors.</p>

<p>Union Minister Nitin Gadkari, who co-presented the plan, announced that over 500 new bypasses would be constructed around tier-2 cities to reduce congestion and improve freight movement. The plan also includes ₹2.1 lakh crore for inland waterway development, with 111 national waterways to be made commercially operational.</p>

<h2>Economic Impact</h2>
<p>The government estimates the programme will generate 4.5 crore direct employment opportunities and add approximately 1.8% to India's annual GDP growth rate. The infrastructure push is expected to reduce average freight costs by 30%, making Indian manufacturing significantly more competitive globally.</p>`,
    category: categories[2],
    author: "Arun Thakur",
    authorAvatar: "https://picsum.photos/seed/author2/100/100",
    authorBio: "Political Editor at The Bengal Eye with over 15 years covering Indian governance and policy.",
    date: "2025-03-19",
    image: "https://picsum.photos/seed/infrastructure/800/450",
    views: 54210,
    isFeatured: false,
    isBreaking: false,
    tags: ["infrastructure", "roads", "development", "government", "modi"],
    readTime: 5,
  },
  {
    id: "3",
    slug: "opposition-demands-electoral-reform",
    title: "INDIA Alliance Submits 12-Point Charter, Demands Independent Election Commission Reforms",
    excerpt:
      "The opposition bloc submitted a comprehensive electoral reform charter to the Lok Sabha Speaker, setting conditions for constructive parliamentary engagement.",
    content: `<p>NEW DELHI — The INDIA opposition alliance formally submitted a 12-point electoral reform charter to Lok Sabha Speaker Om Birla on Tuesday, setting out conditions for their active participation in parliamentary proceedings during the current session.</p>

<p>The charter, signed by leaders of 26 opposition parties including Congress, Trinamool Congress, DMK, and Samajwadi Party, demands sweeping changes to the Election Commission's functioning, ballot paper verification procedures, and campaign finance disclosures.</p>

<h2>Key Demands</h2>
<p>Among the most significant demands is a call for the appointment process of Election Commissioners to be made independent of the ruling government, with a collegium-style system involving the Chief Justice of India and the Leader of Opposition.</p>

<p>Congress President Mallikarjun Kharge, speaking after submitting the charter, said the opposition was not seeking confrontation but transparency. "Free and fair elections are the bedrock of our democracy. We are asking for nothing more than what the Constitution envisions," he said.</p>`,
    category: categories[2],
    author: "Sneha Verma",
    authorAvatar: "https://picsum.photos/seed/author3/100/100",
    authorBio: "Politics Correspondent, The Bengal Eye Parliament Bureau",
    date: "2025-03-18",
    image: "https://picsum.photos/seed/parliament/800/450",
    views: 42100,
    isFeatured: false,
    isBreaking: false,
    tags: ["INDIA alliance", "elections", "parliament", "politics", "congress"],
    readTime: 4,
  },
  {
    id: "4",
    slug: "climate-change-bill-parliament",
    title: "Lok Sabha Passes Historic Climate Adaptation Act, Mandates Net-Zero Targets for Industries",
    excerpt:
      "The Climate Resilience Act 2025, passed with bipartisan support, allocates ₹3.5 lakh crore for coastal protection and establishes mandatory carbon reporting for major industries.",
    content: `<p>NEW DELHI — India's Lok Sabha passed the most significant climate legislation in the country's history on Monday, with 387 of 543 members voting in favour of the Climate Resilience and Adaptation Act 2025.</p>

<p>The landmark bill, which had been in preparation for three years, sets legally binding net-zero targets for heavy industry by 2047, establishes a National Carbon Market, and creates a ₹3.5 lakh crore Coastal Protection Fund over ten years.</p>

<h2>Coastal States Stand to Gain</h2>
<p>States including Kerala, Tamil Nadu, Odisha, West Bengal, and Andhra Pradesh will receive priority allocations from the coastal protection fund to build sea walls, mangrove restoration projects, and cyclone-resilient housing.</p>

<p>Environment Minister Bhupender Yadav called the bill "a generational commitment" and said India was leading the Global South in climate action. India currently contributes only 7% of global emissions despite having 18% of the world's population.</p>`,
    category: categories[2],
    author: "Dr. Kavitha Nair",
    authorAvatar: "https://picsum.photos/seed/author4/100/100",
    authorBio: "Environment and Policy Reporter, The Bengal Eye",
    date: "2025-03-17",
    image: "https://picsum.photos/seed/climate/800/450",
    views: 31500,
    isFeatured: false,
    isBreaking: false,
    tags: ["climate", "environment", "parliament", "legislation", "net-zero"],
    readTime: 5,
  },
  {
    id: "5",
    slug: "union-budget-2025-26-highlights",
    title: "Union Budget 2025-26: Record ₹49.9 Lakh Crore Allocation, Healthcare and Education See Biggest Gains",
    excerpt:
      "Finance Minister Nirmala Sitharaman presented the nation's largest ever budget, with a 14% increase in social spending and significant tax relief for middle-income families.",
    content: `<p>NEW DELHI — Finance Minister Nirmala Sitharaman presented a ₹49.9 lakh crore Union Budget for fiscal year 2025-26 on Thursday, the largest in India's history, with record allocations for health, education, and rural infrastructure.</p>

<p>In a budget speech lasting two hours and twelve minutes, the Finance Minister announced a new income tax regime with zero tax on earnings up to ₹12 lakh annually — a significant relief measure for the middle class that is expected to boost consumption and domestic demand.</p>

<h2>Health and Education</h2>
<p>The health sector received a 23% increase to ₹1.1 lakh crore, with ₹35,000 crore earmarked for the expansion of Ayushman Bharat to cover all citizens above 70 years of age. A new network of 50 central government hospitals in underserved districts was also announced.</p>

<p>Education allocations rose to ₹1.48 lakh crore, with a ₹20,000 crore National Education Transformation Fund to support IITs, new medical colleges, and PM Shri Schools. The National Scholarship Portal will be expanded to benefit 1.2 crore students from economically weaker sections.</p>`,
    category: categories[2],
    author: "Rohit Gupta",
    authorAvatar: "https://picsum.photos/seed/author5/100/100",
    authorBio: "Economics and Finance Correspondent, The Bengal Eye",
    date: "2025-03-16",
    image: "https://picsum.photos/seed/budget/800/450",
    views: 68900,
    isFeatured: false,
    isBreaking: false,
    tags: ["union budget", "economy", "finance", "nirmala sitharaman", "tax"],
    readTime: 6,
  },

  // ── SPORTS ──
  {
    id: "6",
    slug: "india-wins-champions-trophy-2025",
    title: "India Clinch ICC Champions Trophy 2025, Rohit Sharma Lifts Title in Farewell ODI",
    excerpt:
      "A dominant 7-wicket victory over Australia in the final at Ahmedabad sees India crowned champions, as captain Rohit Sharma announces retirement from ODI cricket.",
    content: `<p>AHMEDABAD — India crowned a dominant Champions Trophy campaign with a comprehensive 7-wicket victory over Australia in the final at the Narendra Modi Stadium on Sunday, as captain Rohit Sharma lifted the trophy in what he confirmed was his final One Day International match.</p>

<h2>A Captain's Farewell</h2>
<p>Chasing 267, India cantered home with 38 balls to spare, powered by Virat Kohli's masterful 118 not out and Shubman Gill's rapid 76. An emotional Rohit Sharma, who scored 34 in his final ODI innings, was carried on the shoulders of his teammates during the lap of honour.</p>

<p>"This is the perfect ending. I've given everything to this format and this team has given me everything back," Rohit said in his post-match interview, fighting back tears. "The World Cup 2023 was special, but winning this in my farewell — there are no words."</p>

<h2>Bumrah's Tournament</h2>
<p>Jasprit Bumrah, who was named Player of the Tournament for his 15 wickets at an economy of 3.12, produced a devastating opening spell of 3 for 18 in 7 overs that broke Australia's top order. His yorker to dismiss Steve Smith was described by commentators as "the delivery of the decade."</p>`,
    category: categories[0],
    author: "Sourav Banerjee",
    authorAvatar: "https://picsum.photos/seed/author6/100/100",
    authorBio: "Chief Cricket Correspondent, The Bengal Eye",
    date: "2025-03-20",
    image: "https://picsum.photos/seed/cricket/800/450",
    views: 124500,
    isFeatured: true,
    isBreaking: false,
    tags: ["cricket", "Champions Trophy", "Rohit Sharma", "India", "ICC"],
    readTime: 6,
  },
  {
    id: "7",
    slug: "isl-mohun-bagan-champions-2025",
    title: "Mohun Bagan Super Giant Win ISL 2025 Title, Dimitri Petratos Scores Golden Goal in Extra Time",
    excerpt:
      "A thrilling final at the Salt Lake Stadium sees the Mariners claim their first ISL trophy with a 2-1 win over Mumbai City FC in front of 68,000 ecstatic fans.",
    content: `<p>KOLKATA — Mohun Bagan Super Giant etched their name into Indian Super League history on Saturday night, defeating Mumbai City FC 2-1 in a pulsating final at the Vivekananda Yuba Bharati Krirangan, with Dimitri Petratos scoring a stunning volley in the 113th minute of extra time to send 68,000 fans into rapturous celebration.</p>

<h2>Kolkata Erupts</h2>
<p>The victory, Mohun Bagan's first ISL title, sparked massive celebrations across Kolkata with fans flooding Maidan, Esplanade, and the streets of North Kolkata through the night. Flares, drums, and chants of "Joy Mohun Bagan" echoed across the city well past midnight.</p>

<p>Head coach Juan Ferrando praised his squad's resilience after going behind to a Lallianzuala Chhangte strike in the 67th minute. "This team has heart. Mumbai scored and the crowd went silent for a moment, but then you could feel the energy change. The fans willed us back," he said.</p>

<h2>Sahal's Equaliser</h2>
<p>Sahal Abdul Samad, who was named the ISL's Most Valuable Player this season, equalised in the 82nd minute with a curling free-kick that left the Mumbai keeper rooted to the spot, setting up the dramatic finale.</p>`,
    category: categories[0],
    author: "Arnab Sen",
    authorAvatar: "https://picsum.photos/seed/author7/100/100",
    authorBio: "Football Correspondent, The Bengal Eye",
    date: "2025-03-18",
    image: "https://picsum.photos/seed/football/800/450",
    views: 89300,
    isFeatured: false,
    isBreaking: false,
    tags: ["ISL", "Mohun Bagan", "football", "Kolkata", "final"],
    readTime: 5,
  },
  {
    id: "8",
    slug: "neeraj-chopra-diamond-league-record",
    title: "Neeraj Chopra Shatters Own National Record with 90.18m Javelin Throw at Diamond League Doha",
    excerpt:
      "India's Olympic champion produced a stunning season-opening performance, throwing 90.18 metres to win the Diamond League opener and signal his intent for the 2028 LA Olympics.",
    content: `<p>DOHA — Olympic and World Champion Neeraj Chopra opened his 2025 season in sensational fashion on Friday night, hurling the javelin 90.18 metres at the Diamond League meeting in Doha to shatter his own national record of 89.94m set in 2023 and win the event by nearly three metres.</p>

<h2>A Statement Performance</h2>
<p>The throw, which came in his third attempt, landed in the 90-metre zone — a mark reached by fewer than 20 athletes in javelin history — and was greeted with gasps from the crowd at the Khalifa International Stadium. Germany's Julian Weber finished second with 87.21m.</p>

<p>"I knew the 90 was coming. My body felt good, the conditions were perfect, and I just let it fly," Neeraj said. "This is just the beginning of the season. LA 2028 is the ultimate target and every throw this year is building towards that."</p>

<h2>India's Athletics Revolution</h2>
<p>Neeraj's performance caps a remarkable week for Indian athletics after Avinash Sable broke the Asian 3000m steeplechase record in Brussels and Jyothi Yarraji clocked a personal best 12.62 seconds in the 100m hurdles in Rabat.</p>`,
    category: categories[0],
    author: "Sourav Banerjee",
    authorAvatar: "https://picsum.photos/seed/author8/100/100",
    authorBio: "Chief Cricket Correspondent, The Bengal Eye",
    date: "2025-03-16",
    image: "https://picsum.photos/seed/javelin/800/450",
    views: 67400,
    isFeatured: false,
    isBreaking: false,
    tags: ["Neeraj Chopra", "javelin", "Diamond League", "athletics", "Olympics"],
    readTime: 4,
  },
  {
    id: "9",
    slug: "india-hockey-pro-league-comeback",
    title: "India Stun Netherlands 4-3 in FIH Pro League Thriller, Hardik Singh Scores Hat-Trick",
    excerpt:
      "Captain Hardik Singh's second-half hat-trick powers India to a stunning comeback victory in Bhubaneswar, keeping their Pro League semifinal hopes alive.",
    content: `<p>BHUBANESWAR — India produced one of the great comebacks in FIH Pro League history on Wednesday, overcoming a 0-3 first-half deficit to stun the Netherlands 4-3 at the Kalinga Stadium, driven by a second-half hat-trick from captain Hardik Singh.</p>

<h2>The Turnaround</h2>
<p>Trailing 0-3 at half-time after a dominant Dutch display, India emerged after the break as a transformed side. Hardik Singh, playing in his 100th international cap, scored in the 38th, 47th, and 52nd minutes — each goal more spectacular than the last — before Lalit Upadhyay completed the astonishing turnaround with a drag-flick in the 58th minute.</p>

<p>"At half-time, the coach just said one thing: 'Play for the jersey.' Something clicked. The crowd was incredible — 15,000 people believed we could do it, and we fed off that energy," Hardik said.</p>

<h2>Olympic Momentum</h2>
<p>Head coach Craig Fulton called the result "the best 30 minutes of hockey this team has ever played" and said the result had galvanised the squad ahead of the crucial Australia fixture next week. A win would secure India's place in the Pro League semifinals for the first time.</p>`,
    category: categories[0],
    author: "Arnab Sen",
    authorAvatar: "https://picsum.photos/seed/author9/100/100",
    authorBio: "Football Correspondent, The Bengal Eye",
    date: "2025-03-14",
    image: "https://picsum.photos/seed/hockey/800/450",
    views: 45600,
    isFeatured: false,
    isBreaking: false,
    tags: ["hockey", "FIH Pro League", "India", "Netherlands", "Hardik Singh"],
    readTime: 4,
  },

  // ── TECHNOLOGY ──
  {
    id: "10",
    slug: "bangalore-ai-startup-series-a-funding",
    title: "Bengaluru AI Startup NeuralIndia Raises $12M Series A, Plans 150-Engineer Hiring Sprint",
    excerpt:
      "The Hindi and regional-language NLP startup, founded by IIT graduates, secured funding from Tiger Global and Peak XV Partners to scale its conversational AI platform.",
    content: `<p>BENGALURU — NeuralIndia, a Bengaluru-based artificial intelligence company building large language models trained specifically on Hindi and 12 other Indian languages, has raised $12 million in a Series A funding round led by Tiger Global Management, with participation from Peak XV Partners and the National Investment and Infrastructure Fund (NIIF).</p>

<h2>Building India's AI Future</h2>
<p>The company was founded in 2022 by five IIT Bombay graduates who identified a significant gap in the AI landscape: despite being the world's most linguistically diverse country with 22 scheduled languages and over 1,600 dialects, India had almost no dedicated multilingual large language model infrastructure.</p>

<p>NeuralIndia's flagship product, BharatGPT, can understand and generate text in Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati, Odia, Punjabi, Malayalam, Urdu, and Assamese — covering over 95% of India's population.</p>

<h2>Market Opportunity</h2>
<p>CEO Arjun Mehta said the funding would be used to expand the engineering team from 45 to 200 engineers, with dedicated linguists and data annotators for each Indian language. "The next billion internet users in India will primarily communicate in their native languages. We are building the infrastructure for that future," he said.</p>`,
    category: categories[1],
    author: "Priya Krishnamurthy",
    authorAvatar: "https://picsum.photos/seed/author10/100/100",
    authorBio: "Technology Correspondent, The Bengal Eye",
    date: "2025-03-19",
    image: "https://picsum.photos/seed/ai/800/450",
    views: 52100,
    isFeatured: true,
    isBreaking: false,
    tags: ["AI", "startup", "funding", "NLP", "Bharat", "Bengaluru"],
    readTime: 6,
  },
  {
    id: "11",
    slug: "aadhaar-15-billion-authentications",
    title: "Aadhaar Crosses 15 Billion Annual Authentications, UIDAI Sets New Digital Identity Benchmark",
    excerpt:
      "The UIDAI announced Aadhaar processed 15.2 billion authentication requests in 2024, with rural uptake surging as Jan Dhan, mobile banking, and Direct Benefit Transfers expand.",
    content: `<p>NEW DELHI — The Unique Identification Authority of India (UIDAI) announced a landmark achievement on Tuesday: Aadhaar processed over 15.2 billion authentication requests in calendar year 2024, averaging 41.6 million authentications per day — the highest figure since the programme's launch in 2009.</p>

<p>The milestone reflects the deepening integration of Aadhaar into India's digital public infrastructure, from banking and telecom to ration card verification and Direct Benefit Transfer (DBT) schemes that collectively disburse over ₹6 lakh crore annually.</p>

<h2>Rural Surge</h2>
<p>UIDAI data shows that rural districts now account for 58% of all authentications, up from 41% in 2020 — a dramatic shift driven by the proliferation of Common Service Centres, banking correspondents, and Aadhaar-enabled Payment System (AePS) kiosks in villages.</p>

<p>Electronics and IT Minister Ashwini Vaishnaw called Aadhaar "the world's most successful digital identity programme," noting that India's digital public infrastructure stack — comprising Aadhaar, UPI, and DigiLocker — has become a model for over 50 developing nations.</p>`,
    category: categories[1],
    author: "Sanjana Pillai",
    authorAvatar: "https://picsum.photos/seed/author11/100/100",
    authorBio: "Digital Governance Reporter, The Bengal Eye",
    date: "2025-03-18",
    image: "https://picsum.photos/seed/digitalid/800/450",
    views: 38700,
    isFeatured: false,
    isBreaking: false,
    tags: ["Aadhaar", "UIDAI", "digital identity", "governance", "india"],
    readTime: 4,
  },
  {
    id: "12",
    slug: "hyderabad-it-hub-expansion",
    title: "Hyderabad's HITEC City Phase 4 Inaugurated, Government Targets 3 Lakh New IT Jobs in Telangana",
    excerpt:
      "The 280-acre expansion of India's premier tech hub features AI research centres, a dedicated semiconductor design park, and SEZ status for the next 15 years.",
    content: `<p>HYDERABAD — Chief Minister A. Revanth Reddy inaugurated the Hyderabad Information Technology and Engineering Consultancy (HITEC) City Phase 4 on Thursday, a ₹18,000 crore expansion of one of Asia's most recognised technology clusters, designed to accommodate 60,000 new tech workers across 42 new buildings.</p>

<p>The 280-acre development in Raidurgam includes India's first dedicated Semiconductor Design Park — a collaboration between the state government, IIT Hyderabad, and five global chip design firms — as well as a 50-acre AI research campus seeded with ₹2,500 crore in government funding.</p>

<h2>Competing with Bengaluru</h2>
<p>Telangana IT Minister D. Sridhar Babu said the expansion was part of an ambition to make Hyderabad India's leading tech city by 2030, overtaking Bengaluru in terms of new IT employment. "We have the land, the talent pipeline from Osmania and JNTU, and now we have the infrastructure. The world's top companies are choosing Hyderabad," he said.</p>

<p>Major tech firms including Microsoft, Google, Meta, and Amazon have all announced expanded Hyderabad campuses this year. Apple is separately in discussions about establishing its first India hardware engineering centre in the new SEZ.</p>`,
    category: categories[1],
    author: "Vikram Reddy",
    authorAvatar: "https://picsum.photos/seed/author12/100/100",
    authorBio: "Tech & Business Correspondent, The Bengal Eye Hyderabad Bureau",
    date: "2025-03-17",
    image: "https://picsum.photos/seed/techpark/800/450",
    views: 29400,
    isFeatured: false,
    isBreaking: false,
    tags: ["Hyderabad", "IT", "tech hub", "software", "jobs", "HITEC"],
    readTime: 4,
  },
  {
    id: "13",
    slug: "india-mobile-internet-900-million",
    title: "India Mobile Internet Users Cross 900 Million, Rural Penetration Reaches 72%",
    excerpt:
      "TRAI data shows a 18% jump in mobile broadband subscribers in Q1 2025, driven by affordable 5G handsets and the government's BharatNet expansion to 6 lakh villages.",
    content: `<p>NEW DELHI — India's mobile internet subscriber base crossed the 900 million milestone in February 2025, according to data published by the Telecom Regulatory Authority of India (TRAI), marking an 18% year-on-year increase driven by rapid rural adoption and the aggressive rollout of 5G networks.</p>

<p>The country now has more mobile internet users than the combined populations of the United States and the European Union, making it the world's largest mobile internet market after China. Average data consumption per user stands at 24 GB per month — among the highest globally — thanks to ultra-low tariffs pioneered by Reliance Jio.</p>

<h2>Rural Connectivity Revolution</h2>
<p>The most striking trend in the TRAI data is the surge in rural connectivity, with villages now accounting for 72% of all new internet activations compared to just 54% in 2022. The government's BharatNet programme — which has connected 2.1 lakh gram panchayats with optical fibre — is credited as the primary driver of this shift.</p>

<p>Telecom Minister Jyotiraditya Scindia said the government aimed to complete the final phase of BharatNet, covering the remaining 4 lakh villages, by December 2026. "Every Indian, whether in the hills of Uttarakhand or the islands of Andaman, deserves the same quality of digital access," he said.</p>`,
    category: categories[1],
    author: "Amit Sharma",
    authorAvatar: "https://picsum.photos/seed/author13/100/100",
    authorBio: "Technology Reporter, The Bengal Eye",
    date: "2025-03-15",
    image: "https://picsum.photos/seed/mobile/800/450",
    views: 44500,
    isFeatured: false,
    isBreaking: false,
    tags: ["mobile internet", "5G", "TRAI", "rural", "BharatNet", "india"],
    readTime: 3,
  },

  // ── SOCIAL MEDIA ──
  {
    id: "14",
    slug: "kalki-2-crosses-1000-crore",
    title: "'Kalki 2.0' Becomes India's Highest-Grossing Film of 2025, Crosses ₹1,000 Crore in 21 Days",
    excerpt:
      "Director Nag Ashwin's sci-fi epic starring Prabhas and Deepika Padukone has shattered box office records, drawing massive crowds across 5,000 screens in India and 80 countries.",
    content: `<p>MUMBAI — Nag Ashwin's ambitious pan-India sci-fi epic 'Kalki 2.0' became the highest-grossing Indian film of 2025 on Wednesday, crossing the ₹1,000 crore mark at the domestic box office in just 21 days of release — making it only the seventh Indian film ever to achieve this milestone.</p>

<h2>A Cinematic Phenomenon</h2>
<p>The film, which imagines a post-apocalyptic India through the lens of Vedic mythology, has been praised by critics for its visual grandeur, its seamless fusion of regional Indian cinematic traditions, and performances that transcend language barriers. Lead actor Prabhas — making his second appearance in the Kalki universe — received particular acclaim for a physically and emotionally demanding performance.</p>

<p>The film's opening weekend collections of ₹429 crore globally set a new record for Indian cinema, surpassing the previous record held by 'RRR'. Collections have been remarkably consistent across all four major language versions — Telugu, Hindi, Tamil, and Kannada — pointing to its genuine pan-India appeal.</p>

<h2>International Recognition</h2>
<p>Beyond box office numbers, 'Kalki 2.0' has been selected as India's official entry for the Academy Awards in the Best International Feature Film category, and is the first Indian film to have a dedicated 4DX release in 25 countries simultaneously.</p>`,
    category: categories[3],
    author: "Meera Iyer",
    authorAvatar: "https://picsum.photos/seed/author14/100/100",
    authorBio: "Entertainment & Culture Editor, The Bengal Eye",
    date: "2025-03-20",
    image: "https://picsum.photos/seed/cinema/800/450",
    views: 78900,
    isFeatured: true,
    isBreaking: false,
    tags: ["Bollywood", "tollywood", "box office", "Prabhas", "film"],
    readTime: 5,
  },
  {
    id: "15",
    slug: "arijit-singh-world-tour-2025",
    title: "Arijit Singh Announces 'Ek Baar Phir' World Tour Across 18 Countries, 50 Shows",
    excerpt:
      "The chart-topping singer will perform in London, New York, Toronto, Sydney, Dubai, Singapore, and Kuala Lumpur — the most ambitious global concert tour by an Indian artist.",
    content: `<p>MUMBAI — Award-winning singer Arijit Singh announced his most ambitious world concert tour on Wednesday, a 50-show global run dubbed the 'Ek Baar Phir' tour that will take him to 18 countries across five continents between September and March 2026.</p>

<p>The tour will begin in Toronto on September 6th, followed by New York's Madison Square Garden — marking the first time an Indian playback singer has headlined the venue — before moving to London's O2 Arena, Wembley Stadium, and then Sydney, Melbourne, Dubai, Singapore, and Kuala Lumpur.</p>

<h2>A Musical Journey</h2>
<p>The 90-minute show, designed by Grammy-nominated stage designer Stufish Entertainment, will feature a 45-piece live orchestra performing arrangements of Arijit's signature songs across 25 years of Hindi cinema — from 'Tum Hi Ho' to his most recent compositions.</p>

<p>"Music has no borders. When I hear that people in Brazil or Japan know the words to my songs, it fills me with an indescribable emotion. This tour is my way of saying thank you to every person who has found a piece of their life in these melodies," Arijit said at the announcement.</p>`,
    category: categories[3],
    author: "Tanvi Shah",
    authorAvatar: "https://picsum.photos/seed/author15/100/100",
    authorBio: "Entertainment Reporter, The Bengal Eye",
    date: "2025-03-18",
    image: "https://picsum.photos/seed/concert/800/450",
    views: 91200,
    isFeatured: false,
    isBreaking: false,
    tags: ["Arijit Singh", "music", "world tour", "concert", "Bollywood"],
    readTime: 4,
  },
  {
    id: "16",
    slug: "india-classical-dance-unesco-award",
    title: "India Wins Best Cultural Delegation Award at UNESCO World Heritage Festival in Paris",
    excerpt:
      "The Indian contingent's 'Sangam of Rivers' performance, weaving Bharatanatyam, Kathak, and Manipuri dance traditions, received a standing ovation and top honours.",
    content: `<p>PARIS — India's cultural delegation received the Best Cultural Delegation Award at the UNESCO World Heritage Festival in Paris on Sunday, the country's highest ever honour at the prestigious biennial event attended by 68 nations.</p>

<p>The 32-member troupe, assembled by the Sangeet Natak Akademi and curated by choreographer Leela Samson, presented a 40-minute performance titled 'Sangam of Rivers' — a choreographic dialogue between Bharatanatyam from Tamil Nadu, Kathak from Uttar Pradesh, and Manipuri dance from the Northeast — unified by a live musical composition performed on the sitar, tabla, and Manipuri pung drum.</p>

<h2>International Recognition</h2>
<p>The UNESCO jury, in its citation, noted that India's entry "demonstrated how ancient classical traditions, when brought into living conversation with each other, create something transcendent that speaks to all of humanity." The jury praised India's ability to present diversity as a source of creative strength rather than fragmentation.</p>

<p>Culture Minister Gajendra Singh Shekhawat congratulated the performers, saying the award was recognition not just of India's artistic heritage but of its commitment to "nurturing the world's oldest unbroken cultural traditions in a modern democratic society."</p>`,
    category: categories[3],
    author: "Aditi Rajan",
    authorAvatar: "https://picsum.photos/seed/author16/100/100",
    authorBio: "Arts & Culture Correspondent, The Bengal Eye",
    date: "2025-03-16",
    image: "https://picsum.photos/seed/dance/800/450",
    views: 35600,
    isFeatured: false,
    isBreaking: false,
    tags: ["UNESCO", "culture", "award", "classical dance", "India"],
    readTime: 3,
  },
  {
    id: "17",
    slug: "panchayat-season-4-viewership-record",
    title: "Amazon Prime's 'Panchayat Season 4' Sets Streaming Record, 32 Million Watch in Opening Weekend",
    excerpt:
      "The rural India comedy-drama drew the largest opening weekend audience for any Indian OTT show, with a 94% viewer satisfaction rating and trending in 12 countries.",
    content: `<p>MUMBAI — Amazon Prime Video's 'Panchayat Season 4' drew an estimated 32 million viewers in its opening weekend, making it the most-watched Indian OTT premiere in history and trending at number one in India, the United Kingdom, Canada, Australia, and eight other countries with significant South Asian diaspora populations.</p>

<p>The show, which chronicles the adventures of a Phulera village secretary played by Jitendra Kumar, has become a cultural phenomenon for its authentic, warm portrayal of rural Indian life — a rarity in a streaming landscape dominated by urban narratives.</p>

<h2>The Panchayat Effect</h2>
<p>Series creator Chandan Kumar said Season 4 would explore the impact of government welfare schemes on a small village — a theme that resonated deeply with viewers from rural backgrounds who saw their own lives reflected on screen for the first time. "We want people in cities to understand the India that exists beyond the ring roads. And we want people in villages to see themselves as protagonists," he said.</p>

<p>The show has also attracted attention from international academics studying India's digital divide, with Harvard Kennedy School including it in a curriculum on grassroots democracy.</p>`,
    category: categories[3],
    author: "Meera Iyer",
    authorAvatar: "https://picsum.photos/seed/author17/100/100",
    authorBio: "Entertainment & Culture Editor, The Bengal Eye",
    date: "2025-03-14",
    image: "https://picsum.photos/seed/television/800/450",
    views: 62100,
    isFeatured: false,
    isBreaking: false,
    tags: ["Panchayat", "streaming", "Amazon Prime", "OTT", "rural India"],
    readTime: 4,
  },

  // ── LOCAL NEWS ──
  {
    id: "18",
    slug: "delhi-metro-phase-4-begins",
    title: "Delhi Metro Phase 4 Construction Officially Begins, Janakpuri to RK Ashram Corridor by 2028",
    excerpt:
      "Ground-breaking ceremonies at eight sites mark the start of the 65.1 km Phase 4 expansion that will serve an estimated 1.1 million daily commuters across six new corridors.",
    content: `<p>NEW DELHI — Construction of Delhi Metro Phase 4, a 65.1-kilometre expansion across six corridors connecting underserved parts of the capital, officially began on Monday with simultaneous ground-breaking ceremonies at eight construction sites, marking the most significant expansion of the Delhi Metro network since Phase 3 in 2014.</p>

<h2>What Phase 4 Offers</h2>
<p>The new network will feature 45 stations, all equipped with platform screen doors, real-time air quality monitoring, solar panels, and full accessibility infrastructure for persons with disabilities. When complete, it will extend metro coverage to colonies including Lajpat Nagar, Saket G-Block, Tughlakabad, Inderlok, and Punjabi Bagh West.</p>

<p>DMRC Managing Director Vikas Kumar said the expansion would reduce the average peak-hour commute time between South Delhi and the city centre by 35 minutes. "This is not just an infrastructure project. It is a social equity project — bringing reliable, affordable mobility to Delhi's residents who have long been left behind by the metro network," he said.</p>

<h2>Green Infrastructure</h2>
<p>All Phase 4 stations will be built to IGBC Green Building Gold standards, with rooftop solar installations expected to meet 70% of the network's daytime energy needs. The project will also feature India's first metro-integrated cycle-sharing hubs at 30 stations.</p>`,
    category: categories[4],
    author: "Rajeev Anand",
    authorAvatar: "https://picsum.photos/seed/author18/100/100",
    authorBio: "Urban Affairs Correspondent, The Bengal Eye",
    date: "2025-03-19",
    image: "https://picsum.photos/seed/metro/800/450",
    views: 71300,
    isFeatured: false,
    isBreaking: true,
    tags: ["Delhi Metro", "transport", "infrastructure", "Phase 4"],
    readTime: 5,
  },
  {
    id: "19",
    slug: "jnpt-cargo-record-2024",
    title: "JNPT Handles 7.2 Million TEU in 2024, Smashing All-Time Container Throughput Record",
    excerpt:
      "India's busiest port achieved a 22% increase in container throughput, cementing its position as South Asia's leading container port and reducing average turnaround time to 26 hours.",
    content: `<p>MUMBAI — The Jawaharlal Nehru Port Trust (JNPT) announced Wednesday that India's principal container seaport handled a record 7.2 million twenty-foot equivalent units (TEU) of cargo in 2024, a 22% increase from the previous year's 5.9 million TEU — the single largest year-on-year jump in the port's 35-year history.</p>

<p>The record comes on the back of significant infrastructure investments, including the commissioning of a new automated container terminal built by APM Terminals, which has doubled the port's handling capacity and reduced average vessel turnaround time from 44 hours to 26 hours.</p>

<h2>India's Trade Ambitions</h2>
<p>Union Minister Sarbananda Sonowal called the milestone "a testament to India's emergence as a global trade powerhouse" and announced that the government would fast-track approval for two additional berths at JNPT to further increase capacity to 10 million TEU by 2027.</p>

<p>The port's success is part of the broader Sagarmala Programme, which has invested ₹6 lakh crore in port modernisation, coastal roads, and inland waterways since 2016. India's overall merchandise exports in 2024 crossed $800 billion for the first time, aided by the improved port infrastructure.</p>`,
    category: categories[4],
    author: "Kiran Patil",
    authorAvatar: "https://picsum.photos/seed/author19/100/100",
    authorBio: "Trade & Logistics Correspondent, The Bengal Eye Mumbai Bureau",
    date: "2025-03-17",
    image: "https://picsum.photos/seed/port/800/450",
    views: 38200,
    isFeatured: false,
    isBreaking: false,
    tags: ["JNPT", "Mumbai port", "cargo", "trade", "exports"],
    readTime: 4,
  },
  {
    id: "20",
    slug: "assam-floods-relief-operations",
    title: "Assam Floods: NDRF Deploys 40 Teams, Over 9 Lakh People Displaced Across 12 Districts",
    excerpt:
      "Incessant monsoon rainfall and Brahmaputra overflow has caused the worst flooding in Assam in a decade, with relief operations in full swing across Kamrup, Morigaon, and Nagaon.",
    content: `<p>GUWAHATI — Flash floods triggered by 72 hours of extraordinary rainfall and overflow from the Brahmaputra and its tributaries have inundated large parts of Assam, displacing an estimated 9.3 lakh people across 12 districts and prompting the government to deploy 40 NDRF teams alongside 15,000 state disaster response personnel.</p>

<p>Kamrup Metropolitan, Morigaon, Nagaon, Barpeta, Darrang, and Cachar districts are the worst affected, with entire villages submerged under four to seven feet of water. The National Highways 37 and 27 have been cut in multiple places, severely hampering relief logistics.</p>

<h2>Relief Operations Underway</h2>
<p>Chief Minister Himanta Biswa Sarma, who undertook an aerial survey of the affected regions on Thursday, said the government had pre-positioned 1.8 lakh food packets, drinking water, and medical supplies at 340 relief camps across the state. The Indian Army and Air Force have been requisitioned for search and rescue in inaccessible areas.</p>

<p>The State Disaster Management Authority reports that at least 38 people have died, while over 2.1 lakh hectares of cropland — primarily paddy, jute, and vegetables — has been destroyed, threatening the livelihoods of hundreds of thousands of farming families.</p>`,
    category: categories[4],
    author: "Dipankar Baruah",
    authorAvatar: "https://picsum.photos/seed/author20/100/100",
    authorBio: "Disaster & Environment Reporter, The Bengal Eye Northeast Bureau",
    date: "2025-03-20",
    image: "https://picsum.photos/seed/flood/800/450",
    views: 103500,
    isFeatured: false,
    isBreaking: true,
    tags: ["Assam floods", "NDRF", "disaster", "relief", "Brahmaputra"],
    readTime: 5,
  },
  {
    id: "21",
    slug: "atal-setu-traffic-milestone",
    title: "Atal Setu Records 1 Crore Vehicle Crossings, Mumbai–Navi Mumbai Journey Now 20 Minutes",
    excerpt:
      "India's longest sea bridge has transformed commutes for over 1 lakh daily users, generating ₹320 crore in toll revenue and unlocking massive economic development in Navi Mumbai.",
    content: `<p>MUMBAI — The Atal Setu (Mumbai Trans Harbour Link), India's longest sea bridge at 21.8 kilometres, recorded its one crore (10 million) vehicle crossing on Thursday since its inauguration on January 12, 2024, generating ₹320 crore in toll revenue and transforming mobility between Mumbai and Navi Mumbai.</p>

<p>The bridge has reduced the peak-hour commute between Mumbai's South Bay district and Chirle in Navi Mumbai from over 90 minutes to just 20 minutes, fundamentally altering the city's geography of opportunity. Real estate analysts report that property prices in Panvel, Kharghar, and Ulwe have risen 28–40% since the bridge opened, as professionals consider relocating from congested Mumbai suburbs.</p>

<h2>Economic Ripple Effects</h2>
<p>MMRDA Commissioner SVR Srinivas said the bridge had already catalysed investment of over ₹45,000 crore in the Navi Mumbai region, including a new international airport, an information technology park, and expanded SEEPZ facilities. "Atal Setu is not just a bridge. It is a growth engine for the entire Mumbai Metropolitan Region," he said.</p>

<p>The Maharashtra government is now planning a second sea bridge — the Mumbai–Alibaug Multi-Modal Corridor — that would extend connectivity further south, connecting Mumbai to the Raigad coastal belt in under 35 minutes.</p>`,
    category: categories[4],
    author: "Suresh Kamat",
    authorAvatar: "https://picsum.photos/seed/author21/100/100",
    authorBio: "Infrastructure Correspondent, The Bengal Eye",
    date: "2025-03-16",
    image: "https://picsum.photos/seed/bridge/800/450",
    views: 85400,
    isFeatured: false,
    isBreaking: false,
    tags: ["Atal Setu", "Mumbai", "sea bridge", "infrastructure", "Navi Mumbai"],
    readTime: 4,
  },
  {
    id: "22",
    slug: "delhi-air-quality-improvement",
    title: "Delhi Air Quality Improves 28% in 2024 as Government's GRAP and RRTS Interventions Show Results",
    excerpt:
      "The capital recorded AQI below 200 on 201 days last year — up from 142 in 2023 — as the Regional Rapid Transit System, e-bus fleet expansion, and stubble burning controls show results.",
    content: `<p>NEW DELHI — Delhi's air quality improved by a statistically significant 28% in 2024 compared to the previous year, according to the Central Pollution Control Board's (CPCB) annual Air Quality Report released on Wednesday — the largest single-year improvement in the capital's recorded history.</p>

<p>The improvement is attributed to a convergence of factors: the successful extension of the Regional Rapid Transit System (RRTS) shifting 85,000 daily car commuters off roads, the deployment of 3,200 new electric DTC buses replacing the oldest diesel fleet, and the first year of satellite-monitored stubble burning penalties in Haryana and Punjab.</p>

<h2>Still Work to Do</h2>
<p>Despite the improvement, Delhi continues to rank among the world's most polluted capitals. The city recorded Severe AQI (above 400) on 18 days in 2024 — down from 34 days in 2023 — but air quality experts caution that the gains could be partially reversed if the La Niña weather pattern brings calmer winter winds in 2025.</p>

<p>Environment Minister Gopal Rai announced an expanded real-time AQI monitoring network, with 200 new sensors being installed across all 272 wards. A new AI-powered pollution forecasting system, developed with IIT Delhi, will provide 72-hour advance warnings to allow pre-emptive GRAP restrictions.</p>`,
    category: categories[4],
    author: "Dr. Kavitha Nair",
    authorAvatar: "https://picsum.photos/seed/author22/100/100",
    authorBio: "Environment Reporter, The Bengal Eye",
    date: "2025-03-14",
    image: "https://picsum.photos/seed/delhi/800/450",
    views: 47300,
    isFeatured: false,
    isBreaking: false,
    tags: ["air quality", "Delhi", "environment", "pollution", "GRAP"],
    readTime: 4,
  },
];

export const breakingNewsItems = [
  "BREAKING: India clinch Champions Trophy 2025 — Rohit Sharma lifts title in farewell ODI",
  "India Digital Economy Summit pledges $4.1 billion in tech investment — 47 nations participate",
  "Assam floods displace 9 lakh — NDRF deploys 40 teams for relief operations",
  "Delhi Metro Phase 4 construction officially begins — 65 km, 45 new stations by 2028",
  "'Kalki 2.0' crosses ₹1,000 crore box office milestone in 21 days — India's biggest film of 2025",
  "PM Modi unveils ₹25 lakh crore infrastructure masterplan — 50,000 km new highways",
  "Neeraj Chopra shatters national record with 90.18m throw at Diamond League Doha",
];

export const mockComments: Comment[] = [
  {
    id: "c1",
    newsId: "1",
    newsTitle: "India Digital Economy Summit Draws Global Investors",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    content:
      "This is incredible news for India! The tech sector has been growing rapidly and this investment will really accelerate our digital transformation. Proud of our country's progress under Digital India.",
    date: "2025-03-20",
    isApproved: true,
    avatar: "https://picsum.photos/seed/user1/50/50",
  },
  {
    id: "c2",
    newsId: "14",
    newsTitle: "Kalki 2.0 Crosses ₹1,000 Crore",
    name: "Sneha Reddy",
    email: "sneha@example.com",
    content:
      "Watched it in IMAX and it was absolutely spectacular! Nag Ashwin has done something truly special. The way he blended mythology with science fiction is unlike anything Indian cinema has seen before.",
    date: "2025-03-20",
    isApproved: true,
    avatar: "https://picsum.photos/seed/user2/50/50",
  },
  {
    id: "c3",
    newsId: "20",
    newsTitle: "Assam Floods Relief Operations",
    name: "Bijit Deka",
    email: "bijit@example.com",
    content:
      "My family is in Morigaon and the situation is very serious. The NDRF teams have been working tirelessly. Please donate to the CM Relief Fund to help affected families rebuild their lives.",
    date: "2025-03-20",
    isApproved: true,
    avatar: "https://picsum.photos/seed/user4/50/50",
  },
  {
    id: "c4",
    newsId: "10",
    newsTitle: "NeuralIndia Raises $12M Series A",
    name: "Arjun Mehta",
    email: "arjun@example.com",
    content:
      "As a software engineer at an AI startup myself, this is incredibly exciting. BharatGPT's multilingual capabilities are groundbreaking. The lack of quality Indian language AI tools has been a real problem. Well deserved funding!",
    date: "2025-03-19",
    isApproved: false,
    avatar: "https://picsum.photos/seed/user5/50/50",
  },
  {
    id: "c5",
    newsId: "18",
    newsTitle: "Delhi Metro Phase 4 Construction Begins",
    name: "Preethi Kapoor",
    email: "preethi@example.com",
    content:
      "Finally! South Delhi residents have been waiting for this for years. This metro expansion will be life-changing for millions who spend hours stuck in traffic on the Ring Road every single day.",
    date: "2025-03-19",
    isApproved: true,
    avatar: "https://picsum.photos/seed/user6/50/50",
  },
  {
    id: "c6",
    newsId: "5",
    newsTitle: "Union Budget 2025-26 Highlights",
    name: "Vikram Singh",
    email: "vikram@example.com",
    content:
      "Zero tax up to ₹12 lakh is genuinely game-changing for the middle class. I hope the implementation is smooth. The education and health allocations are also much needed. Let's see if the money actually reaches the ground.",
    date: "2025-03-16",
    isApproved: false,
    avatar: "https://picsum.photos/seed/user3/50/50",
  },
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): NewsArticle[] {
  return newsArticles.filter((a) => a.category.slug === categorySlug);
}

export function getFeaturedArticles(): NewsArticle[] {
  return newsArticles.filter((a) => a.isFeatured);
}

export function getLatestArticles(count: number = 9): NewsArticle[] {
  return [...newsArticles].slice(0, count);
}

export function getTrendingArticles(count: number = 5): NewsArticle[] {
  return [...newsArticles].sort((a, b) => b.views - a.views).slice(0, count);
}

export function getBreakingArticles(): NewsArticle[] {
  return newsArticles.filter((a) => a.isBreaking);
}

export function getRelatedArticles(article: NewsArticle, count: number = 5): NewsArticle[] {
  const sameCategory = newsArticles.filter((a) => a.category.slug === article.category.slug && a.id !== article.id);
  if (sameCategory.length >= count) return sameCategory.slice(0, count);
  const others = newsArticles.filter((a) => a.category.slug !== article.category.slug && a.id !== article.id);
  return [...sameCategory, ...others].slice(0, count);
}

export function searchArticles(query: string): NewsArticle[] {
  const q = query.toLowerCase();
  return newsArticles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q)) ||
      a.category.name.toLowerCase().includes(q),
  );
}
