'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, Github, Eye, Filter } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'CampusCure',
      description: 'A full-stack campus management platform for handling student doubts, complaints, and faculty interactions through secure role-based access.',
      // longDescription: 'Backend service built with Node.js and Express, featuring JWT authentication, real-time updates, and comprehensive task management.',
      image: '📓',
      category: 'fullstack',
      technologies: ['React','Node.js', 'Express', 'Supabase', 'JWT', 'Tailwind CSS', 'OpenCV', 'Chart.js'],
      features: ['Role-based Authentication', 'Doubt & Complaint Management', 'Real-time Updates', 'Responsive Dashboards'],
      github: 'https://github.com/AustinVarshney/CampusCure_Frontend',
      live: 'https://campus-cure-frontend.vercel.app/',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'SmartFlow AI',
      description: 'An AI-inspired smart traffic management prototype featuring adaptive traffic control and a browser-based 3D intersection simulation.',
      // longDescription: 'React-based dashboard consuming weather APIs with location services, interactive charts, and responsive design.',
      image: '🚥',
      category: 'fullstack',
      technologies: ['React', 'React Three Fiber', 'Three.js', 'Tailwind CSS', 'Recharts', 'TypeScript', 'Express.js', 'Socket.io'],
      features: ['3D Traffic & Intersection Simulation', 'Adaptive Signal Logic', 'Emergency Vehicle Priority', 'Green Corridor Mechanism'],
      github: 'https://github.com/AustinVarshney/SmartFlow_AI-Frontend',
      live: 'https://smart-flow-ai-intelligent-traffic-e.vercel.app/',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'System Drift',
      description: 'Browser-based adaptive system simulation featuring real-time gameplay analytics, authentication, leaderboards, and interactive tutorials. Built with a responsive UI, smooth animations, and performance-focused architecture.',
      // longDescription: 'Complete social platform with user authentication, post management, real-time chat, and comprehensive user profiles.',
      image: '👾',
      category: 'fullstack',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Sonner', 'Supabase', 'Express API'],
      features: ['User authentication & protected routes', 'Analytics dashboard & global leaderboard', 'Responsive UI with smooth animations', 'Audio effects, hints & guided tutorials'],
      github: 'https://github.com/rupeshv2121/system_collapse_frontend',
      live: 'https://system-collapse-frontend.vercel.app/',
      status: 'Completed'
    },
    {
      id: 4,
      title: 'Web Code Editor',
      description: 'A lightweight online code editor that executes HTML, CSS, and JavaScript with live preview.',
      // longDescription: 'Advanced analytics platform built with React and D3.js, featuring interactive visualizations and real-time data processing.',
      image: '👨‍💻',
      category: 'frontend',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      features: ['Live Code Preview', 'HTML/CSS/JS Support', 'Responsive Interface'],
      github: 'https://github.com/AustinVarshney/WEB_CODE_EDITOR',
      live: 'https://web-code-editor-omega.vercel.app/',
      status: 'Completed'
    },
    
    {
      id: 5,
      title: 'AssetFlow',
      description: 'A full-stack enterprise asset management system for tracking organizational assets, allocations, maintenance, audits, and resource bookings through role-based workflows.',
      // longDescription: 'Advanced analytics platform built with React and D3.js, featuring interactive visualizations and real-time data processing.',
      image: '👨‍💼',
      category: 'fullstack',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'NodeJS', 'Express.js', 'JWT'],
      features: ['Role-based asset & inventory management', 'Asset allocation, transfers & resource booking', 'Maintenance tickets & audit workflows', 'Analytics dashboards & activity logs'],
      github: 'https://github.com/rupeshv2121/AssetFlow-Odoo-Hackathon-2026',
      live: '#',
      status: 'In Progress'
    },
    {
      id: 6,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with advanced features like real-time inventory, payment integration, and admin dashboard.',
      // longDescription: 'Built with Next.js and Stripe integration, featuring real-time inventory management, user authentication, order tracking, and comprehensive admin panel.',
      image: '🛒',
      category: 'fullstack',
      technologies: ['React', 'Stripe', 'MongoDB', 'Tailwind CSS'],
      features: ['Payment Integration', 'Real-time Inventory', 'Admin Dashboard', 'Order Tracking'],
      github: '#',
      live: '#',
      status: 'In Progress'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Projects', count: projects.length },
    { id: 'fullstack', name: 'Full Stack', count: projects.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', name: 'Frontend', count: projects.filter(p => p.category === 'frontend').length },
    // { id: 'backend', name: 'Backend', count: projects.filter(p => p.category === 'backend').length },
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="text-center">
            <motion.h2
              initial={{ y: 50, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              My <span className="gradient-text">Projects</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '96px' } : { width: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
            />
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-400 mt-6 max-w-2xl mx-auto"
            >
              Here are some of the projects I&apos;ve worked on. Each one represents a unique challenge
              and showcases different aspects of my development skills.
            </motion.p>
          </div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  filter === category.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700/50'
                }`}
              >
                <Filter size={16} />
                <span>{category.name}</span>
                <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                  {category.count}
                </span>
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-800/50 border border-gray-700/50 rounded-2xl overflow-hidden hover:border-gray-600/50 transition-all duration-300 group"
              >
                {/* Project Image/Icon */}
                <div className="relative h-48 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center text-6xl overflow-hidden">
                  {project.image}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
                  
                  {/* Status Badge */}
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    project.status === 'Completed' 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                      : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  }`}>
                    {project.status}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex flex-col place-content-between h-[calc(100%-12rem)]">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-gray-700/50 text-gray-300 px-2 py-1 rounded-md text-xs border border-gray-600/50"
                        >
                          {tech}
                        </span>
                      ))}
                      {/* {project.technologies.length > 3 && (
                        <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded-md text-xs border border-purple-500/30">
                          +{project.technologies.length - 3} more
                        </span>
                      )} */}
                    </div>

                    {/* Features */}
                    <div className="space-y-2">
                      <h4 className="text-white font-semibold text-sm">Key Features:</h4>
                      <div className="space-y-1">
                        {project.features.map((feature, i) => (
                          <div key={i} className="flex items-center space-x-2 text-gray-400 text-xs">
                            <div className="w-1 h-1 bg-blue-400 rounded-full" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div>
                    {/* Action Buttons */}
                    <div className="flex space-x-3 pt-4">
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300"
                      >
                        <Eye size={16} />
                        <span>Live Demo</span>
                      </motion.a>
                      
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-all duration-300 flex items-center justify-center"
                      >
                        <Github size={16} />
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-center"
          >
            <p className="text-gray-400 mb-6">
              Interested in working together? Let&apos;s discuss your project!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Start a Project
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
