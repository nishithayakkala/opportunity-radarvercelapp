export type Category =
  | "Internship"
  | "Hackathon"
  | "Scholarship"
  | "Competition"
  | "Startup"
  | "Course"
  | "Workshop";

export type Level = "High School" | "Undergraduate" | "Postgraduate";

export interface Opportunity {
  id: string;
  title: string;
  organiser: string;
  category: Category;
  deadline: string; // ISO date
  location: string;
  skills: string[];
  interests: string[];
  levels: Level[];
  minCgpa?: number;
  verified: boolean;
  link: string;
  description: string;
}

export interface Profile {
  name: string;
  level: Level;
  cgpa: number;
  skills: string[];
  interests: string[];
}

export const CATEGORIES: Category[] = [
  "Internship",
  "Hackathon",
  "Scholarship",
  "Competition",
  "Startup",
  "Course",
  "Workshop",
];

export const LEVELS: Level[] = ["High School", "Undergraduate", "Postgraduate"];

const d = (days: number) => {
  const t = new Date();
  t.setDate(t.getDate() + days);
  return t.toISOString().slice(0, 10);
};

export const OPPORTUNITIES: Opportunity[] = [
  { id: "1", title: "Frontend Engineering Intern", organiser: "Nimbus Labs", category: "Internship", deadline: d(5), location: "Remote", skills: ["React", "JavaScript", "CSS"], interests: ["Web", "Design"], levels: ["Undergraduate"], minCgpa: 7, verified: true, link: "https://example.com", description: "Build product UI with a small team for 12 weeks. Stipend provided." },
  { id: "2", title: "Code for Climate Hackathon", organiser: "GreenGrid", category: "Hackathon", deadline: d(3), location: "Bengaluru", skills: ["Python", "Data"], interests: ["Climate", "AI"], levels: ["Undergraduate", "Postgraduate"], verified: true, link: "https://example.com", description: "48 hours to prototype tools that cut emissions. Teams of 2–4." },
  { id: "3", title: "Women in STEM Scholarship", organiser: "Aurora Foundation", category: "Scholarship", deadline: d(21), location: "India", skills: [], interests: ["Science", "Engineering"], levels: ["Undergraduate"], minCgpa: 8, verified: true, link: "https://example.com", description: "₹1,00,000 annual award covering tuition for female STEM students." },
  { id: "4", title: "National Algorithms Cup", organiser: "CodeArena", category: "Competition", deadline: d(10), location: "Online", skills: ["C++", "Algorithms"], interests: ["Competitive Programming"], levels: ["High School", "Undergraduate"], verified: true, link: "https://example.com", description: "Three rounds of timed problem solving. Top 50 win prizes." },
  { id: "5", title: "Campus Founders Fellowship", organiser: "LaunchPad", category: "Startup", deadline: d(30), location: "Hybrid", skills: ["Product"], interests: ["Entrepreneurship"], levels: ["Undergraduate", "Postgraduate"], verified: false, link: "https://example.com", description: "10-week program with mentors, seed grants and a demo day." },
  { id: "6", title: "Machine Learning Foundations", organiser: "OpenLearn", category: "Course", deadline: d(14), location: "Online", skills: ["Python"], interests: ["AI", "Data"], levels: ["High School", "Undergraduate", "Postgraduate"], verified: true, link: "https://example.com", description: "Free 6-week certified course on core ML concepts." },
  { id: "7", title: "UX Research Workshop", organiser: "DesignHub", category: "Workshop", deadline: d(2), location: "Mumbai", skills: ["Figma"], interests: ["Design"], levels: ["Undergraduate"], verified: true, link: "https://example.com", description: "One-day hands-on workshop on interviews and usability testing." },
  { id: "8", title: "Data Analyst Intern", organiser: "Finlytics", category: "Internship", deadline: d(18), location: "Pune", skills: ["SQL", "Python", "Data"], interests: ["Finance", "Data"], levels: ["Undergraduate", "Postgraduate"], minCgpa: 6.5, verified: true, link: "https://example.com", description: "Analyse market datasets and build dashboards for the research team." },
  { id: "9", title: "Young Innovators Grant", organiser: "Spark Trust", category: "Scholarship", deadline: d(45), location: "India", skills: [], interests: ["Entrepreneurship", "Science"], levels: ["High School"], verified: false, link: "https://example.com", description: "Grants up to ₹50,000 for school students with a project idea." },
];
