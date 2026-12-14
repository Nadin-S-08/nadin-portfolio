/**
 * Interactive Skill Dossiers for NADIN S
 * Each skill opens in #skill-modal on click or tap.
 */
window.NADIN_SKILLS = {
  c: {
    tag: "SYSTEMS CORE // C",
    title: "C Programming",
    subtitle: "FOUNDATIONAL SYSTEMS & STRUCTURED LOGIC",
    description:
      "C is a foundational procedural programming language that gives direct control over memory, pointers, and hardware-level execution.",
    applications: [
      "Operating system kernels, device drivers, and embedded microcontrollers",
      "High-performance compilers, databases, and network engines",
      "Core algorithmic problem-solving and data structure implementation"
    ],
    concepts: ["Pointers & Memory", "Arrays & Structs", "Functions & Recursion", "Dynamic Allocation (malloc/free)", "File I/O"],
    example: `#include <stdio.h>\n\nint main(void) {\n    int scores[] = {85, 92, 78};\n    printf("First score: %d\\n", scores[0]);\n    return 0;\n}`,
    usage: "Practical usage: Writing fast, predictable utilities and implementing linked lists, stacks, and sorting algorithms from scratch.",
    impact: "Software development impact: Builds deep mental models of how memory, CPU execution, and data structures work under the hood in every higher-level language."
  },
  html: {
    tag: "WEB ARCHITECTURE // HTML5",
    title: "HTML",
    subtitle: "SEMANTIC STRUCTURE & ACCESSIBLE DOCUMENTS",
    description:
      "HTML (HyperText Markup Language) is the structural backbone of every web page, defining meaning, hierarchy, and accessibility for browsers and assistive technologies.",
    applications: [
      "Building responsive web applications, portfolios, and landing pages",
      "Creating accessible forms, navigation landmarks, and media embeds",
      "SEO-friendly semantic content structuring for search engines"
    ],
    concepts: ["Semantic Tags (<main>, <section>)", "Forms & Validation", "ARIA Accessibility", "DOM Tree Hierarchy", "Meta & SEO"],
    example: `<article class="card">\n  <h2>Project Update</h2>\n  <p>Semantic HTML improves clarity and screen-reader support.</p>\n</article>`,
    usage: "Practical usage: Structuring clean, maintainable UI layouts that pair seamlessly with CSS styling and JavaScript interactivity.",
    impact: "Software development impact: Ensures every web product starts with a resilient, accessible, and standards-compliant foundation."
  },
  css: {
    tag: "VISUAL ENGINE // CSS3",
    title: "CSS",
    subtitle: "RESPONSIVE LAYOUTS, 3D TRANSFORMS & MOTION",
    description:
      "CSS (Cascading Style Sheets) controls the visual presentation, layout geometry, responsive behavior, and hardware-accelerated animations of modern web interfaces.",
    applications: [
      "Responsive multi-device grids for mobile, tablet, and desktop",
      "Interactive 3D transforms, glassmorphism, and neon/dark UI themes",
      "Smooth transitions and keyframe animations without heavy scripts"
    ],
    concepts: ["Flexbox & CSS Grid", "Custom Properties (--vars)", "Media Queries", "3D Transforms & Perspective", "Keyframes & Transitions"],
    example: `.neon-card {\n  display: grid;\n  gap: 1rem;\n  border: 1px solid rgba(0, 240, 255, 0.4);\n  transition: transform 0.3s ease;\n}`,
    usage: "Practical usage: Crafting adaptable, zero-overflow layouts that look sharp on iPhone, Android, tablets, and widescreen monitors.",
    impact: "Software development impact: Turns raw functionality into intuitive, memorable user experiences that communicate brand identity."
  },
  javascript: {
    tag: "INTERACTIVITY // ES6+",
    title: "JavaScript",
    subtitle: "DYNAMIC UI, ASYNC APIS & WEBGL LOGIC",
    description:
      "JavaScript is the programming language of the web, enabling dynamic DOM updates, asynchronous API communication, form validation, and interactive 3D graphics.",
    applications: [
      "Fetching live REST APIs (such as GitHub repositories and contact services)",
      "Building interactive modals, form validation, and custom UI controls",
      "Orchestrating animations and WebGL scenes with GSAP and Three.js"
    ],
    concepts: ["DOM Manipulation", "Fetch & Async/Await", "Event Listeners", "ES6 Modules & Closures", "JSON Data Handling"],
    example: `async function loadUser(username) {\n  const res = await fetch(\`https://api.github.com/users/\${username}\`);\n  const data = await res.json();\n  console.log(data.login);\n}`,
    usage: "Practical usage: Connecting static interfaces to real-time data sources and responding smoothly to clicks, keyboard shortcuts, and touch gestures.",
    impact: "Software development impact: Powers full-stack modern web development across frontend frameworks, APIs, and interactive applications."
  },
  python: {
    tag: "DATA & AUTOMATION // PYTHON",
    title: "Python",
    subtitle: "CLEAN SCRIPTING, DATA PROCESSING & AI FOUNDATIONS",
    description:
      "Python is a versatile, readable high-level programming language widely used for automation, data analysis, backend services, and artificial intelligence.",
    applications: [
      "Cleaning, transforming, and analyzing structured datasets",
      "Automating repetitive file, reporting, and workflow tasks",
      "Prototyping machine learning and AI concepts"
    ],
    concepts: ["Lists & Dictionaries", "Functions & Modules", "File & CSV Handling", "Data Libraries (Pandas/NumPy)", "API Scripting"],
    example: `sales = [120, 150, 200]\naverage = sum(sales) / len(sales)\nprint(f"Average sales: {average:.2f}")`,
    usage: "Practical usage: Writing concise scripts that process spreadsheets, summarize metrics, and power data-driven prototypes.",
    impact: "Software development impact: Accelerates rapid prototyping and bridges software engineering with data analytics and AI workflows."
  },
  excel: {
    tag: "BUSINESS SYSTEMS // EXCEL",
    title: "Excel",
    subtitle: "SPREADSHEET MODELING & BUSINESS REPORTING",
    description:
      "Microsoft Excel is an essential business systems tool for organizing tabular data, performing quantitative calculations, and building decision-ready reports.",
    applications: [
      "Tracking KPIs, budgets, and operational business metrics",
      "Summarizing large tables using PivotTables and lookup formulas",
      "Validating and cleaning structured datasets before visualization"
    ],
    concepts: ["SUMIFS / COUNTIFS", "XLOOKUP / VLOOKUP", "PivotTables", "Conditional Formatting", "Charts & Dashboards"],
    example: `=IF(B2>=75, "Target Met", "Needs Review")\n=SUMIFS(C2:C50, A2:A50, "Completed")`,
    usage: "Practical usage: Converting raw operational records into structured summaries that non-technical stakeholders can immediately act on.",
    impact: "Software development impact: Strengthens data literacy and aligns engineering outputs with real Computer Science and Business Systems goals."
  },
  analytics: {
    tag: "INTELLIGENCE // DATA ANALYTICS",
    title: "Data Analytics",
    subtitle: "PATTERN DISCOVERY & VISUAL DECISION-MAKING",
    description:
      "Data Analytics is the discipline of inspecting, cleaning, modeling, and visualizing data to uncover trends, answer business questions, and guide decisions.",
    applications: [
      "Identifying user behavior trends and performance bottlenecks",
      "Building KPI dashboards for business and engineering teams",
      "Measuring outcomes before and after product or process changes"
    ],
    concepts: ["Data Cleaning", "Exploratory Analysis (EDA)", "KPI Definition", "Trend & Variance Analysis", "Data Storytelling"],
    example: `# Simple conversion rate metric\nvisitors = 500\nsignups = 45\nconversion_rate = (signups / visitors) * 100  # 9.0%`,
    usage: "Practical usage: Combining Python, Excel, and clear visualizations to turn noisy raw numbers into concise, accurate insights.",
    impact: "Software development impact: Enables evidence-based engineering—measuring what actually works instead of guessing."
  },
  git: {
    tag: "WORKFLOW // GIT & GITHUB",
    title: "Git & GitHub",
    subtitle: "VERSION CONTROL & COLLABORATIVE ENGINEERING",
    description:
      "Git is a distributed version control system that tracks code history safely, while GitHub hosts repositories for collaboration, review, and deployment.",
    applications: [
      "Tracking every code change with reversible commit history",
      "Isolating new features or bug fixes on separate branches",
      "Publishing open-source projects and deploying static sites"
    ],
    concepts: ["git init / clone", "Staging & Commits", "Branching & Merging", "Pull Requests", "Remote Push & Pull"],
    example: `git status\ngit add .\ngit commit -m "feat: add interactive skill modal"\ngit push origin main`,
    usage: "Practical usage: Maintaining clean, organized project history so experiments never break working production code.",
    impact: "Software development impact: The universal standard for team collaboration, code review, and modern CI/CD deployment."
  }
};
