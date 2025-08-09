import React from 'react';
import { GraduationCap, Award, BookOpen, TrendingUp } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Technology - Computer Science Engineering',
      institution: 'SRM University',
      duration: '2021 - 2025',
      grade: 'CGPA: 7.43',
      status: 'Currently Pursuing',
      icon: GraduationCap,
      color: 'from-purple-500 to-purple-600',
      highlights: [
        'Specialized in AI and Machine Learning',
        'Active participant in technical clubs',
        'Strong foundation in programming and algorithms',
        'Focus on software development and system design'
      ]
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'State Board',
      duration: '2019 - 2021',
      grade: '63%',
      status: 'Completed',
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
      highlights: [
        'Science stream with Mathematics',
        'Strong foundation in Physics and Mathematics',
        'Developed analytical thinking skills',
        'Prepared for engineering entrance exams'
      ]
    },
    {
      degree: 'Secondary School Education',
      institution: 'Matriculation School',
      duration: '2018 - 2019',
      grade: 'Matriculation',
      status: 'Completed',
      icon: Award,
      color: 'from-green-500 to-green-600',
      highlights: [
        'Comprehensive general education',
        'Developed fundamental academic skills',
        'Active in extracurricular activities',
        'Built strong communication skills'
      ]
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Educational Journey
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A progressive academic path focused on building strong technical foundations and analytical thinking
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="space-y-8">
            {educationData.map((edu, index) => {
              const IconComponent = edu.icon;
              return (
                <div
                  key={edu.degree}
                  className="bg-gray-900/50 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                      <div className="flex items-center lg:items-start gap-4 lg:flex-col lg:text-center">
                        <div className={`p-4 rounded-xl bg-gradient-to-r ${edu.color} flex-shrink-0`}>
                          <IconComponent size={32} className="text-white" />
                        </div>
                        <div className="lg:mt-4">
                          <span className={`px-3 py-1 rounded-full text-sm border ${
                            edu.status === 'Currently Pursuing' 
                              ? 'bg-green-600/20 text-green-300 border-green-500/30' 
                              : 'bg-blue-600/20 text-blue-300 border-blue-500/30'
                          }`}>
                            {edu.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="mb-6">
                          <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                          <h4 className="text-xl text-purple-400 font-semibold mb-4">{edu.institution}</h4>
                          
                          <div className="flex flex-wrap gap-4 text-gray-400 mb-4">
                            <div className="flex items-center space-x-2">
                              <BookOpen size={16} />
                              <span>{edu.duration}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <TrendingUp size={16} />
                              <span>{edu.grade}</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h5 className="text-white font-semibold mb-3">Key Highlights:</h5>
                          <div className="grid md:grid-cols-2 gap-3">
                            {edu.highlights.map((highlight, idx) => (
                              <div key={idx} className="flex items-start text-gray-300">
                                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                                <span>{highlight}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16">
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-8 rounded-2xl border border-purple-500/20 backdrop-blur-sm">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">Academic Excellence</h3>
                <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
                  My educational journey reflects a consistent commitment to learning and growth. From building 
                  fundamental skills in secondary education to specializing in computer science and AI at the 
                  university level, each phase has contributed to my comprehensive understanding of technology 
                  and problem-solving.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20">
                  <div className="text-3xl font-bold text-purple-400 mb-2">7.43</div>
                  <div className="text-gray-300">Current CGPA</div>
                  <div className="text-sm text-gray-400 mt-1">B.Tech CSE</div>
                </div>
                <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20">
                  <div className="text-3xl font-bold text-purple-400 mb-2">4+</div>
                  <div className="text-gray-300">Years</div>
                  <div className="text-sm text-gray-400 mt-1">Academic Journey</div>
                </div>
                <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20">
                  <div className="text-3xl font-bold text-purple-400 mb-2">2027</div>
                  <div className="text-gray-300">Graduation</div>
                  <div className="text-sm text-gray-400 mt-1">Expected</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;