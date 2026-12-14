# SANAD (سند)

**A space for listening, prevention and solidarity**
*information · testimonies · mutual support · guidance to help*

SANAD ("support" in Arabic) is a bilingual (Arabic RTL / French) web app prototype for women in Tunisia, whether or not they are facing violence. It brings together information, anonymous testimonies, community support and guidance to help services in one privacy-first experience.

> **SANAD is not an emergency service.** In case of immediate danger, call **1899** (the national toll-free line) or the emergency services.
> This is an academic prototype: all personas, testimonies and associations shown are fictional, and no real data is collected.

## About the project

SANAD was designed following a user-centered design process (ISO 9241-210) at the École Nationale d'Ingénieurs de Carthage (ENICarthage), by Mohamed Amine OUNELLI and Bacem SAKJI. The process covers a user model, five personas, four storyboards and a hierarchical task analysis. The prototype was built with Figma Make.

## Features

| Space | What it offers |
|---|---|
| **Learn** | Short lessons (text and audio), concrete examples, reflection quizzes with no diagnosis |
| **Stories** | Anonymous reading and publishing, content warnings, help removing identifying details, review before publication |
| **Community** | Moderated discussions, support groups, campaigns and events |
| **Get Help** | A "Need help" button on every screen, an association directory, a minimal contact request |
| **Know Your Rights** | Plain-language summaries, step-by-step procedures, collapsible legal references |
| **My Space** | Pseudonym, saved content, drafts, privacy settings and neutral notifications |
| **Association Dashboard** | Organization profile, resource publishing, request handling, anonymous statistics |

## Design principles

- **Quick exit**: one button returns to a neutral page, without ever promising to erase device traces.
- **Anonymous by default**: reading without an account, pseudonym only, optional email.
- **Arabic (RTL) and French**: switch language at any time.
- **Supportive language**: never diagnostic, never blaming.
- **Mobile first**: light, with one goal per screen.
- **Honesty**: clear statements about the limits of anonymity and trace removal.

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS

## Getting started

From the project folder:

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

To create a production build:

```bash
npm run build
```
