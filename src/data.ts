import eventWorkshopImage from "@/assets/hero-events.jpg";
import fellowshipGraduationImage from "@/assets/fellowship.jpg";
import sdgEventImage from "@/assets/home-slides/optimized/1.jpg";
import omlas from "@/assets/omlas.png";
import award from "@/assets/award.jpeg";
import book from "@/assets/book.png";
import workshop from "@/assets/workshop.jpeg";
import entreprenuer from "@/assets/entreprenuer.jpeg";
import panel from "@/assets/global_panel_discussion.png";
import communityEventImage from "@/assets/team-photo(1).jpg";
import homeSlide1 from "@/assets/home-slides/optimized/1.jpg";
import homeSlide2 from "@/assets/home-slides/optimized/2.jpg";
import homeSlide3 from "@/assets/home-slides/optimized/3.jpg";
import homeSlide4 from "@/assets/home-slides/optimized/4.jpg";
import homeSlide5 from "@/assets/home-slides/optimized/5.jpg";

/* =========================================================
   Central data model — used as default seed for the store.
   All records carry an `id` so the admin panel can CRUD them.
   ========================================================= */

import akashAliImage from "@/assets/AkashAli.jpeg";
import rashidImage from "@/assets/Rashid.jpeg";
import sumiyaImage from "@/assets/Sumaya.jpeg";
import noumanImage from "@/assets/Nouman.jpeg";
import drAnnaImage from "@/assets/Dr.Anna.jpeg";
import tuahaImage from "@/assets/TauhaMalak.jpeg";
import sonamBanoImage from "@/assets/SonamBano.jpeg";
import azmatAliImage from "@/assets/AzmatAli.jpeg";
import aneelKumarImage from "@/assets/AneelKumar.jpeg";
import saniaKhalidImage from "@/assets/SaniaKhalid.jpeg";
import muhammadHasnainImage from "@/assets/MuhammadHasnain.jpeg";
import dawoodFaizImage from "@/assets/DawoodFaiz.jpeg";
import maheenNaveedImage from "@/assets/MaheenNaveed.jpeg";
import ahsanAliImage from "@/assets/AhsanAli.jpeg";
import shahFaisalImage from "@/assets/ShahFisal.jpeg";
import haniBalochImage from "@/assets/HaniBaloch.jpeg";
import hadiaImranImage from "@/assets/HadiaImran.jpeg";
import majidAliImage from "@/assets/MajidAli.jpeg";
import abdurRahimImage from "@/assets/AbdurRahim.jpeg";
import syedaTehreemKhalidImage from "@/assets/SyedaTehreemKhalid.jpeg";
import sumayaKhalidImage from "@/assets/SumayaKhalid.jpeg";
import arbabAliImage from "@/assets/ArbabAli.jpeg";
import syedaFaizeenKhalidImage from "@/assets/SyedaFaizeenKhalid.jpeg";
import shanzaZaheerImage from "@/assets/ShanzyZahir.jpeg";
import aqsaMemonImage from "@/assets/Aqsa.jpeg";
import abdulLatifImage from "@/assets/Abdul Latif.jpeg";
import sufyanQayyumImage from "@/assets/SufiyanQayyum.jpeg";
import abdulRafayImage from "@/assets/AbdulRafay.jpeg";
import asmatAliImage from "@/assets/Asmat.jpeg";
import farazAliImage from "@/assets/Farazali.jpeg";
import awaisRehmanImage from "@/assets/awaisrehman.jpeg";
import afiaIrfanImage from "@/assets/Afiya.jpeg";
import muhammadBachalImage from "@/assets/MuhammadBachal.jpeg";
import yasirAliImage from "@/assets/YasirALi.jpeg";
import quarrtulAinImage from "@/assets/Quarrtulain.jpeg";
import abdurRehmanImage from "@/assets/AbdurRehman.jpeg";
import hakimAliMahesarImage from "@/assets/prof Dr. hakim ali mahesar.jpg";
import danishBashirMangiImage from "@/assets/prof Dr. danish bashir.jpg";
import sardarAliShahImage from "@/assets/prof Dr. sardar ali shah.jpg";
import fakhraJavidImage from "@/assets/fakhra javaid.jpg";
import farrukhAdeelImage from "@/assets/farrukh adeel.jpg";
import faryalKehkashanImage from "@/assets/faryal khkshan.jpg";
import izatUllahImage from "@/assets/izzat ullah.jpg";
import asifAliImage from "@/assets/asif ali.jpg";
import abdullahHassanImage from "@/assets/abdullah hassan.jpg";
import javedAliBuriroImage from "@/assets/Javed ali.jpg";
import fizaHakimAliImage from "@/assets/Fiza hakim ali.jpg";
import fayazLatifImage from "@/assets/prof Dr. fayaz latif.jpg";
import ghulamAliBuriroImage from "@/assets/Prof. DR.Ghulam ali buriro.jpg";
import safeerAkramImage from "@/assets/safeer akram.jpg";

