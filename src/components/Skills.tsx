import React from 'react';
import { Code, Network, Brain, Users, Lightbulb, Settings, Palette, Target } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'Python', level: 95, icon: Code, color: 'from-blue-500 to-blue-600' },
    { name: 'C Programming', level: 90, icon: Code, color: 'from-green-500 to-green-600' },
    { name: 'Networking', level: 85, icon: Network, color: 'from-purple-500 to-purple-600' },
    { name: 'AI Tools', level: 88, icon: Brain, color: 'from-pink-500 to-pink-600' },
    { name: 'Team Leadership', level: 92, icon: Users, color: 'from-orange-500 to-orange-600' },
    { name: 'Problem Solving', level: 94, icon: Lightbulb, color: 'from-yellow-500 to-yellow-600' },
    { name: 'Project Management', level: 87, icon: Settings, color: 'from-red-500 to-red-600' },
    { name: 'UI/UX Basics', level: 80, icon: Palette, color: 'from-indigo-500 to-indigo-600' },
  ];

  return (
    <section id="skills" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A comprehensive skill set built through academic excellence, practical projects, and real-world experience
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="bg-gray-900/50 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${skill.color} mr-4`}>
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-1">{skill.name}</h3>
                      <div className="flex items-center justify-between">
                        <div className="w-full bg-gray-700 rounded-full h-3 mr-4">
                          <div
                            className={`bg-gradient-to-r ${skill.color} h-3 rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                        <span className="text-purple-400 font-semibold text-sm">{skill.level}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-8 rounded-2xl border border-purple-500/20 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-4">Technical Proficiencies</h3>
              <div className="grid md:grid-cols-3 gap-6 text-gray-300">
                <div>
                  <h4 className="font-semibold text-purple-400 mb-2">Programming Languages</h4>
                  <p>Python, C, JavaScript, SQL</p>
                </div>
                <div>
                  <h4 className="font-semibold text-purple-400 mb-2">Technologies & Tools</h4>
                  <p>AI/ML Libraries, Git, Linux, IoT</p>
                </div>
                <div>
                  <h4 className="font-semibold text-purple-400 mb-2">Soft Skills</h4>
                  <p>Leadership, Communication, Teamwork</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;