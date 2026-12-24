import { buildWhatsAppUrl } from "@/lib/site";

export interface PlanSpec {
  label: string;
  value: string;
}

export interface ServicePlan {
  name: string;
  badge?: string | null;
  originalPrice?: string | null;
  specialPrice: string;
  isCustom: boolean;
  specs: PlanSpec[];
  features: string[];
  ctaLabel: string;
  whatsappUrl: string;
}

export interface ServiceGroupItem {
  badge: string;
  highlighted?: boolean;
  name: string;
  specs: PlanSpec[];
  features: string[];
  ctaLabel: string;
  whatsappUrl: string;
}

export interface ServiceGroup {
  title: string;
  subtitle: string;
  items: ServiceGroupItem[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceMilestone {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceData {
  slug: string;
  number: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  subtitle: string;
  startingPrice: string;
  timelineSummary: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  capabilitiesTitle: string;
  capabilities: string[];
  pricingTitle?: string;
  pricingSubtitle?: string;
  pricingNote: string;
  plans?: ServicePlan[];
  groups?: ServiceGroup[];
  editorialTitle: string;
  editorialParagraphs: string[];
  highlights: string[];
  milestones?: ServiceMilestone[];
  tools?: string[];
  faqs?: ServiceFaq[];
}

export const SERVICES: ServiceData[] = [
  {
    slug: "web-development",
    number: "01",
    shortTitle: "Web Development",
    title: "Premium Website Services",
    seoTitle: "Web Development Services — Custom Websites, E-Commerce & SaaS",
    seoDescription:
      "Fast, mobile-responsive, SEO-ready websites built with Next.js, React, and Node.js. Transparent packages starting from ₹4,499 / $54 with ongoing support.",
    subtitle:
      "From simple landing pages to complex enterprise SaaS platforms, we build fast, secure, and beautiful websites tailored to your business needs.",
    startingPrice: "₹4,499 / $54",
    timelineSummary: "1–6 Weeks",
    image: "/images/service-web.webp",
    imageAlt: "Clean studio desk with a laptop and external monitor displaying a responsive web interface",
    highlights: ["Next.js & React", "SEO & Core Web Vitals", "CMS & Admin Dashboards", "Hosting & SSL Setup"],
    capabilitiesTitle: "What We Build & Optimize",
    capabilities: [
      "Business Websites",
      "Landing Pages",
      "Portfolio Websites",
      "Corporate Websites",
      "Restaurant Websites",
      "School Websites",
      "Hospital Websites",
      "Gym Websites",
      "Hotel Websites",
      "Real Estate Websites",
      "E-Commerce Stores",
      "SaaS Websites",
      "Blog Websites",
      "Website Redesign",
      "Website Maintenance",
      "Website Speed Optimization",
      "SEO Optimization",
      "Hosting Setup",
      "Domain Configuration",
      "SSL Installation",
      "CMS Development",
      "Admin Dashboard",
      "Responsive Design",
    ],
    pricingTitle: "Transparent Pricing",
    pricingNote:
      "Prices may vary based on your requirements. For the exact price, contact GrapeC via WhatsApp.",
    plans: [
      {
        name: "Basic Website",
        badge: null,
        originalPrice: "₹9,999 / $119",
        specialPrice: "₹4,499 / $54",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "1–2 Weeks" },
          { label: "Support", value: "1 Month Free" },
          { label: "Maintenance", value: "Basic Updates" },
        ],
        features: ["Custom Design", "Mobile Responsive", "Basic SEO", "Contact Form"],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *Website Services*.\n*Selected Plan:* Basic Website\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Business Website",
        badge: null,
        originalPrice: "₹24,999 / $299",
        specialPrice: "₹14,999 / $179",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "2–4 Weeks" },
          { label: "Support", value: "3 Months Free" },
          { label: "Maintenance", value: "Priority Updates" },
        ],
        features: ["Premium Design", "CMS Integration", "Advanced SEO", "Live Chat", "Analytics"],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *Website Services*.\n*Selected Plan:* Business Website\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Premium Website",
        badge: "Most Popular",
        originalPrice: "₹49,999 / $599",
        specialPrice: "₹34,999 / $419",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "4–6 Weeks" },
          { label: "Support", value: "6 Months Free" },
          { label: "Maintenance", value: "24/7 Priority" },
        ],
        features: [
          "E-commerce Ready",
          "Custom Dashboards",
          "Payment Gateway",
          "API Integrations",
          "Multi-language",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *Website Services*.\n*Selected Plan:* Premium Website\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Enterprise",
        badge: null,
        originalPrice: null,
        specialPrice: "Custom",
        isCustom: true,
        specs: [
          { label: "Timeline", value: "Custom" },
          { label: "Support", value: "Dedicated Team" },
          { label: "Maintenance", value: "Full Management" },
        ],
        features: [
          "Custom Architecture",
          "Scalable Infrastructure",
          "Advanced Security",
          "Custom Web Apps",
          "SaaS Platform",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *Website Services*.\n*Selected Plan:* Enterprise\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
    ],
    editorialTitle: "Our Website Development Process",
    milestones: [
      { step: "01", title: "Discovery & Sitemap", detail: "Align on goals, target audience, page structure, and content flow." },
      { step: "02", title: "UI/UX & Responsive Design", detail: "Craft custom layouts tailored for desktop, tablet, and mobile first." },
      { step: "03", title: "Engineering & SEO Setup", detail: "Build in Next.js/React with fast Core Web Vitals, SSL, and metadata." },
      { step: "04", title: "Launch & Care", detail: "Deploy live on Vercel/AWS with walkthrough and post-launch support." },
    ],
    tools: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "Vercel / AWS"],
    faqs: [
      { question: "Will my website look great on phones and tablets?", answer: "Yes. Every layout is designed mobile-first and tested across phone, tablet, laptop, and wide desktop screens." },
      { question: "Do I own the domain, hosting, and source code?", answer: "100%. Everything is deployed cleanly under your accounts with full source handover and documentation." },
      { question: "Can you redesign my slow existing website?", answer: "Yes — we handle full redesigns, speed optimization, SEO cleanup, and migrations with minimal downtime." },
    ],
    editorialParagraphs: [
      "GrapeC delivers premium website development services for businesses of all sizes — from startups building their first online presence to enterprises modernising complex digital platforms. Our development process starts with a detailed brief to understand your business goals, target audience, and design preferences before a single line of code is written.",
      "We specialise in building websites using modern technologies including Next.js, React, Node.js, and cloud hosting platforms such as Vercel and AWS. Every website we build is fully mobile-responsive, optimised for performance and Core Web Vitals, and configured with on-page SEO to help your business rank on search engines from day one.",
      "Our website packages cover a wide range of needs: informational business websites, service-based websites with booking forms, e-commerce stores with payment gateway integration, SaaS platforms with user dashboards and authentication, portfolio websites, blog and content platforms, and more. We also offer website redesign and speed optimisation services for businesses with existing sites.",
      "After launch, we provide ongoing maintenance, security updates, content edits, and performance monitoring to ensure your website continues to deliver results. Our transparent pricing and dedicated project communication ensure you always know exactly where your project stands. Contact us on WhatsApp for a free consultation and custom quote.",
    ],
  },
  {
    slug: "ai-automation",
    number: "02",
    shortTitle: "AI Automation & Chatbots",
    title: "Intelligent AI Automation",
    seoTitle: "AI Automation & Chatbot Development — n8n, WhatsApp & AI Agents",
    seoDescription:
      "Save hundreds of manual hours every month with custom n8n workflows, WhatsApp bots, CRM automation, RAG knowledge bases, and OpenAI agents starting at ₹5,499 / $66.",
    subtitle:
      "Save hundreds of manual hours every month. We build custom AI agents and workflows that automate your sales, marketing, and operations.",
    startingPrice: "₹5,499 / $66",
    timelineSummary: "1–8 Weeks",
    image: "/images/service-ai.webp",
    imageAlt: "Software engineers collaborating on workflow automation logic across desktop displays",
    highlights: ["n8n & Zapier Pipelines", "WhatsApp & Email Bots", "Custom AI Agents & RAG", "CRM & API Integrations"],
    capabilitiesTitle: "Capabilities & Integrations",
    capabilities: [
      "n8n Automation",
      "AI Agents",
      "WhatsApp Automation",
      "Email Automation",
      "CRM Automation",
      "Lead Generation Automation",
      "Google Sheets Automation",
      "Appointment Automation",
      "Invoice Automation",
      "Customer Support AI",
      "OpenAI Integration",
      "Webhook Automation",
      "API Integrations",
      "Workflow Optimization",
      "Business Process Automation",
      "Chatbot Development",
      "Knowledge Base AI",
      "Voice AI",
      "Document AI",
    ],
    pricingTitle: "Investment & ROI",
    pricingNote:
      "Prices may vary based on your requirements. For the exact price, contact GrapeC via WhatsApp.",
    plans: [
      {
        name: "Starter Automation",
        badge: null,
        originalPrice: "₹14,999 / $179",
        specialPrice: "₹5,499 / $66",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "1–2 Weeks" },
          { label: "Support", value: "1 Month Free" },
          { label: "Maintenance", value: "Basic Tweaks" },
        ],
        features: ["Simple Workflows", "Zapier/n8n Setup", "Email/Sheets Sync", "Basic Chatbot"],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *AI Automation* service.\n*Selected Plan:* Starter Automation\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Business Automation",
        badge: "Recommended",
        originalPrice: "₹34,999 / $419",
        specialPrice: "₹24,999 / $299",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "2–4 Weeks" },
          { label: "Support", value: "3 Months Free" },
          { label: "Maintenance", value: "Priority Tweaks" },
        ],
        features: [
          "Complex Workflows",
          "CRM Integration",
          "WhatsApp Bot Setup",
          "Lead Gen Automation",
          "Custom API Integrations",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *AI Automation* service.\n*Selected Plan:* Business Automation\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Advanced AI System",
        badge: null,
        originalPrice: "₹74,999 / $899",
        specialPrice: "₹54,999 / $659",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "4–8 Weeks" },
          { label: "Support", value: "6 Months Free" },
          { label: "Maintenance", value: "24/7 Priority" },
        ],
        features: [
          "Custom AI Agents",
          "OpenAI Integration",
          "Knowledge Base RAG",
          "Voice AI Support",
          "End-to-End Processes",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *AI Automation* service.\n*Selected Plan:* Advanced AI System\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Enterprise Automation",
        badge: null,
        originalPrice: null,
        specialPrice: "Custom",
        isCustom: true,
        specs: [
          { label: "Timeline", value: "Custom" },
          { label: "Support", value: "Dedicated Engineer" },
          { label: "Maintenance", value: "Full Management" },
        ],
        features: [
          "Custom Infrastructure",
          "Local LLM Deployments",
          "Advanced Security",
          "Mass Scale Automation",
          "Custom AI Models",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *AI Automation* service.\n*Selected Plan:* Enterprise Automation\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
    ],
    editorialTitle: "Our AI Automation Approach",
    milestones: [
      { step: "01", title: "Workflow Audit", detail: "Map repetitive manual steps across sales, support, and operations." },
      { step: "02", title: "Pipeline Architecture", detail: "Connect CRMs, WhatsApp, sheets, webhooks, and LLM prompts cleanly." },
      { step: "03", title: "Build & Edge-Case QA", detail: "Stress-test automations with safe fallbacks and clear error alerts." },
      { step: "04", title: "Handover & Monitoring", detail: "Document every node, train your team, and support smooth scaling." },
    ],
    tools: ["n8n", "Zapier / Make", "OpenAI & Claude", "WhatsApp API", "HubSpot / Zoho", "Webhooks"],
    faqs: [
      { question: "Do I need technical skills to use these automations?", answer: "Not at all. We connect to tools you already use (WhatsApp, Sheets, email, CRM) and include a simple walkthrough." },
      { question: "Can a chatbot answer from my own company PDFs or pricing?", answer: "Yes — our RAG knowledge-base agents read your docs, FAQs, and catalogs so answers stay accurate and grounded." },
      { question: "What if an external API changes later?", answer: "All plans include free post-launch support windows (1–6 months) plus optional priority maintenance." },
    ],
    editorialParagraphs: [
      "At GrapeC, our AI automation process begins with a thorough discovery and audit of your existing workflows. We identify repetitive, time-consuming tasks that can be replaced or enhanced with intelligent automation — from lead capture and CRM updates to invoice generation, appointment scheduling, and customer support.",
      "We build custom automation workflows using industry-leading tools including n8n, Zapier, Make (Integromat), OpenAI APIs, and custom webhook integrations. Our solutions connect your existing tools — CRMs like HubSpot or Zoho, communication tools like WhatsApp and email, payment platforms, Google Workspace, and databases — into seamless automated pipelines.",
      "For businesses that require advanced intelligence, we develop custom AI agents powered by large language models (LLMs) such as GPT-4 and Claude. These agents can handle customer queries, process documents, generate reports, classify leads, and perform complex multi-step reasoning — all autonomously.",
      "Our AI automation solutions are used by e-commerce businesses to automate order processing and customer follow-ups, by real estate agencies to qualify leads automatically, by educational platforms to onboard and communicate with students at scale, and by service businesses to handle appointment bookings and reminders without manual effort. Every automation we build is documented, monitored, and supported to ensure it keeps delivering value over time.",
    ],
  },
  {
    slug: "3d-design",
    number: "03",
    shortTitle: "3D Design & Visualization",
    title: "Stunning 3D Design Services",
    seoTitle: "3D Design & Visualization Services — Architecture, Products & Animation",
    seoDescription:
      "Photorealistic architectural renders, product 3D modeling, walkthrough animations, and game/VR assets crafted in Blender, 3ds Max, Cinema 4D, and V-Ray.",
    subtitle:
      "From architectural visualizations and construction renders to product modeling and full 3D animations — we bring any idea to life in stunning photorealistic 3D.",
    startingPrice: "₹4,999 / $60",
    timelineSummary: "3 Days–5 Weeks",
    image: "/images/service-3d.webp",
    imageAlt: "Modern residential exterior architectural visualization with glass facade and greenery",
    highlights: ["Architectural Renders", "Product 3D Modeling", "Animations & Walkthroughs", "Game & VR/AR Assets"],
    capabilitiesTitle: "Everything We Design in 3D",
    capabilities: [
      "3D Architectural Visualization",
      "Building Exterior Rendering",
      "Interior 3D Design",
      "Floor Plan 3D Modeling",
      "Construction Site 3D",
      "Real Estate 3D Tours",
      "Structural 3D Modeling",
      "Landscape 3D Design",
      "Urban Planning 3D",
      "Product 3D Modeling",
      "Packaging 3D Design",
      "Industrial Product Rendering",
      "Jewelry 3D Design",
      "Furniture 3D Design",
      "Consumer Electronics Modeling",
      "Automotive 3D Rendering",
      "Medical Device 3D",
      "Fashion & Apparel 3D",
      "3D Animation",
      "Motion Graphics",
      "3D Logo Design",
      "Game Asset 3D Modeling",
      "Character 3D Design",
      "VR/AR 3D Assets",
      "360° 3D Panorama",
      "3D Infographics",
      "Technical 3D Illustrations",
    ],
    pricingTitle: "3D Design Pricing",
    pricingSubtitle:
      "Estimated pricing — final cost depends on scene complexity, polygon count, and animation length.",
    pricingNote:
      "Prices may vary based on your requirements. For the exact price, contact GrapeC via WhatsApp.",
    plans: [
      {
        name: "Basic 3D",
        badge: null,
        originalPrice: "₹9,999 / $119",
        specialPrice: "₹4,999 / $60",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "3–5 Days" },
          { label: "Revisions", value: "2 Revision Rounds" },
          { label: "Deliverables", value: "High-Res Renders" },
        ],
        features: [
          "1 Static 3D Model/Scene",
          "Up to 3 Camera Angles",
          "Basic Lighting & Textures",
          "PNG / JPEG Output",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *3D Design* service.\n*Selected Plan:* Basic 3D\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Professional 3D",
        badge: "Most Popular",
        originalPrice: "₹29,999 / $359",
        specialPrice: "₹18,999 / $227",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "1–2 Weeks" },
          { label: "Revisions", value: "4 Revision Rounds" },
          { label: "Deliverables", value: "Renders + Source Files" },
        ],
        features: [
          "Up to 5 Scenes / Models",
          "Photorealistic Rendering",
          "Advanced Lighting Setup",
          "Multiple Formats (OBJ, FBX, STL)",
          "360° View Option",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *3D Design* service.\n*Selected Plan:* Professional 3D\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Premium 3D Suite",
        badge: null,
        originalPrice: "₹64,999 / $779",
        specialPrice: "₹44,999 / $539",
        isCustom: false,
        specs: [
          { label: "Timeline", value: "2–5 Weeks" },
          { label: "Revisions", value: "Unlimited Revisions" },
          { label: "Deliverables", value: "Full 3D Package" },
        ],
        features: [
          "Unlimited Scenes",
          "3D Animation (up to 60 sec)",
          "VR/AR Ready Assets",
          "Walkthrough Videos",
          "All Source Files Included",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *3D Design* service.\n*Selected Plan:* Premium 3D Suite\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Enterprise 3D",
        badge: null,
        originalPrice: null,
        specialPrice: "Custom",
        isCustom: true,
        specs: [
          { label: "Timeline", value: "Custom" },
          { label: "Revisions", value: "Dedicated 3D Team" },
          { label: "Deliverables", value: "Full Package" },
        ],
        features: [
          "Full Project 3D Modeling",
          "Architectural Walkthroughs",
          "Product Line Visualizations",
          "Game-Ready Assets at Scale",
          "Ongoing 3D Retainer",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *3D Design* service.\n*Selected Plan:* Enterprise 3D\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
    ],
    editorialTitle: "Professional 3D Design Services in India",
    milestones: [
      { step: "01", title: "Brief & Reference Match", detail: "Confirm CAD/floor plans, mood references, dimensions, and outputs." },
      { step: "02", title: "Block-Out & Angles", detail: "Approve composition, scale, and camera angles before heavy detailing." },
      { step: "03", title: "Materials & Lighting", detail: "Apply photorealistic PBR textures, daylight/studio lighting, and props." },
      { step: "04", title: "Final Render & Delivery", detail: "Composite high-res PNG/EXR, MP4 animations, or OBJ/FBX/GLTF assets." },
    ],
    tools: ["Blender", "3ds Max", "Cinema 4D", "V-Ray", "Substance PBR", "Unity / Unreal"],
    faqs: [
      { question: "What do you need to start a 3D architectural or product render?", answer: "Floor plans, CAD/SKP files, rough sketches, or product photos with dimensions are all we need to kick off." },
      { question: "Are source files included?", answer: "Professional 3D and above include editable source and engine-ready formats (OBJ, FBX, STL, GLTF) as listed per tier." },
      { question: "Can you deliver renders for Amazon, Shopify, or real estate brochures?", answer: "Yes — we export print-ready 4K stills, web-optimized WebP/JPEG sets, and vertical social video animations." },
    ],
    editorialParagraphs: [
      "GrapeC offers a comprehensive range of 3D design and visualisation services for architects, builders, product companies, e-commerce brands, game studios, and marketing teams. Our 3D specialists use industry-standard software including Blender, 3ds Max, Cinema 4D, and V-Ray to create photorealistic renders, animated walkthroughs, and production-ready 3D assets.",
      "For the architecture and construction industry, we produce detailed building exterior renders, interior design visualisations, floor plan 3D models, site construction renders, and virtual walkthroughs that help clients present their projects to buyers, investors, and approving authorities before construction begins. Our architectural renders are indistinguishable from photography — with accurate lighting, materials, vegetation, and human-scale context.",
      "For product companies and e-commerce brands, we create photorealistic product 3D models for use in advertising, packaging design, Amazon listings, Shopify stores, and marketing collateral. Industries we serve include consumer electronics, furniture, jewellery, fashion and apparel, food and beverage packaging, automotive components, and industrial equipment. Product 3D renders eliminate the cost and logistics of product photography while delivering studio-quality visuals at any angle.",
      "Our 3D animation and motion graphics services bring products, brands, and architectural projects to life with compelling animated sequences — from 30-second product reveal animations for social media to 3-minute architectural walkthrough videos for property marketing. We also produce 360-degree panoramic renders and VR-ready asset packages for immersive client presentations.",
      "For the gaming and digital entertainment industry, we model game-ready 3D character assets, environment props, and vehicle models optimised for real-time engines including Unity and Unreal Engine. Our game asset pipeline covers concept art interpretation, high-poly sculpting, retopology, UV unwrapping, PBR texturing, and LOD generation — delivering assets that are performance-optimised and engine-ready.",
      "Every 3D project at GrapeC begins with a detailed brief to understand your use case, delivery format, style reference, and timeline. We provide revision rounds at each stage of the process — initial block-out, detailed modelling, texturing, lighting, and final compositing — to ensure the final output meets your exact expectations. Output formats include PNG, JPEG, EXR, MP4, MOV, OBJ, FBX, STL, and GLTF depending on project requirements. Contact us on WhatsApp to share your project brief and receive a custom quote.",
    ],
  },
  {
    slug: "college-projects",
    number: "04",
    shortTitle: "College Projects & Reports",
    title: "College Projects & Reports",
    seoTitle: "College Projects, IoT, AI/ML & IEEE Reports (PPT, DOCX, PDF)",
    seoDescription:
      "End-to-end mini and final-year college projects across Software, IoT, Hardware, and AI/ML with university-ready PPT, DOCX, PDF reports, and double-column IEEE papers.",
    subtitle:
      "Complete college mini & final-year project development across Software, Hardware, IoT, and AI/ML — paired with university-ready PPT, PDF, DOCX reports, presentation material, and IEEE-formatted journals.",
    startingPrice: "Custom Quote",
    timelineSummary: "Tailored to Syllabus",
    image: "/images/service-college.webp",
    imageAlt: "Arduino microcontroller wired cleanly to a breadboard prototype for an academic engineering project",
    highlights: ["Software & Full Stack", "IoT & Embedded Systems", "AI / ML & Computer Vision", "PPT, DOCX, PDF & IEEE Papers"],
    capabilitiesTitle: "What We Build & Prepare",
    capabilities: [
      "Mini & Final Year Projects",
      "IoT Sensor & Cloud Systems",
      "Hardware & Embedded Prototypes",
      "Full Stack Web & Mobile Apps",
      "AI / ML & Computer Vision",
      "Arduino, ESP32 & Raspberry Pi",
      "MQTT & Firebase Telemetry",
      "IEEE Double-Column Papers",
      "University Project Reports",
      "Editable DOCX Documentation",
      "Print-Ready PDF Formatting",
      "Viva & Review PPT Decks",
      "Presentation Material & Notes",
      "Literature Survey (10-15 Papers)",
      "UML, DFD & ER Diagrams",
      "Block & Circuit Diagrams",
      "Sequential IEEE Citations",
      "Code Walkthrough & Viva Prep",
    ],
    groups: [
      {
        title: "Project Making by Domain",
        subtitle:
          "Choose your engineering or degree project domain — built with clean code, working demos, and viva guidance.",
        items: [
          {
            badge: "Software Domain",
            name: "Software & Full Stack",
            specs: [
              { label: "Scope", value: "Mini & Major Projects" },
              { label: "Deliverables", value: "Source Code + Setup" },
              { label: "Guidance", value: "Live Demo & Viva Prep" },
            ],
            features: [
              "Web apps (React, Next.js, Node, Django)",
              "Mobile apps (Flutter, React Native)",
              "REST APIs & Database Schema Design",
              "Authentication & Admin Dashboards",
              "GitHub repo & deployment walkthrough",
            ],
            ctaLabel: "Discuss Software Project",
            whatsappUrl: buildWhatsAppUrl(
              "Hi GrapeC Team! 👋\n\nI'm interested in your *College Projects & Academic Reports* service.\n*Category:* Project Making\n*Selected Option:* Software & Full Stack\n\nCould you please share more details and guide me on getting started?\nLooking forward to hearing from you!"
            ),
          },
          {
            badge: "Most Requested",
            highlighted: true,
            name: "IoT & Smart Systems",
            specs: [
              { label: "Scope", value: "Mini & Major Projects" },
              { label: "Deliverables", value: "Firmware + Cloud UI" },
              { label: "Guidance", value: "Hardware & Viva Prep" },
            ],
            features: [
              "ESP32, ESP8266, Arduino & Raspberry Pi",
              "Sensor & actuator interfacing (DHT, MQ, PIR)",
              "MQTT, Firebase & ThingSpeak telemetry",
              "Live web/mobile monitoring dashboard",
              "Circuit schematic & wiring guide",
            ],
            ctaLabel: "Discuss IoT Project",
            whatsappUrl: buildWhatsAppUrl(
              "Hi GrapeC Team! 👋\n\nI'm interested in your *College Projects & Academic Reports* service.\n*Category:* Project Making\n*Selected Option:* IoT & Smart Systems\n\nCould you please share more details and guide me on getting started?\nLooking forward to hearing from you!"
            ),
          },
          {
            badge: "Hardware Domain",
            name: "Hardware & Embedded",
            specs: [
              { label: "Scope", value: "Prototype & Major" },
              { label: "Deliverables", value: "Circuit + Firmware" },
              { label: "Guidance", value: "Testing & Demo Prep" },
            ],
            features: [
              "Embedded C/C++ & MicroPython code",
              "Robotics, smart automation & power modules",
              "Sensor calibration & PCB layout guidance",
              "Hardware block & pinout diagrams",
              "Recorded demo backup for viva",
            ],
            ctaLabel: "Discuss Hardware Project",
            whatsappUrl: buildWhatsAppUrl(
              "Hi GrapeC Team! 👋\n\nI'm interested in your *College Projects & Academic Reports* service.\n*Category:* Project Making\n*Selected Option:* Hardware & Embedded\n\nCould you please share more details and guide me on getting started?\nLooking forward to hearing from you!"
            ),
          },
          {
            badge: "AI & ML Domain",
            name: "AI, ML & Data Science",
            specs: [
              { label: "Scope", value: "Research & Major" },
              { label: "Deliverables", value: "Model + Notebook/UI" },
              { label: "Guidance", value: "Metrics & Viva Prep" },
            ],
            features: [
              "Computer Vision (OpenCV, YOLO)",
              "NLP, RAG chatbots & LLM workflows",
              "Prediction & classification pipelines",
              "Accuracy, F1 & confusion matrix plots",
              "Interactive Flask / Streamlit frontend",
            ],
            ctaLabel: "Discuss AI, ML Project",
            whatsappUrl: buildWhatsAppUrl(
              "Hi GrapeC Team! 👋\n\nI'm interested in your *College Projects & Academic Reports* service.\n*Category:* Project Making\n*Selected Option:* AI, ML & Data Science\n\nCould you please share more details and guide me on getting started?\nLooking forward to hearing from you!"
            ),
          },
        ],
      },
      {
        title: "Reports, Presentations & Journals by Format",
        subtitle:
          "Structured academic documentation formatted cleanly for reviews, final submissions, and IEEE publications.",
        items: [
          {
            badge: "PPT / PPTX",
            name: "PPT & Presentation Material",
            specs: [
              { label: "Use Case", value: "Review 1, 2 & Final Viva" },
              { label: "Output", value: "Editable .pptx + PDF" },
              { label: "Quality", value: "Viva Q&A Notes" },
            ],
            features: [
              "10-15 crisp university review slides",
              "Problem statement & gap analysis",
              "System architecture & tech stack visuals",
              "Result screenshots & metric charts",
              "Speaker notes & common viva Q&A",
            ],
            ctaLabel: "Request PPT / PPTX",
            whatsappUrl: buildWhatsAppUrl(
              "Hi GrapeC Team! 👋\n\nI'm interested in your *College Projects & Academic Reports* service.\n*Category:* Reports & Journals\n*Selected Option:* PPT & Presentation Material\n\nCould you please share more details and guide me on getting started?\nLooking forward to hearing from you!"
            ),
          },
          {
            badge: "DOCX Format",
            name: "Word Project Report",
            specs: [
              { label: "Use Case", value: "Complete Thesis / Report" },
              { label: "Output", value: "Editable .docx File" },
              { label: "Quality", value: "University Layout Match" },
            ],
            features: [
              "Title page, certificate & abstract",
              "All chapters (Intro to Future Scope)",
              "UML, DFD, ER & block diagrams",
              "Code snippets & testing tables",
              "Auto-updated TOC, List of Figures & Tables",
            ],
            ctaLabel: "Request DOCX Format",
            whatsappUrl: buildWhatsAppUrl(
              "Hi GrapeC Team! 👋\n\nI'm interested in your *College Projects & Academic Reports* service.\n*Category:* Reports & Journals\n*Selected Option:* Word Project Report\n\nCould you please share more details and guide me on getting started?\nLooking forward to hearing from you!"
            ),
          },
          {
            badge: "PDF Format",
            name: "Print-Ready Final Report",
            specs: [
              { label: "Use Case", value: "Submission & Binding" },
              { label: "Output", value: "Print-Ready .pdf" },
              { label: "Quality", value: "Margin & Page Check" },
            ],
            features: [
              "Clean typography, headers & page numbers",
              "High-resolution diagrams & screenshots",
              "Consistent chapter & figure numbering",
              "Verified margins for spiral/hard binding",
              "Zero formatting shift across devices",
            ],
            ctaLabel: "Request PDF Format",
            whatsappUrl: buildWhatsAppUrl(
              "Hi GrapeC Team! 👋\n\nI'm interested in your *College Projects & Academic Reports* service.\n*Category:* Reports & Journals\n*Selected Option:* Print-Ready Final Report\n\nCould you please share more details and guide me on getting started?\nLooking forward to hearing from you!"
            ),
          },
          {
            badge: "IEEE Standard",
            highlighted: true,
            name: "IEEE Journal Preparation",
            specs: [
              { label: "Use Case", value: "Conference & Journal" },
              { label: "Output", value: "IEEE DOCX / LaTeX + PDF" },
              { label: "Quality", value: "Citation & Layout Check" },
            ],
            features: [
              "Official double-column IEEE format",
              "150-250 word Abstract & Index Terms",
              "Roman-numeral sections & subheadings",
              "Properly captioned figures, tables & equations",
              "Sequential [1] IEEE references & citations",
            ],
            ctaLabel: "Request IEEE Standard",
            whatsappUrl: buildWhatsAppUrl(
              "Hi GrapeC Team! 👋\n\nI'm interested in your *College Projects & Academic Reports* service.\n*Category:* Reports & Journals\n*Selected Option:* IEEE Journal Preparation\n\nCould you please share more details and guide me on getting started?\nLooking forward to hearing from you!"
            ),
          },
        ],
      },
    ],
    pricingNote:
      "Every project and report is customized to your college guidelines, topic, and department format. Contact GrapeC on WhatsApp to share your syllabus or abstract.",
    editorialTitle: "End-to-End College Project & IEEE Documentation Support",
    editorialParagraphs: [
      "GrapeC helps B.E., B.Tech, MCA, BCA, M.Sc, and diploma students turn their academic project ideas into working software applications, IoT smart systems, embedded hardware prototypes, and AI/ML models. Whether you need a mini project or a full final-year capstone, we provide clean source code, architecture walkthroughs, and viva preparation so you can present with confidence.",
      "For hardware and IoT projects, our deliverables cover microcontroller firmware (ESP32, ESP8266, Arduino, Raspberry Pi), sensor and actuator integration, MQTT/Firebase/ThingSpeak cloud connectivity, and live monitoring dashboards — along with circuit schematics and demo backups for review day.",
      "Alongside project implementation, we prepare complete academic documentation in every required format: editable DOCX reports structured around standard university chapters (Introduction, Literature Survey, System Architecture with UML/DFD/ER diagrams, Implementation, Results & Testing, Conclusion), print-ready PDFs, crisp PowerPoint (PPT) review & viva slides, and double-column IEEE-formatted conference or journal papers with proper abstract, index terms, and sequential citations.",
    ],
    milestones: [
      { step: "01", title: "Topic & Syllabus Check", detail: "Review your department template, problem statement, and review dates." },
      { step: "02", title: "Prototype & Architecture", detail: "Build working code/hardware plus UML, DFD, or circuit schematics." },
      { step: "03", title: "Reports & IEEE Paper", detail: "Prepare editable DOCX, print-ready PDF, PPT deck, and citations." },
      { step: "04", title: "Demo & Viva Prep", detail: "Walkthrough session, speaker notes, and backup demo readiness." },
    ],
    tools: ["React / Next.js", "Python & Django", "ESP32 & Arduino", "Firebase / MQTT", "OpenCV & YOLO", "LaTeX & DOCX"],
    faqs: [
      { question: "Can you match my university's exact report format?", answer: "Yes. Share your college template or guideline PDF and we format margins, chapters, TOC, and citations to match strictly." },
      { question: "Do you explain the code and circuit before viva?", answer: "Every project includes a structured walkthrough, setup guide, and common viva Q&A notes so you can present confidently." },
      { question: "Do you prepare double-column IEEE journal papers?", answer: "Yes — complete with 150–250 word Abstract, Index Terms, Roman-numeral headings, high-res figures, and sequential [1] citations." },
    ],
  },
  {
    slug: "digital-marketing",
    number: "05",
    shortTitle: "Digital Marketing",
    title: "Digital Marketing & Content Growth",
    seoTitle: "Digital Marketing Services — Video Editing, Meta Ads & Social Media Posting",
    seoDescription:
      "Grow your brand online with scroll-stopping video editing (Reels, Shorts, Ad creatives), targeted Meta Ads (Facebook & Instagram), post design, scheduling, and monthly analytics.",
    subtitle:
      "Consistent content and measurable paid growth. From high-retention video editing and social post creation to Meta Ads campaigns and daily posting — we help brands earn attention and turn it into real leads.",
    startingPrice: "₹4,999 / $60",
    timelineSummary: "Monthly / Campaign",
    image: "/images/service-marketing.webp",
    secondaryImage: "/images/marketing-analytics.webp",
    imageAlt: "Video editing timeline with colorful media tracks inside a creative studio",
    highlights: [
      "Reels & Video Editing",
      "Meta Ads (FB & Instagram)",
      "Post Making & Scheduling",
      "Analytics & Lead Funnels",
    ],
    capabilitiesTitle: "What We Create, Manage & Scale",
    capabilities: [
      "Short-Form Video Editing (Reels & Shorts)",
      "YouTube Video Editing",
      "Ad Creative Video Production",
      "Motion Graphics & Kinetic Captions",
      "Color Grading & Audio Cleanup",
      "Meta Ads Setup (Facebook & Instagram)",
      "Lead Generation Campaigns",
      "Conversion & Sales Funnels",
      "Meta Pixel & Conversions API Setup",
      "Audience Research & Retargeting",
      "A/B Creative Testing",
      "Social Media Post Design",
      "Instagram Carousel Graphics",
      "Story Sets & Highlight Covers",
      "Daily / Weekly Post Scheduling",
      "Caption Writing & Hashtag Strategy",
      "Content Calendar Planning",
      "Brand Template Systems",
      "Google Business Profile Optimization",
      "Google Search & Display Ads",
      "WhatsApp Click-to-Chat Ads",
      "Monthly Performance Reporting",
    ],
    pricingTitle: "Digital Marketing Packages",
    pricingSubtitle:
      "Ad spend is paid directly to Meta / Google — transparent creative and management pricing with zero hidden markups.",
    pricingNote:
      "Custom shoot coordination, higher video volume, or multi-brand retainers are available. Contact GrapeC on WhatsApp for an exact monthly quote.",
    plans: [
      {
        name: "Starter Social",
        badge: null,
        originalPrice: "₹9,999 / $119",
        specialPrice: "₹4,999 / $60",
        isCustom: false,
        specs: [
          { label: "Cycle", value: "Monthly" },
          { label: "Revisions", value: "2 Rounds / Asset" },
          { label: "Reporting", value: "Monthly Summary" },
        ],
        features: [
          "8 Branded Static / Carousel Posts",
          "2 Edited Reels / Shorts",
          "Captions & Hashtag Research",
          "Scheduled Posting Calendar",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *Digital Marketing* service.\n*Selected Plan:* Starter Social\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Growth Pack",
        badge: "Most Popular",
        originalPrice: "₹24,999 / $299",
        specialPrice: "₹14,999 / $179",
        isCustom: false,
        specs: [
          { label: "Cycle", value: "Monthly" },
          { label: "Revisions", value: "4 Rounds / Asset" },
          { label: "Reporting", value: "Bi-Weekly Calls" },
        ],
        features: [
          "16 Branded Posts & Carousels",
          "6 High-Retention Reels / Shorts",
          "Meta Ads Setup & Optimization",
          "Pixel & Click-to-WhatsApp Ads",
          "Audience Targeting & Retargeting",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *Digital Marketing* service.\n*Selected Plan:* Growth Pack\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Performance Suite",
        badge: null,
        originalPrice: "₹49,999 / $599",
        specialPrice: "₹32,999 / $395",
        isCustom: false,
        specs: [
          { label: "Cycle", value: "Monthly" },
          { label: "Revisions", value: "Priority Turnaround" },
          { label: "Reporting", value: "Weekly ROI Dashboard" },
        ],
        features: [
          "24 Posts + Story Sets",
          "12 Edited Videos & Ad Creatives",
          "Full Meta & Google Ads Management",
          "A/B Creative & Copy Testing",
          "Landing Page Conversion Advice",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *Digital Marketing* service.\n*Selected Plan:* Performance Suite\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
      {
        name: "Enterprise Growth",
        badge: null,
        originalPrice: null,
        specialPrice: "Custom",
        isCustom: true,
        specs: [
          { label: "Cycle", value: "Custom Retainer" },
          { label: "Team", value: "Dedicated Creative Team" },
          { label: "Reporting", value: "Custom Attribution" },
        ],
        features: [
          "Multi-Channel Campaign Scaling",
          "Daily Video & Post Production",
          "CRM & WhatsApp Lead Automation",
          "Influencer & UGC Coordination",
          "Dedicated Strategy Lead",
        ],
        ctaLabel: "Know Exact Pricing",
        whatsappUrl: buildWhatsAppUrl(
          "Hi GrapeC Team! 👋\n\nI'm interested in your *Digital Marketing* service.\n*Selected Plan:* Enterprise Growth\n\nCould you please share the exact pricing and further details?\nLooking forward to hearing from you!"
        ),
      },
    ],
    editorialTitle: "Our Digital Marketing & Content Approach",
    editorialParagraphs: [
      "GrapeC treats digital marketing as a blend of crisp creative storytelling and disciplined performance execution. Posting random graphics or boosting posts without tracking rarely drives real business results — so every engagement starts with a clear audit of your audience, offer, visual identity, and conversion goal.",
      "Our video editing team turns raw phone footage, product clips, or talking-head recordings into engaging vertical Reels, YouTube Shorts, and paid ad creatives. We handle pacing, hook framing, clean kinetic subtitles, subtle motion graphics, color grading, and balanced audio so your videos hold attention from the very first second.",
      "For consistent brand visibility, we design custom static posts, swipeable carousels, and story templates aligned with your brand colors and typography — complete with natural captions, researched hashtags, and scheduled posting across Instagram, Facebook, and LinkedIn so your channels stay active every week without manual stress.",
      "On the paid acquisition side, we configure and manage targeted Meta Ads (Facebook & Instagram) and Google Ads campaigns built around real leads, WhatsApp conversations, bookings, or sales. With Meta Pixel, Conversions API tracking, audience retargeting, and A/B creative testing, you always know which creative and audience delivers the strongest return.",
    ],
    milestones: [
      { step: "01", title: "Audit & Content Plan", detail: "Review existing profiles, competitors, offers, and monthly calendar." },
      { step: "02", title: "Design & Video Editing", detail: "Produce scroll-stopping Reels, ad creatives, and branded carousels." },
      { step: "03", title: "Posting & Meta Ads Launch", detail: "Schedule posts consistently and launch tracked ad campaigns." },
      { step: "04", title: "Optimize & Report", detail: "Pause weak ads, scale winning creatives, and share clear ROI notes." },
    ],
    tools: ["Premiere Pro", "After Effects", "CapCut Pro", "Meta Ads Manager", "Canva / Figma", "GA4 & Pixel"],
    faqs: [
      { question: "Is Meta Ads budget included in the package price?", answer: "No — ad spend is paid directly to Meta/Google from your own ad account for 100% transparency. Our fee covers creative editing, setup, targeting, and optimization." },
      { question: "Can I send raw videos shot on my phone for editing?", answer: "Yes! Most clients record raw clips on their phone and upload them — we handle cuts, captions, color, sound, and ad-ready sizing." },
      { question: "Do you actually post the content to our social accounts?", answer: "Yes. Once you approve the monthly content batch, we schedule and publish posts, Reels, and stories with optimized captions and hashtags." },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
