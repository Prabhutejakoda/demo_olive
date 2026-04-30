# demo_olive  
Build a modern, responsive frontend web application using Angular (latest version) and Tailwind CSS, replicating a landing page UI based on a provided screenshot.

Tech Stack:
- Angular (standalone components preferred)
- Tailwind CSS for styling
- Firebase Hosting for deployment (no backend required)

Project Requirements:

1. Overall Goal:
Recreate a clean, pixel-perfect landing page similar to a modern SaaS product homepage. The layout should closely match the screenshot, including typography, spacing, colors, and alignment.

2. Page Structure:
Create a single-page application with the following reusable components:

- Navbar Component
  - Left: Logo text "Olive"
  - Center: Navigation links (Solutions, Features, Pricing, Blog, Restaurants, Food)
  - Right: "Sign in" text + "Get Olive" button (primary CTA)
  - Sticky top navigation

- Trust Badge Component
  - Display 3–4 circular user avatars
  - Text: "Trusted by thousands of healthy families"
  - Center aligned

- Hero Section Component
  - Large heading:
    "The Safest Way to Shop for Groceries"
  - Subheading paragraph (muted gray)
  - Two CTA buttons:
    - Primary: "Download for iOS"
    - Secondary: "Join the Olive Community"
  - Centered layout with proper spacing

- Phone Mockup Component
  - Centered mobile image
  - Rounded corners and shadow
  - Optional floating blurred cards/images around it for visual depth

3. Design Requirements:
- Use Tailwind CSS utility classes
- Maintain consistent spacing (padding/margin)
- Use a modern font (Inter or system font)
- Colors:
  - Primary: dark green
  - Background: light neutral
- Buttons:
  - Rounded-full
  - Hover effects (scale or color change)

4. Responsiveness:
- Fully responsive design
- Mobile-first approach
- Adjust font sizes and layout for:
  - Mobile
  - Tablet
  - Desktop

5. Code Quality:
- Use Angular standalone components
- Proper folder structure:
  src/app/
    components/
    pages/
- Reusable components
- Clean and readable code

6. Enhancements (important):
- Add subtle animations (fade-in, hover transitions)
- Smooth button interactions
- Maintain accessibility basics (alt text, semantic HTML)

7. Firebase Setup:
- Configure Firebase Hosting
- Include deployment steps
- Ensure production build works

8. Deliverables:
- Complete Angular project
- Ready-to-deploy build
- Instructions for:
  - Running locally
  - Deploying to Firebase

9. Optional Bonus:
- Add one extra section (e.g., features with 3 cards)
- Maintain same design consistency

Focus on:
- Pixel-perfect UI
- Clean component architecture
- Professional code quality