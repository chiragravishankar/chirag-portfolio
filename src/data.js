import headshot from "./assets/headshot.jpg";
import avatar from "./assets/avatar.jpg";
import romeLogo from "./assets/rome.png";
import polygonLogo from "./assets/polygon.png";
import shardeumLogo from "./assets/shardeum.png";

export const images = { headshot, avatar, romeLogo, polygonLogo, shardeumLogo };

export const PROFILE = {
  name: "Chirag Ravishankar",
  firstName: "Chirag",
  location: "New York, NY",
  roles: ["Go-to-market & growth", "Co-founder, Buransh"],
  headline: "I market and build frontier technology.",
  subheadline:
    "Five years in blockchain and payments. First marketer at Rome Protocol. Startup support at Polygon. 600K+ community at Shardeum. Now building Buransh and studying Management of Technology at NYU Tandon.",
  bio: [
    "I work at the point where deep technology meets go-to-market. Over the last five years I have marketed blockchain and payments infrastructure. I was the first marketing hire at Rome Protocol, where I grew the audience 7x and launched a collectibles campaign with 3.5M+ views.",
    "At Polygon I redesigned the startup support program and advised 60+ founders, six of whom went on to raise $1M+. At Shardeum I grew a community from zero to 600K+ across 15+ countries, starting by backpacking through India to teach blockchain at 50 colleges.",
    "I am now at NYU Tandon studying Management of Technology and co-founding Buransh, which builds booking infrastructure so AI agents can book hotel stays. Good deep-tech marketing needs a real understanding of the tech, so I keep building.",
  ],
  education: [
    {
      when: "2026 – 2028",
      what: "M.S. Management of Technology",
      where: "NYU Tandon School of Engineering · expected May 2028",
    },
    {
      when: "2020 – 2024",
      what: "B.E. Information Science",
      where: "Visvesvaraya Technological University, MIT Mysore",
    },
  ],
  collegeHighlights: [
    "Started E-Cell Mysore, an open entrepreneurship initiative for the whole city, with weekly events and talks",
    "Competed in business plan competitions at IIM Bangalore, IIT Madras, and IIT Bombay",
    "Rode the Jagriti Yatra in 2022",
  ],
  languages: "English · Hindi · Kannada",
  email: "cr4140@nyu.edu",
  socials: {
    linkedin: "https://linkedin.com/in/chiragravishankar",
    x: "https://x.com/chiragravii",
    xHandle: "@chiragravii",
    telegram: "https://t.me/chirag_ravishankar",
    instagram: "https://www.instagram.com/chirag_ravishankar",
    buransh: "https://useburansh.com",
  },
  lookingFor: {
    title: "Open to Summer 2027 internships",
    text: "In product marketing, growth, product, partnerships, and strategy at startups working on frontier tech.",
    fits: ["Web3 & AI infrastructure", "Developer tools", "Fintech & payments", "Travel technology"],
    goodAt:
      "Launching products from zero, building communities, running founder and builder programs, and turning data into decisions.",
  },
};

export const FOCUS = ["Go-to-market", "Community building", "Founder programs", "AI agents & Web3"];

/* Every figure here was confirmed by Chirag. */
export const STATS = [
  { value: "600K+", label: "Community members built at Shardeum, across 15+ countries" },
  { value: "7x", label: "Combined audience growth at Rome Protocol" },
  { value: "3.5M+", label: "Views on the Imperia launch campaign" },
  { value: "$1.5M+", label: "Market cap of the Imperia collection, on under $25K spend" },
  { value: "60+", label: "Early-stage founders advised at Polygon" },
  { value: "6", label: "Of those founders raised $1M+ each" },
  { value: "400+", label: "Events, meetups, and campus activations" },
  { value: "8,000+", label: "Students taught about blockchain on the Proof of Community tour" },
  { value: "2,000+", label: "Smart contracts deployed by builders from that tour" },
  { value: "25+", label: "Hackathons and global developer conferences" },
];

