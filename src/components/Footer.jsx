import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-brand-navy border-t border-brand-navy">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/Fundraisers/sports-forward-footer.png"
                alt="Sports Forward logo"
                style={{ height: 72 }}
              />
              <div>
                <h3 className="text-white font-bold text-lg">Sports Forward</h3>
                <p className="text-brand-on-dark text-sm">501(c)(3) Inc.</p>
              </div>
            </div>
            <p className="text-brand-on-dark text-sm">
              Empowering underprivileged children across India through sports.
            </p>
          </div>
          
          {/* Quick Links Section */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/about-us" className="block text-brand-on-dark hover:underline transition-colors">
                About Us
              </Link>
              <Link to="/projects" className="block text-brand-on-dark hover:underline transition-colors">
                Projects
              </Link>
              <Link to="/our-team" className="block text-brand-on-dark hover:underline transition-colors">
                Our Team
              </Link>
              <Link to="/our-story" className="block text-brand-on-dark hover:underline transition-colors">
                Our Story
              </Link>
              <Link to="/fundraisers" className="block text-brand-on-dark hover:underline transition-colors">
                Fundraisers
              </Link>
              <Link to="/donations" className="block text-brand-on-dark hover:underline transition-colors">
                Donate
              </Link>
            </div>
          </div>
          
          {/* Contact Section */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <a 
              href="mailto:sportsforwardfoundation@gmail.com" 
              className="text-brand-on-dark hover:underline transition-colors break-all"
            >
              sportsforwardfoundation@gmail.com
            </a>
          </div>
        </div>
        
        {/* Copyright Section */}
        <div className="border-t border-white/10 pt-8 text-center text-brand-on-dark text-sm">
          <p>© {new Date().getFullYear()} Sports Forward Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
