export interface RoleItem {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  skills: string[];
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const OPEN_ROLES: RoleItem[] = [
  {
    id: "frontend-nextjs-dev",
    title: "Frontend Engineer (Next.js & React)",
    department: "Web Engineering",
    location: "Remote / India",
    type: "Full-Time / Contract",
    experience: "1–3 Years",
    summary:
      "Build fast, accessible, responsive web applications and client sites with sharp visual craft and clean Core Web Vitals.",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO"],
  },
  {
    id: "ai-automation-engineer",
    title: "AI Automation & Workflow Specialist",
    department: "AI & Systems",
    location: "Remote / India",
    type: "Full-Time / Part-Time",
    experience: "1–2 Years",
    summary:
      "Design reliable n8n workflows, WhatsApp bots, CRM integrations, and RAG-powered assistants that save businesses real hours.",
    skills: ["n8n", "Node.js", "OpenAI API", "Webhooks", "WhatsApp Business API"],
  },
  {
    id: "3d-visualization-artist",
    title: "3D Visualization & Product Artist",
    department: "3D Studio",
    location: "Remote / India",
    type: "Freelance / Full-Time",
    experience: "1–3 Years",
    summary:
      "Craft photorealistic architectural exteriors, interiors, product renders, and clean walkthrough animations for global clients.",
    skills: ["Blender", "3ds Max", "V-Ray", "PBR Texturing", "Lighting"],
  },
  {
    id: "iot-academic-mentor",
    title: "IoT & Embedded Systems Mentor",
    department: "Academic Projects",
    location: "Hybrid / Remote",
    type: "Part-Time / Full-Time",
    experience: "0–2 Years",
    summary:
      "Guide engineering students through ESP32, Arduino, Raspberry Pi prototypes, cloud telemetry dashboards, and technical viva prep.",
    skills: ["ESP32 / Arduino", "MQTT", "Firebase", "Python", "Documentation"],
  },
  {
    id: "technical-writer-ieee",
    title: "Technical Writer (Reports & IEEE Papers)",
    department: "Academic Documentation",
    location: "Remote / India",
    type: "Part-Time / Contract",
    experience: "1+ Years",
    summary:
      "Structure crisp university theses, UML/DFD diagrams, presentation decks, and publication-ready double-column IEEE papers.",
    skills: ["LaTeX", "DOCX Formatting", "IEEE Standards", "UML / DFD", "Research"],
  },
  {
    id: "digital-marketing-video-editor",
    title: "Digital Marketer & Video Editor",
    department: "Digital Marketing",
    location: "Remote / India",
    type: "Full-Time / Freelance",
    experience: "1–2 Years",
    summary:
      "Edit scroll-stopping Reels and ad creatives, design branded social posts, schedule calendars, and optimize Meta Ads campaigns.",
    skills: ["Premiere Pro", "CapCut / After Effects", "Meta Ads", "Canva / Figma", "Content Strategy"],
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "General & Pricing",
    question: "How do I get an exact quote for my project?",
    answer:
      "Share your requirements, reference links, or college syllabus via WhatsApp or the Support & Inquiry form on this page. We review every brief manually and respond with a transparent scope, timeline, and final price — usually within a few hours.",
  },
  {
    category: "General & Pricing",
    question: "Why are special offer prices shown alongside standard prices?",
    answer:
      "As a growing digital studio, GrapeC offers launch-phase transparent pricing for startups, small businesses, and students. Final pricing may vary slightly depending on custom features, scene complexity, or integrations.",
  },
  {
    category: "Web Development",
    question: "Are GrapeC websites mobile-responsive and SEO-ready?",
    answer:
      "Yes. Every website we deliver is engineered mobile-first with clean semantic HTML, structured metadata, fast load performance, SSL readiness, and Core Web Vitals optimization from day one.",
  },
  {
    category: "Web Development",
    question: "Do you handle domain, hosting, and ongoing maintenance?",
    answer:
      "Yes. We help configure custom domains, cloud hosting (Vercel, AWS, or your preferred provider), SSL certificates, and provide free post-launch support ranging from 1 to 6 months depending on the selected plan.",
  },
  {
    category: "AI Automation",
    question: "Which tools can you connect with AI automation?",
    answer:
      "We integrate WhatsApp, email, HubSpot, Zoho, Google Sheets, Google Workspace, payment gateways, CRMs, and custom REST webhooks using n8n, Zapier, Make, OpenAI, and custom LLM agents.",
  },
  {
    category: "3D Design",
    question: "What file formats do you deliver for 3D projects?",
    answer:
      "Depending on the tier and use case, deliverables include high-res PNG, JPEG, and EXR renders, MP4/MOV walkthrough videos, and source/engine-ready 3D formats including OBJ, FBX, STL, and GLTF.",
  },
  {
    category: "College Projects",
    question: "Do you customize reports and IEEE papers to our university format?",
    answer:
      "Yes. Every DOCX report, print-ready PDF, PPT review deck, and double-column IEEE paper is tailored to your college guidelines, department template, and specific topic — accompanied by viva Q&A prep and code walkthroughs.",
  },
  {
    category: "Digital Marketing",
    question: "What does your Digital Marketing service include?",
    answer:
      "We cover short-form video editing (Reels, Shorts & ad creatives), branded post and carousel design, caption & hashtag strategy, scheduled posting, Meta Ads (Facebook & Instagram) management, Pixel/CAPI setup, and monthly analytics.",
  },
  {
    category: "Support",
    question: "How can I track an inquiry or support ticket I submitted?",
    answer:
      "When you submit the Support form, you receive a reference ID (for example, GC-26-A1B2C3). Enter that ID in the ticket status lookup tool above to check its live status anytime.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Brief",
    description:
      "We listen carefully to your goals, target audience, syllabus or technical requirements, and timeline before quoting clearly.",
  },
  {
    number: "02",
    title: "Design & Architecture",
    description:
      "We map structure, wireframes, automation flows, 3D block-outs, or system diagrams so you review direction early.",
  },
  {
    number: "03",
    title: "Craft, Build & QA",
    description:
      "Clean production engineering across web, AI workflows, photorealistic renders, firmware, or IEEE-formatted reports.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "Deployment, walkthroughs, viva readiness, and reliable post-launch support over WhatsApp whenever you need us.",
  },
];

export const INDUSTRIES = [
  "Startups & Founders",
  "E-Commerce & D2C Brands",
  "Restaurants & Cafés",
  "Real Estate & Architects",
  "Clinics & Hospitals",
  "Schools & Colleges",
  "Creators & Coaches",
  "SaaS & Tech Teams",
  "Gyms & Fitness Studios",
  "Hotels & Hospitality",
];

export const TESTIMONIALS = [
  {
    quote:
      "GrapeC delivered our business website faster than quoted, cleaned up our mobile layout, and set up SEO and WhatsApp inquiries right out of the box.",
    author: "Karthik R.",
    role: "Founder, Local Retail & Services",
    service: "Web Development",
  },
  {
    quote:
      "Their n8n workflow and WhatsApp lead bot replaced hours of repetitive spreadsheet copying every single week. Clean documentation and zero confusion.",
    author: "Priya S.",
    role: "Operations Lead, Real Estate",
    service: "AI Automation",
  },
  {
    quote:
      "Both our edited Reels and Meta Ads finally look consistent and bring real messages every day. We get clear updates instead of vanity reports.",
    author: "Aravind M.",
    role: "Owner, D2C Apparel Brand",
    service: "Digital Marketing",
  },
  {
    quote:
      "Our final-year IoT prototype, circuit guide, PPT slides, and IEEE double-column paper were ready cleanly before review day — viva felt effortless.",
    author: "Divya N.",
    role: "B.E. Electronics Student",
    service: "College Projects",
  },
];

export const ABOUT_MILESTONES = [
  {
    phase: "Phase 01",
    title: "Web & Engineering Core",
    description:
      "Launched GrapeC focused on fast, responsive, SEO-ready websites built properly on Next.js, React, and Node.js.",
  },
  {
    phase: "Phase 02",
    title: "AI Automation & 3D Studio",
    description:
      "Expanded with practical workflow automation (n8n, WhatsApp bots, RAG agents) and photorealistic architectural & product 3D visualization.",
  },
  {
    phase: "Phase 03",
    title: "Academic & Growth Practices",
    description:
      "Added end-to-end College Projects & IEEE Documentation plus full Digital Marketing — video editing, Meta Ads, and social post management.",
  },
];

export const CAREER_PERKS = [
  {
    title: "Remote-First Flexibility",
    detail: "Work from anywhere with outcome-focused schedules and zero unnecessary micromanagement.",
  },
  {
    title: "Real Production Ownership",
    detail: "Ship live client websites, AI systems, 3D visuals, campaigns, and prototypes you can proudly show.",
  },
  {
    title: "Direct Mentorship",
    detail: "Fast, honest feedback from builders across engineering, design, automation, and content.",
  },
  {
    title: "Skill Growth Across Studios",
    detail: "Collaborate across 5 practices — ideal if you love learning both craft and business impact.",
  },
];

export const HIRING_STEPS = [
  { step: "01", title: "Share Your Work", detail: "Send a short form with your GitHub, portfolio, reels, or LinkedIn link." },
  { step: "02", title: "Practical Conversation", detail: "A relaxed 20–30 min chat reviewing one real project or small sample task." },
  { step: "03", title: "Start Building", detail: "Clear role scope, fair pay, onboarding walkthrough, and immediate ownership." },
];

export const RESPONSE_SLAS = [
  { channel: "WhatsApp Chat", time: "Under 2 hours", note: "Fastest for quotes, demos & urgent edits" },
  { channel: "Email Briefs", time: "Within 1 business day", note: "Ideal for PDFs, templates & RFPs" },
  { channel: "Tracked Tickets", time: "Live Status 24/7", note: "Check anytime with your GC-XX reference ID" },
];
