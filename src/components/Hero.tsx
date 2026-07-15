'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Download, Sparkles, Code, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import MyPhoto from '../../public/photo.png'
import Image from 'next/image'

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -50])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  }

  const floatingIcons = [
    { icon: Code, delay: 0, position: { top: '20%', left: '10%' } },
    { icon: Zap, delay: 1, position: { top: '60%', left: '85%' } },
    { icon: Sparkles, delay: 2, position: { top: '30%', left: '80%' } },
    { icon: Github, delay: 1.5, position: { top: '70%', left: '15%' } },
  ]

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Layers */}
      <div className="absolute inset-0">
        {/* Primary gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-blue-900/30" />
        
        {/* Moving gradient orbs */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-full blur-3xl"
        />
        
        {/* Animated grid pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'moveGrid 20s linear infinite',
          }}
        />

        {/* Floating particles with better animation */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100, -20],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Floating tech icons */}
        {floatingIcons.map(({ icon: Icon, delay, position }, index) => (
          <motion.div
            key={index}
            className="absolute text-blue-400/20"
            style={position}
            animate={{
              y: [-10, 10, -10],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + delay,
              repeat: Infinity,
              delay: delay,
            }}
          >
            <Icon size={24} />
          </motion.div>
        ))}
      </div>

      {/* Enhanced mouse follower */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-10 mix-blend-difference"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28
        }}
      >
        <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 mt-[6rem]"
        >
          {/* Enhanced Profile Image */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-lg opacity-60 group-hover:opacity-100 animate-pulse transition-opacity duration-300" />
              <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1 shadow-2xl">
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-6xl relative overflow-hidden">
                  {/* <span className="relative z-10">👨‍💻</span> */}
                  <Image src={MyPhoto} alt="Image Broken"  width={300} height={300} className='mt-[2rem]'/>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20" />
                </div>
              </div>
              {/* Floating status indicator */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-4 border-gray-800"
              >
                <Sparkles size={12} className="text-white" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Enhanced Name and Title */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="space-y-4">
              <motion.h1 
                className="text-4xl md:text-6xl lg:text-8xl font-bold text-white leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Hi, I&apos;m{' '}
                <motion.span 
                  className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent relative"
                  animate={{ 
                    backgroundPosition: ['0%', '100%', '0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200%' }}
                >
                  Austin Varshney
                </motion.span>
              </motion.h1>

              {/* Animated typing effect for roles */}
              <div className="text-xl md:text-3xl lg:text-4xl text-gray-300 font-medium h-16 flex items-center justify-center">
                <motion.div
                  key="developer"
                  initial={{ opacity: 0, rotateX: -90 }}
                  animate={{ opacity: 1, rotateX: 0 }}
                  exit={{ opacity: 0, rotateX: 90 }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent flex items-center space-x-2"
                >
                  <Code size={32} className="text-emerald-400" />
                  <span>Full Stack Developer</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Description */}
          <motion.div
            variants={itemVariants}
            className="max-w-4xl mx-auto"
          >
            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed mb-4">
              I create <span className="text-blue-400 font-semibold">exceptional digital experiences</span> through innovative web development,
              combining <span className="text-purple-400 font-semibold">cutting-edge technology</span> with creative design to bring ideas to life.
            </p>
            <motion.div 
              className="flex flex-wrap justify-center gap-2 mt-6"
              variants={itemVariants}
            >
              {['JavaScript', 'C++', 'ReactJS', 'Node.js', 'Figma', 'Adobe Premiere Pro'].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-sm font-medium text-gray-300 backdrop-blur-sm"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Enhanced CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-10 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center space-x-3 relative overflow-hidden"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              <Mail size={20} className={`relative z-10 !ml-0`} />
              <span className="relative z-10">Get In Touch</span>
              <Sparkles size={16} className="relative z-10" />
            </motion.button>
            
            <a href="/Resume.pdf" download="Austin_Varshney_Resume.pdf">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden border-2 border-blue-500 text-white px-10 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center space-x-3 backdrop-blur-sm shadow-lg"
              >
                {/* Sliding Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />

                {/* Content */}
                <Download size={20} className={`relative z-10 !ml-0`} />
                <span className="relative z-10">Download Resume</span>
              </motion.button>
            </a>
          </motion.div>

          {/* Enhanced Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-6"
            style={{marginBottom: '2rem'}}
          >
            {[
              { icon: Github, href: 'https://github.com/AustinVarshney', label: 'GitHub', color: 'hover:bg-gray-700' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/austin-varshney-b5269828b/', label: 'LinkedIn', color: 'hover:bg-blue-600' },
              { icon: Mail, href: 'mailto:austinvarshney@gmail.com', label: 'Email', color: 'hover:bg-red-600' },
            ].map(({ icon: Icon, href, label, color }) => (
              <motion.a
                key={label}
                href={href}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 rounded-2xl bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white transition-all duration-300 backdrop-blur-sm ${color} group relative overflow-hidden`}
                aria-label={label}
              >
                <Icon size={24} className="relative z-10" />
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </motion.a>
            ))}
          </motion.div>

          {/* Enhanced Scroll Indicator */}
          <motion.div
            variants={itemVariants}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center space-y-2 cursor-pointer group"
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            >
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Add custom CSS for grid animation */}
      <style jsx>{`
        @keyframes moveGrid {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(50px) translateY(50px); }
        }
      `}</style>
    </section>
  )
}

export default Hero
