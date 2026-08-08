# AGENTS.md

## Project Overview
Verdant Inventory - Botanical Specimen Management System with natural tones aesthetic. Thai-language UI.

## Tech Stack
- React + TypeScript + Vite
- Tailwind CSS (custom color palette: `#F5F5F0`, `#5A5A40`, `#8DA08A`, `#D27D56`, etc.)
- React Context for state management
- lucide-react for icons

## Commands
- `npm run dev` - Start dev server on port 3000
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Coding Conventions

### Components
- Use functional components with explicit `React.FC` type annotation
- Component files use PascalCase (e.g., `DataTable.tsx`, `SpecimenModal.tsx`)
- Co-locate component styles via Tailwind utility classes; avoid CSS modules
- Import React explicitly when needed for JSX

### State Management
- Use React Context (`InventoryContext`) for global state
- Context providers wrap at App level

### Types
- Define interfaces in `src/types/`
- Use explicit interfaces over `type` for object shapes when possible
- Export types from `src/types/inventory.ts`

### Styling
- Tailwind utilities with project-specific color palette
- Use `rounded-[32px]`, `border-[#E0E0D5]`, `bg-[#FAF9F6]` style utilities for custom colors
- Responsive breakpoints: `sm:`, `lg:`
- Serif font: `font-serif` (Cormorant Garamond)
- Sans font: `font-sans` (Plus Jakarta Sans)

### Language
- UI text: Thai
- Code comments: English
- Variable names: English camelCase

## Path Aliases
- `@` resolves to project root (`vite.config.ts`, `tsconfig.json`)

## Important Notes
- `src/main.tsx` is referenced in `index.html` but does not exist
- No test framework configured yet
- No ESLint/Prettier configured yet