/* =========================================================
   Central data model — used as default seed for the store.
   All records carry an `id` so the admin panel can CRUD them.
   ========================================================= */

export type ProgramIcon = "rocket" | "users" | "globe" | "leaf" | "landmark" | "network";
export type ProgramColor = "navy" | "red" | "blue" | "green" | "purple" | "sky";

export type Program = {
  id: string;
  title: string;
  blurb: string;
  color: ProgramColor;
  icon: ProgramIcon;
  image?: string;
};

export type EventStatus = "Upcoming" | "Past";

export type EventItem = {
  id: string;
  title: string;
  day: string;
  month: string;
  year: string;
  meta: string;
  blurb: string;
  status: EventStatus;
  image?: string;
  linkedinUrl?: string;
};

export type MemberGroup = "Ambassadors" | "Fellows" | "Our Speakers";

export type Member = {
  id: string;
  name: string;
  country: string;
  role: string;
  group: MemberGroup;
  image?: string;
  linkedinUrl?: string;
  hoverDetails?: string;
  cohort?: string;
};

export type CabinetMember = {
  id: string;
  name: string;
  position: string;
  image?: string;
  linkedinUrl?: string;
  location?: string;
  description?: string;
};

export type HomeSlide = {
  id: string;
  image: string;
  title: string;
};

export type NewsItem = { id: string; tag: string; title: string; date: string };
export type Story = { id: string; quote: string; name: string; role: string };
export type TimelineItem = { id: string; year: string; text: string };

export type StatIcon = "globe" | "linkedin" | "users" | "team" | "calendar";
export type Stat = { id: string; value: string; label: string; icon: StatIcon };

export type AppData = {
  programs: Program[];
  events: EventItem[];
  members: Member[];
  cabinet: CabinetMember[];
  homeSlides: HomeSlide[];
  news: NewsItem[];
  stories: Story[];
  timeline: TimelineItem[];
  stats: Stat[];
};

export type CollectionKey = keyof AppData;

/* ---------- Display helpers ---------- */

export const programGradients: Record<ProgramColor, string> = {
  navy: "from-navy-800 to-navy-950",
  red: "from-brand-red to-rose-900",
  blue: "from-blue-700 to-navy-900",
  green: "from-emerald-600 to-emerald-900",
  purple: "from-violet-600 to-violet-950",
  sky: "from-sky-600 to-navy-900",
};

export const programAccents: Record<ProgramColor, { chip: string; icon: string }> = {
  navy: { chip: "bg-navy-50 ring-navy-100", icon: "text-navy-800" },
  red: { chip: "bg-red-50 ring-red-100", icon: "text-brand-red" },
  blue: { chip: "bg-blue-50 ring-blue-100", icon: "text-blue-700" },
  green: { chip: "bg-emerald-50 ring-emerald-100", icon: "text-emerald-700" },
  purple: { chip: "bg-violet-50 ring-violet-100", icon: "text-violet-700" },
  sky: { chip: "bg-sky-50 ring-sky-100", icon: "text-sky-700" },
};

const avatarPalette = [
  "bg-rose-500",
  "bg-navy-600",
  "bg-emerald-600",
  "bg-amber-500",
  "bg-violet-600",
  "bg-sky-600",
  "bg-teal-600",
  "bg-indigo-600",
  "bg-pink-600",
];

export function avatarColor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return avatarPalette[h % avatarPalette.length];
}

export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

export function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/* ---------- Default seed data ---------- */

