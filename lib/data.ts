import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import TCP from "@/public/tcp.png";
import UserManagement from "@/public/User-mgmt.png";
import SCCalendar from "@/public/SC-Calendar.png";
import WemindGo from "@/public/wemindgo.png";
import Codeez from "@/public/codeez.png";
import N8nLeadGen from "@/public/n8n-lead-gen.png";
import N8nWebhook from "@/public/n8n-webhook.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Frontend Engineer",
    location: "Whitelotus Corporation, Indore, MP",
    description:
      "Architected wemindGo frontend from scratch with Next.js, TypeScript, and TanStack Query in a 6-member team, supporting manual invoicing and eFaktura-to-SEF (Serbian e-invoicing) sync. Standardized server-state management via TanStack Query (caching, invalidation, loading states, error boundaries). Engineered multilingual support with next-intl across Serbian, Russian, and English locales. Containerized via Docker and deployed on AWS EC2, serving static assets via S3 and images via ECR.",
    icon: React.createElement(MdWork),
    date: "Sep 2025 – Present",
  },
  {
    title: "Frontend Developer",
    location: "Dream Cyber Infoway, Indore, MP",
    description:
      "Engineered The Credit Pros enterprise admin dashboard from scratch in an 8-member team using React.js, Next.js, TypeScript, Redux Toolkit, and Material UI with RBAC authentication. Built an interactive visual workflow builder with React Flow and dynamic query filtering with React Query Builder. Implemented schema-driven form validation with React Hook Form and Zod, managed server-state sync with RTK Query, built Codeez LMS admin dashboard, and authored unit tests with Jest.",
    icon: React.createElement(FaReact),
    date: "Jul 2023 – Jun 2025",
  },
  {
    title: "Full-Stack Developer",
    location: "Leogic Technologies, Indore, MP",
    description:
      "Developed full-stack web applications end-to-end using React, Redux, Tailwind CSS, Node.js, Express.js, and MongoDB. Designed RESTful APIs and optimized MongoDB queries while building a modular CMS-backed consultancy platform for portfolios, services, and client inquiries.",
    icon: React.createElement(CgWorkAlt),
    date: "Jun 2022 – Jul 2023",
  },
] as const;

export const projectsData = [
  {
    title: "wemindGo — Serbian e-Invoicing Platform",
    description:
      "Production invoice management SaaS supporting manual billing workflows and real-time eFaktura-to-SEF (Serbian government e-invoicing) synchronization. Engineered standardized TanStack Query caching, next-intl multilingual localization (Serbian, Russian, English), and Docker containerized deployment on AWS EC2 with S3 & ECR.",
    tags: ["Next.js", "TypeScript", "TanStack Query", "next-intl", "Docker", "AWS (EC2/S3/ECR)"],
    imageUrl: WemindGo,
    liveUrl: "https://app.wemind-go.com",
    gitUrl: "",
    featured: true,
    company: "Whitelotus Corp",
    category: "Enterprise SaaS",
  },
  {
    title: "The Credit Pros — Enterprise Admin Dashboard",
    description:
      "Mission-critical enterprise dashboard engineered in an 8-member team. Features granular RBAC authentication, an interactive visual workflow builder with React Flow, dynamic query filtering with React Query Builder, and type-safe form validation using React Hook Form + Zod with RTK Query synchronization.",
    tags: ["React Flow", "React Query Builder", "Next.js", "TypeScript", "Redux Toolkit", "RTK Query", "Material UI", "Zod"],
    imageUrl: TCP,
    liveUrl: "https://portal.dev.thecreditpros.com",
    gitUrl: "",
    featured: true,
    company: "Dream Cyber Infoway",
    category: "Enterprise SaaS",
  },
  {
    title: "Lead Generation Automation Agent",
    description:
      "Autonomous n8n workflow agent extracting targeted business leads from Google Maps. Implements automated schema normalization with Zod, logs deduplicated structured records to Google Sheets, and triggers dynamic personalized cold email outreach sequences.",
    tags: ["n8n", "Workflow Automation", "Google Maps API", "Google Sheets", "Email Outreach", "Webhooks"],
    imageUrl: N8nLeadGen,
    liveUrl: "",
    gitUrl: "https://github.com/Raman-Nagar",
    featured: true,
    company: "AI & Automations",
    category: "AI & Automation",
  },
  {
    title: "Webhook Form Automation Pipeline",
    description:
      "Event-driven n8n workflow pipeline triggered by form-submission webhooks. Features cryptographic payload authentication, condition-based branching logic, downstream REST API routing, and instant team alerting under 50ms latency.",
    tags: ["n8n", "Event-Driven", "Webhooks", "REST APIs", "Payload Validation", "Automation"],
    imageUrl: N8nWebhook,
    liveUrl: "",
    gitUrl: "https://github.com/Raman-Nagar",
    featured: true,
    company: "AI & Automations",
    category: "AI & Automation",
  },
  {
    title: "Codeez — LMS Admin Dashboard",
    description:
      "Internal LMS enterprise admin portal covering course management, lead lifecycles, trainer allocations, student reviews, and moderation. Full-stack implementation with Next.js, Redux, Tailwind CSS, Node.js, Express, Prisma, and MongoDB.",
    tags: ["Next.js", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "Prisma", "MongoDB"],
    imageUrl: Codeez,
    liveUrl: "",
    gitUrl: "",
    featured: false,
    company: "Dream Cyber Infoway",
    category: "Enterprise SaaS",
  },
  {
    title: "Role-based User Management (RBAC)",
    description:
      "Production-ready authentication system featuring user profile controls, role-based UI rendering, session guards, and email verification. Built with React, TypeScript, ShadCN UI, TanStack Query, React Hook Form, and Zod.",
    tags: ["React.js", "TypeScript", "ShadCN UI", "TanStack Query", "React Hook Form", "Zod"],
    imageUrl: UserManagement,
    liveUrl: "https://user-management-frontend-swart.vercel.app/",
    gitUrl: "https://github.com/Raman-Nagar/user-management-frontend",
    featured: false,
    company: "Open Source",
    category: "Open Source",
  },
  {
    title: "Social Media Content Calendar",
    description:
      "Interactive social media publishing calendar supporting multi-date scheduling, category filters, engagement metric tracking, and instant Excel report exports.",
    tags: ["React", "Next.js", "Tailwind CSS", "Radix UI", "Excel Export"],
    imageUrl: SCCalendar,
    liveUrl: "https://social-media-content-calendar-seven.vercel.app",
    gitUrl: "https://github.com/Raman-Nagar/social-media-content-calendar",
    featured: false,
    company: "Open Source",
    category: "Open Source",
  },
] as const;

export const skillsData = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React.js",
  "Next.js",
  "React Flow",
  "React Query Builder",
  "TanStack Query",
  "Redux Toolkit",
  "RTK Query",
  "React Hook Form",
  "Zod",
  "next-intl",
  "Tailwind CSS",
  "Material UI",
  "ShadCN UI",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "Prisma",
  "REST APIs",
  "RBAC",
  "Docker",
  "AWS (EC2, ECR, S3)",
  "Jest",
  "Git",
  "GitHub Actions",
  "GitLab CI",
  "n8n Workflow Automation",
  "Cursor",
  "Claude",
  "OpenAI Codex",
  "Webhooks",
  "Postman",
  "Figma",
] as const;
