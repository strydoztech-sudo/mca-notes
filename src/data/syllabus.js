export const syllabusData = [
  {
    id: 'u1',
    unit: 'Unit - 1',
    subtitle: 'WEB TECHNOLOGIES AND HTML',
    color: '#7F77DD',
    topics: [
      {
        id: 'u1t1',
        title: '1.1 Overview of Web Architecture',
        subtopics: [
          {
            id: 'u1t1s1',
            subtitle: '1.1.1 Frontend (Client-Side)',
            content: {
              heading: 'Frontend (Client-Side)',
              definition: 'The part of a web application users interact with directly in their browser.',
              points: [
                'HTML — Structure: Skeleton of the webpage. Uses tags to define content, headings, paragraphs, images, and links.',
                'CSS — Styling: Controls visual presentation. Manages colors, fonts, margins, and positioning.',
                'JavaScript — Interactivity: Responds to user actions, updates content dynamically without reloading.',
                'DOM Manipulation: JavaScript uses the DOM API to access and change structure, style, and content dynamically.',
                'Responsive Design: Ensures web apps look good across all devices using Media Queries, Flexbox, and Grid.',
                'Accessibility (A11y): Ensures websites are usable by everyone including people with disabilities.'
              ]
            }
          },
          {
            id: 'u1t1s2',
            subtitle: '1.1.2 Backend (Server-Side)',
            content: {
              heading: 'Backend (Server-Side)',
              definition: 'The logic and data-handling layer that runs on the server.',
              points: [
                'Node.js: JavaScript runtime built on V8 engine. Event-driven, non-blocking I/O model.',
                'Express.js: Minimal, flexible Node.js framework for routing, middleware, and HTTP handling.',
                'Handling Requests/Responses: Receives HTTP requests, processes logic, sends back appropriate responses.',
                'Managing Databases: Performs CRUD operations using SQL (MySQL, PostgreSQL) or NoSQL (MongoDB).',
                'Authentication & Authorization: Verifies user identity and controls access using JWT tokens.',
                'API Development: Exposes APIs as a bridge for communication between frontend and services.',
                'Ensuring Security: Data encryption, input validation, protection against SQL injection.'
              ]
            }
          },
          {
            id: 'u1t1s3',
            subtitle: '1.1.3 Full Stack Development',
            content: {
              heading: 'Full Stack Development',
              definition: 'A developer or system that handles both frontend and backend.',
              points: [
                'Unified Language (JavaScript): MERN/MEAN stacks use JavaScript across the entire application.',
                'Easier Debugging: Holistic understanding enables quick identification and troubleshooting of issues.',
                'Flexibility and Speed: Developers can work on any part of the project, reducing bottlenecks.',
                'Cost Efficiency: One developer handles multiple roles, reducing hiring costs.',
                'Challenges: Overwhelming tech landscape, risk of burnout, shallow specialization, context switching.'
              ]
            }
          }
        ]
      },
      {
        id: 'u1t2',
        title: '1.2 Introduction to MERN Stack',
        subtopics: [
          {
            id: 'u1t2s1',
            subtitle: '1.2.1 MongoDB',
            content: {
              heading: 'MongoDB — NoSQL Database',
              definition: 'A document-oriented NoSQL database storing data in flexible JSON-like BSON documents.',
              points: [
                'Document-Oriented: Data stored in documents (like rows). Self-contained JSON-like objects.',
                'BSON Format: Binary JSON — supports more data types and is faster than plain text JSON.',
                'Collections: Groups of documents (equivalent to tables) with no fixed schema.',
                'Schema Flexibility: Add new fields without migration, enabling rapid iterative development.',
                'Scalability: Horizontal scaling via sharding across multiple servers.',
                'High Availability: Replica sets maintain identical data copies; auto failover on primary failure.',
                'Aggregation Framework: Complex data processing using pipeline stages (filter, group, sort, transform).'
              ]
            }
          },
          {
            id: 'u1t2s2',
            subtitle: '1.2.2 Express.js',
            content: {
              heading: 'Express.js — Web Framework',
              definition: 'A minimal, flexible, unopinionated Node.js web application framework.',
              points: [
                'Lightweight & Flexible: Thin layer of essential features without obscuring Node.js functionalities.',
                'Routing: Define endpoints (URIs) and handle different HTTP methods (GET, POST, PUT, DELETE).',
                'Middleware: Functions with access to req, res, and next in the request-response cycle.',
                'Application-level middleware: Bound to app object using app.use() or app.METHOD().',
                'Router-level middleware: Bound to express.Router() for modular, group-specific logic.',
                'Error-handling middleware: Special functions with four arguments to catch errors.',
                'Third-party middleware: External npm packages like cors, morgan, cookie-parser.'
              ]
            }
          },
          {
            id: 'u1t2s3',
            subtitle: '1.2.3 React.js',
            content: {
              heading: 'React.js — Frontend Library',
              definition: 'A JavaScript library for building user interfaces using component-based architecture.',
              points: [
                'Components: Independent, reusable pieces of code that return React elements to render.',
                'JSX: Syntax extension allowing HTML-like markup directly within JavaScript code.',
                'Props: Read-only mechanism for passing data from parent to child component.',
                'State: Object holding data that can change over time. State changes trigger re-renders.',
                'Virtual DOM: Lightweight in-memory copy of actual DOM. Diffs old vs new, updates only changes.',
                'useState(): Primary hook for managing local component state in functional components.',
                'useEffect(): Hook for handling side effects (data fetching, subscriptions, DOM manipulations).'
              ]
            }
          },
          {
            id: 'u1t2s4',
            subtitle: '1.2.4 Node.js',
            content: {
              heading: 'Node.js — JavaScript Runtime',
              definition: 'An open-source, cross-platform JavaScript runtime built on Chrome\'s V8 engine.',
              points: [
                'V8 Engine: Compiles JavaScript directly into native machine code using JIT compilation.',
                'Single-Threaded Model: Event Loop manages orchestration, avoiding thread synchronization issues.',
                'Non-Blocking I/O: Offloads I/O operations to system kernel via libuv library.',
                'Event-Driven Architecture: Program flow determined by events (requests, responses, timers).',
                'npm Ecosystem: World\'s largest open-source library repository with thousands of packages.',
                'Use Cases: Real-time chats, live streaming (Netflix, LinkedIn), RESTful APIs, SPAs, CLI tools.',
                'Limitations: Less suited for heavy CPU-intensive tasks that block the event loop thread.'
              ]
            }
          }
        ]
      },
      {
        id: 'u1t3',
        title: '1.3 Development Environment Setup',
        subtopics: [
          {
            id: 'u1t3s1',
            subtitle: '1.3.1 VS Code Setup',
            content: {
              heading: 'Visual Studio Code Setup',
              definition: 'A powerful, lightweight code editor that is highly customizable with extensions.',
              points: [
                'Installation: Download and install from the official Visual Studio Code website.',
                'Integrated Terminal: Built-in terminal to run Node/npm without leaving the editor.',
                'ESLint Extension: Integrates ESLint, highlighting linting errors and warnings in real-time.',
                'Prettier Extension: Automatically formats code to a consistent style across the codebase.',
                'GitLens Extension: Supercharges Git integration with blame annotations and commit search.',
                'Format on Save: Configure settings.json with "editor.formatOnSave": true for automation.',
                'Ctrl + Shift + X: Opens Extensions view to search and install required extensions.'
              ]
            }
          },
          {
            id: 'u1t3s2',
            subtitle: '1.3.2 npm & Browser Tools',
            content: {
              heading: 'npm & Browser Developer Tools',
              definition: 'npm manages dependencies; Browser DevTools help debug and analyze performance.',
              points: [
                'npm init -y: Creates package.json file tracking project metadata and dependencies.',
                'npm install <package>: Installs production dependency into node_modules.',
                'npm install <package> --save-dev: Installs development-only dependency.',
                'Chrome DevTools: Built-in tool essential for debugging and performance analysis.',
                'Elements Panel: View DOM structure and modify CSS properties in real-time.',
                'Console Panel: View logged messages and JavaScript errors; run JS code directly.',
                'Network Panel: Monitor all network activity, HTTP requests, response bodies, and load times.',
                'Lighthouse: Automated audits for performance, accessibility, best practices, and SEO.'
              ]
            }
          }
        ]
      },
      {
        id: 'u1t4',
        title: '1.4 HTML In Depth',
        subtopics: [
          {
            id: 'u1t4s1',
            subtitle: '1.4.1 HTML Syntax & Structure',
            content: {
              heading: 'HTML Syntax & Document Structure',
              definition: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages.',
              points: [
                '<!DOCTYPE html>: Declares HTML5. Ensures browser renders in "standards mode".',
                '<html lang="en">: Root element wrapping all content. lang attribute aids accessibility and SEO.',
                '<head>: Container for metadata — title, meta, link, style, and script tags.',
                '<body>: Contains all visible content — text, images, links, headings, forms, tables.',
                'Self-closing tags: Elements like <br>, <img>, <input> do not require a closing tag.',
                'Semantic HTML: Tags like <header>, <main>, <article>, <section>, <footer> describe content meaning.',
                'Browser Behavior: Browsers interpret HTML tags to render content but don\'t display the tags themselves.'
              ]
            }
          },
          {
            id: 'u1t4s2',
            subtitle: '1.4.2 HTML Tags & Forms',
            content: {
              heading: 'HTML Tags & Forms',
              definition: 'HTML tags define structure and meaning; forms collect user input for server processing.',
              points: [
                '<form action="" method="">: Container defining where and how data is sent.',
                '<input type="">: Most versatile element — text, email, password, checkbox, radio, submit, file.',
                '<textarea>: Multi-line text input for longer user input like comments or feedback.',
                '<select> & <option>: Creates dropdown lists with selectable choices.',
                '<label for="">: Associates caption with form element, improving accessibility.',
                'method="get": Appends data to URL — for non-sensitive data like search queries.',
                'method="post": Sends data in HTTP body — secure, no size limit, for passwords and file uploads.',
                'required, placeholder, disabled: Important input attributes for validation and UX.'
              ]
            }
          },
          {
            id: 'u1t4s3',
            subtitle: '1.4.3 Media & Meta Tags',
            content: {
              heading: 'Media Tags & Meta Tags',
              definition: 'Media tags embed multimedia; meta tags provide essential metadata to browsers and search engines.',
              points: [
                '<audio controls>: Embeds sound content with built-in playback controls.',
                '<video controls>: Embeds video content with controls for play, pause, volume.',
                '<source>: Specifies multiple media resources for audio, video, or picture elements.',
                '<track>: Adds text tracks like subtitles and captions to media elements.',
                '<picture>: Handles responsive images using multiple source elements.',
                '<meta charset="UTF-8">: Specifies character encoding for correct text display.',
                '<meta name="viewport" content="width=device-width, initial-scale=1.0">: Essential for mobile responsiveness.',
                'Meta Description: Brief page summary (150-160 chars) used as snippet in search results.'
              ]
            }
          },
          {
            id: 'u1t4s4',
            subtitle: '1.4.4 Accessibility Basics',
            content: {
              heading: 'Web Accessibility Basics',
              definition: 'Accessibility ensures websites are usable by everyone, including people with disabilities.',
              points: [
                'Semantic HTML: Use correct elements for their purpose. <button> for buttons, not <div>.',
                'Heading Hierarchy: Logical h1→h2→h3 structure; avoid skipping levels or using for styling only.',
                'Alt Attributes: Describe image purpose. Use alt="" for purely decorative images.',
                'ARIA Roles: WAI-ARIA attributes for custom widgets, dynamic content, and missing semantics.',
                'aria-label/aria-labelledby: Provides accessible name when no visible text label is present.',
                'Keyboard Navigation: All interactive elements reachable via Tab key with visible focus indicator.',
                'Skip Link: Hidden "Skip to main content" link at top of page for keyboard-only users.',
                'WCAG Guidelines: Follow Web Content Accessibility Guidelines for compliance.'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'u2',
    unit: 'Unit - 2',
    subtitle: 'CSS, RESPONSIVE & BOOTSTRAP',
    color: '#0F6E56',
    topics: [
      {
        id: 'u2t1',
        title: '2.1 CSS Fundamentals',
        subtopics: [
          {
            id: 'u2t1s1',
            subtitle: '2.1.1 CSS Syntax & Selectors',
            content: {
              heading: 'CSS Syntax & Selectors',
              definition: 'CSS (Cascading Style Sheets) describes how HTML elements are rendered on screen.',
              points: [
                'CSS Rule: Consists of a selector and a declaration block with property:value pairs.',
                'Type Selector: Targets elements by tag name — p { color: blue; }',
                'Class Selector: Targets elements with specific class — .highlight { background: yellow; }',
                'ID Selector: Targets unique element — #header { font-size: 24px; } (use only once per page)',
                'Descendant Selector: div p — selects all <p> inside <div>',
                'Child Selector: ul > li — selects only direct children',
                ':hover pseudo-class: Applies styles when mouse is over an element',
                '::before / ::after pseudo-elements: Insert generated content before/after element content'
              ]
            }
          },
          {
            id: 'u2t1s2',
            subtitle: '2.1.2 CSS Box Model',
            content: {
              heading: 'CSS Box Model',
              definition: 'Every HTML element is a rectangular box with Content, Padding, Border, and Margin.',
              points: [
                'Content: The actual text/image area — dimensions defined by width and height properties.',
                'Padding: Space between content and border — inherits background color of the element.',
                'Border: A visible line wrapping around padding and content. Configurable style, width, color.',
                'Margin: Outermost space outside the border — transparent, separates elements from each other.',
                'box-sizing: content-box (default): Total width = content + padding + border + margin.',
                'box-sizing: border-box: Width includes padding and border — preferred in modern CSS.',
                'Global Reset: Apply *, *::before, *::after { box-sizing: border-box; } as best practice.',
                'Margin Collapse: Adjacent vertical margins collapse — only the larger margin is used.'
              ]
            }
          },
          {
            id: 'u2t1s3',
            subtitle: '2.1.3 Typography',
            content: {
              heading: 'CSS Typography',
              definition: 'Typography controls how text appears, directly affecting readability and visual hierarchy.',
              points: [
                'font-family: Typeface with fallbacks — font-family: "Inter", sans-serif',
                'font-size: Size in px, em, rem, % — rem preferred (relative to root font-size)',
                'font-weight: 100–900. 400 = normal, 700 = bold',
                'line-height: 1.5–1.7 recommended for body text readability',
                'Serif fonts: Times New Roman, Georgia — traditional, formal, print-friendly',
                'Sans-serif fonts: Arial, Helvetica, Roboto — modern, clean, screen-friendly',
                'Monospaced fonts: Courier New, Monaco — equal character width, used for code',
                'Google Fonts: Free library; integrate via <link> tag in <head> or @import in CSS'
              ]
            }
          }
        ]
      },
      {
        id: 'u2t2',
        title: '2.2 CSS Layouts',
        subtopics: [
          {
            id: 'u2t2s1',
            subtitle: '2.2.1 Flexbox',
            content: {
              heading: 'CSS Flexbox',
              definition: 'A one-dimensional layout method for distributing space and aligning items along a single axis.',
              points: [
                'display: flex — Activates flexbox on the container element.',
                'flex-direction: row | column | row-reverse | column-reverse — Sets main axis direction.',
                'justify-content: Aligns items along the main axis — flex-start, center, space-between, space-around.',
                'align-items: Aligns items along the cross axis — stretch, flex-start, center, flex-end.',
                'flex-wrap: nowrap | wrap — Allows items to wrap onto multiple lines.',
                'gap: Sets spacing between flex items — cleaner than using margin.',
                'flex: 1 — Shorthand for flex-grow:1 flex-shrink:1 flex-basis:0 — makes item grow to fill space.',
                'align-self: Override align-items for a single specific flex item.'
              ]
            }
          },
          {
            id: 'u2t2s2',
            subtitle: '2.2.2 CSS Grid',
            content: {
              heading: 'CSS Grid',
              definition: 'A two-dimensional layout system for creating rows AND columns simultaneously.',
              points: [
                'display: grid — Activates grid layout on the container.',
                'grid-template-columns: repeat(3, 1fr) — Creates three equal-width columns.',
                'grid-template-rows: Defines the number and size of rows.',
                'gap: Sets gutter space between grid cells — shorthand for row-gap and column-gap.',
                'grid-template-areas: Named layout regions for semantic placement of items.',
                'grid-column: 1 / span 2 — Makes item span across two columns.',
                'auto-fit with minmax: grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))',
                'Difference from Flexbox: Grid is 2D (rows + columns); Flexbox is 1D (row OR column).'
              ]
            }
          }
        ]
      },
      {
        id: 'u2t3',
        title: '2.3 Responsive Design',
        subtopics: [
          {
            id: 'u2t3s1',
            subtitle: '2.3.1 Media Queries',
            content: {
              heading: 'Media Queries',
              definition: 'CSS rules that apply styles based on device characteristics like screen width.',
              points: [
                'Syntax: @media screen and (min-width: 768px) { /* styles */ }',
                'Mobile breakpoint: < 576px — single column, essential content',
                'Tablet breakpoint: ≥ 576px — .col-sm-* classes',
                'Laptop breakpoint: ≥ 768px — .col-md-* classes',
                'Desktop breakpoint: ≥ 992px — .col-lg-* classes',
                'Extra large: ≥ 1200px — .col-xl-* classes',
                'Logical operators: and, not, comma (OR) for combining conditions.',
                'Use min-width for mobile-first; max-width for desktop-first approach.'
              ]
            }
          },
          {
            id: 'u2t3s2',
            subtitle: '2.3.2 Mobile-first Approach',
            content: {
              heading: 'Mobile-first Responsive Design',
              definition: 'Design for the smallest screen first, then progressively enhance for larger screens.',
              points: [
                'Default styles: Written for mobile screens without media queries.',
                'Progressive enhancement: Add styles for larger screens using min-width queries.',
                'Performance: Mobile loads minimal CSS; desktop loads additional styles — efficient.',
                'Fluid images: img { max-width: 100%; height: auto; } scales images with containers.',
                'Relative units: Use em, rem, vh, vw, % instead of fixed px for fluid layouts.',
                'Viewport meta tag: <meta name="viewport" content="width=device-width, initial-scale=1.0">',
                '60%+ traffic: Majority of web traffic comes from mobile — prioritize mobile experience.',
                'Testing: Use Chrome DevTools device toolbar to test at different viewport sizes.'
              ]
            }
          }
        ]
      },
      {
        id: 'u2t4',
        title: '2.4 Bootstrap Framework',
        subtopics: [
          {
            id: 'u2t4s1',
            subtitle: '2.4.1 Bootstrap Grid System',
            content: {
              heading: 'Bootstrap Grid System',
              definition: 'A responsive, mobile-first 12-column grid system for building flexible layouts.',
              points: [
                '.container: Fixed-width, centered container with padding.',
                '.container-fluid: Full-width container spanning entire viewport.',
                '.row: Wrapper for columns using negative margins to counteract gutters.',
                '.col-md-4: Takes up 4/12 = one-third on medium+ screens, full on smaller.',
                'col-12 col-md-6 col-lg-4: Full → half → third at different breakpoints.',
                'Columns must add up to 12 — extra columns wrap to next line.',
                'Bootstrap 5 breakpoints: xs(<576), sm(≥576), md(≥768), lg(≥992), xl(≥1200), xxl(≥1400)',
                'Gutters: g-3, gx-4, gy-2 classes control spacing between columns.'
              ]
            }
          },
          {
            id: 'u2t4s2',
            subtitle: '2.4.2 Bootstrap Components',
            content: {
              heading: 'Bootstrap Components',
              definition: 'Pre-built, reusable UI components including Navbar, Cards, and Buttons.',
              points: [
                'Navbar: .navbar .navbar-expand-lg — collapses to hamburger on small screens.',
                '.navbar-brand: Company/product name or logo in the navigation bar.',
                '.navbar-toggler: Button with data-bs-toggle="collapse" for mobile menu toggle.',
                'Cards: .card > .card-body — flexible content containers with border and padding.',
                '.card-img-top: Image at top of card with automatic corner rounding.',
                'Buttons: .btn .btn-primary — pre-styled with contextual colors.',
                'Outline variants: .btn-outline-primary — button without solid background fill.',
                'Button sizes: .btn-lg, .btn-sm — larger or smaller button variants.'
              ]
            }
          },
          {
            id: 'u2t4s3',
            subtitle: '2.4.3 Utility Classes & Themes',
            content: {
              heading: 'Bootstrap Utility Classes & Theme Customization',
              definition: 'Single-purpose classes for spacing, display, typography; Sass variables for theming.',
              points: [
                'Spacing: mt-3 (margin-top:1rem), px-4 (padding-x:1.5rem), my-auto (center vertically).',
                'Display: d-none, d-block, d-flex, d-grid — control element display type.',
                'Text: text-center, fw-bold, fs-5, text-muted, text-truncate — text utilities.',
                'Colors: bg-primary, bg-light, bg-dark, text-success, text-danger — semantic colors.',
                'CSS Variables: Override --bs-primary for global color changes.',
                'Sass Customization: Override $primary, $font-size-base before importing Bootstrap.',
                'Custom CSS: Link your CSS after Bootstrap and use specificity to override styles.',
                'img-fluid: max-width:100%; height:auto — makes images responsive automatically.'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'u3',
    unit: 'Unit - 3',
    subtitle: 'JAVASCRIPT, ES6 & GIT',
    color: '#854F0B',
    topics: [
      {
        id: 'u3t1',
        title: '3.1 JavaScript Basics',
        subtopics: [
          {
            id: 'u3t1s1',
            subtitle: '3.1.1 Variables & Data Types',
            content: {
              heading: 'JavaScript Variables & Data Types',
              definition: 'Variables store data values; JavaScript uses dynamic typing — types determined at runtime.',
              points: [
                'var: Function-scoped, hoisted, allows redeclaration — avoid in modern code.',
                'let: Block-scoped, can be reassigned, does not allow redeclaration — preferred.',
                'const: Block-scoped, cannot be reassigned after initialization — use for constants.',
                'Primitive types: String, Number, Boolean, null, undefined, Symbol, BigInt.',
                'Non-primitive types: Object, Array, Function — reference types stored in heap.',
                'typeof operator: Checks data type — typeof "hello" returns "string".',
                'Dynamic typing: let x = 10; x = "hello"; — variable can hold different types.',
                'Template literals: Backtick strings with ${expression} interpolation and multiline support.'
              ]
            }
          },
          {
            id: 'u3t1s2',
            subtitle: '3.1.2 Functions & Arrays',
            content: {
              heading: 'Functions & Arrays',
              definition: 'Functions are reusable code blocks; arrays store multiple ordered values.',
              points: [
                'Function Declaration: function greet() { } — hoisted, can be called before definition.',
                'Arrow Function: const fn = (params) => expression — concise, lexical this binding.',
                'Array.map(): Transforms each element, returns new array.',
                'Array.filter(): Returns new array with elements passing a condition.',
                'Array.reduce(): Reduces all elements to a single accumulated value.',
                'Array.forEach(): Iterates without returning — for side effects only.',
                'Array.find(): Returns first element matching condition.',
                'push/pop/shift/unshift: Add/remove elements from end or beginning of array.'
              ]
            }
          },
          {
            id: 'u3t1s3',
            subtitle: '3.1.3 Objects',
            content: {
              heading: 'JavaScript Objects',
              definition: 'Objects store key-value pairs representing real-world entities.',
              points: [
                'Object literal: const person = { name: "Alice", age: 30 };',
                'Dot notation: person.name — simple property access.',
                'Bracket notation: person["name"] — dynamic key access.',
                'Destructuring: const { name, age } = person — unpack properties into variables.',
                'Spread operator: const copy = { ...person, age: 31 } — shallow copy with override.',
                'Object.keys(obj): Returns array of property names.',
                'Object.values(obj): Returns array of property values.',
                'Methods: Functions defined as properties — person.greet = function() { return this.name; }'
              ]
            }
          }
        ]
      },
      {
        id: 'u3t2',
        title: '3.2 DOM Manipulation',
        subtopics: [
          {
            id: 'u3t2s1',
            subtitle: '3.2.1 DOM Structure',
            content: {
              heading: 'Document Object Model (DOM)',
              definition: 'The DOM is a tree-like programming interface representing HTML document structure.',
              points: [
                'DOM Tree: document → <html> → <head> + <body> → children → grandchildren.',
                'Node Types: Document, Element, Text, Attribute — different types of DOM nodes.',
                'Parent-Child-Sibling: Relationships between nodes in the tree hierarchy.',
                'document.getElementById("id"): Select element by ID — fastest method.',
                'document.querySelector(".class"): First match of CSS selector.',
                'document.querySelectorAll("p"): NodeList of all matching elements.',
                'element.innerHTML: Get/set HTML content including tags.',
                'element.textContent: Get/set plain text content — safer than innerHTML.'
              ]
            }
          },
          {
            id: 'u3t2s2',
            subtitle: '3.2.2 Event Handling',
            content: {
              heading: 'DOM Manipulation & Event Handling',
              definition: 'Manipulating the DOM dynamically and responding to user interactions with events.',
              points: [
                'addEventListener: element.addEventListener("click", handler) — preferred method.',
                'Common events: click, submit, keydown, mouseover, focus, blur, load, resize.',
                'event.preventDefault(): Stops default browser behavior (e.g., form submission, link follow).',
                'event.stopPropagation(): Prevents event from bubbling up the DOM tree.',
                'event.target: The element that actually triggered the event.',
                'classList.add/remove/toggle: Dynamically add or remove CSS classes.',
                'document.createElement: Create new DOM elements programmatically.',
                'element.remove(): Remove an element from the DOM entirely.'
              ]
            }
          }
        ]
      },
      {
        id: 'u3t3',
        title: '3.3 ES6 Features',
        subtopics: [
          {
            id: 'u3t3s1',
            subtitle: '3.3.1 Arrow Functions & Templates',
            content: {
              heading: 'ES6 Arrow Functions & Template Literals',
              definition: 'ES6 introduced modern syntax improvements for cleaner, more readable JavaScript.',
              points: [
                'Arrow function: const add = (a, b) => a + b — concise syntax, no own this.',
                'Single param: const square = n => n * n — parentheses optional for one parameter.',
                'No body arrow: const greet = name => `Hello ${name}` — implicit return.',
                'Template literals: Backtick strings with ${} interpolation.',
                'Multiline strings: Template literals can span multiple lines naturally.',
                'Tagged templates: fn`Hello ${name}` — advanced template with tag function processing.',
                'Lexical this: Arrow functions inherit this from enclosing scope — no rebinding needed.',
                'No arguments object: Arrow functions do not have their own arguments object.'
              ]
            }
          },
          {
            id: 'u3t3s2',
            subtitle: '3.3.2 Destructuring & Modules',
            content: {
              heading: 'Destructuring & ES6 Modules',
              definition: 'Destructuring extracts values from arrays/objects; modules enable code splitting.',
              points: [
                'Array destructuring: const [first, second] = [1, 2, 3];',
                'Object destructuring: const { name, age = 18 } = person; (with default value)',
                'Rename while destructuring: const { name: fullName } = person;',
                'Rest pattern: const { a, ...rest } = obj — collect remaining into rest.',
                'Named export: export const fn = () => {} — multiple exports per file.',
                'Default export: export default MyComponent — one per file.',
                'Named import: import { fn, PI } from "./math.js"',
                'Default import: import MyComponent from "./Component.jsx"'
              ]
            }
          },
          {
            id: 'u3t3s3',
            subtitle: '3.3.3 Classes',
            content: {
              heading: 'ES6 Classes',
              definition: 'Syntactic sugar over JavaScript\'s prototype-based inheritance for cleaner OOP.',
              points: [
                'class keyword: class Animal { constructor(name) { this.name = name; } }',
                'constructor(): Runs automatically when new instance is created.',
                'Methods: Defined directly inside class body — no function keyword needed.',
                'extends: class Dog extends Animal { } — inherit from parent class.',
                'super(): Calls parent constructor — must be called before using this in child.',
                'static methods: Belong to the class itself, not instances — Animal.kingdom()',
                'Getters/setters: get name() { return this._name; } set name(val) { this._name = val; }',
                'Private fields: #privateField — truly private, accessible only within the class.'
              ]
            }
          }
        ]
      },
      {
        id: 'u3t4',
        title: '3.4 Version Control — Git',
        subtopics: [
          {
            id: 'u3t4s1',
            subtitle: '3.4.1 Git Basics',
            content: {
              heading: 'Git Version Control Basics',
              definition: 'Git is a distributed version control system for tracking changes in source code.',
              points: [
                'git init: Initialize a new local repository in current directory.',
                'git clone <url>: Copy an existing remote repository to local machine.',
                'git add .: Stage all changes for the next commit.',
                'git commit -m "message": Save staged changes with a descriptive message.',
                'git push origin main: Upload local commits to remote repository.',
                'git pull origin main: Download and merge remote changes to local branch.',
                'git status: Show current state — staged, unstaged, and untracked files.',
                'git log: Display commit history with author, date, and message.'
              ]
            }
          },
          {
            id: 'u3t4s2',
            subtitle: '3.4.2 Branching & Merging',
            content: {
              heading: 'Git Branching & Merging',
              definition: 'Branches enable parallel development; merging combines completed work.',
              points: [
                'git branch: List all local branches.',
                'git branch <name>: Create a new branch without switching to it.',
                'git checkout -b <name>: Create and immediately switch to new branch.',
                'git switch <name>: Modern alternative to checkout for switching branches.',
                'git merge <branch>: Combine changes from specified branch into current branch.',
                'Fast-forward merge: Occurs when target is directly ahead — moves pointer forward.',
                'Three-way merge: Creates a new merge commit combining both branch histories.',
                'git branch -d <name>: Delete branch after it has been fully merged.'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'u4',
    unit: 'Unit - 4',
    subtitle: 'NODE.JS, EXPRESS & MONGODB',
    color: '#534AB7',
    topics: [
      {
        id: 'u4t1',
        title: '4.1 Node.js Fundamentals',
        subtopics: [
          {
            id: 'u4t1s1',
            subtitle: '4.1.1 npm & Event-driven',
            content: {
              heading: 'npm & Event-driven Programming',
              definition: 'npm manages packages; Node.js uses event-driven architecture for non-blocking I/O.',
              points: [
                'npm: Default package manager for Node.js — manages dependencies and scripts.',
                'package.json: Manifest with project metadata, dependencies, and script definitions.',
                'package-lock.json: Auto-generated file locking exact dependency versions for consistency.',
                'npm install: Installs all dependencies listed in package.json.',
                'npm run <script>: Executes custom scripts defined in package.json scripts section.',
                'EventEmitter: Core Node.js class for event-driven patterns — emit and listen to events.',
                'emitter.on("event", handler): Register listener for a named event.',
                'emitter.emit("event", data): Trigger a named event, passing data to listeners.'
              ]
            }
          },
          {
            id: 'u4t1s2',
            subtitle: '4.1.2 Creating a Server',
            content: {
              heading: 'Creating HTTP Server with Node.js',
              definition: 'Node.js built-in http module enables creating fast, non-blocking web servers.',
              points: [
                'require("http"): Import the built-in HTTP module.',
                'http.createServer((req, res) => {}): Create server with callback for each request.',
                'req.method: HTTP method — GET, POST, PUT, DELETE.',
                'req.url: The requested URL path.',
                'res.writeHead(200, headers): Set HTTP status code and response headers.',
                'res.end(data): Send response body and end the response cycle.',
                'server.listen(port, callback): Start server listening on specified port.',
                'Content-Type header: Tell browser how to interpret response — text/html, application/json.'
              ]
            }
          }
        ]
      },
      {
        id: 'u4t2',
        title: '4.2 Express.js in Depth',
        subtopics: [
          {
            id: 'u4t2s1',
            subtitle: '4.2.1 Routing & Middleware',
            content: {
              heading: 'Express.js Routing & Middleware',
              definition: 'Routing maps HTTP requests to handlers; middleware intercepts the request-response cycle.',
              points: [
                'app.get("/users", handler): Handle GET request to /users endpoint.',
                'app.post("/users", handler): Handle POST request to create a new user.',
                'Route parameter: app.get("/user/:id", ...) — :id captured via req.params.id.',
                'Query string: /search?q=react — accessed via req.query.q.',
                'express.Router(): Create modular, mountable route handlers for clean code organization.',
                'app.use(express.json()): Parse JSON request bodies — makes req.body available.',
                'app.use(cors()): Enable Cross-Origin Resource Sharing for frontend-backend communication.',
                'Custom middleware: function(req, res, next) { /* logic */ next(); } pattern.'
              ]
            }
          },
          {
            id: 'u4t2s2',
            subtitle: '4.2.2 REST APIs',
            content: {
              heading: 'Building REST APIs with Express',
              definition: 'REST (Representational State Transfer) uses HTTP methods to perform CRUD on resources.',
              points: [
                'GET /api/users: Read all users — returns JSON array.',
                'GET /api/users/:id: Read single user by ID.',
                'POST /api/users: Create new user — body contains user data.',
                'PUT /api/users/:id: Update entire user document.',
                'DELETE /api/users/:id: Remove user from database.',
                'Status codes: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Server Error.',
                'Stateless: Each request contains all information needed — no session state on server.',
                'JSON responses: res.json({ success: true, data: users }) — standard API response format.'
              ]
            }
          },
          {
            id: 'u4t2s3',
            subtitle: '4.2.3 Static File Handling',
            content: {
              heading: 'Static File Handling in Express',
              definition: 'Serving unchanging files like HTML, CSS, JS, and images directly to the client.',
              points: [
                'express.static("public"): Serve all files from public/ directory.',
                'Files in public/: Accessible at root URL — public/css/style.css → /css/style.css.',
                'path.join(__dirname, "public"): Absolute path — works across operating systems.',
                'Serving React build: app.use(express.static("client/build")) in production.',
                'Cache headers: Configure Cache-Control for browser caching of static assets.',
                'CDN: In production, serve static files from Content Delivery Network for speed.',
                'Catch-all route: app.get("*", ...) — serves React index.html for all non-API routes.',
                'MIME types: Express automatically sets correct Content-Type for each file extension.'
              ]
            }
          }
        ]
      },
      {
        id: 'u4t3',
        title: '4.3 MongoDB & Mongoose',
        subtopics: [
          {
            id: 'u4t3s1',
            subtitle: '4.3.1 MongoDB CRUD',
            content: {
              heading: 'MongoDB CRUD Operations',
              definition: 'The four fundamental database operations: Create, Read, Update, and Delete.',
              points: [
                'insertOne({ }): Insert a single document into a collection.',
                'insertMany([{ }, { }]): Insert multiple documents at once.',
                'find({ condition }): Returns cursor of all matching documents.',
                'findOne({ condition }): Returns first matching document.',
                'Projection: find({}, {name:1, email:1}) — select specific fields only.',
                'updateOne(filter, {$set: update}): Modify first matching document.',
                '$set, $inc, $push, $pull: Common update operators for modifying fields.',
                'deleteOne({ condition }): Remove first matching document from collection.'
              ]
            }
          },
          {
            id: 'u4t3s2',
            subtitle: '4.3.2 Mongoose Schema & Validation',
            content: {
              heading: 'Mongoose ODM — Schema Design & Validation',
              definition: 'Mongoose provides schema-based modeling for MongoDB in Node.js applications.',
              points: [
                'Schema: Defines structure of documents — field names, types, defaults, constraints.',
                'Types: String, Number, Boolean, Date, Array, ObjectId (for references).',
                'required: true — field is mandatory; validation error thrown if missing.',
                'unique: true — creates unique index; no duplicate values allowed.',
                'min/max: Number range validation — age: { type: Number, min: 0, max: 120 }',
                'enum: Only allow specific values — role: { type: String, enum: ["admin", "user"] }',
                'mongoose.model("User", schema): Creates model and corresponding MongoDB collection.',
                'timestamps: true — automatically adds createdAt and updatedAt fields.'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'u5',
    unit: 'Unit - 5',
    subtitle: 'REACT.JS & INTEGRATION',
    color: '#993C1D',
    topics: [
      {
        id: 'u5t1',
        title: '5.1 React Fundamentals',
        subtopics: [
          {
            id: 'u5t1s1',
            subtitle: '5.1.1 JSX & Components',
            content: {
              heading: 'JSX & React Components',
              definition: 'JSX is HTML-like syntax in JavaScript; components are the building blocks of React UI.',
              points: [
                'JSX: Write HTML-like markup directly in JavaScript — transpiled by Babel.',
                'className: Use className instead of class (class is a JS reserved keyword).',
                'Expressions in JSX: Embed JavaScript expressions using curly braces { }.',
                'Functional Component: Plain JS function returning JSX — modern, preferred approach.',
                'Class Component: ES6 class extending React.Component with render() method.',
                'Component naming: Must start with uppercase letter — <MyComponent> not <myComponent>.',
                'Self-closing tags: All JSX tags must be closed — <input /> not <input>.',
                'Single root element: JSX must return one parent — use <> Fragment </> to avoid extra div.'
              ]
            }
          },
          {
            id: 'u5t1s2',
            subtitle: '5.1.2 Props & State',
            content: {
              heading: 'Props & State in React',
              definition: 'Props pass data from parent to child; state manages local component data.',
              points: [
                'Props: Data passed from parent — <Button color="blue" /> — read-only in child.',
                'Destructuring props: function Button({ color, label }) — clean syntax.',
                'Default props: function Card({ title = "Default Title" }) — fallback values.',
                'props.children: Content passed between opening and closing component tags.',
                'State: const [count, setCount] = useState(0) — local mutable data.',
                'State update: Always use setter function — setCount(count + 1) not count = 1.',
                'Functional update: setCount(prev => prev + 1) — safer for async updates.',
                'Lifting state: Move shared state to nearest common ancestor for sibling communication.'
              ]
            }
          }
        ]
      },
      {
        id: 'u5t2',
        title: '5.2 React Hooks',
        subtopics: [
          {
            id: 'u5t2s1',
            subtitle: '5.2.1 useState Hook',
            content: {
              heading: 'useState Hook',
              definition: 'Primary hook for managing local state in functional components.',
              points: [
                'Syntax: const [value, setValue] = useState(initialValue)',
                'Re-render: Calling setValue triggers automatic re-render with new value.',
                'Object state: setUser({...user, name: "new"}) — always spread to avoid mutation.',
                'Array state: setItems([...items, newItem]) — add; setItems(items.filter(...)) — remove.',
                'Multiple states: Use separate useState calls for unrelated state values.',
                'Lazy initialization: useState(() => heavyComputation()) — runs only once.',
                'Rules of Hooks: Only call at top level — not inside loops, conditions, or nested functions.',
                'Rules of Hooks: Only call from React function components or custom hooks.'
              ]
            }
          },
          {
            id: 'u5t2s2',
            subtitle: '5.2.2 useEffect Hook',
            content: {
              heading: 'useEffect Hook',
              definition: 'Hook for performing side effects after render — data fetching, subscriptions, timers.',
              points: [
                'No dependency array: useEffect(() => {}) — runs after every render.',
                'Empty array []: useEffect(() => {}, []) — runs once on mount (componentDidMount).',
                '[dep]: useEffect(() => {}, [count]) — runs when count changes.',
                'Cleanup: return () => clearInterval(timer) — runs before unmount.',
                'Data fetching: fetch("/api/data").then(r => r.json()).then(setData) inside useEffect.',
                'async inside useEffect: Define async function inside and call it immediately.',
                'Dependency warnings: Include all variables used inside effect in dependency array.',
                'useLayoutEffect: Like useEffect but fires synchronously after DOM mutations.'
              ]
            }
          }
        ]
      },
      {
        id: 'u5t3',
        title: '5.3 React Router',
        subtopics: [
          {
            id: 'u5t3s1',
            subtitle: '5.3.1 Routing & Navigation',
            content: {
              heading: 'React Router — Navigation',
              definition: 'Client-side routing library for navigation in React SPAs without page reloads.',
              points: [
                'BrowserRouter: Wraps app to enable routing using browser history API.',
                'Routes: Container for all Route definitions in the app.',
                'Route: <Route path="/about" element={<About />} /> — maps URL to component.',
                'Link: <Link to="/about">About</Link> — replaces <a> tag, prevents page reload.',
                'NavLink: Like Link but adds active class when route matches — for navigation menus.',
                'useNavigate(): const navigate = useNavigate(); navigate("/dashboard") — programmatic routing.',
                'useParams(): const { id } = useParams() — access dynamic URL parameters.',
                'Outlet: Renders nested child routes inside parent component layout.'
              ]
            }
          },
          {
            id: 'u5t3s2',
            subtitle: '5.3.2 Nested & Dynamic Routes',
            content: {
              heading: 'Nested & Dynamic Routes',
              definition: 'Nested routes render components within parent layouts; dynamic routes use URL parameters.',
              points: [
                'Nested routes: <Route path="/dashboard" element={<Dashboard />}> with child routes.',
                '<Outlet />: Placeholder in parent component where nested routes render.',
                'Dynamic route: <Route path="/product/:id" element={<Product />} />',
                'useParams: const { id } = useParams() — access :id from URL in component.',
                'Fetch by param: useEffect(() => { fetch(`/api/products/${id}`) }, [id])',
                'Index route: <Route index element={<Home />} /> — default child route.',
                '404 route: <Route path="*" element={<NotFound />} /> — catch unmatched paths.',
                'Nested + dynamic: /users/:id/posts/:postId — multiple URL params in one route.'
              ]
            }
          }
        ]
      },
      {
        id: 'u5t4',
        title: '5.4 Full Stack Integration',
        subtopics: [
          {
            id: 'u5t4s1',
            subtitle: '5.4.1 React Form Handling',
            content: {
              heading: 'React Form Handling & Validation',
              definition: 'Controlled components manage form data via state; validation ensures correct input.',
              points: [
                'Controlled component: input value={name} onChange={e => setName(e.target.value)}',
                'Handle multiple inputs: Use e.target.name and spread state — [e.target.name]: e.target.value',
                'Form submission: onSubmit={handleSubmit} with e.preventDefault() to stop reload.',
                'Required field: if (!email) setErrors({email: "Required"}) — track in errors state.',
                'Email validation: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) — regex pattern.',
                'Password validation: password.length >= 8 — minimum length check.',
                'Formik: Popular library for complex forms with validation schema support.',
                'React Hook Form: Performant library with minimal re-renders for large forms.'
              ]
            }
          },
          {
            id: 'u5t4s2',
            subtitle: '5.4.2 MERN Integration',
            content: {
              heading: 'Full Stack MERN Integration',
              definition: 'Connecting React frontend with Express backend and MongoDB database.',
              points: [
                'Axios: HTTP client for React — axios.get("/api/users").then(res => setUsers(res.data)).',
                'CORS: app.use(cors()) in Express allows React (port 3000) to call API (port 5000).',
                '.env files: Store MONGO_URI, JWT_SECRET, PORT in .env — never commit to Git.',
                'Proxy: Set "proxy": "http://localhost:5000" in React package.json for dev.',
                'useEffect + fetch: Fetch data on mount and update component state.',
                'Loading state: const [loading, setLoading] = useState(true) — show spinner while fetching.',
                'Error handling: try/catch around API calls — update error state on failure.',
                'Full flow: React Form → POST request → Express validates → Mongoose saves → Response → UI updates.'
              ]
            }
          },
          {
            id: 'u5t4s3',
            subtitle: '5.4.3 Deployment Platforms',
            content: {
              heading: 'Deployment Platforms',
              definition: 'Hosting services to make your full-stack application available on the internet.',
              points: [
                'Netlify: Best for React frontend — connect GitHub, auto-deploy on push, free SSL.',
                'Vercel: Optimized for React/Next.js — instant preview deployments, edge network.',
                'Render: Backend hosting for Node.js/Express — auto-builds from GitHub, free tier.',
                'Heroku: PaaS for backend — simple git push heroku main deployment.',
                'MongoDB Atlas: Cloud MongoDB — free M0 tier, connect via MONGO_URI in .env.',
                'Full deployment: React → Netlify/Vercel; Backend → Render; DB → MongoDB Atlas.',
                'Environment variables: Set REACT_APP_API_URL and backend vars in platform dashboards.',
                'CORS in production: Update origin to deployed frontend URL in Express cors() config.'
              ]
            }
          }
        ]
      }
    ]
  }
]
