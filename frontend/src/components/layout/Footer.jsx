import React from 'react';
import { Briefcase, Mail, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Briefcase className="w-6 h-6 text-blue-400" />
              <span className="text-lg font-bold">CareerLift AI</span>
            </div>
            <p className="text-gray-400 text-sm">
              Empowering job seekers with AI-driven career tools to land their dream jobs.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/assessment" className="hover:text-white transition-colors">Career Assessment</a></li>
              <li><a href="/jd-analyzer" className="hover:text-white transition-colors">JD Analyzer</a></li>
              <li><a href="/resume-builder" className="hover:text-white transition-colors">Resume Builder</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} CareerLift AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
