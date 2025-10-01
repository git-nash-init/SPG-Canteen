# SPG Grocer Connect

A modern e-commerce web application for SPG Canteen, built with React, TypeScript, and Tailwind CSS.

## Features

- Modern and responsive design with dark/light mode support
- Product catalog with search and filtering
- Shopping cart functionality
- Category-based browsing
- Admin dashboard for product management
- Mobile-friendly interface

## Getting Started

To run this project locally, follow these steps:

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd spg-grocer-connect-main

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint for code quality checks

## Technology Stack

This project is built with modern web technologies:

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **shadcn/ui** - Beautiful and accessible UI components
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons

## Design System

The application uses a modern design system with:

- **Primary Color**: Vibrant Blue (#0072F5)
- **Secondary Color**: Coral Orange (#FF6A3D)
- **Accent Color**: Mint Green (#A2E6C0)
- **Neutral Colors**: Light Grey (#F2F2F2) and Dark Charcoal (#333333)
- **Typography**: Inter and Roboto font families
- **Dark/Light Mode**: Full theme switching support

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # shadcn/ui components
│   ├── layout/       # Layout components (Navbar, Footer)
│   ├── home/         # Home page specific components
│   └── product/      # Product related components
├── contexts/         # React contexts (Cart, Theme)
├── data/            # Static data and mock APIs
├── pages/           # Page components
├── lib/             # Utility functions
└── assets/          # Images and static assets
```
