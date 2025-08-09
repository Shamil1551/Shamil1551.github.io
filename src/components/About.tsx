import React from 'react';
import { GraduationCap, Heart, Users, Code } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I am a passionate B.Tech Computer Science student at SRM University with a CGPA of 7.43, 
                driven by an insatiable curiosity for artificial intelligence and software development. 
                My journey in technology is fueled by a deep love for innovation and problem-solving.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                Beyond academics, I thrive in competitive environments like hackathons and ideathons, 
                where I can showcase my technical skills and creative thinking. My leadership experience 
                through HR and Networking internships has shaped me into a well-rounded professional 
                who values both technical excellence and team collaboration.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-gray-800/50 p-4 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
                  <GraduationCap className="text-purple-400 mb-2" size={24} />
                  <h3 className="font-semibold text-white mb-1">Education</h3>
                  <p className="text-gray-400 text-sm">B.Tech CSE at SRM University</p>
                </div>
                
                <div className="bg-gray-800/50 p-4 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
                  <Heart className="text-pink-400 mb-2" size={24} />
                  <h3 className="font-semibold text-white mb-1">Passion</h3>
                  <p className="text-gray-400 text-sm">AI & Software Development</p>
                </div>
                
                <div className="bg-gray-800/50 p-4 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
                  <Users className="text-purple-400 mb-2" size={24} />
                  <h3 className="font-semibold text-white mb-1">Leadership</h3>
                  <p className="text-gray-400 text-sm">HR & Networking Experience</p>
                </div>
                
                <div className="bg-gray-800/50 p-4 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
                  <Code className="text-pink-400 mb-2" size={24} />
                  <h3 className="font-semibold text-white mb-1">Expertise</h3>
                  <p className="text-gray-400 text-sm">Python & C Programming</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-8 rounded-2xl border border-purple-500/20 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Current CGPA</span>
                    <span className="text-2xl font-bold text-purple-400">7.43</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300">Problem Solving</span>
                        <span className="text-purple-400">95%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full w-[95%]"></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300">Team Leadership</span>
                        <span className="text-purple-400">90%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full w-[90%]"></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300">Innovation</span>
                        <span className="text-purple-400">88%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full w-[88%]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;