
# Simple CRM - Modern Client Management Dashboard

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![React](https://img.shields.io/badge/React-18+-61DAFB.svg) ![TypeScript](https://img.shields.io/badge/TypeScript-4.9+-3178C6.svg) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0+-06B6D4.svg)

## 🚀 Live Demo

Experience the application live at: **[doodax.com](https://doodax.com/tools/simple-crm-dashboard/index.html)** 🚀

## Overview

**Simple CRM** is a high-performance, single-page React application designed to streamline client relationship management for small businesses and freelancers. Built with a focus on user experience (UX) and clean code, it demonstrates the power of modern web technologies without the need for a complex backend infrastructure.

The application leverages the browser's **Local Storage** to persist data, effectively simulating a database connection (like Firebase Firestore) while ensuring total data privacy on the client side.

## Key Features

*   **📱 Fully Responsive Interface:** A "mobile-first" design ensures seamless operation across desktops, tablets, and smartphones.
*   **✨ Modern Cosmic UI:** Features an immersive, animated nebula background with glassmorphism effects for a premium user feel.
*   **🛠️ Complete CRUD Operations:** Create, Read, Update, and Delete contacts and tasks with intuitive modal interactions.
*   **💾 Local Data Persistence:** Instant save/load functionality using Local Storage API.
*   **🔍 SEO Optimized:** Includes comprehensive Schema.org JSON-LD, meta tags, and semantic HTML structure.
*   **⚡ High Performance:** Built on Vite + React 19 for lightning-fast load times.

## Project Structure

```
simple-crm/
├── public/                 # Static assets
│   ├── favicon.svg         # App Icon
│   ├── robots.txt          # Crawler instructions
│   ├── sitemap.xml         # Site map
│   └── index.html          # HTML Entry point
├── src/
│   ├── components/         # React Components
│   │   ├── CRMTool.tsx     # Main Dashboard Logic
│   │   └── ThemeLayout.tsx # Layout, Modal & Background System
│   ├── utils/              # Utilities
│   │   ├── LocalStorageManager.ts
│   │   └── SeoArticle.tsx  # Long-form content component
│   ├── App.tsx             # Root Component
│   ├── index.tsx           # Entry File
│   └── types.ts            # TypeScript Definitions
└── README.md               # Project Documentation
```

## Getting Started

### Prerequisites
- Node.js (v16.0.0 or higher)
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/hsinidev/simple-crm.git
    cd simple-crm
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run Development Server:**
    ```bash
    npm run start
    ```

4.  **Build for Production:**
    ```bash
    npm run build
    ```

## Technology Stack

-   **Frontend Library:** React 19
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS
-   **State Management:** React Hooks (`useState`, `useEffect`, `useCallback`)
-   **Storage:** Window.localStorage

## Contributing

Contributions are welcome! Please fork the repository and create a pull request with your features or fixes.

## License

Distributed under the MIT License. See `LICENSE` for more information.

---
**Powered by [HSINI MOHAMED](https://github.com/hsinidev)**
