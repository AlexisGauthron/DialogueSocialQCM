# Project Context - ReviseING Dialogue Social

> This file defines the identity of the project. Update it once during setup, then rarely change it.
> It is the "constitution" — the stable foundation that all agents reference.

## Project Identity

A static web application for ING4 students to revise the "Dialogue Social" course (N. Dacher). Features interactive QCM quizzes, flashcards, and a chronological timeline covering French social law from 1791 to 2017. Deployed on Vercel, publicly accessible, no authentication required.

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Frontend | Next.js 15 (App Router) | SSG for zero-cost Vercel hosting, React ecosystem |
| Styling | Tailwind CSS 4 | Rapid UI development, responsive by default |
| Data | Static JSON files | No backend needed, all content pre-defined |
| State | localStorage | Persist scores/progress client-side, no database |
| Hosting | Vercel (free tier) | Zero config deployment, excellent Next.js support |
| Animation | Framer Motion | Smooth timeline and card flip animations |

## Core Constraints

- Zero cost: no paid APIs, no database, no backend — Vercel free tier only
- All content is pre-defined in JSON — no AI generation at runtime
- Must work on mobile (students revise on their phones)
- Static site generation (SSG) for instant loading
- No authentication — public URL shared with the class

## Target Users

| User Type | Description | Key Needs |
|-----------|-------------|-----------|
| ING4 Student | Engineering student preparing for the Dialogue Social QCM exam | Quick revision, self-assessment, visual chronology |

## What This Project Is NOT

- Not a general-purpose learning platform
- Not a multi-course LMS
- Not an AI-powered tutor
- Not a collaborative tool (no user accounts, no shared scores)