export const EXPERIENCE = [
  {
    id: "rome",
    company: "Rome Protocol",
    url: "https://www.rome.builders/",
    logo: romeLogo,
    accent: "#7a1d7d",
    role: "Head of Marketing",
    period: "Mar 2025 – Feb 2026",
    about: "Interoperability and settlement layer, $9M seed.",
    headline: "First dedicated marketer. Built the function from zero, grew the audience 7x, and launched Imperia to 3.5M+ views.",
    highlights: [
      "First dedicated marketer. Built the function from zero to a five-person team, wrote the GTM plan, and kept a marketing playbook in Notion",
      "For the first few months also covered business development and ecosystem, finding the right partner projects",
      "Grew combined audience 7x organically: X 10K to 80K, Discord 15K to 100K, plus Telegram, YouTube, and a newsletter to a 100K+ database",
      "Launched Imperia: Rome Citizens, a 10,000-supply genesis NFT collection on Solana. Planned it end to end, spoke to about 300 communities, and spent under $25K to reach 3.5M+ views and a $1.5M+ market cap",
      "Co-marketing campaigns with Solana, Polygon, AltLayer, 0G, Union, and many other startups: podcasts, joint posts, newsletters, events",
      "Wrote the scripts and ideas for a YouTube series of 6 to 7 videos with 400K+ combined views, and found and managed the editors",
      "Ran an India event tour (Bangalore, Delhi, Pune, Mumbai, Hyderabad), sponsored ETHGlobal hackathons, and ran Rome's own online hackathon with 150 to 200 project submissions",
      "Ran user sessions where small groups tested the testnet with the team, plus campaigns that brought early users in",
      "Rebranded the company, revamped the website, wrote brand guidelines, and ran SEO and AEO",
      "Hired a community manager, a Discord moderation and security lead, a website designer, and video editors. Ran weekly community standups on Discord",
      "Ran paid ad campaigns across Google and social platforms",
    ],
    metrics: [
      { label: "Audience growth", value: "7x" },
      { label: "Imperia views", value: "3.5M+" },
      { label: "Team built", value: "5" },
    ],
  },
  {
    id: "polygon",
    company: "Polygon & Dabl Club",
    url: "https://www.dabl.club/",
    logo: polygonLogo,
    accent: "#7b3fe4",
    role: "Program Manager, Startup Support",
    period: "Aug 2024 – Feb 2025",
    about: "Hired onto the grants and DevRel teams to rebuild Polygon's startup support program.",
    headline: "Rebuilt Polygon's startup support program and advised 60+ founders. Six raised $1M+ each.",
    highlights: [
      "Revamped Polygon Village into the Polygon Startup Support Program",
      "Designed a tiered founder program that gave builders credits, VCs, and mentors, the way modern accelerators work",
      "Advised 60+ early-stage founders on marketing, GTM plans, and business development, and made introductions to VCs. Six raised $1M+ each, including Epoch Protocol and Blink AI",
      "Worked with the grants team on who received grants and on due diligence. Each batch accepted close to 60 projects, with grants of up to $100K",
      "Managed developer relations at 25+ hackathons and global conferences, and judged ETHBangkok, ETHSafari (Kenya), ETH Singapore, and ETHIndia",
      "Managed Polygon's global chapters: sourced builders, set budgets, and worked with the community manager running the groups",
      "Ran Hadron Founders Club events, founder-only gatherings in Singapore, San Francisco, Bangalore, and Bangkok",
    ],
    metrics: [
      { label: "Founders advised", value: "60+" },
      { label: "Raised $1M+", value: "6" },
      { label: "Hackathons", value: "25+" },
    ],
  },
  {
    id: "shardeum",
    company: "Shardeum",
    url: "https://shardeum.org/",
    logo: shardeumLogo,
    accent: "#0088cc",
    role: "Community Associate (contributor from 2022)",
    period: "Jan 2023 – Aug 2024",
    about: "EVM layer 1 with dynamic state sharding. Raised an $18.2M seed in October 2022.",
    headline: "Grew the community from zero to 600K+ across 15+ countries, starting with a 50-college tour of India.",
    highlights: [
      "Started as a volunteer contributor in 2022, then joined as community manager",
      "Grew the community from zero to 600K+ members across 15+ countries through organic content and campaigns",
      "Ran 400+ events. Most were $0 workshops, community meetups cost $200 to $300, and a few were large conferences",
      "Proof of Community Backpacking India: three months without going home, from IIT Goa through about 25 states and 50 colleges, a new campus every day. Reached 8,000+ students and led to 2,000+ smart contracts on Shardeum",
      "Ran India's biggest Proof of Community meetup, with 1,000+ attendees, and owned the whole production. Ran a Shardeum event during Token2049 Dubai in 2024",
      "Sponsored blockchain clubs for a semester at SRM, IIT Chennai, Singapore Management University, and colleges in Malaysia and the US",
      "Built partnerships across APAC: Vietnam, Indonesia, Korea, Japan",
      "Analyzed millions of transaction data points with SQL and Python, and built Tableau dashboards that fed rewards and incentive design",
    ],
    metrics: [
      { label: "Community", value: "600K+" },
      { label: "Events", value: "400+" },
      { label: "Students taught", value: "8,000+" },
    ],
  },
];

