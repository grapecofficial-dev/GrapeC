import { buildWhatsAppUrl, SITE } from "@/lib/site";

export interface ChatOption {
  label: string;
  nextId?: string;
  href?: string;
  whatsappText?: string;
  accent?: "purple" | "green";
}

export interface ChatNode {
  id: string;
  title: string;
  messages: string[];
  options: ChatOption[];
  topicLabel: string;
}

/**
 * Complete GrapeC tree-based knowledge base grounded directly in the site's
 * services, pricing packages, timelines, roles, and support information.
 */
export const CHAT_TREE: Record<string, ChatNode> = {
  root: {
    id: "root",
    title: "Main Menu",
    topicLabel: "General Inquiry",
    messages: [
      "Hi there! I'm GrapeC, your digital assistant.",
      "Pick a topic below for instant answers, or connect directly with our team on WhatsApp!",
    ],
    options: [
      { label: "Explore All 5 Services", nextId: "services" },
      { label: "Pricing & Special Offers", nextId: "pricing" },
      { label: "About GrapeC", nextId: "about" },
      { label: "Careers & Open Roles", nextId: "careers" },
      { label: "Support & Ticket Help", nextId: "support" },
      { label: "Submit Enquiry Form", href: "/enquiry" },
      {
        label: "Connect to Agent (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I chatted with GrapeC assistant on your website and would like to speak with an agent.",
      },
    ],
  },

  services: {
    id: "services",
    title: "Our 5 Services",
    topicLabel: "Services Overview",
    messages: [
      "GrapeC runs 5 focused digital practices under one roof. Which one would you like to explore?",
    ],
    options: [
      { label: "01 · Web Development", nextId: "web" },
      { label: "02 · AI Automation & Chatbots", nextId: "ai" },
      { label: "03 · 3D Design & Visualization", nextId: "3d" },
      { label: "04 · College Projects & IEEE Reports", nextId: "college" },
      { label: "05 · Digital Marketing & Video Editing", nextId: "marketing" },
      { label: "View Services Page", href: "/services" },
    ],
  },

  pricing: {
    id: "pricing",
    title: "Pricing Summary",
    topicLabel: "Pricing & Quotes",
    messages: [
      "Here are GrapeC's current special-offer starting prices:",
      "• Web Development: from ₹4,499 / $54 (Basic) to ₹34,999 / $419 (Premium)\n• AI Automation: from ₹5,499 / $66 (Starter) to ₹54,999 / $659 (Advanced)\n• 3D Design: from ₹4,999 / $60 (Basic) to ₹44,999 / $539 (Premium Suite)\n• Digital Marketing: from ₹4,999 / $60/mo (Starter) to ₹32,999 / $395/mo (Performance)\n• College Projects & Reports: Custom quote based on domain & college format.",
      "Note: Final prices may vary based on exact requirements.",
    ],
    options: [
      { label: "Web Plans Breakdown", nextId: "web-pricing" },
      { label: "AI Automation Plans", nextId: "ai-pricing" },
      { label: "3D Design Plans", nextId: "3d-pricing" },
      { label: "Digital Marketing Plans", nextId: "marketing-pricing" },
      {
        label: "Get Exact Quote on WhatsApp",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'd like an exact pricing quote for my project. Please share the details!",
      },
    ],
  },

  web: {
    id: "web",
    title: "Web Development",
    topicLabel: "Web Development",
    messages: [
      "We build fast, mobile-responsive, SEO-ready websites using Next.js, React, Node.js, Vercel & AWS.",
      "23+ website types & services: Business, Corporate, E-Commerce, SaaS, Restaurants, Schools, Hospitals, Gyms, Hotels, Real Estate, Redesign, Speed & SEO Optimization, Hosting, Domain, SSL, CMS & Admin Dashboards.",
    ],
    options: [
      { label: "View Web Pricing Tiers", nextId: "web-pricing" },
      { label: "Open Web Development Page", href: "/services/web-development" },
      {
        label: "Discuss Website on WhatsApp",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'm interested in your *Website Services*. Could you share exact pricing and timeline details?",
      },
    ],
  },

  "web-pricing": {
    id: "web-pricing",
    title: "Website Pricing Tiers",
    topicLabel: "Website Pricing",
    messages: [
      "• Basic Website — ₹4,499 / $54 (was ₹9,999)\n  1–2 Weeks · 1 Mo Support · Custom Design, Mobile, Basic SEO, Form",
      "• Business Website — ₹14,999 / $179 (was ₹24,999)\n  2–4 Weeks · 3 Mo Support · CMS, Advanced SEO, Live Chat, Analytics",
      "• Premium Website (Most Popular) — ₹34,999 / $419 (was ₹49,999)\n  4–6 Weeks · 6 Mo Support · E-Commerce, Dashboards, Payment, API, Multi-language",
      "• Enterprise — Custom Quote\n  Dedicated team, SaaS platforms & custom architecture.",
    ],
    options: [
      { label: "Open Web Page", href: "/services/web-development" },
      {
        label: "Know Exact Price (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'm interested in your *Website Services* plans and would like exact pricing.",
      },
    ],
  },

  ai: {
    id: "ai",
    title: "AI Automation & Chatbots",
    topicLabel: "AI Automation & Chatbots",
    messages: [
      "Save hundreds of manual hours every month with n8n, Zapier, Make, OpenAI, Claude & custom webhooks.",
      "Capabilities include WhatsApp & Email Automation, CRM Sync (HubSpot/Zoho), Lead Gen, Appointment & Invoice Automation, RAG Knowledge Base AI, Voice AI, Document AI & Custom Chatbots.",
    ],
    options: [
      { label: "View AI Automation Plans", nextId: "ai-pricing" },
      { label: "Open AI Automation Page", href: "/services/ai-automation" },
      {
        label: "Automate My Business (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'm interested in your *AI Automation & Chatbot* services. Please share details!",
      },
    ],
  },

  "ai-pricing": {
    id: "ai-pricing",
    title: "AI Automation Pricing",
    topicLabel: "AI Automation Pricing",
    messages: [
      "• Starter Automation — ₹5,499 / $66 (was ₹14,999)\n  1–2 Weeks · Zapier/n8n, Email/Sheets Sync, Basic Chatbot",
      "• Business Automation (Recommended) — ₹24,999 / $299 (was ₹34,999)\n  2–4 Weeks · CRM, WhatsApp Bot, Lead Gen, Custom APIs",
      "• Advanced AI System — ₹54,999 / $659 (was ₹74,999)\n  4–8 Weeks · Custom AI Agents, RAG, Voice AI, End-to-End",
      "• Enterprise Automation — Custom\n  Local LLM deployments & dedicated engineer.",
    ],
    options: [
      { label: "Open AI Automation Page", href: "/services/ai-automation" },
      {
        label: "Know Exact Price (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'd like to get exact pricing for your *AI Automation* packages.",
      },
    ],
  },

  "3d": {
    id: "3d",
    title: "3D Design & Visualization",
    topicLabel: "3D Design",
    messages: [
      "Photorealistic 3D crafted in Blender, 3ds Max, Cinema 4D & V-Ray.",
      "We deliver architectural exteriors/interiors, real estate tours, product/packaging modeling, furniture, jewelry, automotive, 3D animations, VR/AR & game-ready assets (OBJ, FBX, STL, GLTF, MP4).",
    ],
    options: [
      { label: "View 3D Design Plans", nextId: "3d-pricing" },
      { label: "Open 3D Design Page", href: "/services/3d-design" },
      {
        label: "Discuss 3D Project (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'm interested in your *3D Design & Visualization* service. Can we discuss my brief?",
      },
    ],
  },

  "3d-pricing": {
    id: "3d-pricing",
    title: "3D Design Pricing",
    topicLabel: "3D Design Pricing",
    messages: [
      "• Basic 3D — ₹4,999 / $60 (was ₹9,999)\n  3–5 Days · 1 Scene · 3 Angles · 2 Revisions · PNG/JPEG",
      "• Professional 3D (Most Popular) — ₹18,999 / $227 (was ₹29,999)\n  1–2 Weeks · Up to 5 Scenes · OBJ/FBX/STL · 360° Option",
      "• Premium 3D Suite — ₹44,999 / $539 (was ₹64,999)\n  2–5 Weeks · Unlimited Scenes · 60s Animation · VR/AR Ready",
      "• Enterprise 3D — Custom Quote · Dedicated 3D team.",
    ],
    options: [
      { label: "Open 3D Design Page", href: "/services/3d-design" },
      {
        label: "Know Exact Price (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'm interested in *3D Design* pricing and deliverables.",
      },
    ],
  },

  college: {
    id: "college",
    title: "College Projects & Reports",
    topicLabel: "College Projects & IEEE",
    messages: [
      "End-to-end mini & final-year projects for B.E., B.Tech, MCA, BCA, M.Sc & Diploma students — with source code, working demos, and viva prep.",
      "Domains: Software & Full Stack, IoT & Smart Systems (Most Requested), Hardware & Embedded, AI/ML & Data Science.",
      "Reports & Journals: Editable PPT/PPTX, Word DOCX, Print-Ready PDF, and official double-column IEEE papers.",
    ],
    options: [
      { label: "Project Making Domains", nextId: "college-domains" },
      { label: "PPT, DOCX, PDF & IEEE Formats", nextId: "college-reports" },
      { label: "Open College Projects Page", href: "/services/college-projects" },
      {
        label: "Share Syllabus on WhatsApp",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I need help with my *College Project & Academic Report*. Can I share my topic or syllabus?",
      },
    ],
  },

  "college-domains": {
    id: "college-domains",
    title: "Project Domains",
    topicLabel: "College Project Domains",
    messages: [
      "• Software & Full Stack — React, Next.js, Node, Django, Flutter, REST APIs & GitHub walkthrough.\n• IoT & Smart Systems — ESP32, ESP8266, Arduino, Raspberry Pi, MQTT/Firebase telemetry.\n• Hardware & Embedded — Embedded C/C++, robotics, sensor calibration & schematics.\n• AI, ML & Data Science — OpenCV/YOLO, NLP, RAG chatbots, Flask/Streamlit UI & metrics.",
    ],
    options: [
      { label: "View Report Formats", nextId: "college-reports" },
      { label: "Open College Projects Page", href: "/services/college-projects" },
      {
        label: "Discuss My Domain (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'd like to discuss a college project domain (Software / IoT / Hardware / AI-ML).",
      },
    ],
  },

  "college-reports": {
    id: "college-reports",
    title: "Reports & IEEE Journals",
    topicLabel: "Academic Reports & IEEE",
    messages: [
      "• PPT / PPTX — 10–15 crisp review & viva slides + speaker notes & Q&A.\n• DOCX Format — Full thesis chapters, UML/DFD/ER diagrams, auto TOC & figure lists.\n• PDF Format — Print-ready binding layout with verified margins.\n• IEEE Standard — Official double-column format, Abstract, Index Terms & sequential [1] citations.",
    ],
    options: [
      { label: "Open College Projects Page", href: "/services/college-projects" },
      {
        label: "Request Report / IEEE (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I need help preparing my academic report / PPT / IEEE paper.",
      },
    ],
  },

  marketing: {
    id: "marketing",
    title: "Digital Marketing",
    topicLabel: "Digital Marketing",
    messages: [
      "We help brands grow consistently with scroll-stopping Reels/YouTube video editing, branded post & carousel design, scheduled posting, and ROI-tracked Meta Ads (Facebook & Instagram).",
    ],
    options: [
      { label: "View Digital Marketing Plans", nextId: "marketing-pricing" },
      { label: "Open Digital Marketing Page", href: "/services/digital-marketing" },
      {
        label: "Grow My Brand (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'm interested in *Digital Marketing* (Video Editing, Meta Ads & Social Posts). Please share details!",
      },
    ],
  },

  "marketing-pricing": {
    id: "marketing-pricing",
    title: "Digital Marketing Pricing",
    topicLabel: "Digital Marketing Pricing",
    messages: [
      "• Starter Social — ₹4,999 / $60/mo (was ₹9,999)\n  8 Posts + 2 Reels · Captions & Scheduling",
      "• Growth Pack (Most Popular) — ₹14,999 / $179/mo (was ₹24,999)\n  16 Posts + 6 Reels · Meta Ads Setup + Pixel & Retargeting",
      "• Performance Suite — ₹32,999 / $395/mo (was ₹49,999)\n  24 Posts + 12 Videos · Full Meta & Google Ads Management",
      "• Enterprise Growth — Custom Retainer",
    ],
    options: [
      { label: "Open Digital Marketing Page", href: "/services/digital-marketing" },
      {
        label: "Know Exact Price (WhatsApp)",
        accent: "green",
        whatsappText:
          "Hi GrapeC Team! I'd like to discuss exact pricing for your *Digital Marketing* packages.",
      },
    ],
  },

  about: {
    id: "about",
    title: "About GrapeC",
    topicLabel: "About GrapeC",
    messages: [
      "GrapeC is a digital service company focused on craft over templates, radical INR/USD pricing clarity, direct human communication, and reliable post-launch support.",
      `Location: ${SITE.location}\nHours: ${SITE.hours}`,
    ],
    options: [
      { label: "Visit About Page", href: "/about" },
      { label: "Explore Services", nextId: "services" },
      {
        label: "Say Hello on WhatsApp",
        accent: "green",
        whatsappText: "Hi GrapeC Team! I'd love to learn more about working with GrapeC.",
      },
    ],
  },

  careers: {
    id: "careers",
    title: "Careers at GrapeC",
    topicLabel: "Careers",
    messages: [
      "We're currently welcoming applications for 6 roles:",
      "• Frontend Engineer (Next.js & React)\n• AI Automation & Workflow Specialist\n• 3D Visualization & Product Artist\n• IoT & Embedded Systems Mentor\n• Technical Writer (Reports & IEEE Papers)\n• Digital Marketer & Video Editor",
    ],
    options: [
      { label: "Apply on Careers Page", href: "/careers" },
      {
        label: "Ask About Hiring (WhatsApp)",
        accent: "green",
        whatsappText: "Hi GrapeC Team! I'm interested in joining GrapeC and applying for an open role.",
      },
    ],
  },

  support: {
    id: "support",
    title: "Support & Ticket Tracking",
    topicLabel: "Support",
    messages: [
      `You can reach us on WhatsApp (${SITE.whatsappDisplay}), email (${SITE.email}), or submit a tracked inquiry ticket on our Support page.`,
      "Already have a reference ID like GC-26-A1B2C3? Use the live Ticket Tracker on the Support page anytime!",
      `Support Hours: ${SITE.hours}`,
    ],
    options: [
      { label: "Open Support & Tracker Page", href: "/support" },
      {
        label: "Live Support on WhatsApp",
        accent: "green",
        whatsappText: "Hi GrapeC Support Team! I need assistance with my project/inquiry.",
      },
    ],
  },
};

export function getAgentWhatsAppUrl(topic: string): string {
  return buildWhatsAppUrl(
    `Hi GrapeC Team! 👋\n\nI was exploring *${topic}* with the GrapeC assistant on your website and would like to connect with an agent.\nCould you please help me with the next steps?`
  );
}
