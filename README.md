# Edugrow ChatLogs

A secure administrative viewer for monitoring and auditing AI-driven chat interactions stored in Firestore.

## Features

- **Real-time Monitoring**: Live sync with Firestore to view active and historical chat sessions.
- **Secure Access**: Protected by Firebase Authentication with administrative role-based access control.
- **Audit Trails**: Detailed message logs including role identification (User, Assistant, System) and timestamps.
- **Rich Content**: Support for Markdown rendering within chat messages for improved readability.
- **Responsive Design**: Optimized for both desktop and mobile devices with a flexible sidebar navigation.
- **Modern UI**: Styled with a custom brand palette (Bright Blue, Deep Navy, White) using Tailwind CSS and ShadCN components.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Components**: ShadCN UI
- **Backend**: Firebase (Firestore & Authentication)
- **AI Integration**: Genkit (Ready for future expansions)
- **Icons**: Lucide React
- **Typography**: Poppins (Body) & Acumin Variable Concept (Headings)

## Getting Started

To get started with the development:
1. Ensure your Firebase configuration is correctly set in `src/firebase/config.ts`.
2. Deploy the Firestore rules provided in `firestore.rules` to your Firebase project.
3. Run `npm run dev` to start the local development server.
