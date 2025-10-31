# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository contains a professional portfolio website for Andreas, an Embedded Software Engineer. The site is built with vanilla HTML, CSS, and JavaScript using a modular architecture with separation of concerns.

## Development

**Running the website:**
```bash
# Simply open index.html in a browser
open my_Website/index.html

# Or use a local server (recommended for development)
cd my_Website
python3 -m http.server 8000
# Then visit http://localhost:8000
```

No build process or dependencies required - this is a static website.

## Architecture

The project follows a professional modular structure:

### CSS Architecture (4 files)
- `css/variables.css` - CSS custom properties for theming (light/dark mode colors, spacing, typography, shadows)
- `css/main.css` - Base styles, reset, global layout, buttons, animations
- `css/components.css` - Component-specific styles (navigation, hero, cards, forms, footer)
- `css/responsive.css` - Media queries for all breakpoints (mobile: 480px, tablet: 768px, desktop: 1400px+)

### JavaScript Architecture (4 modules)
Each module is a ES6 class that initializes on DOMContentLoaded:

- `js/theme-switcher.js` - **ThemeSwitcher class**: Manages light/dark mode toggle with localStorage persistence
- `js/navigation.js` - **Navigation class**: Smooth scrolling, scroll-to-top button, active link highlighting
- `js/form-handler.js` - **FormHandler class**: Contact form validation and submission with email regex validation
- `js/animations.js` - **Animations class**: Intersection Observer for scroll-triggered animations and progress bar reveals

### Key Features

**Theme System:**
- Uses `data-theme="dark"` attribute on `<html>` element
- CSS variables in `:root` and `[data-theme="dark"]` selectors
- Theme preference saved to localStorage
- Smooth transitions between themes

**Component Structure:**
- Single-page application with section-based navigation
- Sections: Hero (#home), About (#about), Skills (#skills), Projects (#projects), Contact (#contact)
- Skills display progress bars that animate on scroll
- Project cards with tags for technologies
- Contact form with validation

## Content Focus

The website showcases expertise in:
- Embedded Software Engineering (C/C++, Mikrocontroller, RTOS)
- Real-time systems (FreeRTOS, Zephyr)
- Communication protocols (CAN, I2C, SPI, UART, Modbus, MQTT)
- Hardware tools (JTAG, GDB, Logic Analyzer, Oscilloscope)
- Embedded Linux (Yocto, Buildroot, Device Drivers)

## File Organization

```
my_Website/
├── index.html              # Main entry point (links to all CSS/JS)
├── testSite.html          # Original monolithic version (backup)
├── README.md              # Project structure documentation
├── css/                   # Modular stylesheets
├── js/                    # JavaScript modules
├── images/                # Image assets (organized by type)
├── assets/                # Fonts and icons
├── components/            # Reusable HTML fragments (future use)
├── pages/                 # Additional pages (future use)
└── data/                  # JSON data files (future use)
```

## Making Changes

When modifying the website:

1. **Styling changes**: Edit the appropriate CSS file (variables for colors/spacing, components for layout)
2. **Theme colors**: Only modify `css/variables.css` - both `:root` and `[data-theme="dark"]`
3. **New features**: Add JavaScript to existing modules or create new module file
4. **Content updates**: Edit `index.html` directly (future: move to JSON in `/data`)

**Important:** The theme system relies on CSS variables. Never hardcode colors - always use `var(--variable-name)`.

## Technical Notes

- All JavaScript modules are instantiated as `window.themeSwitcher`, `window.navigation`, etc.
- Intersection Observer is used for performance-optimized scroll animations
- Form submission is currently client-side only (shows alert) - backend integration needed for production
- Progress bar widths are set inline in HTML but animated via JavaScript
