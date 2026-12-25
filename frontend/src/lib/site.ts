const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.grapec.com").replace(
  /\/$/,
  ""
);
const productionSiteUrl = rawSiteUrl.includes("workers.dev")
  ? "https://www.grapec.com"
  : rawSiteUrl;

export const SITE = {
  name: "GrapeC",
  tagline: "Digital Service Company",
  url: productionSiteUrl,
  whatsappNumber: "917558186321",
  whatsappDisplay: "+91 75581 86321",
  email: "support@grapec.com",
  hrEmail: "hr@grapec.com",
  founderEmail: "founder@grapec.com",
  ceoEmail: "ceo@grapec.com",
  location: "India · Serving Clients Worldwide",
  hours: "Mon – Sat, 9:30 AM – 7:30 PM IST",
  defaultTitle:
    "GrapeC — Digital Service Company | Web, AI, 3D Design, Digital Marketing & Academic Projects",
  defaultDescription:
    "GrapeC is a digital service company specializing in custom website development, intelligent AI automation and chatbots, photorealistic 3D design, digital marketing (video editing, Meta Ads & social posts), and college projects with IEEE-formatted reports.",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  "Hi GrapeC Team! 👋\n\nI'd like to discuss a new project with GrapeC.\nCould you please share how we can get started?\nLooking forward to hearing from you!"
);

export const NAV_SERVICES = [
  {
    slug: "web-development",
    href: "/services/web-development",
    label: "Web Development",
    short: "Business sites, e-commerce, SaaS & SEO",
  },
  {
    slug: "ai-automation",
    href: "/services/ai-automation",
    label: "AI Automation & Chatbots",
    short: "n8n workflows, WhatsApp bots & AI agents",
  },
  {
    slug: "3d-design",
    href: "/services/3d-design",
    label: "3D Design & Visualization",
    short: "Architecture, product renders & animation",
  },
  {
    slug: "college-projects",
    href: "/services/college-projects",
    label: "College Projects & Reports",
    short: "Software, IoT, hardware, PPT, DOCX & IEEE",
  },
  {
    slug: "digital-marketing",
    href: "/services/digital-marketing",
    label: "Digital Marketing",
    short: "Video editing, Meta ads & social media posts",
  },
] as const;
