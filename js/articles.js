/**
 * ARTICLES DATABASE
 * =================
 * To publish a new article:
 * 1. Add a new object to this array
 * 2. Create an HTML file in /articles/ folder (optional - for full article view)
 * 3. Upload to your hosting
 * 
 * Article Properties:
 * - id: Unique identifier (use incrementing numbers)
 * - title: Article title
 * - excerpt: Short summary (1-2 sentences)
 * - category: One of: Leadership, Risk, Cybersecurity, Governance, Technology
 * - date: Publication date (e.g., "Jan 24, 2026")
 * - readTime: Estimated read time (e.g., "5 min read")
 * - views: View count (update manually or set to 0)
 * - likes: Like count (update manually or set to 0)
 * - slug: URL-friendly name for the article file (e.g., "building-resilient-soc")
 */

const ARTICLES = [
    {
        id: 1,
        title: "Building a Resilient Security Operations Center",
        excerpt: "Modern SOCs need to balance automation with human expertise. This article explores strategies for building teams that can adapt to evolving threats while maintaining operational efficiency.",
        category: "Cybersecurity",
        date: "Jan 24, 2026",
        readTime: "5 min read",
        views: 892,
        likes: 12,
        slug: "building-resilient-soc"
    },
    {
        id: 2,
        title: "Risk Quantification: Moving Beyond Heat Maps",
        excerpt: "Traditional risk heat maps fail to communicate business impact effectively. Learn how quantitative risk analysis transforms security conversations with leadership and drives better investment decisions.",
        category: "Risk",
        date: "Jan 20, 2026",
        readTime: "4 min read",
        views: 1245,
        likes: 18,
        slug: "risk-quantification-beyond-heat-maps"
    },
    {
        id: 3,
        title: "CISO Leadership: Technical Depth vs. Business Breadth",
        excerpt: "The evolving role of the CISO demands both technical credibility and executive presence. How do successful security leaders balance these demands in today's threat landscape?",
        category: "Leadership",
        date: "Jan 15, 2026",
        readTime: "6 min read",
        views: 2103,
        likes: 24,
        slug: "ciso-leadership-technical-business"
    },
    {
        id: 4,
        title: "Zero Trust Architecture: Beyond the Buzzword",
        excerpt: "Zero Trust has become an overused term in vendor marketing. This practical guide cuts through the noise to focus on implementable principles that actually improve your security posture.",
        category: "Technology",
        date: "Jan 10, 2026",
        readTime: "7 min read",
        views: 1876,
        likes: 21,
        slug: "zero-trust-beyond-buzzword"
    },
    {
        id: 5,
        title: "Compliance as a Foundation, Not a Ceiling",
        excerpt: "Regulatory compliance provides a baseline, but truly mature security programs go far beyond checkbox exercises. Here's how to build on that foundation for real security improvement.",
        category: "Governance",
        date: "Jan 5, 2026",
        readTime: "4 min read",
        views: 956,
        likes: 9,
        slug: "compliance-foundation-not-ceiling"
    },
    {
        id: 6,
        title: "Incident Response: Lessons from Real Breaches",
        excerpt: "Analyzing incident response from actual security events reveals patterns in what works and what fails under pressure. Learn from others' experiences to strengthen your own IR capabilities.",
        category: "Cybersecurity",
        date: "Dec 28, 2025",
        readTime: "8 min read",
        views: 3201,
        likes: 42,
        slug: "incident-response-lessons-breaches"
    }
];

// ============================================
// HOW TO ADD A NEW ARTICLE
// ============================================
// 
// 1. Copy this template and add it to the top of the ARTICLES array:
//
// {
//     id: 7,  // Increment from last ID
//     title: "Your Article Title Here",
//     excerpt: "A brief 1-2 sentence summary of your article...",
//     category: "Cybersecurity",  // Choose: Leadership, Risk, Cybersecurity, Governance, Technology
//     date: "Feb 1, 2026",
//     readTime: "5 min read",
//     views: 0,
//     likes: 0,
//     slug: "your-article-url-slug"
// },
//
// 2. (Optional) Create articles/your-article-url-slug.html for full article content
// 3. Upload the updated files to your hosting