export const defaultData: AppData = {
  programs: [
    {
      id: "prg-1",
      title: "Future Skills Fellowship",
      blurb: "A 6-week learning journey to develop practical skills, leadership capacity and a global mindset.",
      color: "navy",
      icon: "rocket",
    },
    {
      id: "prg-2",
      title: "Leadership Development",
      blurb: "Workshops, mentorship and leadership training for young changemakers.",
      color: "red",
      icon: "users",
    },
    {
      id: "prg-3",
      title: "Global Opportunities",
      blurb: "Fellowships, conferences, scholarships and international networks.",
      color: "blue",
      icon: "globe",
    },
    {
      id: "prg-4",
      title: "SDGs & Global Citizenship",
      blurb: "Youth engagement for sustainable development and global challenges.",
      color: "green",
      icon: "leaf",
    },
    {
      id: "prg-5",
      title: "Policy Awareness",
      blurb: "Understanding governance, civic participation and policy for real change.",
      color: "purple",
      icon: "landmark",
    },
    {
      id: "prg-6",
      title: "Mentorship & Networking",
      blurb: "Connect with experts, peers and organizations worldwide.",
      color: "sky",
      icon: "network",
    },
  ],

  events: [
    {
      id: "evt-1",
      day: "18",
      month: "SEP",
      year: "2026",
      title: "Aspire Alumni Panel",
      meta: "Online | 5 Countries",
      blurb: "A panel of successful alumni sharing their journeys and insights.",
      status: "Upcoming",
      image: eventWorkshopImage,
    },
    {
      id: "evt-2",
      day: "05",
      month: "OCT",
      year: "2026",
      title: "Youth Climate Panel",
      meta: "Hyderabad | 7:00 PM",
      blurb: "A discussion on youth action for climate change and sustainability.",
      status: "Upcoming",
      image: fellowshipGraduationImage,
    },
    {
      id: "evt-3",
      day: "12",
      month: "NOV",
      year: "2026",
      title: "3-Day International Book Review Workshop",
      meta: "Karachi | 10:00 AM",
      blurb: "Build your critical thinking and review-writing skills.",
      status: "Upcoming",
      image: award,
    },
    {
      id: "evt-4",
      day: "",
      month: "JUL",
      year: "2026",
      title: "Future Skills Fellowship Cohort 01 Graduation",
      meta: "Online | 15 Countries",
      blurb: "Celebrating the first graduating cohort of the Future Skills Fellowship.",
      status: "Past",
      image: fellowshipGraduationImage,
    },
    {
      id: "evt-5",
      day: "09",
      month: "MAY",
      year: "2026",
      title: "Global Ambassadors Onboarding",
      meta: "Online | 30+ Ambassadors",
      blurb: "Welcoming a new wave of LGS country ambassadors.",
      status: "Past",
      image: communityEventImage,
    },
    {
      id: "evt-6",
      day: "14",
      month: "MAR",
      year: "2026",
      title: "SDGs Awareness Drive",
      meta: "Lahore | Community Outreach",
      blurb: "On-ground youth engagement around the Sustainable Development Goals.",
      status: "Past",
      image: sdgEventImage,
    },

  {
    id: "evt-7",
    day: "01",
    month: "JAN",
    year: "2025",
    title: "First Workshop: 4-Days Virtual Workshop on SDGs",
    meta: "Virtual Workshop | 150+ participants (5+ countries)",
    blurb: "Introduces the UN Sustainable Development Goals with focus on climate change and quality education, featuring Aakash Ali, Anna Weerakoon Karunathilake, Adv. Ghulam Rasool, and Sukanto Barman.",
    status: "Past",
    image: workshop,
  },
  {
    id: "evt-8",
    day: "07",
    month: "SEP",
    year: "2025",
    title: "2nd Workshop: Movers Workshop SDGs & Entrepreneurship",
    meta: "Virtual Workshop (4:00-6:00 PM PST) | 100+ participants (8+ countries)",
    blurb: "Movers Program (#JoinTheMovement) session on leadership development, entrepreneurship, climate action, and quality education with Aakash Ali and Anna W.",
    status: "Past",
    image: entreprenuer,
  },
  {
    id: "evt-9",
    day: "15",
    month: "OCT",
    year: "2025",
    title: "Global Panel Discussion: Aspire Leaders Alumni 2025",
    meta: "Virtual Panel | 1,000+ participants (15+ countries)",
    blurb: "Focuses on the Harvard-backed Aspire Leaders Program for first-generation and limited-income students, featuring alumni from 5 countries including Sonam Bano, MD. Sohag, Ayomide, and Ebuela Isac.",
    status: "Past",
    image: panel,
  },
  {
    id: "evt-10",
    day: "10",
    month: "NOV",
    year: "2025",
    title: "Panel Discussion: OMLAS Champions & Fellows 2025",
    meta: "Virtual Panel (Zoom, 4:00-6:00 PM PKT) | 1,000+ participants (15+ countries)",
    blurb: "Themed 'Voices of Change: Journeys, Leadership & Global Impact' with OMLAS and NELIS, moderated by Aakash Ali with panelists from 5 countries including Vaishnavi Verma, MD. Abu Saleh, Laila Mohammadi, and Anna.",
    status: "Past",
    image: omlas,
  },
  {
    id: "evt-11",
    day: "15",
    month: "OCT/NOV",
    year: "2025",
    title: "3-Day International Book Review Workshop",
    meta: "Virtual Workshop (Reg. Deadline: Oct 31, 2025) | 500+ participants (10+ countries)",
    blurb: "Themed 'Read, Reflect, and Review - Voices Beyond Borders' on emotional healing, productivity, and growth across The ONE Thing, Reveal and Get Relieved, and How to Win Friends and Influence People.",
    status: "Past",
    image: book,
  },
  {
    id: "evt-12",
    day: "15",
    month: "DEC",
    year: "2025",
    title: "Annual Award Ceremony & Youth Empowerment Summit",
    meta: "Pakistan | Physical In-Person Ceremony",
    blurb: "Celebrates LGS's first tenure completion, appoints ambassadors, honors contributors, and covers youth empowerment, civic engagement, social responsibility, and career growth (50+ in-person seats; 150+ leaders across 5+ countries).",
    status: "Past",
    image: award,
  },

  ],

  members: [
    { id: "mem-fellow-1", name: "Azmat Ali", country: "Pakistan", role: "Fellow", group: "Fellows", image: azmatAliImage, hoverDetails: "7th Grade Student at Beaconhouse | Future Skills Fellow (FSF) | Aspiring Entrepreneur | Exploring AI, Software Development & Business | Building Skills for the Future" },
    { id: "mem-fellow-2", name: "Aneel Kumar", country: "Hyderabad, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: aneelKumarImage, hoverDetails: "Law Student | Court Practitioner | Future Skills Fellow @ LGS | Youth Ambassador | Moot Court Team Member | Legal Research & Legal Writing" },
    { id: "mem-fellow-3", name: "Sania Khalid", country: "Jamshoro, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: saniaKhalidImage, hoverDetails: "Business Student | Business & Technology Enthusiast | Digital Skills Explorer | PHP & Laravel Developer | Data Entry | Aspiring Data Analyst | LGS Fellowship Graduate" },
    { id: "mem-fellow-4", name: "Muhammad Hasnain", country: "Kamber Ali Khan, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: muhammadHasnainImage, hoverDetails: "Aspiring Army Officer | Student Leader | Sports Enthusiast | Leaders For Global Society (LGS)" },
    { id: "mem-fellow-5", name: "Dawood Faiz", country: "Karachi Division, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: dawoodFaizImage, hoverDetails: "Aspiring Healthcare Professional | Retail & Operations Professional | Cashier @ Caltex | LGS Fellow | Novelist & Content Creator | Community Volunteer | Digital Literacy & Leadership" },
    { id: "mem-fellow-6", name: "Maheen Naveed", country: "Karachi Division, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: maheenNaveedImage, hoverDetails: "Fresh High School Graduate | STEM and Community Service - Pinktober | Top 7% Participant GQMC’26 | Technovation Quarter Finalist | Lead Forward Sindh | FSF Fellow" },
    { id: "mem-fellow-7", name: "Ahsan Ali", country: "Hyderabad District, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: ahsanAliImage, hoverDetails: "Law Student | Taxation & Corporate Compliance | Income Tax • Sales Tax • SRB • SECP | Legal Research | Fellow @ Leaders For Global Society" },
    { id: "mem-fellow-8", name: "Shah Faisal Hamad", country: "Khairpur District, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: shahFaisalImage, hoverDetails: "Law Student | Mooter | Former General Secretary, DOLMS | Adjudicator | Legal Researcher | Student Leader | Legal Writer | Speaker" },
    { id: "mem-fellow-9", name: "Hani Baloch", country: "Quetta, Balochistan, Pakistan", role: "Fellow", group: "Fellows", image: haniBalochImage, hoverDetails: "Grant Writer & Proposal Associate at A2A | Content Creator at BELI | FSF Fellow (Cohort-1) | Aspire Institute Fellow (Cohort-3) | Leadership Advocacy Enthusiast | Focused on Health Awareness & Social Impact" },
    { id: "mem-fellow-10", name: "Hadia Imran", country: "Punjab, Pakistan", role: "Fellow", group: "Fellows", image: hadiaImranImage, hoverDetails: "Britain International School Student | LGS Fellow & Ambassador | Aspire Leaders Program Alumna | NYLP – Quaid-e-Azam Fellow | AI & Technology | Graphic Design | Youth Engagement" },
    { id: "mem-fellow-11", name: "Majid Ali", country: "Sukkur, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: majidAliImage, hoverDetails: "Civil Engineering Student | Structural Analysis & ETABS | AutoCAD 2D Drafting | Event Co-Ordinator at ICE | Ambassador at Hult Prize | SkillUp Sindh Alumni | Sustainable Infrastructure Enthusiast" },
    { id: "mem-fellow-12", name: "Abdur Rahim", country: "Chitral District, Khyber Pakhtunkhwa, Pakistan", role: "Fellow", group: "Fellows", image: abdurRahimImage, hoverDetails: "ADS Student, Department of Zoology | Fellow of Future Skills Fellowship | Freelancer | Leader for Global Society Participant | OMLAS Fellow 2026 | Leadership | Interested in Marketing | 4 Years Experience in Medicine" },
    { id: "mem-fellow-13", name: "Syeda Tehreem Khalid", country: "Lahore, Punjab, Pakistan", role: "Fellow", group: "Fellows", image: syedaTehreemKhalidImage, hoverDetails: "BS Chemistry Graduate | Aspiring QA/QC & R&D Chemist | Analytical Chemistry | Cosmetic Formulation | Open to Opportunities" },
    { id: "mem-fellow-14", name: "Sumaya Khalid Hussain", country: "Hyderabad, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: sumayaKhalidImage, hoverDetails: "MLT Student | Interested in Molecular Biology, Bioinformatics & Biomedical Research | Exploring Clinical Diagnostics, Microbiology, Hematology and Biochemistry | LGS Ambassador | Youth Leadership & Empowerment" },
    { id: "mem-fellow-15", name: "Arbab Ali Solangi", country: "Larkana District, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: arbabAliImage, hoverDetails: "Aspiring Professional in Finance | Banking & Finance | Financial Analysis | Intern at HBL | Future Skills Fellowship at LGS | Aspire Leadership Program | Ambassador at LGS" },
    { id: "mem-fellow-16", name: "Syeda Faizeen Khalid", country: "Lahore, Punjab, Pakistan", role: "Fellow", group: "Fellows", image: syedaFaizeenKhalidImage, hoverDetails: "BSc Chemical Engineering Student | Engineer with a Pen & a Purpose | Growth-Oriented Mindset | Lifelong Passionate Learner | Turning Knowledge into Impact | Actively Seeking Opportunities" },
    { id: "mem-fellow-17", name: "Shanza Zaheer", country: "Pakistan", role: "Fellow", group: "Fellows", image: shanzaZaheerImage, hoverDetails: "BS English Student | Language Instructor | Content Writer | Author | Emerging Researcher | Sustainability Advocate" },
    { id: "mem-fellow-18", name: "Aqsa Memon", country: "Matiāri District, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: aqsaMemonImage, hoverDetails: "International Relations Student | Public Policy | Climate Action | Youth Leadership | Fellow at Leaders For Global Society | Researcher | Head of Programs & Projects at HECSA | ECPS Program Participant" },
    { id: "mem-fellow-19", name: "Abdul Latif", country: "Karachi Division, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: abdulLatifImage, hoverDetails: "MA Criminology Student | Administrative & Business Development Professional | Operations Management | Sales & Client Relationship Management | Leadership & Communication | Critical Thinker | Forensic Sciences Enthusiast" },
    { id: "mem-fellow-20", name: "Sufyan Qayyum", country: "Lahore, Punjab, Pakistan", role: "Fellow", group: "Fellows", image: sufyanQayyumImage, hoverDetails: "Human Rights Council of Pakistan at Mashal, a Sub-Wing of Human Rights Council of Pakistan (HRC-Pakistan)" },
    { id: "mem-fellow-21", name: "Abdul Rafay", country: "Hyderabad, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: abdulRafayImage, hoverDetails: "Graphic Designer | Creative Visuals & Social Media Branding | Web and App Development Enthusiast | AI Content Writer | Speaker | Canva Expert | PUAN Member | Researcher & Explorer" },
    { id: "mem-fellow-22", name: "Syeda Ambreen Abid", country: "Karachi Division, Sindh", role: "Fellow", group: "Fellows", hoverDetails: "Final-Year Biomedical Engineering Student | AI & Data Science Enthusiast | Python | Machine Learning | Data Analytics | Microsoft Excel | Open to AI, Data Analytics & ML Opportunities" },
    { id: "mem-fellow-23", name: "Nandni Kumari", country: "Tando Allahyar District, Sindh, Pakistan", role: "Fellow", group: "Fellows", hoverDetails: "Aspiring Finance Professional | Banking & Finance Student | Future Skills Fellow at Leaders For Global Society | Digital Skills | Financial Management | Professional Development" },
    { id: "mem-fellow-24", name: "Asmat Ali", country: "Larkana District, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: asmatAliImage, hoverDetails: "Student at Beaconhouse, studying in Class 7." },
    { id: "mem-fellow-25", name: "Faraz Ali", country: "Pakistan", role: "Fellow", group: "Fellows", image: farazAliImage, hoverDetails: "Disaster Management Student | FSF Fellow | YVL Volunteer | AWO Volunteer | YEC Member | Youth Empowerment Club | Community Development | Disaster Risk Reduction" },
    { id: "mem-fellow-26", name: "Awais Rehman", country: "Hyderabad District, Sindh, Pakistan", role: "Fellow", group: "Fellows", image: awaisRehmanImage, hoverDetails: "Law Student | Deputy Director at Concord | Volunteer at Alkhidmat Foundation | Intern at Saddat Law Associates | FSF Fellowship @ Leaders For Global Society" },
    { id: "mem-fellow-27", name: "Aafia Irfan", country: "Pakistan", role: "Fellow", group: "Fellows", image: afiaIrfanImage },
    { id: "mem-fellow-28", name: "Muhammad Bachal", country: "Pakistan", role: "Fellow", group: "Fellows", image: muhammadBachalImage },
    { id: "mem-fellow-29", name: "Yasir Ali", country: "Pakistan", role: "Fellow", group: "Fellows", image: yasirAliImage },
    { id: "mem-featured-quarrtul", name: "Quarrtul Ain", country: "Chitral, Pakistan", role: "Future Skills Fellow", group: "Fellows", image: quarrtulAinImage, hoverDetails: "BS Computer Science Student at the University of Chitral | Alumni of Leaders for Global Society (LGS) 2026 | Alumni of Aspire Leadership Program 2025", cohort: "Future Skills Fellowship - July 2026" },
    { id: "mem-featured-abdur", name: "Abdur Rehman", country: "Pakistan", role: "Future Skills Fellow", group: "Fellows", image: abdurRehmanImage, hoverDetails: "BS Computer Science Student | YPDC Fellowship '25 | Alumnus & National Ambassador at LGS", cohort: "Future Skills Fellowship - July 2026" },
    { id: "mem-amb-1", name: "Aakash (Manthar) Ali", country: "Pakistan", role: "Ambassador", group: "Ambassadors", image: akashAliImage, hoverDetails: "Founder, Leaders for Global Society | Founder & Executive Mentor, Future Skills Fellowship | Harvard Aspire Leaders Program Alumnus | Published Author | SDG Advocate | Youth Mentor | Empowering Students Globally" },
    { id: "mem-amb-2", name: "Rashid Ali Junejo", country: "Pakistan", role: "Ambassador", group: "Ambassadors", image: rashidImage, hoverDetails: "General Secretary of LGS | Law Student | Legal Researcher | Moot Court Competitor & Adjudicator | Fellowship Director | Youth & Climate Advocate | Youth Mentor" },
    { id: "mem-amb-3", name: "Sumiya Waheed", country: "Pakistan", role: "Ambassador", group: "Ambassadors", image: sumiyaImage, hoverDetails: "Computer Science Student | Aspiring AI & Tech Innovator | Youth Leader & Startup Team Lead (Hult Prize) | Aspire Alumni | Social Impact & Blood Donation Advocate | Ambassador for Global Youth Programs" },
    { id: "mem-amb-4", name: "Muhammad Nouman", country: "Indonesia", role: "Ambassador", group: "Ambassadors", image: noumanImage, hoverDetails: "Ecommerce Specialist | Amazon FBA | PL | Shopify | Digital Marketing Specialist | Vice President LGS | Researcher" },
    { id: "mem-amb-5", name: "Dr. Anna W Karunatilleke", country: "Sri Lanka", role: "Ambassador", group: "Ambassadors", image: drAnnaImage, hoverDetails: "Maritime SheEO Ambassador | Women Offshore Ambassador | Maritime Policy Expert | Gender & Labour in Shipping | Former Marine Engineer | Consultant | Researcher | Speaker" },
    { id: "mem-amb-6", name: "Tuaha Malik", country: "Pakistan", role: "Ambassador", group: "Ambassadors", image: tuahaImage, hoverDetails: "Student at the University of the Punjab" },
    { id: "mem-amb-7", name: "Sonam Bano", country: "India", role: "Ambassador", group: "Ambassadors", image: sonamBanoImage, hoverDetails: "UPSC Background | Aspire Alum (Harvard Business School-backed) | MC, Operations & Navigator at Nobel | Former Intern at Buddy4vidya | Interested in Policy & Research, UN, UNHRC, WHO & International NGOs" },
    { id: "mem-speaker-1", name: "Dr. Hakim Ali Mahesar", country: "Luton, England, United Kingdom", role: "Speaker", group: "Our Speakers", image: hakimAliMahesarImage, hoverDetails: "Professor / Director, Institute of Commerce and Management, University of Sindh, Jamshoro." },
    { id: "mem-speaker-2", name: "Prof. Dr. Danish Bashir Mangi", country: "Pakistan", role: "Speaker", group: "Our Speakers", image: danishBashirMangiImage, hoverDetails: "Director of Department of Law, University of Sindh." },
    { id: "mem-speaker-3", name: "Sardar Ali Shah, Ph.D (Law)", country: "Hyderabad, Sindh, Pakistan", role: "Speaker", group: "Our Speakers", image: sardarAliShahImage, hoverDetails: "Professor of Law | International & Human Rights Law | Legal Education & Higher Education Policy | Environmental & Technology Law | Researcher | Academic Leader." },
    { id: "mem-speaker-4", name: "Fakhra Javid", country: "Abbottabad, Khyber Pakhtunkhwa, Pakistan", role: "Speaker", group: "Our Speakers", image: fakhraJavidImage, hoverDetails: "Digital Comms Intern @ UNICEF | Digital Communications & Marketing Strategist | Social Media Specialist | Founder, Digital Parwaz | Alumni QIMAM25 | AMAL25 | NYSB25." },
    { id: "mem-speaker-5", name: "Farrukh Adeel", country: "Karachi, Sindh, Pakistan", role: "Speaker", group: "Our Speakers", image: farrukhAdeelImage, hoverDetails: "Principal | Educational Leader | Public Speaker | Academic Industry Connector | Success Coach." },
    { id: "mem-speaker-6", name: "Faryal Kehkashan", country: "Chitral District, Khyber Pakhtunkhwa, Pakistan", role: "Speaker", group: "Our Speakers", image: faryalKehkashanImage, hoverDetails: "International Civil Servant | PUAN & YSALI Alumna | Harvard ALP Alumna | Technologist | Data & Information Management | Monitoring & Evaluation | Humanitarian & Resilience Programming | Development Sector." },
    { id: "mem-speaker-7", name: "Izat Ullah", country: "Quetta, Balochistan, Pakistan", role: "Speaker", group: "Our Speakers", image: izatUllahImage, hoverDetails: "Founder & CEO, CEWS | Social Entrepreneur & Humanitarian Leader | Organizational Development Consultant | Advancing Education, Gender Equality, No Poverty & Climate Resilience | Diana & Commonwealth Youth Awardee." },
    { id: "mem-speaker-8", name: "Asif Ali", country: "Pakistan", role: "Speaker", group: "Our Speakers", image: asifAliImage, hoverDetails: "Dedicated Young Leader & Human Rights Educator. Advocate & Educator: Passionate about institutional reforms and human rights. Has trained hundreds of university students in safe activism, effective leadership, human rights frameworks, and gender justice. Bridges the gap between critical political theory and high-impact civic action to drive systemic change." },
    { id: "mem-speaker-9", name: "Abdullah Hassan", country: "Pakistan", role: "Speaker", group: "Our Speakers", image: abdullahHassanImage, hoverDetails: "President, MSL Lower Sindh | Mechanical Engineering Student, 4th Year at Mehran University of Engineering and Technology. A youth leader, welfare activist, trainer, and motivational speaker passionate about youth development, leadership, community service, and social impact. Actively engaged in organizing youth-focused initiatives, training programs, welfare activities, and community development projects." },
    { id: "mem-speaker-10", name: "Javed Ali Buriro", country: "Pakistan", role: "Speaker", group: "Our Speakers", image: javedAliBuriroImage, hoverDetails: "Finance Secretary, High Court Bar Association Hyderabad.\n\nVisiting Faculty Member:\n- Institute of Law & Department of Law, University of Sindh, Jamshoro.\n- Government Sindh Law College.\nPanel Advocate:\n- National Bank of Pakistan.\n- Sindh Bank Ltd.\nHEC Representative:\n- Higher Education Commission, Islamabad." },
    { id: "mem-speaker-11", name: "Fiza Hakim Ali", country: "Pakistan", role: "Speaker", group: "Our Speakers", image: fizaHakimAliImage, hoverDetails: "Advocate, High Court | LLB | LLM | Former Visiting Faculty at Institute of Law | Part of First Provincial Law Conference (MDAL) | Adjudicator | Adjudication Experience | A competent law aspirant and a homemaker." },
    { id: "mem-speaker-12", name: "Prof. Dr. Fayaz Latif", country: "Pakistan", role: "Speaker", group: "Our Speakers", image: fayazLatifImage },
    { id: "mem-speaker-13", name: "Prof. Dr. Ghulam Ali Buriro", country: "Pakistan", role: "Speaker", group: "Our Speakers", image: ghulamAliBuriroImage },
    { id: "mem-speaker-14", name: "Safeer Akram", country: "Pakistan", role: "Speaker", group: "Our Speakers", image: safeerAkramImage, hoverDetails: "Professional ACCA. Almost 10 years of professional experience, starting with teaching, then working in customer services and multinational FMCG, OMC, and pharmaceutical industries, providing financial and risk advisory services. Also passionate about International Relations, technology, and history." },
  ],

  cabinet: [],

  homeSlides: [
    { id: "slide-1", image: homeSlide1, title: "Different backgrounds. Same dream." },
    { id: "slide-2", image: homeSlide2, title: "Leadership begins with you." },
    { id: "slide-3", image: homeSlide3, title: "Learn together. Lead together." },
    { id: "slide-4", image: homeSlide4, title: "Big ideas. Real impact." },
    { id: "slide-5", image: homeSlide5, title: "Build skills. Open doors." },
  ],

  news: [
    { id: "nws-1", tag: "Milestone", title: "LGS Completes First Year of Impact", date: "Aug 2026" },
    { id: "nws-2", tag: "Programs", title: "Future Skills Fellowship Cohort 01 Graduates", date: "Jul 2026" },
    { id: "nws-3", tag: "Community", title: "New International Ambassadors Onboarded", date: "May 2026" },
  ],

  stories: [
    {
      id: "sty-1",
      quote:
        "The Future Skills Fellowship gave me the confidence to lead a community project in my city — and a network that spans 15 countries.",
      name: "Ayesha Khan",
      role: "FSF Cohort 01 · Pakistan",
    },
    {
      id: "sty-2",
      quote:
        "Through LGS I found mentors, real opportunities, and most importantly — a global family of young people who want to build a better future.",
      name: "Daniel Kim",
      role: "Country Ambassador · South Korea",
    },
  ],

  timeline: [
    { id: "tml-1", year: "2023", text: "LGS founded by a group of young changemakers." },
    { id: "tml-2", year: "2024", text: "First programs & international engagement across 5 countries." },
    { id: "tml-3", year: "2026", text: "Future Skills Fellowship Cohort 01 completed in July." },
    { id: "tml-4", year: "2026", text: "International Ambassador Network & 3K LinkedIn community." },
    { id: "tml-5", year: "2026–27", text: "The next chapter: new fellowships, new partners, more impact." },
  ],

  stats: [
    { id: "sta-1", value: "15+", label: "Countries", icon: "globe" },
    { id: "sta-2", value: "3,000+", label: "LinkedIn Family", icon: "linkedin" },
    { id: "sta-3", value: "5,000+", label: "People Reached", icon: "users" },
    { id: "sta-4", value: "30+", label: "Team Members", icon: "team" },
    { id: "sta-5", value: "30+", label: "Programs & Events", icon: "calendar" },
    { id: "sta-6", value: "50+", label: "Ambassadors Trained", icon: "team" },
  ],
};

export const programs = defaultData.programs;

export const events = defaultData.events;

export const upcomingEvents = defaultData.events.filter(
  (event) => event.status === "Upcoming"
);

export const pastEvents = defaultData.events.filter(
  (event) => event.status === "Past"
);

export const members = defaultData.members;

export const news = defaultData.news;

export const stories = defaultData.stories;

export const timeline = defaultData.timeline;

export const stats = defaultData.stats;