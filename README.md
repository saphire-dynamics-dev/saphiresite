#Saphire Dynamic Solutions Apex Solutions Website

A pixel-perfect, responsive website for Apex Solutions built with React and Vite.

## Features

- Pixel-perfect implementation based on design
- Fully responsive for all device sizes
- Modular component architecture
- BEM naming convention for CSS
- Optimized for performance

## Tech Stack

- React (Functional Components with Hooks)
- Vite (Build Tool)
- CSS/SCSS for styling
- React Icons for iconography
- React Router for routing (if needed)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/apex-solutions.git
cd apex-solutions
```

2. Install dependencies:
```bash
npm install
# or
yarn
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and visit http://localhost:3000

## Project Structure

```
apex-solutions/
├── public/               # Static assets
├── src/
│   ├── components/       # Reusable UI components
│   ├── layouts/          # Layout components
│   ├── pages/            # Page components
│   ├── styles/           # Global styles and variables
│   ├── App.jsx           # Main App component
│   └── main.jsx          # Entry point
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
├── package.json          # Project dependencies and scripts
└── vite.config.js        # Vite configuration
```

## Development

### Code Style

This project uses ESLint and Prettier for code linting and formatting:

```bash
# Run ESLint
npm run lint

# Format code with Prettier
npm run format
```

### Building for Production

```bash
npm run build
# or
yarn build
```

The build output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
# or
yarn preview
```

## Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: ≥ 1024px

## License

This project is licensed under the MIT License - see the LICENSE file for details.