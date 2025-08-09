import React from 'react';
import { ExternalLink, Github, Mic, Bus, Building, Bug } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Jarvis Voice Assistant',
      description: 'An intelligent voice assistant built with Python, featuring natural language processing, voice recognition, and automated task execution capabilities.',
      icon: Mic,
      technologies: ['Python', 'Speech Recognition', 'NLP', 'AI'],
      color: 'from-blue-500 to-blue-600',
      features: ['Voice Commands', 'Task Automation', 'Smart Responses']
    },
    {
      title: 'MTC Bus Management System',
      description: 'A comprehensive bus management system for Metropolitan Transport Corporation with real-time tracking, route optimization, and passenger management.',
      icon: Bus,
      technologies: ['Python', 'Database', 'GUI', 'System Design'],
      color: 'from-green-500 to-green-600',
      features: ['Real-time Tracking', 'Route Management', 'Passenger System']
    },
    {
      title: 'Bank Management System',
      description: 'A secure banking application with account management, transaction processing, and comprehensive financial reporting capabilities.',
      icon: Building,
      technologies: ['C Programming', 'File Handling', 'Security', 'Database'],
      color: 'from-purple-500 to-purple-600',
      features: ['Account Management', 'Secure Transactions', 'Financial Reports']
    },
    {
      title: 'PestManagement IoT',
      description: 'An IoT-based smart pest management system using sensors and automated controls for agricultural applications with real-time monitoring.',
      icon: Bug,
      technologies: ['IoT', 'Sensors', 'Python', 'Hardware Integration'],
      color: 'from-orange-500 to-orange-600',
      features: ['IoT Sensors', 'Automated Control', 'Real-time Monitoring']
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Innovative solutions showcasing my expertise in AI, software development, and system design
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div
                  key={project.title}
                  className="bg-gray-900/50 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden group"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="p-8">
                    <div className="flex items-center mb-6">
                      <div className={`p-4 rounded-xl bg-gradient-to-r ${project.color} mr-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent size={32} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-center text-gray-300">
                            <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex space-x-4">
                      <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105">
                        <Github size={16} />
                        <span>Code</span>
                      </button>
                      <button className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105">
                        <ExternalLink size={16} />
                        <span>Demo</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;