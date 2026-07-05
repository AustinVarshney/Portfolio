'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Solutions',
      location: 'San Francisco, CA',
      period: '2023 - Present',
      type: 'Full-time',
      description: 'Leading development of scalable web applications using React, Next.js, and Node.js. Mentoring junior developers and architecting robust backend solutions.',
      achievements: [
        'Improved application performance by 40% through optimization',
        'Led a team of 5 developers on multiple successful projects',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Innovations Inc',
      location: 'New York, NY',
      period: '2021 - 2023',
      type: 'Full-time',
      description: 'Developed and maintained multiple client projects using modern web technologies. Collaborated with design teams to create exceptional user experiences.',
      achievements: [
        'Built 15+ responsive web applications from scratch',
        'Increased client satisfaction scores by 35%',
        'Introduced automated testing reducing bugs by 50%',
      ],
      technologies: ['Vue.js', 'Python', 'Django', 'MongoDB', 'Docker'],
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      location: 'Austin, TX',
      period: '2020 - 2021',
      type: 'Full-time',
      description: 'Focused on frontend development and user interface design. Worked closely with UX designers to implement pixel-perfect designs.',
      achievements: [
        'Redesigned main product interface improving UX by 45%',
        'Reduced page load times by 30% through optimization',
        'Implemented responsive design across all platforms',
      ],
      technologies: ['React', 'JavaScript', 'SASS', 'REST APIs', 'Git'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Junior Web Developer',
      company: 'WebDev Agency',
      location: 'Los Angeles, CA',
      period: '2019 - 2020',
      type: 'Full-time',
      description: 'Started my professional journey building websites and learning modern development practices. Contributed to various client projects.',
      achievements: [
        'Delivered 20+ client websites on time and within budget',
        'Learned and applied modern development frameworks',
        'Collaborated effectively with senior developers',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'PHP'],
      color: 'from-purple-500 to-pink-500'
    }
  ]

  const education = [
    {
      degree: 'Bachelor of Computer Science',
      school: 'University of Technology',
      location: 'California, USA',
      period: '2016 - 2019',
      description: 'Graduated Magna Cum Laude with focus on Software Engineering and Web Development.',
      achievements: [
        'GPA: 3.8/4.0',
        'President of Computer Science Club',
        'Winner of Annual Hackathon 2019',
      ]
    },
    {
      degree: 'Certified AWS Solutions Architect',
      school: 'Amazon Web Services',
      location: 'Online',
      period: '2022',
      description: 'Professional certification in cloud architecture and AWS services.',
      achievements: [
        'Scored 890/1000 on certification exam',
        'Specialized in serverless architectures',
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
              Education & Certifications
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
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">{edu.description}</p>
                  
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
