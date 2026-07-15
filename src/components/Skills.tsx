'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Code2,
  Database,
  Palette,
  Server,
  Smartphone,
  Globe,
  GitBranch,
  Cloud
} from 'lucide-react'
import {
  FaBookOpen,
  FaChartBar,
  FaCode,
  FaCodeBranch,
  FaDatabase,
  FaDocker,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaJsSquare,
  FaLaptopCode,
  FaLock,
  FaMagic,
  FaNetworkWired,
  FaNodeJs,
  FaPython,
  FaReact,
  FaRocket,
  FaShieldAlt,
  FaVideo,
} from 'react-icons/fa'
import { SiExpress, SiMaterialdesign, SiMongodb, SiMysql, SiSupabase, SiTailwindcss } from 'react-icons/si'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code2,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript', level: 92 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Material UI', level: 82 },
      ]
    },
    {
      title: 'Backend Development',
      icon: Server,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Express.js', level: 88 },
        { name: 'REST APIs', level: 90 },
        { name: 'JWT Authentication', level: 85 },
      ]
    },
    {
      title: 'Databases & Tools',
      icon: Database,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'MongoDB', level: 90 },
        { name: 'MySQL', level: 82 },
        { name: 'Supabase', level: 85 },
        { name: 'Docker', level: 75 },
      ]
    },
    {
      title: 'Developer Tools',
      icon: GitBranch,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Figma', level: 80 },
        { name: 'Jupyter Notebook', level: 75 },
      ]
    }
  ]

  const technologies = [
    { name: 'React', icon: FaReact },
    { name: 'JavaScript', icon: FaJsSquare },
    { name: 'Node.js', icon: FaNodeJs },
    { name: 'Express', icon: SiExpress },
    { name: 'MongoDB', icon: SiMongodb },
    { name: 'MySQL', icon: SiMysql },
    { name: 'Supabase', icon: SiSupabase },
    { name: 'Docker', icon: FaDocker },
    { name: 'Git', icon: FaGitAlt },
    { name: 'GitHub', icon: FaGithub },
    { name: 'Python', icon: FaPython },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'Material UI', icon: SiMaterialdesign },
    { name: 'Chart.js', icon: FaChartBar },
    { name: 'JWT', icon: FaShieldAlt },
    { name: 'bcrypt', icon: FaLock },
    { name: 'REST APIs', icon: FaCodeBranch },
    { name: 'CORS', icon: FaNetworkWired },
    { name: 'Figma', icon: FaFigma },
    { name: 'VS Code', icon: FaLaptopCode },
    // { name: 'Jupyter', icon: FaBookOpen },
    { name: 'Premiere Pro', icon: FaVideo },
    { name: 'After Effects', icon: FaMagic },
  ]

  return (
    <section id="skills" className="py-20 bg-gray-900">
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
              My <span className="gradient-text">Skills</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '96px' } : { width: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
            />
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  initial={{ y: 50, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
                  className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color}`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300 font-medium">{skill.name}</span>
                          <span className="text-gray-400 text-sm">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{ 
                              duration: 1.2, 
                              delay: (categoryIndex * 0.2) + (skillIndex * 0.1) + 0.5,
                              ease: "easeOut"
                            }}
                            className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Technologies Section */}
          <div className="text-center space-y-8">
            <motion.h3
              initial={{ y: 30, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-2xl md:text-3xl font-bold text-white"
            >
              Technologies I Work With
            </motion.h3>
            
            <div className="flex flex-wrap justify-center gap-4">
              {technologies.map((tech, index) => {
                const Icon = tech.icon

                return (
                  <motion.div
                    key={tech.name}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 1 + (index * 0.1),
                      type: "spring",
                      stiffness: 260,
                      damping: 20
                    }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 hover:border-purple-500/50 transition-all duration-300 cursor-default"
                  >
                    <div className="mb-2 flex justify-center">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="text-gray-300 text-sm font-medium">{tech.name}</div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="text-center"
          >
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              I&apos;m always eager to learn new technologies and improve my skills.
              Let&apos;s discuss how I can help bring your project to life!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              View My Projects
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
