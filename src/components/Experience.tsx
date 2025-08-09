import React from 'react';
import { Briefcase, MapPin, Calendar, Network, Users } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Networking Engineer Intern',
      company: 'Bay La Sun Hotel',
      location: 'Saudi Arabia',
      duration: 'Summer 2023',
      type: 'Internship',
      icon: Network,
      color: 'from-blue-500 to-blue-600',
      responsibilities: [
        'Managed and maintained hotel network infrastructure',
        'Implemented network security protocols and monitoring systems',
        'Troubleshot connectivity issues and optimized network performance',
        'Collaborated with international teams on network upgrades'
      ],
      skills: ['Network Administration', 'Security Protocols', 'Troubleshooting', 'Team Collaboration']
    },
    {
      title: 'HR Manager Intern',
      company: 'LernX Company',
      location: 'Remote',
      duration: '2023',
      type: 'Internship',
      icon: Users,
      color: 'from-purple-500 to-purple-600',
      responsibilities: [
        'Managed recruitment processes and candidate screening',
        'Developed employee engagement strategies and programs',
        'Coordinated training sessions and professional development',
        'Maintained HR documentation and compliance procedures'
      ],
      skills: ['Recruitment', 'Employee Relations', 'Training Coordination', 'HR Compliance']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Diverse internship experiences that have shaped my professional skills and leadership capabilities
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const IconComponent = exp.icon;
              return (
                <div
                  key={exp.title}
                  className="bg-gray-900/50 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                      <div className="flex items-center lg:items-start gap-4 lg:flex-col lg:text-center">
                        <div className={`p-4 rounded-xl bg-gradient-to-r ${exp.color} flex-shrink-0`}>
                          <IconComponent size={32} className="text-white" />
                        </div>
                        <div className="lg:mt-4">
                          <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30">
                            {exp.type}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="mb-6">
                          <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                          <h4 className="text-xl text-purple-400 font-semibold mb-4">{exp.company}</h4>
                          
                          <div className="flex flex-wrap gap-4 text-gray-400 mb-4">
                            <div className="flex items-center space-x-2">
                              <MapPin size={16} />
                              <span>{exp.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar size={16} />
                              <span>{exp.duration}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Briefcase size={16} />
                              <span>{exp.type}</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h5 className="text-white font-semibold mb-3">Key Responsibilities:</h5>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((responsibility, idx) => (
                                <li key={idx} className="flex items-start text-gray-300">
                                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                                  <span>{responsibility}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h5 className="text-white font-semibold mb-3">Skills Developed:</h5>
                            <div className="flex flex-wrap gap-2">
                              {exp.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-lg text-sm border border-gray-600/50 hover:border-purple-500/50 transition-colors duration-300"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-8 rounded-2xl border border-purple-500/20 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-4">Professional Growth</h3>
              <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
                These internship experiences have provided me with invaluable insights into both technical and 
                managerial aspects of the industry. From network infrastructure management in an international 
                setting to human resource management in a dynamic startup environment, I've developed a 
                well-rounded skill set that combines technical expertise with leadership capabilities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;