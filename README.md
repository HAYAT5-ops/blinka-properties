# Blinka Properties v2

**Connect in a blink.**

Blinka Properties is a modern real estate marketplace designed to connect property seekers with property owners, agents, and developers across Ethiopia.

The platform enables users to discover properties for sale or rent, explore property details, communicate with listers, and manage their property listings through a unified digital experience.

The project consists of three main applications — a public web application, a mobile application, and an administrative console powered by a shared backend API.

---

## Project Objectives

- Provide a reliable platform for discovering properties across Ethiopia.
- Make it easier for owners, agents, and developers to publish and manage listings.
- Enable buyers and renters to search, filter, save, and contact property listers.
- Provide administrators with tools to review listings, manage users, and maintain platform quality.
- Deliver a consistent and accessible experience across web and mobile platforms.
- Support both English and Amharic languages.

## Applications

| Application | Description |
|---|---|
| Web Application | Public marketplace for discovering properties and managing user accounts. |
| Mobile Application | Mobile experience for property discovery, communication, and listing management. |
| Admin Console | Internal dashboard for listing reviews, user management, verification, and platform administration. |
| Backend API | Shared services, business logic, authentication, and data management. |
| Background Worker | Handles media processing, notifications, scheduled jobs, and other background tasks. |

## Technology Stack

### Web Application
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- TanStack React Query
- Zod
- next-intl

### Mobile Application
- Flutter
- Dart
- flutter_bloc
- go_router
- Dio
- Drift
- Firebase Cloud Messaging

### Admin Console
- React 19
- Vite 6
- TypeScript
- Tailwind CSS 4
- TanStack Query and Table
- Recharts

### Backend and Infrastructure
- Node.js 22
- Express 5
- TypeScript
- Prisma ORM
- MySQL 8
- Redis
- BullMQ
- Socket.IO
- Object Storage

## Project Architecture

The project follows a monorepo architecture, keeping all applications and shared packages in one repository.

```text
blinka-properties-v2/
│
├── apps/
│   ├── web/          # Public web application
│   ├── mobile/       # Flutter mobile application
│   ├── admin/        # Administrative console
│   ├── api/          # Backend API
│   └── worker/       # Background jobs
│
├── packages/
│   ├── tokens/       # Shared design tokens
│   ├── ui/           # Shared UI components
│   ├── contracts/    # API contracts and schemas
│   ├── db/           # Database package
│   ├── domain/       # Shared business logic
│   ├── config/       # Shared configurations
│   └── brand/        # Brand assets and resources
│
├── docs/             # Project documentation
├── README.md
└── package.json
```

## Development Roadmap

Development follows the release roadmap defined in the Blinka Properties V2 Master Plan.

| Release | Focus | Duration |
|---|---|---|
| R0 | Foundations | 4 weeks |
| R1 | Initial Launch | 12 weeks |
| R2 | Growth and Advanced Features | 8 weeks |
| R3 | Payments and Advanced Map | 6 weeks |

### R0 — Foundations
- Repository and development environment setup.
- Shared design tokens and UI components.
- API contracts and code generation.
- Authentication foundation.
- Media upload pipeline.
- CI/CD and development environments.

### R1 — Initial Launch
- Property discovery and search.
- Property details.
- User accounts and authentication.
- Property listing management.
- Favorites and messaging.
- Notifications.
- Administrative listing review.
- Initial payment workflow through bank transfer and receipt review.

### R2 — Growth
- Saved searches and alerts.
- Listing insights.
- Developer profiles and workspace.
- Blinka Managed services.
- Advanced reporting and administration.

### R3 — Payments and Map
- Telebirr and Chapa integrations.
- Advanced map experience.
- Map clustering, price markers, and area-based search.

## Core User Roles

- **Guest:** Browse and search available properties.
- **Buyer/Renter:** Save properties, communicate with listers, and manage saved searches.
- **Owner:** Create and manage property listings.
- **Agent:** Manage property listings and agent profile.
- **Developer:** Manage company-related properties and projects.
- **Administrator:** Review listings, manage users, and oversee platform operations.

## Design Principles

The project follows the official Blinka brand and design guidelines:

- Trust and transparency.
- Simple and accessible interfaces.
- Mobile-friendly and responsive layouts.
- English and Amharic language support.
- Consistent design tokens and reusable components.
- Performance suitable for users on slower networks.

## Team Collaboration

This project is developed collaboratively by a three-member development team.

We follow a branch-based Git workflow:

1. Keep `main` stable.
2. Create a separate feature branch for each task.
3. Commit changes with meaningful messages.
4. Open pull requests for review.
5. Test and review changes before merging into `main`.

## Documentation

The project follows the **Blinka Properties V2 Master Plan**, which serves as the primary technical and functional reference for development.

All implementation decisions, feature requirements, architecture, and development milestones should remain aligned with the approved documentation.

---

**Blinka Properties V2 — Connect in a blink.**
