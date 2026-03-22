# Barun Tailwinder CSS

[![npm version](https://img.shields.io/npm/v/barun-tailwinder.svg)](https://www.npmjs.com/package/barun-tailwinder)
[![npm downloads](https://img.shields.io/npm/dm/barun-tailwinder.svg)](https://www.npmjs.com/package/barun-tailwinder)
[![license](https://img.shields.io/npm/l/barun-tailwinder.svg)](LICENSE)

A modern, lightweight **utility-first CSS framework** built with TypeScript. Use Tailwinder to build beautiful, responsive interfaces with a comprehensive set of pre-built utility classes.

## Features ✨

- ✅ **Utility-first CSS** - Style directly in HTML with pre-built classes
- ✅ **TypeScript Support** - Full type safety with TypeScript declarations
- ✅ **Universal** - Works in Node.js, React, Vue, and vanilla JavaScript
- ✅ **CDN Ready** - Use via NPM, link tags, or CDN services
- ✅ **No Build Step** - Use the browser version without compilation
- ✅ **Comprehensive Color Palette** - 7 colors with 11 shades each
- ✅ **Responsive Design** - Flexbox, Grid, and spacing utilities
- ✅ **Lightweight** - Minimal bundle size (~25KB minified)

## Installation

### NPM / Yarn / PNPM

```bash
npm install barun-tailwinder
# or
yarn add barun-tailwinder
# or
pnpm add barun-tailwinder
```

### CDN

```html
<script src="https://cdn.jsdelivr.net/npm/barun-tailwinder@latest/dist/index.js"></script>
```

or use unpkg:

```html
<script src="https://unpkg.com/barun-tailwinder@latest/dist/index.js"></script>
```

## Quick Start

### React / Node.js

```jsx
import { initTailwinder } from 'barun-tailwinder';

function App() {
  useEffect(() => {
    initTailwinder({ root: document.getElementById('root') });
  }, []);

  return (
    <div className="chai-bg-blue-500 chai-text-white chai-p-8 chai-rounded-lg">
      <h1 className="chai-text-2xl chai-font-bold">Hello Tailwinder!</h1>
      <p className="chai-text-lg chai-mt-4">Build beautiful UIs with utility classes</p>
      <button className="chai-bg-white chai-text-blue-600 chai-py-2 chai-px-4 chai-rounded chai-mt-6">
        Click Me
      </button>
    </div>
  );
}

export default App;
```

### Browser / CDN

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Barun Tailwinder</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: system-ui, sans-serif; }
    </style>
</head>
<body>
    <div id="root">
        <div className="chai-bg-blue-500 chai-text-white chai-p-8 chai-text-center">
            <h1 className="chai-text-4xl chai-font-bold">Welcome!</h1>
            <p className="chai-text-lg chai-mt-4">Utility-first CSS Framework</p>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/barun-tailwinder@latest/dist/index.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const { initTailwinder } = window.Tailwinder;
            initTailwinder({ root: document.getElementById('root') });
        });
    </script>
</body>
</html>
```

## How It Works

Barun Tailwinder automatically converts `chai-*` prefixed class names into inline CSS styles:

```html
<!-- Input -->
<div className="chai-bg-red-500 chai-text-white chai-p-8 chai-rounded-lg">
  Styled Element
</div>

<!-- Output (applied as inline styles) -->
<div style="background-color: #ef4444; color: white; padding: 32rem; border-radius: 0.5rem;">
  Styled Element
</div>
```

All style application happens automatically when you call `initTailwinder()`.

## Available Utilities

### Colors (Color Name + Optional Shade)

All colors with shades: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900

**Background Colors:**
```html
<div className="chai-bg-red-500">Red Background</div>
<div className="chai-bg-blue-300">Light Blue Background</div>
<div className="chai-bg-green-700">Dark Green Background</div>
```

**Text Colors:**
```html
<p className="chai-text-red-500">Red Text</p>
<p className="chai-text-gray-700">Dark Gray Text</p>
```

**Color Names:**
- `red` - Red tones
- `orange` - Orange tones
- `blue` - Blue tones
- `green` - Green tones
- `yellow` - Yellow tones
- `purple` - Purple tones
- `gray` - Gray tones

### Spacing

**Padding** - `chai-p[x|y]-{value}`
```html
<div className="chai-p-8">All sides padding</div>
<div className="chai-px-4">Horizontal padding</div>
<div className="chai-py-12">Vertical padding</div>
```

**Margin** - `chai-m[x|y]-{value}`
```html
<div className="chai-m-8">All sides margin</div>
<div className="chai-mx-4">Horizontal margin</div>
<div className="chai-my-12">Vertical margin</div>
```

**Gap** - `chai-gap[x|y]-{value}`
```html
<div className="chai-flex chai-gap-4">Items with gap</div>
<div className="chai-gapx-8">Horizontal gap only</div>
```

**Valid Spacing Values:**
0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 96

(Values 0-40 are multiples of 2, values 44-96 are multiples of 4)

### Layout & Flexbox

**Display:**
```html
<div className="chai-flex">Flex container</div>
<div className="chai-grid">Grid container</div>
<div className="chai-block">Block element</div>
<div className="chai-inline-block">Inline-block</div>
<div className="chai-hidden">Hidden element</div>
```

**Flex Direction:**
```html
<div className="chai-flex chai-flex-row">Left to right</div>
<div className="chai-flex chai-flex-col">Top to bottom</div>
<div className="chai-flex chai-flex-row-reverse">Right to left</div>
<div className="chai-flex chai-flex-col-reverse">Bottom to top</div>
```

**Justify Content:**
```html
<div className="chai-flex chai-justify-start">Align start</div>
<div className="chai-flex chai-justify-center">Center content</div>
<div className="chai-flex chai-justify-between">Distribute space</div>
<div className="chai-flex chai-justify-around">Space around</div>
<div className="chai-flex chai-justify-evenly">Equal space</div>
```

**Align Items:**
```html
<div className="chai-flex chai-items-start">Align to start</div>
<div className="chai-flex chai-items-center">Center vertically</div>
<div className="chai-flex chai-items-stretch">Stretch to fit</div>
```

### Typography

**Font Sizes:**
```html
<p className="chai-text-xs">Extra small (0.75rem)</p>
<p className="chai-text-sm">Small (0.875rem)</p>
<p className="chai-text-base">Base (1rem)</p>
<p className="chai-text-lg">Large (1.125rem)</p>
<p className="chai-text-xl">Extra large (1.25rem)</p>
<p className="chai-text-2xl">2XL (1.5rem)</p>
<p className="chai-text-3xl">3XL (1.875rem)</p>
<p className="chai-text-4xl">4XL (2.25rem)</p>
<p className="chai-text-5xl">5XL (3rem)</p>
<p className="chai-text-6xl">6XL (3.75rem)</p>
<p className="chai-text-7xl">7XL (4.5rem)</p>
<p className="chai-text-8xl">8XL (6rem)</p>
<p className="chai-text-9xl">9XL (8rem)</p>
```

**Font Weights:**
```html
<p className="chai-font-thin">Thin (100)</p>
<p className="chai-font-extralight">Extra Light (200)</p>
<p className="chai-font-light">Light (300)</p>
<p className="chai-font-normal">Normal (400)</p>
<p className="chai-font-medium">Medium (500)</p>
<p className="chai-font-semibold">Semibold (600)</p>
<p className="chai-font-bold">Bold (700)</p>
<p className="chai-font-extrabold">Extra Bold (800)</p>
<p className="chai-font-black">Black (900)</p>
```

### Border Radius

```html
<div className="chai-rounded-none">No radius</div>
<div className="chai-rounded-sm">Small radius (0.125rem)</div>
<div className="chai-rounded-base">Base radius (0.25rem)</div>
<div className="chai-rounded-md">Medium radius (0.375rem)</div>
<div className="chai-rounded-lg">Large radius (0.5rem)</div>
<div className="chai-rounded-xl">Extra large (0.75rem)</div>
<div className="chai-rounded-2xl">2XL (1rem)</div>
<div className="chai-rounded-3xl">3XL (1.5rem)</div>
<div className="chai-rounded-full">Full circle (9999px)</div>
```

**Directional Border Radius:**
```html
<div className="chai-rounded-t-lg">Top corners only</div>
<div className="chai-rounded-b-lg">Bottom corners only</div>
<div className="chai-rounded-l-lg">Left corners only</div>
<div className="chai-rounded-r-lg">Right corners only</div>
```

### Shadows

```html
<div className="chai-shadow-sm">Small shadow</div>
<div className="chai-shadow-base">Base shadow</div>
<div className="chai-shadow-md">Medium shadow</div>
<div className="chai-shadow-lg">Large shadow</div>
<div className="chai-shadow-xl">Extra large shadow</div>
<div className="chai-shadow-2xl">2XL shadow</div>
<div className="chai-shadow-none">No shadow</div>
```

### Opacity

```html
<div className="chai-opacity-0">0% opacity</div>
<div className="chai-opacity-5">5% opacity</div>
<div className="chai-opacity-10">10% opacity</div>
<div className="chai-opacity-25">25% opacity</div>
<div className="chai-opacity-50">50% opacity</div>
<div className="chai-opacity-75">75% opacity</div>
<div className="chai-opacity-100">100% opacity</div>
```

Available: 0, 5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100

### Transitions & Animations

**Transition Duration:**
```html
<button className="chai-transition chai-transition-75">75ms transition</button>
<button className="chai-transition chai-transition-100">100ms transition</button>
<button className="chai-transition chai-transition-200">200ms transition</button>
<button className="chai-transition chai-transition-300">300ms transition</button>
```

Available: 75, 100, 150, 200, 300, 500, 700, 1000

**Transition Timing Functions:**
```html
<div className="chai-transition chai-ease-linear">Linear timing</div>
<div className="chai-transition chai-ease-in">Ease in</div>
<div className="chai-transition chai-ease-out">Ease out</div>
<div className="chai-transition chai-ease-in-out">Ease in-out</div>
```

### Transforms

**Scale:**
```html
<div className="chai-scale-50">50% scale</div>
<div className="chai-scale-75">75% scale</div>
<div className="chai-scale-100">100% scale (normal)</div>
<div className="chai-scale-125">125% scale</div>
<div className="chai-scale-150">150% scale</div>
```

Available: 0, 50, 75, 90, 95, 100, 105, 110, 125, 150

### Position & Overflow

**Position:**
```html
<div className="chai-static">Static positioning</div>
<div className="chai-relative">Relative positioning</div>
<div className="chai-absolute">Absolute positioning</div>
<div className="chai-fixed">Fixed positioning</div>
<div className="chai-sticky">Sticky positioning</div>
```

**Overflow:**
```html
<div className="chai-overflow-auto">Auto overflow</div>
<div className="chai-overflow-hidden">Hide overflow</div>
<div className="chai-overflow-visible">Show overflow</div>
<div className="chai-overflow-scroll">Always show scrollbar</div>
<div className="chai-overflowx-auto">Horizontal scroll</div>
<div className="chai-overflowy-auto">Vertical scroll</div>
```

## API Reference

### `initTailwinder(options)`

Initialize Barun Tailwinder and apply styles to all elements with Barun Tailwinder classes.

**Parameters:**
- `options` (Object)
  - `root` (HTMLElement, required) - The root element to scan for Barun Tailwinder classes

**Example:**
```javascript
import { initTailwinder } from 'barun-tailwinder';

initTailwinder({ 
  root: document.getElementById('root') 
});
```

### Validator

Barun Tailwinder expects classes with the `chai-` prefix.

```html
<!-- Valid -->
<div className="chai-bg-red-500">Styled</div>

<!-- Invalid (no prefix) -->
<div className="bg-red-500">Not styled</div>
```

## Examples

### Complete Gym Landing Page

```jsx
import { useEffect } from 'react';
import { initTailwinder } from 'barun-tailwinder';

export default function App() {
  useEffect(() => {
    initTailwinder({ root: document.getElementById('root') });
  }, []);

  return (
    <div>
      {/* Header */}
      <header className="chai-bg-red-600 chai-text-white chai-py-4 chai-px-8">
        <h1 className="chai-text-3xl chai-font-bold">FitZone Gym</h1>
      </header>

      {/* Hero */}
      <section className="chai-bg-gray-900 chai-text-white chai-py-20 chai-px-8">
        <h2 className="chai-text-5xl chai-font-black chai-mb-4">
          Transform Your Body
        </h2>
        <p className="chai-text-xl chai-text-gray-300 chai-mb-6">
          Join our community of fitness enthusiasts
        </p>
        <button className="chai-bg-red-600 chai-text-white chai-px-8 chai-py-3 chai-rounded-lg">
          Get Started
        </button>
      </section>

      {/* Feature Grid */}
      <section className="chai-py-16 chai-px-8">
        <div className="chai-flex chai-flex-col chai-gap-8">
          <div className="chai-bg-gray-50 chai-p-8 chai-rounded-lg">
            <h3 className="chai-text-2xl chai-font-bold chai-mb-2">
              Modern Equipment
            </h3>
            <p className="chai-text-gray-600">
              Latest machines and free weights
            </p>
          </div>
          <div className="chai-bg-gray-50 chai-p-8 chai-rounded-lg">
            <h3 className="chai-text-2xl chai-font-bold chai-mb-2">
              Expert Trainers
            </h3>
            <p className="chai-text-gray-600">
              Certified professionals ready to help
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
```

### Card Component

```html
<div className="chai-bg-white chai-rounded-lg chai-shadow-lg chai-p-8">
  <h3 className="chai-text-2xl chai-font-bold chai-text-gray-900 chai-mb-4">
    Premium Plan
  </h3>
  <p className="chai-text-gray-600 chai-mb-6">
    Get unlimited access to all features
  </p>
  <div className="chai-flex chai-gap-4">
    <span className="chai-text-4xl chai-font-black chai-text-red-600">
      $99
    </span>
    <span className="chai-text-gray-600 chai-text-lg">/month</span>
  </div>
  <button className="chai-bg-red-600 chai-text-white chai-py-2 chai-px-6 chai-rounded chai-mt-6 chai-w-full chai-font-bold">
    Get Premium
  </button>
</div>
```

## Browser Support

Tailwinder works in all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Lightweight:** ~25KB minified
- **Fast Parsing:** Processes classes in milliseconds
- **No Runtime Overhead:** CSS applied once at initialization
- **CDN Ready:** Optimized for fast CDN delivery

## Configuration

Barun Tailwinder works with zero configuration. Just import and initialize:

```javascript
import { initTailwinder } from 'barun-tailwinder';

initTailwinder({ root: document.getElementById('app') });
```

## TypeScript Support

Full TypeScript support with type definitions:

```typescript
import { initTailwinder } from 'barun-tailwinder';

const element: HTMLElement | null = document.getElementById('root');

if (element) {
  initTailwinder({ root: element });
}
```

## Common Patterns

### Responsive Containers

```html
<div className="chai-flex chai-flex-col chai-gap-8 chai-px-8 chai-py-16">
  <h1 className="chai-text-5xl chai-font-black">Heading</h1>
  <p className="chai-text-lg chai-text-gray-600">Content here</p>
</div>
```

### Buttons

```html
<!-- Primary Button -->
<button className="chai-bg-red-600 chai-text-white chai-py-2 chai-px-6 chai-rounded chai-font-bold chai-shadow-md chai-transition chai-ease-in-out">
  Primary
</button>

<!-- Secondary Button -->
<button className="chai-bg-gray-200 chai-text-gray-900 chai-py-2 chai-px-6 chai-rounded chai-font-bold">
  Secondary
</button>
```

### Cards

```html
<div className="chai-bg-white chai-rounded-lg chai-shadow-md chai-p-6">
  <h3 className="chai-text-xl chai-font-bold chai-text-gray-900 chai-mb-2">
    Card Title
  </h3>
  <p className="chai-text-gray-600">Card description</p>
</div>
```

### Flexbox Layout

```html
<div className="chai-flex chai-justify-between chai-items-center chai-gap-4">
  <div>Logo</div>
  <nav className="chai-flex chai-gap-8">
    <a href="#">Link 1</a>
    <a href="#">Link 2</a>
  </nav>
</div>
```

## Troubleshooting

### Styles Not Applied?

1. Ensure classes start with `chai-` prefix
2. Call `initTailwinder()` after DOM is ready
3. Check browser console for errors
4. Verify elements are within the root element

### CDN Not Working?

1. Check script tag is loaded correctly
2. Verify `window.Tailwinder` exists
3. Ensure `initTailwinder` is called after DOM load
4. Check network tab for failed requests

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Changelog

### v1.0.1
- Added IIFE format for CDN support
- Improved TypeScript definitions
- Added comprehensive documentation

### v1.0.0
- Initial release
- Color utilities (7 colors, 11 shades each)
- Spacing utilities (padding, margin, gap)
- Typography utilities (font-size, font-weight)
- Layout utilities (flexbox, grid)
- Effects utilities (shadows, opacity, transitions)
- Border radius utilities

## Support

For issues, suggestions, or questions:
- Open an issue on GitHub
- Check existing documentation
- Contact the maintainers

---

**Made with ❤️ for the web development community**
