// ---- Upcoming events (chronological, soonest first) ----
const EVENTS_DATA = [
    { date: "Apr 2027", text: 'I will be at ICLR 2027 in San Francisco presenting <a href="https://arxiv.org/abs/2611.03424">IdeaTaste</a>. Feel free to say hi!' },
];

// ---- Past events (reverse-chronological, most recent first) ----
// type:     "talk" | "poster" | "attended"
// title:    (optional) talk / poster title
// venue:    event name, e.g. "ACL 2025"
// location: (optional) city / country
// links:    (optional) [{ label: "Slides", url: "..." }, { label: "Video", url: "..." }]
//
// NOTE: the entries below are EXAMPLES — please verify and edit with your real events.
const PAST_EVENTS_DATA = [
    {
        date: "Oct 2026",
        type: "attended",
        venue: "Advancing the Science of AI Agent Evaluation Workshop",
        location: "New York, USA",
        note: "A High Line stroll, Little Island by the river, and a sesame sundae worth the trip.",
        links: [
            { label: "CMU AIMSEC", url: "https://www.cmu.edu/aimsec/news-and-events/advancing-the-science-of-ai-agent-evaluation.html" },
            { label: "Microsoft Research", url: "https://www.microsoft.com/en-us/research/event/advancing-the-science-of-ai-agent-evaluation/" },
        ],
    },
    {
        date: "Oct 2026",
        type: "attended",
        venue: "COLM 2026",
        location: "San Francisco, USA",
        note: "Fleet Week jets roaring past the Golden Gate, cable cars up steep hills, and a steaming bowl of cioppino.",
        links: [
            { label: "SkillLearnBench", url: "https://openreview.net/forum?id=ulrZEJrNXA" },
        ],
    },
    {
        date: "Jul 2026",
        type: "attended",
        venue: "ACL 2026",
        location: "San Diego, USA",
        note: "Sea breeze, blue skies, and tacos worth coming back for.",
        links: [
            { label: "NCoTS", url: "https://aclanthology.org/2026.findings-acl.1149/" },
        ],
    },
    {
        date: "Aug 2024",
        type: "attended",
        venue: "ACL 2024",
        location: "Bangkok, Thailand",
        note: "My lucky city, with warm nights, bright streets, and good things always happening here.",
        links: [
            { label: "MoExtend", url: "https://aclanthology.org/2024.acl-srw.53/" },
        ],
    },
    {
        date: "Jul 2024",
        type: "attended",
        venue: "ICML 2024",
        location: "Vienna, Austria",
        note: "Grand old streets, great beer, and a train ticket to Budapest and beyond.",
        links: [
            { label: "AttNS", url: "https://proceedings.mlr.press/v235/huang24m.html" },
        ],
    },
    {
        date: "Jun 2024",
        type: "attended",
        venue: "CVPR 2024",
        location: "Seattle, USA",
        note: "Deep-green parks, the original Starbucks, and the delightfully weird Gum Wall.",
        links: [
            { label: "CLoT", url: "https://openaccess.thecvf.com/content/CVPR2024/html/Zhong_Lets_Think_Outside_the_Box_Exploring_Leap-of-Thought_in_Large_Language_CVPR_2024_paper.html" },
        ],
    },
    {
        date: "May 2024",
        type: "attended",
        venue: "WWW 2024",
        location: "Singapore",
        note: "Clean, calm, and lush, with mangosteen and durian for a midnight feast.",
        links: [
            { label: "Mirror Gradient", url: "https://dl.acm.org/doi/10.1145/3589334.3645553" },
        ],
    },
];
