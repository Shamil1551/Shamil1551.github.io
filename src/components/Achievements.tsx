import React from 'react';
import { Trophy, Award, AlignCenterVertical as Certificate, Users, Code, Shield, Lightbulb, Star } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: 'Hackathon Participant',
      description: 'Active participant in multiple hackathons, showcasing innovative solutions and collaborative problem-solving skills',
      icon: Code,
      color: 'from-blue-500 to-blue-600',
      category: 'Competition',
      impact: 'Enhanced coding skills and teamwork'
    },
    {
      title: 'Ideathon Winner',
      description: 'Successfully participated and won in ideathons, demonstrating creative thinking and innovative solution development',
      icon: Lightbulb,
      color: 'from-yellow-500 to-yellow-600',
      category: 'Innovation',
      impact: 'Developed entrepreneurial mindset'
    },
    {
      title: 'IBM-Coursera Certificate',
      description: 'Completed comprehensive IBM certification course through Coursera, gaining industry-relevant skills and knowledge',
      icon: Certificate,
      color: 'from-purple-500 to-purple-600',
      category: 'Certification',
      impact: 'Industry-standard expertise'
    },
    {
      title: 'UI/UX Workshop - SRM',
      description: 'Attended and completed UI/UX design workshop at SRM University, learning modern design principles and user experience',
      icon: Star,
      color: 'from-pink-500 to-pink-600',
      category: 'Workshop',
      impact: 'Design thinking skills'
    },
    {
      title: 'Cybersecurity Workshop - IIT Madras',
      description: 'Participated in cybersecurity workshop at IIT Madras, gaining insights into security protocols and ethical hacking',
      icon: Shield,
      color: 'from-red-500 to-red-600',
      category: 'Security',
      impact: 'Security awareness and skills'
    },
    {
      title: 'Leadership Excellence',
      description: 'Demonstrated exceptional leadership skills through various internships and team management roles',
      icon: Users,
      color: 'from-green-500 to-green-600',
      category: 'Leadership',
      impact: 'Team management expertise'
    }
  ];

  const stats = [
    { label: 'Hackathons', value: '10+', icon: Code },
    { label: 'Certificates', value: '5+', icon: Certificate },
    { label: 'Workshops', value: '4+', icon: Award },
    { label: 'Projects', value: '15+', icon: Trophy }
  ];

  return (
    <section id="achievements" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Achievements & Recognition
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A collection of accomplishments that reflect my commitment to continuous learning and excellence
          </p>
        </div>

        {/* Stats Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-gray-900/50 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 text-center"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <IconComponent className="mx-auto mb-3 text-purple-400" size={32} />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div
                  key={achievement.title}
                  className="bg-gray-900/50 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden group"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${achievement.color} mr-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent size={24} className="text-white" />
                      </div>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs border border-purple-500/30">
                        {achievement.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3">{achievement.title}</h3>
                    
                    <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                      {achievement.description}
                    </p>

                    <div className="border-t border-gray-700 pt-4">
                      <div className="flex items-center text-sm">
                        <Trophy size={16} className="text-purple-400 mr-2" />
                        <span className="text-purple-300 font-medium">Impact: </span>
                        <span className="text-gray-400 ml-1">{achievement.impact}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recognition Section */}
        <div className="mt-16 max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-8 rounded-2xl border border-purple-500/20 backdrop-blur-sm">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">Continuous Growth</h3>
              <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
                These achievements represent my dedication to continuous learning and professional development. 
                From technical competitions to industry certifications, each accomplishment has contributed to 
                my growth as a well-rounded AI engineer and software developer.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <Award className="mr-2 text-purple-400" size={20} />
                  Technical Excellence
                </h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    Multiple hackathon participations
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    Industry-standard certifications
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    Specialized workshop completions
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <Users className="mr-2 text-pink-400" size={20} />
                  Leadership & Innovation
                </h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-400 rounded-full mr-3"></div>
                    Ideathon victories and recognition
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-400 rounded-full mr-3"></div>
                    Team leadership experience
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-400 rounded-full mr-3"></div>
                    Creative problem-solving skills
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;