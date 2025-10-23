# Anurag Yadav - Portfolio Website

A modern, responsive portfolio website built with Next.js 14, showcasing my skills, projects, and experience as a software developer.

## 🚀 Live Demo

[View Live Portfolio](https://your-portfolio-url.com) <!-- Update with your actual deployment URL -->

## ✨ Features

- **Modern Design**: Clean, professional UI with smooth animations
- **Responsive Layout**: Optimized for all device sizes
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Interactive Sections**:
  - Hero section with call-to-action buttons
  - Services showcase with Swiper carousel
  - Skills display with animated hexagons
  - Experience timeline with detailed work history
  - Projects portfolio with live demos
  - Contact section with resume download
- **Performance Optimized**: Fast loading with Next.js Image optimization
- **SEO Ready**: Meta tags and structured data for better search visibility

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icons
- **React Icons** - Additional icon library

### UI Components
- **Radix UI** - Accessible component primitives
- **Class Variance Authority** - Component variant management
- **Swiper.js** - Touch slider for carousels

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📁 Project Structure

```
portfolio-website/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Home page
├── components/
│   ├── sections/            # Page sections
│   │   ├── hero.tsx         # Hero section
│   │   ├── services.tsx     # Services showcase
│   │   ├── skills.tsx       # Skills display
│   │   ├── experience.tsx   # Work experience
│   │   ├── projects.tsx     # Projects portfolio
│   │   └── contact-cta.tsx  # Contact section
│   ├── ui/                  # Reusable UI components
│   │   ├── badge.tsx        # Badge component
│   │   ├── button.tsx       # Button component
│   │   ├── feature-card.tsx # Project/service cards
│   │   └── swiper.tsx       # Swiper wrapper
│   ├── navbar.tsx           # Navigation bar
│   ├── logo.tsx             # Logo component
│   ├── theme-provider.tsx   # Theme context
│   └── theme-toggle.tsx     # Theme switcher
├── lib/
│   └── utils.ts             # Utility functions
├── public/
│   ├── images/              # Image assets
│   │   ├── projects/        # Project screenshots
│   │   └── services/        # Service images
│   └── favicon.svg          # Site favicon
├── components.json          # Shadcn/ui configuration
├── next.config.mjs          # Next.js configuration
├── package.json             # Dependencies
├── postcss.config.mjs       # PostCSS configuration
├── tailwind.config.js       # Tailwind configuration
└── tsconfig.json            # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Personal Information

Update the following files with your information:

1. **Hero Section** (`components/sections/hero.tsx`)
   - Update name, title, and description
   - Replace profile image (`/images/my-photo-1.jpg`)

2. **Services** (`components/sections/services.tsx`)
   - Modify services array with your offerings
   - Update service images in `/public/images/services/`

3. **Skills** (`components/sections/skills.tsx`)
   - Update `techSkills` array with your technologies
   - Add/remove skill categories as needed

4. **Experience** (`components/sections/experience.tsx`)
   - Update work experience timeline
   - Modify company logos and descriptions

5. **Projects** (`components/sections/projects.tsx`)
   - Add your projects to the `projects` array
   - Update project images in `/public/images/projects/`

6. **Contact** (`components/sections/contact-cta.tsx`)
   - Update contact information
   - Replace resume file (`/public/images/services/resume_1.pdf`)

### Styling

- **Colors**: Modify CSS variables in `app/globals.css`
- **Fonts**: Update font imports in `app/layout.tsx`
- **Animations**: Customize Framer Motion animations in components

### SEO & Metadata

Update metadata in `app/layout.tsx`:
- Site title and description
- Open Graph tags
- Favicon and icons

## 🎨 Design System

### Color Palette

**Light Mode:**
- Background: `#F2F0EF` (soft off-white)
- Primary: `#245F73` (deep teal)
- Accent: `#733E24` (warm brown)
- Secondary: `#BBBDBC` (cool gray)

**Dark Mode:**
- Background: `#201E1F` (near-black)
- Primary: `#6B7A89` (muted blue)
- Accent: `#CDBCA8` (beige)
- Secondary: `#675C5A` (warm gray)

### Typography

- **Headings**: Playfair Display (serif)
- **Body**: Geist Sans (sans-serif)
- **Code**: Geist Mono (monospace)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📱 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for excellent user experience
- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based code splitting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Anurag Yadav**
- Email: [your-email@example.com](mailto:your-email@example.com)
- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)
- GitHub: [@yourusername](https://github.com/yourusername)
- Portfolio: [Your Portfolio URL](https://your-portfolio-url.com)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide](https://lucide.dev/) - Icon library
- [Swiper](https://swiperjs.com/) - Touch slider
- [Radix UI](https://www.radix-ui.com/) - Component primitives

---

⭐ **Star this repository if you found it helpful!**
