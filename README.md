# 🚀 Next.js Portfolio Website

A stunning, modern portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Features beautiful animations, responsive design, and a professional layout perfect for developers and designers.

## ✨ Features

- **Modern Design**: Clean, professional layout with gradient backgrounds and smooth animations
- **Fully Responsive**: Optimized for all screen sizes and devices
- **Interactive Components**: Hover effects, smooth scrolling, and engaging animations
- **Performance Optimized**: Built with Next.js 15 and Turbopack for lightning-fast performance
- **SEO Friendly**: Proper meta tags, structured data, and semantic HTML
- **Customizable**: Easy to modify colors, content, and layout
- **TypeScript**: Fully typed for better development experience

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter & JetBrains Mono (Google Fonts)
- **Deployment**: Vercel (recommended)

## 🏃‍♂️ Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization Guide

### 1. Personal Information

Update the following files with your information:

**`src/components/Hero.tsx`**:
- Change "Your Name" to your actual name
- Update the profile emoji or add a real image
- Modify the description text

**`src/components/About.tsx`**:
- Update the about text
- Modify the stats (years of experience, projects, etc.)
- Change the profile emoji/image

**`src/app/layout.tsx`**:
- Update the metadata (title, description, etc.)
- Add your social media links
- Update the OpenGraph images

### 2. Contact Information

**`src/components/Contact.tsx`**:
- Update email, phone, and location
- Modify social media links
- Update the contact form endpoint (if needed)

**`src/components/Footer.tsx`**:
- Update contact information
- Modify social media links
- Change the footer text

### 3. Projects

**`src/components/Projects.tsx`**:
- Replace the sample projects with your actual projects
- Add real GitHub and live demo links
- Update project descriptions and technologies
- Add actual project images (replace emojis)

### 4. Skills & Experience

**`src/components/Skills.tsx`**:
- Update skill levels and categories
- Add/remove technologies
- Modify the technology icons

**`src/components/Experience.tsx`**:
- Replace with your actual work experience
- Update education information
- Add certifications

### 5. Colors & Styling

The portfolio uses a purple/blue gradient theme. To change colors, update the Tailwind classes:

- `gradient-text`: Main gradient text color
- `from-blue-500 to-purple-500`: Primary gradient
- `bg-gray-900`: Dark background color

### 6. Images

To add real images:

1. Add images to the `public/` folder
2. Update the image references in components
3. For the hero section, replace the emoji with:
   ```tsx
   <Image
     src="/profile-image.jpg"
     alt="Your Name"
     width={160}
     height={160}
     className="rounded-full"
   />
   ```

## 📂 Project Structure

```
portfolio-website/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles and animations
│   │   ├── layout.tsx           # Root layout with metadata
│   │   └── page.tsx             # Main page component
│   └── components/
│       ├── About.tsx            # About section
│       ├── Contact.tsx          # Contact form and info
│       ├── Experience.tsx       # Work experience timeline
│       ├── Footer.tsx           # Footer component
│       ├── Hero.tsx             # Hero/landing section
│       ├── Navigation.tsx       # Navigation bar
│       ├── Projects.tsx         # Projects showcase
│       └── Skills.tsx           # Skills and technologies
├── public/                      # Static assets
├── package.json
└── README.md
```

## 🎨 Customization Examples

### Changing the Color Scheme

To change from purple/blue to orange/red:

1. Update gradient classes:
   ```tsx
   // From
   className="bg-gradient-to-r from-blue-500 to-purple-500"
   
   // To
   className="bg-gradient-to-r from-orange-500 to-red-500"
   ```

2. Update the gradient-text class in `globals.css`:
   ```css
   .gradient-text {
     background: linear-gradient(135deg, #f97316 0%, #ef4444 100%);
     -webkit-background-clip: text;
     -webkit-text-fill-color: transparent;
     background-clip: text;
   }
   ```

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/app/page.tsx`
3. Add navigation link in `Navigation.tsx`

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

The portfolio can be deployed on:
- Netlify
- AWS Amplify
- GitHub Pages (with static export)
- Any platform supporting Node.js

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to contribute, report issues, or suggest improvements!

---

**Happy coding! 🎉**

Made with ❤️ using Next.js, TypeScript, and Tailwind CSS.
