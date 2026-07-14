'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      title: 'Hacktoberfest 2024 Contributor',
      company: 'DigitalOcean × GitHub',
      location: 'Remote',
      period: 'Oct 2024',
      type: 'Open Source',
      description:
        'Contributed to open-source projects by fixing UI issues, improving responsiveness, and collaborating through Git-based workflows.',
      achievements: [
        'Fixed UI bugs and enhanced website responsiveness.',
        'Collaborated using Git, GitHub, branching strategies, and pull requests.',
        'Resolved merge conflicts and contributed through the open-source review process.'
      ],
      technologies: ['Git', 'GitHub', 'HTML', 'CSS', 'JavaScript'],
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Frontend Developer (Freelance)',
      company: 'Confidential School Client',
      location: 'Remote',
      period: 'Oct 5, 2025 - Nov 17, 2025',
      type: 'Freelance',
      description:
        'Worked on a school management web application by integrating a Spring Boot backend with a React frontend and implementing additional UI features based on project requirements.',
      achievements: [
        'Integrated REST APIs developed in Spring Boot with the React frontend.',
        'Developed responsive frontend components and pages based on evolving client requirements.',
        'Collaborated with the backend developer to ensure seamless data flow and application functionality.'
      ],
      technologies: ['React', 'JavaScript', 'Spring Boot', 'REST APIs', 'Git', 'HeidiSQL'],
      color: 'from-emerald-500 to-teal-500'
    }
  ]

  const education = [
    {
      degree: 'Bachelor of Technology',
      school: 'Zakir Husain College of Engineering & Technology',
      location: 'Aligarh, Uttar Pradesh',
      period: '2023 - 2027',
      // description: 'Graduated Magna Cum Laude with focus on Software Engineering and Web Development.',
      achievements: [
        'GPA: 9.6/10',
        'President of Computer Science Club',
        'Winner of NSD Software Hackathon 2024',
      ]
    },
    {
      degree: 'Senior Secondary',
      school: 'STS Minto Circle',
      location: 'Aligarh, Uttar Pradesh',
      period: '2022 - 2023',
      // description: 'Graduated Magna Cum Laude with focus on Software Engineering and Web Development.',
      achievements: [
        'Percentage: 92.2%',
      ]
    },
    {
      degree: 'High School',
      school: 'Wisdom Public School',
      location: 'Aligarh, Uttar Pradesh',
      period: '2020 - 2021',
      // description: 'Graduated Magna Cum Laude with focus on Software Engineering and Web Development.',
      achievements: [
        'Percentage: 95.6%',
        'Third Rank in School',
        'Won a First Prize medal in IMO Exam',
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 bg-gray-900/50">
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
              My <span className="gradient-text">Experience</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '96px' } : { width: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
            />
          </div>

          {/* Work Experience */}
          <div className="space-y-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
              Professional Experience
            </h3>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500" />
              
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 50, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r ${exp.color} rounded-full border-4 border-gray-900 z-10`} />
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 hover:border-gray-600/50 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-white mb-1">{exp.title}</h4>
                          <p className="text-purple-400 font-semibold mb-1">{exp.company}</p>
                          <div className="flex items-center space-x-4 text-gray-400 text-sm">
                            <span className="flex items-center space-x-1">
                              <Calendar size={14} />
                              <span>{exp.period}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <MapPin size={14} />
                              <span>{exp.location}</span>
                            </span>
                          </div>
                        </div>
                        <Briefcase className="text-gray-400" size={24} />
                      </div>
                      
                      <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                      
                      <div className="space-y-4">
                        <div>
                          <h5 className="text-white font-semibold mb-2">Key Achievements:</h5>
                          <ul className="space-y-1">
                            {exp.achievements.map((achievement, i) => (
                              <li key={i} className="text-gray-300 text-sm flex items-start space-x-2">
                                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h5 className="text-white font-semibold mb-2">Technologies:</h5>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, i) => (
                              <span
                                key={i}
                                className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-600/50"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white text-center">
              Education
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 50, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                  transition={{ duration: 0.6, delay: 1 + (index * 0.2) }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 hover:border-gray-600/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                      <p className="text-green-400 font-semibold mb-1">{edu.school}</p>
                      <div className="flex items-center space-x-4 text-gray-400 text-sm">
                        <span className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>{edu.period}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MapPin size={14} />
                          <span>{edu.location}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="text-white font-semibold mb-2">Highlights:</h5>
                    <ul className="space-y-1">
                      {edu.achievements.map((achievement, i) => (
                        <li key={i} className="text-gray-300 text-sm flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
