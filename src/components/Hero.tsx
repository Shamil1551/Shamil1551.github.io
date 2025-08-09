import React, { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText =
    "AI Engineer | Software Developer | Python & C Programming Expert | Team Leader";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-purple-900/20 to-black"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Photo Section */}
          <div className="mt-14 flex justify-center">
            <div className="relative">
              <div className="w-48 h-48  rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-4 border-purple-500/30 flex items-center justify-center backdrop-blur-sm">
                {/* Placeholder for photo - you can replace this with your actual photo */}
                <div className="w-44 h-44 rounded-full bg-gray-800/50 border-2 border-purple-400/50 flex items-center justify-center">
                  <span className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    <img
                      src="/public/myphoto.jpg"
                      alt="Profile"
                      className="w-full h-[180px] rounded-full object-cover"
                    />
                  </span>
                </div>
              </div>
              {/* Animated ring around photo */}
              <div className="absolute inset-0 rounded-full border-2 border-purple-400/30 animate-spin-slow"></div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent animate-fade-in">
            Shamil.S
          </h1>

          <div className="h-16 mb-8">
            <p className="text-xl md:text-2xl text-gray-300 font-light">
              {displayText}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Passionate B.Tech Computer Science student at SRM University,
            specializing in AI and software development with hands-on experience
            in leadership and innovative project development.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={scrollToContact}
              className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-lg text-white font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25"
            >
              Get In Touch
            </button>

            <div className="flex items-center space-x-4">
              <a
                href="https://github.com/Shamil1551"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-110"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/shamil-s-713568292/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:shamilsiraj056@gmail.com"
                className="p-3 bg-gray-800 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-110"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-400 text-sm">
            <div className="flex items-center space-x-2">
              <Phone size={16} />
              <span>+91 7810064409</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={16} />
              <span>shamilsiraj056@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin size={16} />
              <span>Tambaram, Tamil Nadu</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
