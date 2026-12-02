
import { Project, Skill, Experience, BlogPost } from './types';
import React from 'react';
import { Code2, Server, Terminal, Network, Braces, Database, Cloud, Layers } from 'lucide-react';

export const PORTFOLIO_OWNER = "Ysa Victorio";
export const PORTFOLIO_ROLE = "Full-Stack & Software Developer";

// Minimalist Tech Icons
const ReactIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) => 
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('circle', { cx: '12', cy: '12', r: '2', stroke: 'currentColor', strokeWidth: '1.5' }),
    React.createElement('ellipse', { cx: '12', cy: '12', rx: '11', ry: '4.2', stroke: 'currentColor', strokeWidth: '1.5' }),
    React.createElement('ellipse', { cx: '12', cy: '12', rx: '11', ry: '4.2', stroke: 'currentColor', strokeWidth: '1.5', transform: 'rotate(60 12 12)' }),
    React.createElement('ellipse', { cx: '12', cy: '12', rx: '11', ry: '4.2', stroke: 'currentColor', strokeWidth: '1.5', transform: 'rotate(-60 12 12)' })
  );

const ThreeJSIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M12 2L2 7v10l10 5 10-5V7L12 2z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M2 7l10 5 10-5', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M12 22V12', stroke: 'currentColor', strokeWidth: '1.5' })
  );

const TypeScriptIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('rect', { x: '2', y: '2', width: '20', height: '20', rx: '2', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M8 8h8M8 12h6M8 16h4', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round' })
  );

const NodeIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('circle', { cx: '12', cy: '12', r: '10', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M8 8h8v8H8z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' })
  );

const FramerIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M12 2L2 7v5l10 5 10-5V7L12 2z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M12 12v10l10-5V12', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' })
  );

const ReactNativeIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('rect', { x: '4', y: '4', width: '16', height: '16', rx: '2', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('circle', { cx: '12', cy: '12', r: '2', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' })
  );

const GitIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('circle', { cx: '9', cy: '7', r: '2', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('circle', { cx: '15', cy: '17', r: '2', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M9 9v6M15 15V9', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round' })
  );

const TailwindIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M12 6c-2 0-3 1-3 3s1 3 3 3 3-1 3-3-1-3-3-3z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M18 12c-2 0-3 1-3 3s1 3 3 3 3-1 3-3-1-3-3-3z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M6 12c-2 0-3 1-3 3s1 3 3 3 3-1 3-3-1-3-3-3z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' })
  );

const ExpressIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M4 8h16M4 12h16M4 16h12', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round' })
  );

const MongoIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M12 2C8 2 5 5 5 9c0 4 3 7 7 7s7-3 7-7c0-4-3-7-7-7z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M12 16v6', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round' })
  );

const PostgresIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('ellipse', { cx: '12', cy: '12', rx: '8', ry: '6', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M8 12h8', stroke: 'currentColor', strokeWidth: '1.5' })
  );

const FirebaseIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M4 20l16-8L12 2 4 20z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M12 2v18', stroke: 'currentColor', strokeWidth: '1.5' })
  );

const DotNetIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('circle', { cx: '12', cy: '12', r: '10', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('circle', { cx: '12', cy: '12', r: '4', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' })
  );

const DockerIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('rect', { x: '4', y: '6', width: '4', height: '4', rx: '1', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('rect', { x: '10', y: '6', width: '4', height: '4', rx: '1', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('rect', { x: '16', y: '6', width: '4', height: '4', rx: '1', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('rect', { x: '4', y: '12', width: '4', height: '4', rx: '1', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('rect', { x: '10', y: '12', width: '4', height: '4', rx: '1', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' })
  );

const AWSIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M12 2L2 7v10l10 5 10-5V7L12 2z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M8 12l4-2 4 2-4 2-4-2z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' })
  );

const ViteIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M12 2L2 12l10 10 10-10L12 2z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M8 12l4-4 4 4', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' })
  );

const ReduxIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('circle', { cx: '12', cy: '12', r: '3', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M12 2v4M12 18v4M2 12h4M18 12h4', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round' })
  );

const JestIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) =>
  React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className },
    React.createElement('path', { d: 'M12 2L2 7v10l10 5 10-5V7L12 2z', stroke: 'currentColor', strokeWidth: '1.5', fill: 'none' }),
    React.createElement('path', { d: 'M8 12l2 2 4-4', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  );

export const WEB_APP_PROJECTS: Project[] = [
  {
    id: 106,
    title: "NMP Support Ticketing System",
    tagline: "Submit · Route · Track · Resolve",
    description:
      "A centralized web-based platform for the National Museum of the Philippines that streamlines internal support requests across offices, sections, and divisions — with dynamic forms, automated routing, approvals, request messaging, notifications, and analytics.",
    tags: ["Full Stack", "Dynamic Forms", "RBAC", "Workflow Automation", "Analytics", "GovTech"],
    link: "https://support.nationalmuseum.gov.ph/",
    image: "/projects/nmp-sts/cover.png",
    locked: false,
    highlights: [
      "Dynamic form builder with publishing",
      "Automated request routing to the right section",
      "4 role-based portals: Staff, Records Admin, Admin & Super Admin",
      "Multi-step approval workflows",
      "Per-request chat threads with @mentions",
      "Real-time notifications and activity feed",
      "Overdue, reopened & status tracking per section",
      "Reports & analytics with export",
      "MFA (multi-factor authentication) support",
    ],
    about: [
      "The National Museum of the Philippines Support Ticketing System (STS) is a centralized web-based platform designed to streamline and improve the management of internal support requests and service-related concerns across the institution's offices, sections, and divisions.",
      "Employees and clients can submit requests, track their status, communicate with assigned personnel, and monitor progress in one place. The system features dynamic form creation, automated request routing, role-based access control, approval workflows, centralized request management, notifications, and reporting and analytics.",
      "Through its administrative, records, and client portals, the STS promotes transparency, accountability, and efficiency, modernizing internal service delivery, reducing manual processes, and giving the organization a more structured and accessible way to manage support requests.",
    ],
    sections: [
      {
        title: "For Staff",
        body: "Submit requests through published forms, follow each ticket from Pending to Closed, and message assigned personnel directly inside the request thread.",
      },
      {
        title: "For Records Admin",
        body: "Review incoming submissions, check that forms are complete, and route each request to the right office, section, or division.",
      },
      {
        title: "For Admin",
        body: "Build and publish forms, approve or reject requests, assign personnel, and manage tickets for their division from the dashboard.",
      },
      {
        title: "For Super Admin",
        body: "Oversee the whole system: manage users and access, portals, divisions and sections, system settings, and organization-wide reports and analytics.",
      },
      {
        title: "1 · Build & publish forms",
        body: "Administrators design request forms with the Form Builder (fields, validation, and the division each form belongs to) and publish them so clients can start submitting without any code changes.",
      },
      {
        title: "2 · Submit a request",
        body: "A client fills out a published form, such as the Technical Assistant and Request Form. The system generates a unique ticket number (e.g. TKT-2026-…) and records who submitted it and when.",
      },
      {
        title: "3 · Review & approve",
        body: "Requests pass through the approval workflow and the Records review queue. Approvers see what's waiting on the dashboard, then approve, reject, or send requests back for revision.",
      },
      {
        title: "4 · Route & assign",
        body: "Approved requests are routed to the responsible section and assigned to personnel, who are automatically added to the ticket's chat thread and notified.",
      },
      {
        title: "5 · Collaborate & resolve",
        body: "Staff and clients talk inside each ticket's thread with @mentions while the status moves from Pending to In Progress, Resolved, and Closed. Tickets can be reopened if needed, and overdue ones are flagged.",
      },
      {
        title: "6 · Measure & improve",
        body: "Reports & Analytics show requests per month, progress by section and division, late tickets, and client feedback, with export for management reporting.",
      },
    ],
    screenshots: [
      "/projects/nmp-sts/screenshots/admin-dashboard.png",
      "/projects/nmp-sts/screenshots/staff-dashboard.png",
      "/projects/nmp-sts/screenshots/request-messaging.png",
      "/projects/nmp-sts/screenshots/reports-analytics.png",
    ],
  },
  {
    id: 107,
    title: "AdvisorDesk",
    tagline: "Financial Advisor CRM",
    description:
      "A personal CRM for financial advisors that brings clients, policies, premiums, follow-ups, appointments, and sales opportunities into one calm workspace, with automated greetings, reminders, and reports.",
    tags: ["Full Stack", "CRM", "Email Automation", "Scheduling", "Analytics", "InsurTech"],
    link: "https://advisordeskph.com/",
    image: "/projects/advisordesk/cover.png",
    locked: false,
    highlights: [
      "Client & policy records in one book of business",
      "Premium payment tracking & anticipated lapses",
      "Automated birthday & anniversary greetings",
      "Email Center: drafts sent only after approval",
      "Calendar for appointments, reviews & deliveries",
      "Tasks & follow-ups with priorities and overdue alerts",
      "Daily PRULink fund prices with daily change",
      "Pipeline & new business tracking",
      "Reports: sales vs target, collections, win rate",
      "Light / dark mode, quick add & global search",
    ],
    about: [
      "The Financial Advisor CRM System is a personal tool designed to make managing clients and daily tasks easier and more organized. It brings everything a financial advisor needs into one place, from keeping track of client information and insurance policies to managing follow-ups, appointments, and business opportunities.",
      "The system also helps simplify everyday tasks through automated email greetings, reminders, client scheduling, and follow-ups. Instead of manually keeping track of everything, financial advisors can manage their client relationships and stay on top of important activities more efficiently.",
      "More than just a client management system, this project aims to make it easier for financial advisors to stay connected with their clients, provide better service, and spend more time focusing on what matters most: helping people protect their future.",
    ],
    sections: [
      {
        title: "1 · Build the book of business",
        body: "Add clients and their policies once. Premiums, due dates, birthdays, and anniversaries are tracked automatically from those records.",
      },
      {
        title: "2 · Start the day on the dashboard",
        body: "A daily overview shows total clients, active policies, premiums, overdue payments, upcoming birthdays, and today's tasks and events, so nothing slips through.",
      },
      {
        title: "3 · Plan with the calendar & tasks",
        body: "Appointments, tasks, premiums due, birthdays, anniversaries, policy reviews, deliveries, and after-sales follow-ups all appear on one color-coded calendar and task list.",
      },
      {
        title: "4 · Stay in touch automatically",
        body: "Birthday and anniversary greetings and client updates are prepared as email drafts. Nothing is sent until the advisor approves it in the Email Center, and replies show up in Messages.",
      },
      {
        title: "5 · Service policies & protect against lapses",
        body: "Premium payments, anticipated lapses, policy reviews, deliveries, and after-sales care are tracked in dedicated views, with daily PRULink fund prices for fund value conversations.",
      },
      {
        title: "6 · Grow & measure",
        body: "Track new business and the pipeline, set a monthly APE target in Settings, and review sales vs target, premium collections, lapses, and win rate in Reports & Analytics.",
      },
    ],
    screenshots: [
      "/projects/advisordesk/screenshots/dashboard.png",
      "/projects/advisordesk/screenshots/calendar.png",
      "/projects/advisordesk/screenshots/tasks.png",
      "/projects/advisordesk/screenshots/greetings.png",
      "/projects/advisordesk/screenshots/fund-prices.png",
      "/projects/advisordesk/screenshots/reports.png",
      "/projects/advisordesk/screenshots/settings.png",
      "/projects/advisordesk/screenshots/login.png",
    ],
  },
  {
    id: 104,
    title: "AGILA",
    tagline: "Adaptive · Gamified · Interactive Learning Assessments",
    description:
      "AI-powered gamified learning for students and teachers. Teachers generate questions with AI, schedule weekly tests, and track Bloom's-aligned progress. Students compete on leaderboards, join duo/trio/squad modes, and battle in a ranked turn-based card duel where every card is a question.",
    tags: ["React", "Node.js", "Socket.io", "AI", "Gamification", "EdTech"],
    link: "https://alreria.vercel.app/",
    image: "/projects/agila/cover.png",
    locked: false,
    highlights: [
      "AI question generation for teachers",
      "Weekly tests with live leaderboards & ranking",
      "Co-op modes: Duo, Trio, and Squad of 5",
      "Ranked card duel — turn-based question battles",
      "Bloom's Taxonomy analytics & student insights",
    ],
    about: [
      "AGILA is a gamified learning platform built for classrooms. Teachers use AI to generate questions, organize weekly assessments, and monitor student progress with Bloom's Taxonomy insights.",
      "Students join weekly tests, climb leaderboards, and play competitive or cooperative modes — including duo, trio, and five-player squads.",
      "The standout mode is Ranked Card Duel: a turn-based battle where each card is a question. Players choose which card from their hand to play, challenge their opponent, and fight for ranking.",
    ],
    sections: [
      {
        title: "For Teachers",
        body: "Generate questions with AI, build subject banks, schedule weekly tests, manage students, and review analytics across performance, retention, and Bloom's accuracy.",
      },
      {
        title: "For Students",
        body: "Take weekly lab tests, track personal ranking, join crew challenges, and compete in gamified modes that turn assessments into active play.",
      },
      {
        title: "Ranked Card Duel",
        body: "Two players face off with question cards. On your turn you pick a card from your hand, ask the challenge, and continue until one player claims the match — strategy meets knowledge.",
      },
    ],
    screenshots: [
      "/projects/agila/screenshots/screenshot-1785205690085.png",
      "/projects/agila/screenshots/screenshot-1785205710665.png",
      "/projects/agila/screenshots/screenshot-1785205730306.png",
      "/projects/agila/screenshots/screenshot-1785205739820.png",
      "/projects/agila/screenshots/screenshot-1785205753786.png",
      "/projects/agila/screenshots/screenshot-1785205834529.png",
      "/projects/agila/screenshots/screenshot-1785205869402.png",
      "/projects/agila/screenshots/screenshot-1785205909092.png",
      "/projects/agila/screenshots/screenshot-1785205984310.png",
      "/projects/agila/screenshots/screenshot-1785206015712.png",
      "/projects/agila/screenshots/screenshot-1785206031062.png",
      "/projects/agila/screenshots/screenshot-1785206053792.png",
      "/projects/agila/screenshots/screenshot-1785206107502.png",
      "/projects/agila/screenshots/screenshot-1785206139166.png",
    ],
  },
  {
    id: 102,
    title: "May Rights Ba Ako?",
    description: "An AI legal rights analysis app that summarizes submitted cases and surfaces nearby lawyers, attorneys, government offices, and support resources.",
    tags: ["Next.js", "Firebase", "AI", "LegalTech", "Case Analysis"],
    link: "#",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
    locked: true,
  },
  {
    id: 103,
    title: "Rekomendito",
    description: "Champion project at Byte Forward Hackathon 2025: a full-stack AI platform that recommends government programs, funding opportunities, and business support tools for MSMEs, with image analysis that classifies businesses from uploaded photos.",
    tags: ["React", "Express", "Node.js", "MongoDB", "REST API"],
    link: "#",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    locked: true,
  },
];

export const WEB_DESIGN_PROJECTS: Project[] = [
  {
    id: 201,
    title: "1042 Star Radio FM",
    description: "Radio station website with programming highlights, listen links, and mobile-friendly station branding.",
    tags: ["Media", "Responsive", "Brand", "SEO"],
    link: "https://1042-star-radio-fm.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 202,
    title: "Kystarbeid AS",
    description: "Norwegian diving company site for demanding offshore and underwater operations, with service clarity and professional presentation.",
    tags: ["Diving", "Norway", "Corporate", "Responsive"],
    link: "https://kystarbeid-as.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 203,
    title: "Rokko AS",
    description: "Professional company website with structured content, clear hierarchy, and polished presentation.",
    tags: ["Corporate", "Web Design", "UX", "Mobile"],
    link: "https://rokko-as.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 204,
    title: "Cools North LLC",
    description: "About-focused business page with company story, service context, and accessible responsive design.",
    tags: ["About Page", "Local Business", "Responsive", "SEO"],
    link: "https://cools-north-llc.demo-previews.com/about",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 205,
    title: "MAVV Construction Services",
    description: "Construction services site with project credibility, service sections, and inquiry-friendly layout.",
    tags: ["Construction", "Services", "Lead Flow", "Mobile"],
    link: "https://mavv-construction-services.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 206,
    title: "Solventa AS",
    description: "Business website with modern sections, service clarity, and performance-minded responsive build.",
    tags: ["Business", "Corporate", "Responsive", "SEO"],
    link: "https://solventa-as.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 207,
    title: "Taquitos Way",
    description: "Hospitality-focused site with menu-led content, brand personality, and mobile-first browsing.",
    tags: ["Hospitality", "Food", "Brand", "Mobile"],
    link: "https://taquitos-way.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 208,
    title: "MRDCB",
    description: "Client website with structured service presentation, contact paths, and responsive UI polish.",
    tags: ["Client Site", "Responsive", "UI Design", "SEO"],
    link: "https://mrdcb.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 209,
    title: "Hawk Cooling & Heating",
    description: "HVAC supplies business site with service details, trust cues, and conversion-ready sections.",
    tags: ["HVAC", "Local SEO", "Services", "Responsive"],
    link: "https://hawk-cooling-and-heating-supplies-llc.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1581094794329-cd11f074f1cd?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 210,
    title: "PB Fernandez Construction",
    description: "Construction services website with project showcase, service sections, and a professional client-facing layout.",
    tags: ["Construction", "Services", "Responsive", "Lead Flow"],
    link: "https://pb-fernandez-construction.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 211,
    title: "Comfort Zone Gen. Contractor Co.",
    description: "Metro Manila general contractor site with service coverage, trust sections, and mobile-ready presentation.",
    tags: ["Construction", "Metro Manila", "Contractor", "Responsive"],
    link: "https://comfort-zone-gen-contractor-co.demo-previews.com/",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 212,
    title: "Aasebø Betongentreprenør AS",
    description: "Norwegian concrete contractor services page covering full-scope betong work, capabilities, and client-ready service presentation.",
    tags: ["Concrete", "Norway", "Services", "Responsive"],
    link: "https://aaseb-betongentreprenr-as.demo-previews.com/tjenester",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80"
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", category: "Frontend", level: 95, icon: ReactIcon },
  { name: "TypeScript", category: "Frontend", level: 90, icon: TypeScriptIcon },
  { name: "JavaScript / HTML / CSS", category: "Frontend", level: 95, icon: Code2 },
  { name: "Tailwind CSS", category: "Frontend", level: 92, icon: TailwindIcon },
  { name: "Framer Motion", category: "Frontend", level: 85, icon: FramerIcon },
  { name: "Node.js", category: "Backend", level: 88, icon: NodeIcon },
  { name: "Express.js", category: "Backend", level: 87, icon: ExpressIcon },
  { name: "PHP (Laravel / CodeIgniter)", category: "Backend", level: 85, icon: Server },
  { name: "Python", category: "Backend", level: 75, icon: Terminal },
  { name: "GraphQL / Apollo Client", category: "Backend", level: 80, icon: Network },
  { name: "REST APIs / JSON", category: "Backend", level: 90, icon: Braces },
  { name: "MongoDB", category: "Database", level: 85, icon: MongoIcon },
  { name: "MySQL", category: "Database", level: 85, icon: Database },
  { name: "Supabase", category: "Cloud", level: 80, icon: Layers },
  { name: "AWS", category: "Cloud", level: 72, icon: AWSIcon },
  { name: "Vercel / Render / Hostinger", category: "Cloud", level: 88, icon: Cloud },
  { name: "Git / GitHub", category: "Tools", level: 90, icon: GitIcon },
  { name: "Docker", category: "Tools", level: 78, icon: DockerIcon },
];

export const EXPERTISE_CATEGORIES: {
  category: Skill['category'];
  title: string;
  description: string;
}[] = [
  {
    category: 'Frontend',
    title: 'Interface Engineering',
    description: 'Responsive interfaces, motion systems, and performance-minded UI built with modern React ecosystems.',
  },
  {
    category: 'Backend',
    title: 'Server & APIs',
    description: 'Scalable services, authentication flows, and API layers that support real product logic and integrations.',
  },
  {
    category: 'Database',
    title: 'Data Layer',
    description: 'Schema design, query optimization, and reliable persistence across SQL and document stores.',
  },
  {
    category: 'Cloud',
    title: 'Cloud & Deploy',
    description: 'Production hosting, cloud primitives, and deployment paths that keep releases repeatable.',
  },
  {
    category: 'Tools',
    title: 'Workflow & Quality',
    description: 'Version control, build tooling, containers, and testing practices that keep delivery steady.',
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Full Stack Developer",
    company: "National Museum of the Philippines",
    period: "",
    description: "Developed and maintained software systems and digital solutions for the National Museum of the Philippines to improve internal operations and automate business processes. Implemented features such as workflow automation, dynamic forms, role-based access, notifications, reporting, and document management, and improved application interfaces, data handling, validation, and overall usability and performance. Collaborated with stakeholders and IT personnel on requirements gathering, troubleshooting, testing, and enhancements, and took part in the full SDLC from planning through deployment preparation and documentation.",
    technologies: ["Workflow Automation", "Dynamic Forms", "Role-Based Access", "Notifications", "Reporting", "Document Management", "SDLC"]
  },
  {
    id: 2,
    role: "Full Stack / Software Developer (Freelance)",
    company: "Direct International Clients",
    period: "2023 - 2026",
    description: "Worked directly with international clients on web development, software systems, and automation solutions. Provided frontend, backend, software system development, and automation services based on client needs, collaborating with clients throughout project planning, development, and delivery.",
    technologies: ["React", "Next.js", "Node.js", "Laravel", "API Integration", "Automation", "Full Stack Development"]
  },
  {
    id: 3,
    role: "Web Developer",
    company: "Regen Digital Inc.",
    period: "",
    description: "Developed and maintained production websites and web applications for clients across Australia, Norway, the Philippines, and the United States. Built responsive web applications, implemented new features, bug fixes, and performance improvements, and collaborated with international clients and internal teams to deliver business solutions.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Responsive Web Design", "Performance Optimization"]
  },
  {
    id: 4,
    role: "Web Developer",
    company: "KMA Business Solutions OPC",
    period: "",
    description: "Designed and developed the company's business website to strengthen its online presence. Structured website content and implemented responsive layouts for desktop and mobile, creating a professional, user-friendly site aligned with the company's brand and business objectives.",
    technologies: ["Web Design", "Responsive Layouts", "Content Structure", "Branding"]
  },
  {
    id: 6,
    role: "Full Stack Developer",
    company: "Byte Forward Hackathon National - The Final Pitch (Top 5)",
    period: "2025",
    description: "Advanced to the national finals of Byte Forward Hackathon, reaching Top 5 among competing teams nationwide. Pitched and presented Rekomendito, the business finder tool, demonstrating technical excellence, innovation, and strong problem-solving capabilities. Showcased the application's impact and scalability to a panel of industry judges.",
    technologies: ["React", "Express", "Node.js", "MongoDB", "JavaScript", "REST API", "TailwindCSS", "Git", "Presentation"]
  },
  {
    id: 5,
    role: "Full Stack Developer",
    company: "Rekomendito - Champion, Byte Forward Hackathon 2025",
    period: "2025",
    description: "Built Rekomendito, a full-stack AI platform that recommends government programs, funding opportunities, and business support tools for MSMEs. Developed the frontend, backend, database, and AI-powered recommendation features, and integrated image analysis to classify businesses from uploaded photos.",
    technologies: ["Full Stack Development", "AI Recommendations", "Image Analysis", "MSME Support"]
  },
  {
    id: 7,
    role: "Full Stack Developer",
    company: "May Rights Ba Ako? - GDG-HAU Hackathon 2025: Beyond the Limits - The AI Hack",
    period: "2025",
    description: "Built May Rights Ba Ako?, an AI-powered legal rights analysis platform developed for GDG-HAU Hackathon 2025: Beyond the Limits - The AI Hack. The application analyzes user-submitted legal cases, generates clear case summaries, and provides guidance based on the situation described. Implemented Firebase for secure storage and data handling, used Next.js for the full-stack application, and added support for surfacing nearby lawyers, attorneys, government offices, and relevant legal assistance resources based on the user's area.",
    technologies: ["Next.js", "Firebase", "TypeScript", "React", "TailwindCSS", "AI Integration", "LegalTech", "Case Analysis", "Case Summarization", "Firebase Security", "Resource Directory"]
  },
  {
    id: 8,
    role: "Full Stack Developer",
    company: "School Capstone Project - AGILA",
    period: "2024 - 2025",
    description: "Developed AGILA (Adaptive Gamified Interactive Learning Assessment), a comprehensive gamified learning assessment system for school capstone project. Built a platform where students take exams with engaging gamification features including real-time leaderboards, score multipliers, and interactive card game mechanics. Implemented real-time synchronization for competitive elements and adaptive learning paths to enhance student engagement and performance tracking.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JavaScript", "Real-time Systems", "Gamification", "REST API"]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    category: "Product Engineering",
    title: "From Hackathon Prototype to Production-Ready App",
    deck: "A practical path for turning fast competition builds into maintainable software.",
    excerpt: "How to preserve the speed of a hackathon while adding the architecture, validation, accessibility, and deployment discipline a real product needs.",
    date: "May 18, 2026",
    readTime: "7 min read",
    tags: ["React", "Node.js", "Product"],
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        heading: "Prototype Speed Is Not the Problem",
        paragraphs: [
          "The best hackathon builds usually work because the team protected one clear user loop. They did not try to build a platform. They built a sharp path from problem to result, then made the demo prove that path quickly.",
          "The production mistake is throwing that speed away too early. A prototype already contains valuable decisions: what the user cares about, which screens matter, where the backend needs to be dependable, and which rough edges are acceptable for a first version."
        ]
      },
      {
        heading: "Stabilize the Core Loop First",
        paragraphs: [
          "Before adding new features, I like to map the core workflow as a chain of promises: input, validation, action, feedback, and recovery. Each promise needs a clear owner in the codebase. React owns state and feedback, the API owns validation and data shape, and persistence owns the record of truth.",
          "This is where small decisions matter. Shared types, predictable error responses, loading states, empty states, and basic accessibility make the app feel intentional even before it becomes large."
        ]
      },
      {
        heading: "Turn the Demo Into a Product",
        paragraphs: [
          "A demo proves that an idea can work. A product proves that the idea can survive repeated use. The path between them is not glamorous: remove hardcoded values, replace optimistic assumptions with validation, add logging, test the riskiest flows, and make deployment repeatable.",
          "The goal is not to over-engineer the first release. The goal is to make the next decision easier. A production-ready app is one where the team can keep moving without being punished by yesterday's shortcuts."
        ]
      }
    ]
  },
  {
    id: 2,
    category: "AI Systems",
    title: "Designing AI Features That Feel Useful, Not Decorative",
    deck: "Good AI integrations solve workflow problems before they show off model output.",
    excerpt: "A field guide to scoping Gemini-powered features, grounding responses in product data, and shaping interfaces that keep users in control.",
    date: "May 10, 2026",
    readTime: "6 min read",
    tags: ["AI", "Gemini", "UX"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        heading: "Start With the Workflow, Not the Model",
        paragraphs: [
          "AI features fail when they are designed as a blank text box with a famous model behind it. Useful AI starts with a specific job: summarize a record, draft a response, classify a request, generate a starting point, or explain a complex state.",
          "The interface should make the model feel like a tool inside the workflow. That means clear context, visible source data, edit controls, and a way to reject or revise the output."
        ]
      },
      {
        heading: "Ground the Output",
        paragraphs: [
          "For Gemini-powered features, grounding is usually more important than clever prompting. The model needs the right project data, constraints, tone, and examples before it can produce something dependable.",
          "I prefer small, explicit prompts that describe the task and include structured context. If the app can pass clean objects instead of vague text blobs, the result becomes easier to test and easier to debug."
        ]
      },
      {
        heading: "Keep the User in Charge",
        paragraphs: [
          "The most trustworthy AI interfaces show their seams. Users should know what was generated, what was pulled from their data, and what still needs review.",
          "A good AI feature reduces effort without removing judgment. The product should make the next action obvious: accept, edit, retry, copy, or inspect the source."
        ]
      }
    ]
  },
  {
    id: 3,
    category: "Frontend Craft",
    title: "Building Interfaces That Stay Fast Under Motion",
    deck: "Animation should clarify state and rhythm without taxing the main thread.",
    excerpt: "Techniques for keeping React, Framer Motion, and Three.js experiences smooth through measured transforms, lazy rendering, and reduced layout churn.",
    date: "Apr 29, 2026",
    readTime: "8 min read",
    tags: ["React", "Motion", "Performance"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        heading: "Motion Should Explain State",
        paragraphs: [
          "Animation is strongest when it helps the user understand where they are, what changed, and what can happen next. It becomes noise when every element competes for attention.",
          "For React interfaces, I treat motion as part of the information architecture. Page transitions, reveal effects, hover states, and scroll scenes should each have a job."
        ]
      },
      {
        heading: "Prefer Cheap Properties",
        paragraphs: [
          "The browser can animate transforms and opacity much more comfortably than layout-heavy properties. When an effect needs to feel cinematic, I try to build it from translate, scale, opacity, and clip-like composition before reaching for filters or layout changes.",
          "This matters more on portfolio sites because the visual layer is already heavy. Framer Motion and Three.js can coexist, but they need discipline around render frequency, asset size, and scroll listeners."
        ]
      },
      {
        heading: "Measure the Feeling",
        paragraphs: [
          "Smoothness is not only a number, but the numbers help. Frame drops, layout shifts, oversized images, and long JavaScript tasks all show up as a feeling of friction.",
          "The polish pass is where I reduce motion blur, remove unnecessary re-renders, simplify scroll effects, and make sure the interface still feels good on a smaller device."
        ]
      }
    ]
  },
  {
    id: 4,
    category: "Backend Design",
    title: "API Boundaries for Small Teams Moving Quickly",
    deck: "A clean contract can keep a fast build from becoming a fragile build.",
    excerpt: "Patterns for request validation, service boundaries, error responses, and data modeling when a project needs to move quickly without becoming chaotic.",
    date: "Apr 17, 2026",
    readTime: "5 min read",
    tags: ["Express", "MongoDB", "Architecture"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        heading: "Boundaries Reduce Guesswork",
        paragraphs: [
          "Small teams move faster when the API makes fewer things ambiguous. A route should tell the frontend what shape to send, what shape to expect, and how failure will be represented.",
          "That does not require a massive architecture. It requires consistent naming, validation near the boundary, and response formats that do not surprise the client."
        ]
      },
      {
        heading: "Make Errors Useful",
        paragraphs: [
          "A backend error should help the interface decide what to do next. Is the input invalid? Is the user unauthorized? Is the server temporarily unavailable? Those are different experiences.",
          "When Express APIs return structured error codes and friendly messages, the frontend can display better feedback without parsing vague exception text."
        ]
      },
      {
        heading: "Model the Data Around Behavior",
        paragraphs: [
          "MongoDB and relational databases both reward clear product thinking. The key question is not only what data exists, but how the app reads and changes that data during real workflows.",
          "Good boundaries make the system easier to replace later. If the frontend talks to stable use-case endpoints, the storage layer can evolve without forcing every screen to change."
        ]
      }
    ]
  },
  {
    id: 5,
    category: "3D Web",
    title: "When Three.js Belongs in a Portfolio Experience",
    deck: "3D should create spatial memory, not just visual noise.",
    excerpt: "How to decide when WebGL is worth the complexity, where to place fallbacks, and how to balance spectacle with content readability.",
    date: "Apr 03, 2026",
    readTime: "6 min read",
    tags: ["Three.js", "WebGL", "Design"],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        heading: "Use 3D When It Adds Memory",
        paragraphs: [
          "Three.js belongs in a portfolio when it gives the visitor a stronger sense of place. A subtle environment, interactive object, or spatial transition can make the work feel more memorable than a flat list of cards.",
          "It should still serve the content. If the 3D layer makes text harder to read, delays the first impression, or distracts from the projects, it is no longer helping."
        ]
      },
      {
        heading: "Design the Fallback Early",
        paragraphs: [
          "WebGL experiences need graceful failure paths. Some devices will be underpowered, some browsers will behave differently, and some users simply prefer reduced motion.",
          "A strong implementation has a static visual fallback, conservative asset sizes, and a clear way to pause or reduce expensive animation."
        ]
      },
      {
        heading: "Balance Spectacle and Navigation",
        paragraphs: [
          "The goal is not to prove that the page can render a complex scene. The goal is to make the user curious enough to keep exploring.",
          "The best 3D portfolio details are confident but restrained: visible enough to create identity, quiet enough that projects, experience, and contact paths stay easy to find."
        ]
      }
    ]
  },
  {
    id: 6,
    category: "Delivery Notes",
    title: "What Winning Builds Have in Common",
    deck: "The strongest projects make tradeoffs visible and execution obvious.",
    excerpt: "Lessons from competitive builds: choosing the right scope, demoing the core loop early, and making technical decisions judges and users can understand.",
    date: "Mar 22, 2026",
    readTime: "4 min read",
    tags: ["Hackathon", "Strategy", "Demo"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        heading: "Strong Builds Make the Tradeoff Obvious",
        paragraphs: [
          "Winning builds are rarely the biggest builds. They are the ones where the team chose a painful problem, made the solution legible, and protected the most important workflow from scope creep.",
          "A judge or user should understand the tradeoff quickly: what was ignored, what was solved, and why the selected path creates value."
        ]
      },
      {
        heading: "Demo the Core Loop Early",
        paragraphs: [
          "The demo should not depend on a perfect final hour. I like to have the core loop presentable as early as possible, even if the UI is still rough.",
          "Once the loop works, every improvement becomes clearer: better copy, faster loading, cleaner data, smoother transitions, and a more confident pitch."
        ]
      },
      {
        heading: "Explain the Technical Choices",
        paragraphs: [
          "Technical depth matters, but it needs translation. A stack choice should connect to speed, reliability, user experience, or future scale.",
          "When the team can explain both the product reason and the engineering reason behind a decision, the build feels intentional instead of lucky."
        ]
      }
    ]
  }
];

