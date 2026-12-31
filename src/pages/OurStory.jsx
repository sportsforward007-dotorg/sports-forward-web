import React, { useState, useEffect } from 'react';
import { Heart, MapPin, Lightbulb, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const StoryPage = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.title = 'Our Story - Sports Forward';
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      setScrollProgress((scrolled / scrollable) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const timeline = [
    { year: '2023', icon: '💡', title: 'The Inspiration', description: 'Raj visits Chandala village and witnesses the lack of opportunities for children' },
    { year: '2023', icon: '🎯', title: 'Foundation Launch', description: 'Sports Forward Inc. officially becomes a 501(c)(3) non-profit' },
    { year: '2024', icon: '🏗️', title: 'First Project', description: 'Chandala sports recreational area completed successfully' },
    { year: '2024', icon: '🚀', title: 'Expansion', description: 'Multiple projects launched across different Indian states' },
    { year: '2025', icon: '🌟', title: 'Growing Impact', description: 'Continuing to empower more children through sports' }
  ];

  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Progress Bar */}
      <Navigation />
      <div className="fixed top-0 left-0 w-full h-1 bg-brand-border z-50">
        <div 
          className="h-full bg-brand-green transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-brand-green">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/15 border border-white/30 rounded-full">
              <Heart className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">Our Journey</span>
              <Sparkles className="w-5 h-5 text-brand-yellow" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            The Story Behind
            <br />
            Sports Forward
          </h1>
          <p className="text-xl text-brand-on-dark max-w-3xl mx-auto leading-relaxed">
            A journey that began with one village and a dream to transform lives through the power of sports
          </p>
        </div>
      </section>

      {/* Founder's Story - Main Content */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="brand-card p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">Founder's Story</h2>
                <p className="text-brand-muted">by Raj Keswani</p>
              </div>
            </div>

            <div className="space-y-6 text-brand-muted leading-relaxed">
              <p className="text-lg md:text-xl">
                Having been to India several times to see family, I've noticed the major differences between my American lifestyle and their Indian customs, but it never occurred to me how many people struggled as a result of the opportunities they lacked.
              </p>

              <p className="text-lg md:text-xl">
                However, after learning about the inequalities in different global populations, I realized that not only did the issue affect an area near and dear to my heart, but that there was also something I could do about the lack of opportunities.
              </p>

              <div className="bg-brand-bg border-l-4 border-brand-green rounded-r-2xl p-6 my-8">
                <p className="text-lg italic text-brand-green-hover">
                  "Shortly thereafter, a couple of friends and I connected with some of my family members in India who showed me what was happening in Chandala, a remote tribal village mixed with community members and Naxalites (those distrustful of government rule and services)."
                </p>
              </div>

              <p className="text-lg md:text-xl">
                This past summer, I finally got the chance to visit the village myself to better understand what was happening. Village leaders were able to give me some insight into some of the hardships the people faced, and they also connected me with a few of the kids there.
              </p>

              <p className="text-lg md:text-xl font-semibold text-brand-navy">
                What I saw shocked me; children spent most of their time helping their parents meet financial needs. Moreover, children lacked the resources to find true enjoyment.
              </p>

              <p className="text-lg md:text-xl">
                Seeing these kids forced into adulthood at such a young age made me realize what to do - help allow these kids to have a more fulfilling childhood. This experience inspired me to start Sports Forward and help many more children across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Story Cards */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="group brand-card overflow-hidden hover:shadow-lg transition-all duration-500">
              <div className="h-64 overflow-hidden">
                <img 
                  src="/images/homepage/mission-section.png"
                  alt="Chandala Village - Before"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-brand-navy mb-3">The Challenge</h3>
                <p className="text-brand-muted">
                  A village where children had no access to sports, play areas, or recreational facilities - working instead of enjoying their childhood.
                </p>
              </div>
            </div>

            <div className="group brand-card overflow-hidden hover:shadow-lg transition-all duration-500">
              <div className="h-64 overflow-hidden">
                <img 
                  src="/images/projects/chandala/chandala-main.jpg"
                  alt="Sports Facility Completed"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-brand-navy mb-3">The Solution</h3>
                <p className="text-brand-muted">
                  A fully equipped sports recreational area with volleyball and kabbadi courts, lighting, and equipment - giving children a place to play and grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-brand-muted">
              From one village to multiple states across India
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-brand-green rounded-full hidden md:block" />

            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <div
                  key={idx}
                  className={`relative flex items-center ${
                    idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col gap-8`}
                >
                  {/* Content Card */}
                  <div className="flex-1 w-full">
                    <div className="brand-card p-6 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-4xl">{item.icon}</div>
                        <span className="text-2xl font-bold text-brand-green">
                          {item.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-brand-navy mb-2">{item.title}</h3>
                      <p className="text-brand-muted">{item.description}</p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="w-6 h-6 bg-brand-green rounded-full border-4 border-brand-bg shadow-xl hidden md:block" />

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
              Where We Are Today
            </h2>
            <p className="text-xl text-brand-muted">
              The impact of following a dream
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🏫', number: '10+', label: 'Schools Partnered' },
              { icon: '👧', number: '500+', label: 'Children Impacted' },
              { icon: '📍', number: '5', label: 'Indian States' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="brand-card p-8 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="text-6xl mb-4">{stat.icon}</div>
                <div className="text-5xl font-bold mb-2 text-brand-green">
                  {stat.number}
                </div>
                <div className="text-brand-muted font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-brand-green rounded-3xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Be Part of Our Story
            </h2>
            <p className="text-xl text-brand-on-dark mb-8 max-w-2xl mx-auto">
              Help us write the next chapter - together we can empower more children through the power of sports
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/donations"
                className="btn-donate"
              >
                <Heart className="w-5 h-5" />
                Donate Now
              </Link>
              <Link
                to="/projects"
                className="btn-secondary-on-dark"
              >
                View Our Projects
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

export default StoryPage;