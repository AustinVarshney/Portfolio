'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Heart, Coffee, Zap, Award, Users, Trophy, Medal, GitBranch, Star, Sparkles } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  }

  const stats = [
    { label: 'Years of Experience', value: '2+', icon: Zap, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-500/10' },
    { label: 'Projects Completed', value: '5+', icon: Code2, color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-500/10' },
  ]

  // const achievements = [
  //   { icon: Award, title: 'Top Performer', desc: 'Consistently delivered high-quality projects' },
  //   { icon: Users, title: 'Team Player', desc: 'Collaborated with 5+ developers' },
  // ]

  const achievements = [
    {
      icon: Award,
      title: 'Top Performer',
      desc: 'Winner of the AMURoboclub NSD Software Hackathon.'
    },
    {
      icon: Users,
      title: 'Team Player',
      desc: 'Collaborated on multiple hackathon projects in fast-paced team environments.'
    },
    {
      icon: Trophy,
      title: 'IGNITE Hackathon Finalist',
      desc: 'Finalist in the IGNITE Hackathon 2025 organized by StarLab Capital.'
    },
    {
      icon: Medal,
      title: 'AIR 15',
      desc: 'Secured AIR 15 in the AMUEEE examination.'
    },
    {
      icon: Medal,
      title: 'Mathematics Olympiad',
      desc: 'Gold Medalist in the Indian Mathematics Olympiad (School Level).'
    },
    {
      icon: GitBranch,
      title: 'Hacktoberfest 2024',
      desc: 'Recognized contributor through successful open-source contributions.'
    },
    {
      icon: Star,
      title: 'System Collapse Hackathon',
      desc: 'Project evaluated by 30+ industry engineers with a technical score of 3.51/5.00.'
    },
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      {/* <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl" />
      </div> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.div
              className="inline-block mb-4"
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wider">
                Get to know me
              </span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full" />
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
              Passionate developer with a love for creating amazing digital experiences
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Visual Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Profile Card */}
              {/* <div className="relative group">
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: 5 }}
                  className="glass rounded-3xl overflow-hidden shadow-2xl card-hover"
                >
                  <div className="relative h-80 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 flex items-center justify-center">
                    <div className="text-8xl mb-4">🚀</div>
                    <div className="absolute top-4 right-4">
                      <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse" />
                    </div>

                    <div className="absolute top-6 left-6 text-blue-400 float" style={{ animationDelay: '0s' }}>
                      <Code2 size={24} />
                    </div>
                    <div className="absolute bottom-6 right-6 text-purple-400 float" style={{ animationDelay: '2s' }}>
                      <Zap size={20} />
                    </div>
                    <div className="absolute bottom-8 left-8 text-pink-400 float" style={{ animationDelay: '4s' }}>
                      <Heart size={18} />
                    </div>
                  </div>
                  <div className="p-6 bg-gray-800/50">
                    <h3 className="text-2xl font-bold text-white mb-2">Austin</h3>
                    <p className="text-purple-400 font-semibold mb-2">Full Stack Developer</p>
                    <p className="text-gray-400 text-sm">Building the future, one line of code at a time</p>
                  </div>
                </motion.div>
              </div> */}

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map(({ label, value, icon: Icon, color, bgColor }, index) => (
                  <motion.div
                    key={label}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`${bgColor} backdrop-blur-sm border border-gray-700/30 rounded-2xl p-6 text-center space-y-3 group cursor-default card-hover`}
                  >
                    <div className={`mx-auto w-12 h-12 bg-gradient-to-r ${color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <div className="text-3xl font-bold text-white">{value}</div>
                    <div className="text-gray-400 text-sm font-medium">{label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Achievements */}
              <motion.div
                variants={itemVariants}
                className="glass rounded-2xl p-6 space-y-4"
              >
                <h4 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <Award className="text-yellow-400" size={24} />
                  <span>Achievements</span>
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {achievements.map(({ icon: Icon, title, desc }, index) => (
                    <motion.div
                      key={title}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-800/50 rounded-xl p-4 space-y-2 border border-gray-700/30 hover:border-purple-500/30 transition-all duration-300"
                    >
                      <Icon className="text-purple-400" size={20} />
                      <div className="text-white font-semibold text-sm">{title}</div>
                      <div className="text-gray-400 text-xs">{desc}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="space-y-6">
                <motion.h3 
                  className="text-3xl md:text-4xl font-bold text-white"
                  whileHover={{ scale: 1.02 }}
                >
                  Passionate Developer & 
                  <span className="gradient-text"> Creative Thinker</span>
                </motion.h3>
                
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p className="text-lg">
                    I&apos;m a dedicated full-stack developer with a passion for creating
                    <span className="text-blue-400 font-semibold"> innovative digital solutions</span>. 
                    My journey in web development started with curiosity and has evolved into a deep love for crafting 
                    <span className="text-purple-400 font-semibold"> exceptional user experiences</span>.
                  </p>
                  
                  <p>
                    I specialize in modern web technologies and enjoy working on both 
                    frontend and backend development. My approach combines 
                    <span className="text-pink-400 font-semibold"> technical expertise</span> with 
                    <span className="text-green-400 font-semibold"> creative problem-solving</span> to deliver projects that 
                    not only function flawlessly but also delight users.
                  </p>
                  
                  <p>
                    When I&apos;m not coding, you can find me exploring new technologies,
                    contributing to open-source projects, or sharing knowledge with the developer community.
                  </p>
                </div>
              </div>

              {/* Skills Highlights with animated progress */}
              <div className="space-y-6">
                <h4 className="text-2xl font-semibold text-white flex items-center space-x-2">
                  <Sparkles className="text-yellow-400" size={24} />
                  <span>What I Do Best</span>
                </h4>
                <div className="space-y-4">
                  {[
                    { skill: 'Full-Stack Web Development', level: 85, color: 'from-blue-500 to-cyan-500' },
                    { skill: 'Responsive UI/UX Design', level: 90, color: 'from-purple-500 to-pink-500' },
                    { skill: 'Database Architecture & Design', level: 65, color: 'from-green-500 to-emerald-500' },
                    { skill: 'API Development & Integration', level: 90, color: 'from-orange-500 to-red-500' },
                  ].map(({ skill, level, color }, index) => (
                    <motion.div
                      key={skill}
                      className="space-y-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.2, duration: 0.6 }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">{skill}</span>
                        <span className="text-gray-400 text-sm font-semibold">{level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${color} rounded-full relative`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${level}%` } : { width: 0 }}
                          transition={{ delay: index * 0.2 + 0.5, duration: 1.2, ease: "easeOut" }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Call to Action */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 items-start"
                // whileHover={{ scale: 1.02 }}
              >
                <motion.button
                  whileHover={{ scale: 1.02, y: -2, boxShadow: "0 12px 28px rgba(99,102,241,0.28)"}}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-fit btn-animated bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-2xl transition-all duration-200 ease-out flex items-center space-x-2"
                >
                  <span>Let&apos;s Work Together</span>
                  <Zap size={20} />
                </motion.button>
                
                <motion.button
                  // whileHover={{ scale: 1.05 }}
                  whileHover={{ scale: 1.02, y: -2, boxShadow: "0 10px 24px rgba(168,85,247,0.16)"}}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-fit border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-200 ease-out flex items-center space-x-2"
                >
                  <span>View My Work</span>
                  <Code2 size={20} />
                </motion.button>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom decoration */}
          <motion.div
            variants={itemVariants}
            className="section-divider"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default About
