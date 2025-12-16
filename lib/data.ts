export const portfolioData = {
  personalInfo: {
    name: "Moh Nadeem Ahasan",
    title: "Backend Developer | Node.js & AWS Specialist",
    tagline:
      "Architecting scalable AI-driven automation and logistics systems.",
    resumeUrl: "/resume.pdf",
    contact: {
      email: "nadeemrana7830@gmail.com",
      github: "https://github.com/your-username",
      linkedin: "https://linkedin.com/in/your-profile",
      twitter: "https://twitter.com/your-handle",
    },
  },
  skills: [
    {
      category: "Core Backend",
      items: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "WebSockets",
        "System Design",
      ],
    },
    {
      category: "Database & Caching",
      items: [
        "MongoDB (Atlas & EC2)",
        "MySQL",
        "Redis",
        "Aggregation Pipelines",
      ],
    },
    {
      category: "DevOps & Cloud",
      items: [
        "AWS EC2",
        "AWS S3",
        "AWS Textract",
        "Docker",
        "GitHub Actions (CI/CD)",
      ],
    },
    {
      category: "Automation & AI",
      items: ["Puppeteer", "OpenAI API", "2Captcha API", "Web Scraping"],
    },
  ],
  projects: [
    {
      title: "Tender Search & Automation AI",
      shortDescription:
        "AI-powered system to discover, scrape, and process government tenders automatically.",
      problemSolved:
        "Manual searching and parsing of tender documents across various portals was time-consuming, with high risks of missing critical eligibility criteria.",
      mySolution:
        "Built a scraper using Puppeteer & 2Captcha to bypass security. Integrated AWS Textract for OCR on PDFs and OpenAI API to extract structured data.",
      impact:
        "Automated the entire discovery process and enabled AI-driven filtering of tenders based on eligibility.",
      techStack: [
        "Node.js",
        "Puppeteer",
        "AWS Textract",
        "OpenAI API",
        "MongoDB",
      ],
      links: {
        github: "https://github.com/your-username/tender-automation",
        demo: null,
      },
    },
    {
      title: "Logistics & Delivery Backend (Aptk)",
      shortDescription:
        "E-commerce backend integrated with on-demand delivery services for real-time logistics.",
      problemSolved:
        "The client needed a way to provide real-time delivery scheduling and accurate cost estimation for nutrition products without manual dispatch.",
      mySolution:
        "Integrated Uber Direct API to fetch live delivery rates and assign riders. Implemented Docker-based CI/CD for zero-downtime updates.",
      impact:
        "Enabled seamless local delivery tracking and automated courier assignment, improving operational efficiency.",
      techStack: ["Node.js", "Uber Direct API", "Docker", "AWS EC2", "CI/CD"],
      links: {
        github: "https://github.com/your-username/aptk-backend",
        demo: null,
      },
    },
    {
      title: "High-Scale E-commerce (Red Fashion)",
      shortDescription:
        "Scalable backend architecture handling 100K+ SKUs with optimized search.",
      problemSolved:
        "Handling complex queries, pagination, and inventory sync for a catalog of over 100,000 products caused high API latency.",
      mySolution:
        "Optimized database with advanced MongoDB aggregation pipelines and implemented Redis caching for frequent queries.",
      impact:
        "Reduced API latency by ~40% and ensured sub-second load times for large product catalogs.",
      techStack: ["Node.js", "MongoDB", "Redis", "AWS S3", "Express.js"],
      links: {
        github: "https://github.com/your-username/red-fashion",
        demo: null,
      },
    },
  ],
  experience: [
    {
      company: "Dev Story",
      role: "Backend Developer",
      period: "Apr 2025 - Present",
      description: [
        "Architected production-ready backend systems using Node.js and MongoDB.",
        "Integrated Uber Direct API for dispatch, delivery tracking, and webhook updates.",
        "Reduced API response time by 40% using aggregation pipelines and Redis caching.",
        "Managed infrastructure with Nginx, Docker, and AWS CloudWatch.",
      ],
    },
    {
      company: "Brilliants Web",
      role: "MERN Stack Developer",
      period: "Feb 2024 - Mar 2025",
      description: [
        "Built modular APIs for authentication (RBAC) and product management.",
        "Integrated Stripe and Razorpay for secure multi-currency payments.",
        "Configured CI/CD pipelines to auto-deploy merged branches via GitHub Actions.",
      ],
    },
  ],
};
