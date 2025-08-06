# Paired Creative Talent - Headhunting Agency Website

This is a responsive, single-page marketing website for "Paired Creative Talent," a fictional headhunting agency specializing in creative and design roles. The project is built with a modern tech stack and showcases a professional and visually appealing design.

## Tech Stack & Frameworks

This project is built using a curated set of modern web technologies:

- **Framework**: [Next.js](https://nextjs.org/) (using the App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)
- **3D Graphics**: [Three.js](https://threejs.org/)

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── src
│   ├── app         # Main application routes and pages
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Main landing page component
│   │   └── globals.css   # Global styles and Tailwind directives
│   ├── components  # Reusable React components
│   │   ├── ui          # Shadcn UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── ...         # Other custom components
│   └── lib         # Utility functions
│       └── utils.ts    # Tailwind CSS classname merging utility
├── public          # Static assets (images, fonts, etc.)
├── package.json    # Project dependencies and scripts
├── next.config.ts  # Next.js configuration
└── tailwind.config.ts # Tailwind CSS configuration
```

## Getting Started

Follow these instructions to set up and run the project on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd <project-directory>
    ```
3.  **Install the dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server and view the application in your browser, run the following command:

```bash
npm run dev
```

This will start the application on `http://localhost:9002`. You can open this URL in your web browser to see the website. The application will automatically reload if you make any changes to the source files.

### Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This command will generate an optimized version of the application in the `.next` directory. You can then start the production server with:

```bash
npm run start
```
