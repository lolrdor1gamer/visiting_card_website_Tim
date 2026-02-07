# Tim Štimac - Dance Artist Portfolio

A minimalistic, elegant portfolio website for Tim Štimac, a performer and dance artist based in Arnhem, Netherlands.

## 🎭 Overview

This portfolio showcases Tim's work as a contemporary dance artist, including:
- **Performance History** - Notable performances and theatrical collaborations
- **Dance Education** - Formal education, intensives, and workshops
- **Skills & Practice** - Dance techniques, somatic practices, and professional experience
- **Professional Details** - Contact information and social profiles

## 🎨 Design System

**Aesthetic:** Minimalistic and elegant
- **Primary Color:** Purple (#7c3aed)
- **Background:** Clean white with subtle grays
- **Typography:** Clean sans-serif throughout
- **Layout:** Responsive design optimized for mobile and desktop

## 🛠️ Technology Stack

- **Framework:** [Next.js 16.1.4](https://nextjs.org) with React 19
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Language:** TypeScript
- **Fonts:** Geist Sans & Mono from Vercel

## 📋 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and design tokens
│   ├── layout.tsx           # Root layout and metadata
│   └── page.tsx             # Main page component
├── components/
│   ├── sections/            # Main page sections
│   │   ├── Hero.tsx         # Introduction with photo
│   │   ├── Experience.tsx   # Performance history
│   │   ├── Education.tsx    # Formal education & intensives
│   │   ├── About.tsx        # Background and skills
│   │   ├── Skills.tsx       # Technical and practice skills
│   │   ├── Projects.tsx     # Notable performances
│   │   ├── Contact.tsx      # Contact information
│   │   ├── Navigation.tsx   # Header navigation
│   │   ├── Footer.tsx       # Footer links
│   │   └── index.ts         # Exports
│   └── ui/                  # Reusable UI components
│       ├── Button.tsx       # Button component
│       ├── Section.tsx      # Section layout wrapper
│       └── index.ts         # Exports
public/
├── avatar.png               # Tim's professional photo
└── [other assets]
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
cd frontend
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Features

- ✨ **Minimalistic Design** - Focus on content and typography
- 📱 **Fully Responsive** - Works seamlessly on all devices
- ⚡ **Performance Optimized** - Next.js optimizations + image optimization
- 🎨 **Beautiful Typography** - Professional font hierarchy
- 🔗 **Direct Contact Links** - Email, phone, and social media integration
- 📊 **Comprehensive Portfolio** - Full performance and education history

## 🌐 Deployment

The site is configured for deployment on [Vercel](https://vercel.com):

```bash
vercel deploy
```

Alternatively, deploy to any hosting platform that supports Next.js:
- GitHub Pages (with static export)
- Netlify
- AWS
- Google Cloud
- etc.

## 📧 Contact

- **Email:** timstimacxy@gmail.com
- **Phone:** +385 99 346 8678
- **Instagram:** [@tim.stimac](https://instagram.com/tim.stimac)
- **Location:** Arnhem, Netherlands

## 📄 License

Personal portfolio - All rights reserved © 2026 Tim Štimac

## 🔧 Customization

### Colors
Edit `tailwind.config.ts` to modify the color palette.

### Content
Update component files in `src/components/sections/` to modify portfolio content.

### Fonts
Customize fonts in `src/app/layout.tsx`.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

---

Built with ❤️ by Tim Štimac

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