export const EARLIER_ROLES = [
  { role: "Conference Speaker & Hackathon Judge", when: "2023 – now", note: "5+ keynotes and judging panels: ETHBangkok, EthVietnam, ETHSafari, ETHIndia" },
  { role: "Startup Growth Advisor", when: "2025 – 2026", note: "Advised venture-backed startups including Epoch Protocol" },
  { role: "Event Builder", when: "2023 – 2024", note: "EthMumbai, and Founder House at ETHIndia" },
  { role: "Partner, Modern Nomads", when: "2023", note: "Week-long trips that brought people in tech together" },
  { role: "Founder, E-Cell Mysore", when: "2022 – 2023", note: "Open entrepreneurship initiative with weekly events and talks" },
];

export const BURANSH = {
  name: "Buransh",
  url: "https://useburansh.com",
  role: "Co-founder · product and go-to-market",
  since: "Oct 2026 – now",
  pitch: "AI booking infrastructure for hotels.",
  description:
    "One booking endpoint per hotel or chain, over MCP and a REST API built on the official UCP Lodging spec, that any AI agent can use to search, book, and manage stays. Every booking lands in the hotel's own system.",
  points: [
    "Interviewed 50+ travelers who book with AI agents",
    "Design partners: AgentCard and Baselayer",
    "Building with co-founder Ankush Dutta",
    "Completed the NYU Startup Bootcamp",
  ],
};

export const PROJECTS = [
  {
    name: "ScraperKast",
    kind: "Hackathon · Solana Frontier, 0G APAC",
    text: "Middleware that charges AI scrapers per page request in USDC on Solana and routes the revenue to publishers.",
  },
  {
    name: "Violet Memory",
    kind: "Hackathon · Cognee × ClawMax",
    text: "A memory companion agent for NYU students on Telegram.",
  },
  {
    name: "Leslie eLab credits program",
    kind: "NYU",
    text: "Designed a startup credits and perks program, with a tracker, for NYU founders.",
  },
  {
    name: "AgentShelf",
    kind: "Paused",
    text: "Generative engine optimization: showing consumer brands how AI assistants recommend their products.",
  },
  {
    name: "Research",
    kind: "Papers & theses",
    text: "Co-authored a technical paper on a zero-knowledge prior authorization router (ZK-PAR), and wrote an investment thesis on decentralized genomic data marketplaces.",
  },
  {
    name: "Case competitions",
    kind: "Hackathons & cases",
    text: "Northline Supply (Base44), Keolis Mobility Innovations (Agorize), and Chewy operations strategy (NYU).",
  },
];

