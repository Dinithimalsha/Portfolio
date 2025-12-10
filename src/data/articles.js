// src/data/articles.js

export const articles = [
    {
        id: "mechanical-sympathy-f1",
        title: "The Art of Mechanical Sympathy in F1 Simulation",
        subtitle: "Why understanding your hardware makes you a better engineer",
        date: "2025-05-12",
        readTime: "8 min read",
        tags: ["AI", "F1", "Simulation", "Performance"],
        excerpt: "In Formula 1, 'mechanical sympathy' refers to a driver's intuitive understanding of their car's limits. As engineers building digital twins of these machines, we need the same philosophy for our code.",
        link: "https://medium.com/@dinith-imalsha/mechanical-sympathy-f1-simulation",
        featured: true,
        published: true
    },
    {
        id: "bio-adaptive-hci",
        title: "Bio-Adaptive HCI: The Next Frontier",
        subtitle: "Building interfaces that respond to human stress",
        date: "2025-03-08",
        readTime: "12 min read",
        tags: ["HCI", "AI", "UX", "Bio-Tech"],
        excerpt: "Cortex-Link was born from a simple question: What if your UI could detect when you're overwhelmed and automatically simplify itself?",
        link: "https://medium.com/@dinith-imalsha/bio-adaptive-interfaces",
        featured: false,
        published: true
    },
    {
        id: "reinforcement-learning-racing",
        title: "Training an AI to Race: PPO in Action",
        subtitle: "Deep RL for autonomous F1 agents",
        date: "2024-11-22",
        readTime: "15 min read",
        tags: ["AI", "Machine Learning", "F1", "Python"],
        excerpt: "Building Neuro Apex Copilot taught me that teaching an AI to race is eerily similar to how human drivers learn: through thousands of crashes.",
        link: "https://medium.com/@dinith-imalsha/ai-racing-ppo",
        featured: false,
        published: true
    }
];

// Helper to get featured articles
export const getFeaturedArticles = () => articles.filter(article => article.featured);

// Helper to get latest articles
export const getLatestArticles = (count = 3) =>
    articles
        .filter(article => article.published)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, count);
