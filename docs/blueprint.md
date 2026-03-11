# **App Name**: ChatStream Viewer

## Core Features:

- User Authentication: Allow users to log in with email and password using Firebase Authentication to securely access chat logs. Only authenticated users will be able to view data.
- Conversation List Display: Display a scrollable list of unique conversation IDs from the Firestore 'conversations' collection, enabling users to select a specific chat session for viewing.
- Chat Log Viewer: Fetch and display the full message history for a selected conversation, showing each message's 'content', 'role' (e.g., user, assistant), and 'createdAt' timestamp.
- Clear Role Differentiation: Visually distinguish messages based on their 'role' (e.g., user, assistant) within the chat log using distinct styling for improved readability.
- Intuitive Navigation: Provide a simple and intuitive way to navigate between the list of available conversations and the detailed view of an individual chat log.

## Style Guidelines:

- A light color scheme will be used to emphasize clarity and readability, ideal for reviewing text-heavy content.
- Primary color: A professional and calming blue (#3966AC). This hue instills a sense of security and clarity, setting a focused tone for data review.
- Background color: A very light, desaturated blue-grey (#ECF0F4). This choice maintains visual harmony with the primary color while providing a clean, unobtrusive backdrop for text.
- Accent color: A vibrant yet harmonious cyan (#60CCED). This bright hue provides excellent contrast and will be used for interactive elements and highlights, guiding user attention effectively.
- Headline and body font: 'Inter' (sans-serif) will be used throughout the application. Its modern, objective, and highly readable characteristics make it perfect for presenting clear and functional information such as chat logs.
- Utilize simple, outline-based icons for navigation and key actions. This minimalist approach will enhance ease of recognition and maintain the app's clean aesthetic.
- Employ a structured and responsive two-column layout, with a persistent sidebar for conversation listing and a main content area for detailed chat logs. This ensures optimal readability and ease of navigation across devices.
- Incorporate subtle, clean transitions for UI elements such as panel expansions or content loading. Animations will be minimal, designed to enhance user experience without distraction.