/* Pins for the events globe. type: organized | speaking | sponsored | travel | home */
export const PLACES = [
  { name: "New York", lat: 40.71, lon: -74.01, type: "home", what: "Home now. NYU Tandon and Buransh", year: "2026" },
  { name: "Jagriti Yatra (India)", lat: 23.25, lon: 79.0, type: "organized", what: "First Web3 meetup, on a moving train", year: "2022" },
  { name: "Bangalore", lat: 12.97, lon: 77.59, type: "organized", what: "Meetups, the Rome India tour, Hadron Founders Club, and Founder House at ETHIndia", year: "2022 – 2025" },
  { name: "Mysore", lat: 12.3, lon: 76.64, type: "organized", what: "College workshops, E-Cell weekly events, and the Act for Mysore hackathon", year: "2022 – 2023" },
  { name: "Mangalore", lat: 12.91, lon: 74.86, type: "organized", what: "First campus trip: 8 colleges, blockchain zero-to-one workshops", year: "2022 – 2023" },
  { name: "Goa", lat: 15.49, lon: 73.83, type: "organized", what: "IIT Goa, the first stop of the 50-college Proof of Community tour", year: "2023" },
  { name: "Kanyakumari", lat: 8.08, lon: 77.55, type: "organized", what: "Proof of Community tour, southern tip", year: "2023" },
  { name: "Jammu", lat: 32.73, lon: 74.86, type: "organized", what: "Proof of Community tour, northern stop", year: "2023" },
  { name: "Kharagpur", lat: 22.35, lon: 87.23, type: "organized", what: "Proof of Community tour", year: "2023" },
  { name: "Kanpur", lat: 26.45, lon: 80.33, type: "organized", what: "Proof of Community tour", year: "2023" },
  { name: "Mumbai", lat: 19.08, lon: 72.88, type: "organized", what: "EthMumbai, and the Rome India tour", year: "2023 – 2025" },
  { name: "Delhi", lat: 28.61, lon: 77.21, type: "organized", what: "Rome Protocol India tour", year: "2025" },
  { name: "Pune", lat: 18.52, lon: 73.86, type: "organized", what: "Rome Protocol India tour", year: "2025" },
  { name: "Hyderabad", lat: 17.39, lon: 78.49, type: "organized", what: "Rome Protocol India tour", year: "2025" },
  { name: "Dubai", lat: 25.2, lon: 55.27, type: "organized", what: "Shardeum event during Token2049", year: "2024" },
  { name: "Singapore", lat: 1.35, lon: 103.82, type: "speaking", what: "Judged ETH Singapore. Hadron Founders Club. Sponsored the SMU blockchain club", year: "" },
  { name: "San Francisco", lat: 37.77, lon: -122.42, type: "organized", what: "Hadron Founders Club founder events", year: "2024 – 2025" },
  { name: "Bangkok", lat: 13.76, lon: 100.5, type: "speaking", what: "Judged ETHBangkok. Hadron Founders Club", year: "" },
  { name: "Vietnam", lat: 10.82, lon: 106.63, type: "speaking", what: "Spoke at EthVietnam", year: "" },
  { name: "Kenya", lat: -1.29, lon: 36.82, type: "speaking", what: "Judged ETHSafari", year: "" },
  { name: "Chennai", lat: 13.08, lon: 80.27, type: "sponsored", what: "Sponsored blockchain clubs at SRM and IIT Chennai for a semester", year: "2023 – 2024" },
  { name: "Malaysia", lat: 3.14, lon: 101.69, type: "sponsored", what: "Sponsored a college blockchain club for a semester", year: "2023 – 2024" },
  { name: "Bir", lat: 32.05, lon: 76.72, type: "travel", what: "Modern Nomads trip, and paragliding country", year: "2023" },
];

export const PLACE_TYPES = {
  organized: "Organized",
  speaking: "Speaking & judging",
  sponsored: "Sponsored",
  travel: "Modern Nomads",
  home: "Home",
};

export const SKILLS = {
  "Marketing & growth": [
    "Go-to-market strategy", "Product launches", "Positioning & messaging", "Brand strategy",
    "Paid acquisition", "A/B testing", "Funnel analysis", "SEO & AEO", "Email & lifecycle",
    "Community building", "Event programming", "PR & communications", "Co-marketing", "Developer relations",
  ],
  Data: ["SQL", "Python", "Tableau", "Google Analytics 4", "Dashboarding", "Incentive design"],
  Tools: ["Figma", "Canva", "Zapier", "n8n", "HubSpot", "Notion", "Miro", "Claude Code", "Mailchimp", "Klaviyo"],
  Domains: ["Web3", "Solana", "Polygon", "NFTs & collectibles", "Payments", "AI agents", "Agentic commerce (UCP, MCP, AP2, A2A)"],
};

export const MARQUEE = [
  "Go-to-market", "Community building", "Product launches", "Founder programs", "Developer relations",
  "Brand strategy", "Agentic commerce", "Event programming", "Incentive design", "Co-marketing",
];

export const BEYOND = [
  {
    emoji: "🪂",
    title: "Paragliding pilot",
    tag: "P3 licensed",
    description: "There's nothing quite like launching off a mountain and flying solo above the clouds.",
  },
  {
    emoji: "🏄",
    title: "Surfer",
    tag: "Ocean life",
    description: "Catching waves wherever the coast allows. Surfing teaches patience, timing, and how to read what's coming.",
  },
  {
    emoji: "🎒",
    title: "Digital nomad",
    tag: "20+ countries",
    description: "Four years living and working on the road, with a soft spot for budget routes through Southeast Asia and Europe.",
  },
  {
    emoji: "🏕️",
    title: "Modern Nomads",
    tag: "Partner",
    description: "Week-long, open-schedule trips that brought people in tech together in Bir, Goa, and beyond. Everything covered; the group picked its own routine.",
  },
  {
    emoji: "🏑",
    title: "Hockey",
    tag: "State level",
    description: "Played state-level hockey at Sri Ramakrishna Vidyalaya, Mysore.",
  },
  {
    emoji: "🎬",
    title: "Favourite movie",
    tag: "Walter Mitty",
    description: "The Secret Life of Walter Mitty.",
  },
];
