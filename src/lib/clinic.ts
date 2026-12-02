export const clinic = {
  name: "Mind Story Clinic",
  doctor: "Dr. Rupali Shinde",
  address: "Suite 302, Lane 6, Koregaon Park, Pune 411001",
  phoneDisplay: "+91 83295 20366",
  email: "care@mindstoryclinic.in",
  hours: "Mon – Sat: 10:00 AM – 7:00 PM IST",
  whatsapp: "https://wa.me/918329520366",
};

export function whatsappLink(text?: string) {
  return text ? `${clinic.whatsapp}?text=${encodeURIComponent(text)}` : clinic.whatsapp;
}

export const pillars = [
  "Psychiatric Evaluations & Diagnosis",
  "Medication Management",
  "Therapy & Counseling",
  "Holistic Mental Health",
  "Telepsychiatry",
  "Crisis Intervention & Consultations",
] as const;

export const services = [
  {
    n: "01", tag: "Assessment", mins: 60, price: 1800,
    title: "Psychiatric Evaluations & Diagnosis", short: "Psychiatric Evaluation",
    body: "Comprehensive initial intake covering emotional history, standardized psychometric screening, and a clear, actionable clinical roadmap.",
    mobile: "Full clinical history, screening & diagnosis.",
  },
  {
    n: "02", tag: "Psychotherapy", mins: 50, price: 1500,
    title: "Therapy & Individual Counseling", short: "Therapy & Counseling",
    body: "Structured CBT, ACT, and mindfulness sessions tailored for anxiety, depression, work stress, grief, and interpersonal relationships.",
    mobile: "CBT & mindfulness for anxiety, mood & stress.",
  },
  {
    n: "03", tag: "Clinical Review", mins: 30, price: 1200,
    title: "Medication Management & Follow-Ups", short: "Medication Follow-Up",
    body: "Careful ongoing monitoring, progress tracking, and collaborative coordination with consulting psychiatrists when clinically indicated.",
    mobile: "Structured progress review & coordination.",
  },
  {
    n: "04", tag: "Flexible Care", mins: 50, price: 1500,
    title: "Holistic Health & Telepsychiatry", short: "Holistic & Telepsychiatry",
    body: "Mind-body sleep & stress routines paired with private, encrypted video consultations for uninterrupted support from home.",
    mobile: "Encrypted video consults & wellness plans.",
  },
];

export const blogs = [
  {
    cat: "Anxiety", date: "Nov 10", year: "2024", mins: 5,
    title: "Understanding Anxiety: What It Can Feel Like", homeTitle: "Understanding Anxiety and How to Manage It",
    excerpt: "Recognizing subtle physical and emotional signs of anxiety, plus gentle breathing and grounding tools for busy days.",
  },
  {
    cat: "Self-Care", date: "Oct 29", year: "2024", mins: 4,
    title: "Self-Care That Fits Real Life", homeTitle: "Self-Care Tips for a Healthy Mind",
    excerpt: "Sustainable, five-minute daily emotional check-ins that restore mental steadiness without adding guilt or clutter.",
  },
  {
    cat: "Resilience", date: "Oct 16", year: "2024", mins: 6,
    title: "Building Emotional Resilience, Step by Step", homeTitle: "Building Emotional Resilience",
    excerpt: "How self-awareness and supportive boundaries strengthen your response to work stress and life transitions.",
  },
];

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
