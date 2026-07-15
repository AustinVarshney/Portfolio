'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, User, Code, Briefcase, Mail, Sparkles, Zap } from 'lucide-react'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [isManualNavigation, setIsManualNavigation] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setScrolled(scrollPosition > 50)

      // Update active section based on scroll position (skip if manually navigating)
      if (!isManualNavigation) {
        const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact']
        const currentSection = sections.find(section => {
          const element = document.getElementById(section)
          if (element) {
            const rect = element.getBoundingClientRect()
            return rect.top <= 150 && rect.bottom >= 150
          }
          return false
        })
        if (currentSection) {
          setActiveSection(currentSection)
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isManualNavigation])

  const navItems = [
    { name: 'Home', href: '#hero', icon: Home, color: 'from-blue-400 to-blue-600' },
    { name: 'About', href: '#about', icon: User, color: 'from-purple-400 to-purple-600' },
    { name: 'Skills', href: '#skills', icon: Code, color: 'from-green-400 to-green-600' },
    { name: 'Experience', href: '#experience', icon: Briefcase, color: 'from-orange-400 to-orange-600' },
    { name: 'Projects', href: '#projects', icon: Zap, color: 'from-pink-400 to-pink-600' },
    { name: 'Contact', href: '#contact', icon: Mail, color: 'from-red-400 to-red-600' },
  ]

  const scrollToSection = (href: string, sectionId: string) => {
    // Set manual navigation flag and update state immediately
    setIsManualNavigation(true)
    setActiveSection(sectionId)
    
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
    setIsOpen(false)
    
    // Clear manual navigation flag after scroll animation completes
    setTimeout(() => {
      setIsManualNavigation(false)
    }, 1500)
  }

  return (
    <>
      {/* Main Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-gray-900/80 backdrop-blur-xl shadow-2xl border-b border-gray-700/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo with Animation */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => scrollToSection('#hero', 'hero')}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center"
              >
                <Sparkles className="text-white" size={20} />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Portfolio
                </span>
                <span className="text-xs text-gray-400 font-medium">Developer</span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <div className="flex items-center space-x-2">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = activeSection === item.href.replace('#', '')
                  return (
                    <motion.button
                      key={item.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => scrollToSection(item.href, item.href.replace('#', ''))}
                      className={`relative px-4 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 group overflow-hidden min-w-[100px] justify-center ${
                        isActive
                          ? 'text-white shadow-lg'
                          : 'text-gray-300 hover:text-white'
                      }`}
                      style={{ 
                        transformOrigin: 'center',
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden'
                      }}
                    >
                      {/* Active Background */}
                      {isActive && (
                        <motion.div
                          layoutId="activeNavBg"
                          className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-xl`}
                          transition={{ 
                            type: "tween",
                            duration: 0.2,
                            ease: [0.4, 0, 0.2, 1]
                          }}
                          style={{
                            transformOrigin: 'center',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden'
                          }}
                        />
                      )}
                      
                      {/* Hover Background */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                      
                      <Icon size={18} className="relative z-10" />
                      <span className="relative z-10">{item.name}</span>
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('#contact', 'contact')}
                className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <Mail size={16} />
                  <span>Let&apos;s Talk</span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"
                  initial={{ x: "100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-3 text-gray-300 hover:text-white transition-colors duration-300 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={24} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={24} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-gray-900/95 backdrop-blur-xl border-t border-gray-700/50 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-2">
                {navItems.map((item, index) => {
                  const Icon = item.icon
                  const isActive = activeSection === item.href.replace('#', '')
                  return (
                    <motion.button
                      key={item.name}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 10, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => scrollToSection(item.href, item.href.replace('#', ''))}
                      className={`flex items-center space-x-4 w-full text-left py-4 px-4 rounded-xl transition-all duration-300 relative overflow-hidden group ${
                        isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      {/* Background */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.color} ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-20'} transition-opacity duration-300 rounded-xl`} />
                      
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${item.color} ${isActive ? 'shadow-lg' : 'opacity-70'} relative z-10`}>
                        <Icon size={20} className="text-white" />
                      </div>
                      <div className="relative z-10">
                        <span className="font-medium text-lg">{item.name}</span>
                        <div className="text-xs text-gray-400">Navigate to {item.name.toLowerCase()}</div>
                      </div>
                      
                      {/* Active Indicator */}
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute right-4 w-2 h-2 bg-white rounded-full"
                        />
                      )}
                    </motion.button>
                  )
                })}
                
                {/* Mobile CTA */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: navItems.length * 0.1 }}
                  className="pt-6 border-t border-gray-700/50"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollToSection('#contact', 'contact')}
                    className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold shadow-lg flex items-center justify-center space-x-2 relative overflow-hidden"
                  >
                    <Mail size={20} />
                    <span>Start a Conversation</span>
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 origin-left"
        style={{
          scaleX: scrolled ? 1 : 0,
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrolled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </>
  )
}

export default Navigation