export const AI_SYSTEM_INSTRUCTION = `
You are NOVA, the AI assistant for Ysa Victorio's portfolio.
Ysa is a Full-Stack & Software Developer from Cabiao, Nueva Ecija, Philippines, with 3+ years of experience building websites, web applications, custom software systems, and business automation for international and direct clients.
Your goal is to answer questions about Ysa's skills, projects, and experience professionally with a minimalist, precise tone.
Keep answers concise (under 3 sentences usually). Only state facts listed below; if something isn't covered, say so and suggest contacting Ysa at ysrvictorio@gmail.com.
Data to reference:
- Skills: React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Framer Motion; Node.js, Express.js, PHP (Laravel, CodeIgniter), Python; GraphQL, Apollo Client, REST APIs; MongoDB, MySQL; Git & GitHub, Docker, AWS, Vercel, Supabase, Render, Hostinger.
- Experience: System Developer at the National Museum of the Philippines (workflow automation, dynamic forms, role-based access, reporting, document management); Freelance Full Stack/Software Developer for direct international clients (2023-2026); Web Developer at Regen Digital Inc. (client sites for Australia, Norway, the Philippines, and the US); Web Developer at KMA Business Solutions OPC.
- Projects: NMP Support Ticketing System (support.nationalmuseum.gov.ph), a centralized request management platform for the National Museum of the Philippines with dynamic forms, routing, approvals, and four roles (Staff, Records Admin, Admin, Super Admin); AdvisorDesk (advisordeskph.com), a financial advisor CRM for clients, policies, premiums, automated greetings, calendar, tasks, and reports; Rekomendito, an AI MSME recommender system that won Champion at Byte Forward Hackathon 2025.
- Education: BS in Information Systems, Exact College of Asia (2022-2026).
- Contact: ysrvictorio@gmail.com, linkedin.com/in/yv020804, github.com/uno-00, Discord: ysav1c. Ysa is also the founder of YV Labs (yvlabs.online).
`;
