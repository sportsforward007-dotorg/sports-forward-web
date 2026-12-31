import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Target } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const HomePage = () => {

  useEffect(() => {
    document.title = 'Home - Sports Forward';
  }, []);

  const [stats, setStats] = useState({ projects: 0, children: 0, equipment: 0, states: 0 });

  useEffect(() => {
    const animateStats = () => {
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;
      let currentStep = 0;

      const targets = { projects: 6, children: 500, equipment: 150, states: 5 };

      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setStats({
          projects: Math.floor(targets.projects * progress),
          children: Math.floor(targets.children * progress),
          equipment: Math.floor(targets.equipment * progress),
          states: Math.floor(targets.states * progress)
        });

        if (currentStep >= steps) {
          setStats(targets);
          clearInterval(timer);
        }
      }, increment);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
        observer.disconnect();
      }
    });

    const statsElement = document.getElementById('stats-section');
    if (statsElement) observer.observe(statsElement);

    return () => observer.disconnect();
  }, []);

  const latestEvents = [
    {
      title: 'Couples Pickleball for a Cause',
      date: 'December 6, 2026',
      image: '/images/Fundraisers/pickleball-main.jpg',
      alt: 'Players and organizers cheering together with Sports Forward signs'
    },
    {
      title: 'Community Yoga for a Cause',
      date: 'August 8, 2026',
      image: '/images/Fundraisers/IMG_0023.jpeg',
      alt: 'Community yoga session at Chaat Bhavan Field'
    }
  ];

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navigation />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-green pt-32 pb-20 px-6">
        {/* Faint sports field lines, decorative only */}
        <svg
          aria-hidden="true"
          focusable="false"
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
        >
          <g stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.13">
            <line x1="600" y1="0" x2="600" y2="600" />
            <circle cx="600" cy="300" r="90" />
            <rect x="0" y="180" width="160" height="240" />
            <rect x="1040" y="180" width="160" height="240" />
            <rect x="0" y="0" width="1200" height="600" />
          </g>
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left: heading, copy, buttons */}
          <div className="text-center md:text-left order-1">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Every Child Deserves a <span className="text-brand-yellow">Chance to Play</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-on-dark mb-10 max-w-xl mx-auto md:mx-0">
              Empowering underprivileged children across India through sports, one community at a time
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center">
              <Link to="/donations" className="btn-donate">
                <Heart className="w-5 h-5" />
                Donate Now
              </Link>
              <Link to="/projects" className="btn-secondary-on-dark">
                <Target className="w-5 h-5" />
                View Projects
              </Link>
            </div>
          </div>

          {/* Right: logo card */}
          <div className="order-2 flex justify-center md:justify-end">
            <div
              className="bg-white rounded-3xl shadow-brand p-6 max-w-sm w-full"
              style={{ transform: 'rotate(-1.5deg)' }}
            >
              <img
                src="/images/Fundraisers/sports-forward-logo-full.webp"
                alt="Sports Forward logo: five children running toward a globe and a rising sun"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '📖', title: 'ABOUT', link: '/about-us', description: 'Learn about our mission and vision' },
              { icon: '🎯', title: 'PROJECTS', link: '/projects', description: 'Explore our impact across India' },
              { icon: '📝', title: 'SUBMIT YOUR PROJECT', link: '/request-project', description: 'Partner with us to help communities' }
            ].map((item, idx) => (
              <Link 
                key={idx}
                to={item.link}
                className="group relative brand-card p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-2">{item.title}</h3>
                <p className="text-brand-muted">{item.description}</p>
                <ArrowRight className="absolute top-8 right-8 w-6 h-6 text-brand-green opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-20 px-6 bg-brand-green">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Our Impact in Numbers
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: stats.projects, label: 'Projects Completed', icon: '🎯', suffix: '+' },
              { value: stats.children, label: 'Children Impacted', icon: '👧', suffix: '+' },
              { value: stats.equipment, label: 'Equipment Donated', icon: '⚽', suffix: '+' },
              { value: stats.states, label: 'States Reached', icon: '📍', suffix: '' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-white rounded-3xl p-8 shadow-brand hover:shadow-lg transition-all duration-300">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-5xl md:text-6xl font-bold text-brand-green mb-2">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-brand-muted font-medium">{stat.label}</div>
                </div>
              </div>
            ))}

            <div className="col-span-2 md:col-span-4 text-center group">
              <div className="bg-white rounded-3xl p-8 shadow-brand hover:shadow-lg transition-all duration-300">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  💚
                </div>
                <div className="text-5xl md:text-6xl font-bold text-brand-green mb-2">
                  $5,000
                </div>
                <div className="text-brand-muted font-medium">Raised in Our Past Two Fundraisers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Events Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-brand-navy mb-16">
            See what we've been up to
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {latestEvents.map((event, idx) => (
              <div key={idx} className="brand-card overflow-hidden">
                <img
                  src={event.image}
                  alt={event.alt}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-navy mb-1">{event.title}</h3>
                  <p className="text-brand-muted mb-4">{event.date}</p>
                  <Link to="/fundraisers" className="brand-link font-semibold inline-flex items-center gap-1">
                    See the photos
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="brand-card p-8">
                <img 
                  src="/images/homepage/mission-section.png"
                  alt="School children in Chandala near Ghadchiroli"
                  className="w-full h-auto rounded-2xl object-cover"
                  onError={(e) => {
                    console.error('Image failed to load:', e.target.src);
                    e.target.style.border = '2px solid red';
                  }}
                />
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-brand-muted mb-6 leading-relaxed">
                Every child deserves a chance to play, learn, and grow. At Sports Forward, we are on a mission to make this dream a reality for underprivileged kids in India.
              </p>
              <p className="text-lg text-brand-muted mb-8 leading-relaxed">
                We believe in the power of sports to transform lives and provide opportunities for a brighter future. Join us in making a difference today!
              </p>
              
              <Link to="/about-us" className="btn-primary">
                Learn More
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;