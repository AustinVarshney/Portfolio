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
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with advanced features like real-time inventory, payment integration, and admin dashboard.',
      longDescription: 'Built with Next.js and Stripe integration, featuring real-time inventory management, user authentication, order tracking, and comprehensive admin panel.',
      image: '🛒',
      category: 'fullstack',
      technologies: ['Next.js', 'React', 'Stripe', 'MongoDB', 'Tailwind CSS'],
      features: ['Payment Integration', 'Real-time Inventory', 'Admin Dashboard', 'Order Tracking'],
      github: '#',
      live: '#',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'AI Chat Application',
      description: 'Real-time chat application with AI integration, featuring smart responses and natural language processing.',
      longDescription: 'Developed using React and Socket.io with OpenAI API integration for intelligent responses and conversation analysis.',
      image: '🤖',
      category: 'frontend',
      technologies: ['React', 'Socket.io', 'OpenAI API', 'Node.js', 'CSS3'],
      features: ['Real-time Messaging', 'AI Responses', 'File Sharing', 'User Presence'],
      github: '#',
      live: '#',
      status: 'In Progress'
    },
    {
      id: 3,
      title: 'Task Management API',
      description: 'RESTful API for task management with authentication, real-time notifications, and team collaboration features.',
      longDescription: 'Backend service built with Node.js and Express, featuring JWT authentication, real-time updates, and comprehensive task management.',
      image: '📋',
      category: 'backend',
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Socket.io'],
      features: ['Authentication', 'Real-time Updates', 'Team Collaboration', 'API Documentation'],
      github: '#',
      live: '#',
      status: 'Completed'
    },
    {
      id: 4,
      title: 'Weather Dashboard',
      description: 'Beautiful weather dashboard with location-based forecasts, interactive maps, and detailed analytics.',
      longDescription: 'React-based dashboard consuming weather APIs with location services, interactive charts, and responsive design.',
      image: '🌤️',
      category: 'frontend',
      technologies: ['React', 'Chart.js', 'Weather API', 'Geolocation', 'SCSS'],
      features: ['Location Services', 'Interactive Charts', 'Forecast Analytics', 'Mobile Responsive'],
      github: '#',
      live: '#',
      status: 'Completed'
    },
    {
      id: 5,
      title: 'Social Media Platform',
      description: 'Full-stack social media platform with posts, comments, real-time messaging, and user profiles.',
      longDescription: 'Complete social platform with user authentication, post management, real-time chat, and comprehensive user profiles.',
      image: '📱',
      category: 'fullstack',
      technologies: ['Next.js', 'PostgreSQL', 'Prisma', 'NextAuth', 'Tailwind CSS'],
      features: ['User Profiles', 'Real-time Chat', 'Post Management', 'Friend System'],
      github: '#',
      live: '#',
      status: 'In Progress'
    },
    {
      id: 6,
      title: 'Analytics Dashboard',
      description: 'Data visualization dashboard with interactive charts, real-time metrics, and comprehensive reporting.',
      longDescription: 'Advanced analytics platform built with React and D3.js, featuring interactive visualizations and real-time data processing.',
      image: '📊',
      category: 'frontend',
      technologies: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL'],
      features: ['Interactive Charts', 'Real-time Metrics', 'Data Export', 'Custom Reports'],
      github: '#',
      live: '#',
      status: 'Completed'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Projects', count: projects.length },
    { id: 'fullstack', name: 'Full Stack', count: projects.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', name: 'Frontend', count: projects.filter(p => p.category === 'frontend').length },
    { id: 'backend', name: 'Backend', count: projects.filter(p => p.category === 'backend').length },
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
              Here are some of the projects I've worked on. Each one represents a unique challenge 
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

                <div className="p-6 space-y-4">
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
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="bg-gray-700/50 text-gray-300 px-2 py-1 rounded-md text-xs border border-gray-600/50"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded-md text-xs border border-purple-500/30">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <h4 className="text-white font-semibold text-sm">Key Features:</h4>
                    <div className="space-y-1">
                      {project.features.slice(0, 2).map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2 text-gray-400 text-xs">
                          <div className="w-1 h-1 bg-blue-400 rounded-full" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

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
              Interested in working together? Let's discuss your project!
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
