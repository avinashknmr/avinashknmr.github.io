export interface Project {
    name: string;
    tagline: string;
    description: string;
    url: string;
    image: string;
    tags: string[];
}

// Live projects deployed on Vercel. Screenshots live in public/projects/.
export const projects: Project[] = [
    {
        name: "TripSync",
        tagline: "Road trips are better in sync",
        description:
            "Friends in different cars, one live map. See where everyone is, how far away they are, and send quick updates without typing — right from the phone browser.",
        url: "https://tripsynk.vercel.app",
        image: "/projects/tripsync.jpg",
        tags: ["Travel", "Real-time", "Maps"],
    },
    {
        name: "Game Night",
        tagline: "Shared tables for game night",
        description:
            "MODIPOLY wallet, SKEEPER universal scorekeeper and a group poker table — live wallets, scorecards and betting, ready to share with your group.",
        url: "https://modipoly.vercel.app",
        image: "/projects/modipoly.jpg",
        tags: ["Games", "Multiplayer"],
    },
    {
        name: "WorthOS",
        tagline: "Your money, in perspective",
        description:
            "A calm, private space to see your whole financial picture in one place.",
        url: "https://worthos.okaysolve.com",
        image: "/projects/worthos.jpg",
        tags: ["Personal Finance", "Privacy"],
    },
    {
        name: "Happy Hive Learning",
        tagline: "Playful learning for kids",
        description:
            "A gamified learning portal for children covering Mathematics, Science, Hindi, Kannada and more.",
        url: "https://happy-hive-learning.vercel.app",
        image: "/projects/happy-hive-learning.jpg",
        tags: ["EdTech", "Gamification"],
    },
    {
        name: "helloQ",
        tagline: "Smart queues",
        description:
            "Scan, join and relax. Virtual queue management for restaurants, clinics, banks and more.",
        url: "https://hello-q.vercel.app",
        image: "/projects/hello-q.jpg",
        tags: ["SaaS", "QR", "Operations"],
    },
    {
        name: "kynxt",
        tagline: "Next-gen intelligence with data and AI",
        description:
            "A data science and AI consultancy — data engineering, machine learning, generative & agentic AI, and advisory, end to end.",
        url: "https://www.kynxt.com",
        image: "/projects/kynxt.jpg",
        tags: ["AI", "Data Science", "Consulting"],
    },
    {
        name: "Passly",
        tagline: "Events made easy",
        description:
            "Create events, then issue, scan and track passes for each one, with OTP sign-in for attendees and organizers.",
        url: "https://passly.okaysolve.com",
        image: "/projects/passly.jpg",
        tags: ["Events", "Ticketing"],
    },
    {
        name: "PWF Utsav",
        tagline: "Community festival hub",
        description:
            "Website for the Pashmina Waterfront Utsav Committee — celebrating Ganesh Chaturthi, Sankranthi and Ugadi with the community.",
        url: "https://www.pwfutsav.in",
        image: "/projects/pwfutsav.jpg",
        tags: ["Community", "Website"],
    },
    {
        name: "KIDDIE U",
        tagline: "Preschool & day care",
        description:
            "Website for a preschool and day care — nurturing curious minds and igniting joyful learning.",
        url: "https://kiddieu.vercel.app",
        image: "/projects/kiddieu.jpg",
        tags: ["Education", "Website"],
    },
];
