import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Award, Sparkles } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const TeamPage = () => {
  useEffect(() => {
    document.title = 'Our Team - Sports Forward';
  }, []);
  const [hoveredMember, setHoveredMember] = useState(null);

  const team = [
    {
      name: 'Paarth Sharma ',
      role: 'President',
      image: '/images/team/paarth_sharma.jpg',
      bio: 'Paarth Sharma is a Cupertino High School student with a passion for sports, fitness, and learning. An avid athlete, he actively participates in track and field, cricket, and enjoys spending time at the gym. Beyond athletics, Paarth has a deep interest in design, psychology, and business. Paarth is committed to making sports accessible for underprivileged children, especially in underdeveloped and developing countries. Driven by this mission, he regularly travels to India to lead projects that provide sports equipment and promote inclusive development in schools. He stays connected with students, offering guidance and mentorship on various issues, fostering opportunities for growth and empowerment through sports.'
    },
    {
      name: 'Raj Keswani',
      role: 'Founder - Global Ambassador',
      image: '/images/team/raj-keswani_new.png',
      bio: 'Raj Keswani is a student at Vanderbilt University with a passion for sports, having played baseball, basketball, and football. He founded Sports Forward in 2023 and previously served as President for three years before stepping into the role of Vice President to empower younger leaders. Raj is committed to community service and increasing representation for underprivileged children through sports.'
    },
    {
      name: 'Damodar',
      role: 'Director of Operations',
      image: '/images/team/damodar.jpg',
      bio: 'Damodar brings extensive experience in operations management and community outreach to Sports Forward. With a background in nonprofit management and a passion for youth development, he oversees project execution and ensures smooth operations across all initiatives. His dedication to creating sustainable impact through sports has been instrumental in expanding our reach to underserved communities.'
    },
    {
      name: 'Kristen Hay',
      role: 'Member',
      image: '/images/team/kristen_hay.jpg',
      bio: 'Kristen Hay believes in the value of sports and their ability to build community, improve health, increase self-esteem, and provide recreation. In her career as a social worker she actively works with underserved populations and provides support to individuals as they identify and progress towards their goals. In her spare time she enjoys hiking, yoga, and reading.'
    }
  ];

  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Hero Section */}
      <Navigation />
      <section className="relative page-banner px-6 overflow-hidden bg-brand-green">
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Award className="w-12 h-12 text-white" />
            <Sparkles className="w-10 h-10 text-brand-yellow" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Meet The Team
          </h1>
          <p className="text-xl text-brand-on-dark max-w-3xl mx-auto">
            Passionate individuals united by a common goal: empowering children through sports
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="group relative brand-card hover:shadow-lg transition-all duration-500"
                onMouseEnter={() => setHoveredMember(idx)}
                onMouseLeave={() => setHoveredMember(null)}
              >
                {/* Card Header */}
                <div className="relative h-48 bg-brand-card flex items-center justify-center border-b border-brand-border">
                  {/* Profile Image Placeholder */}
                  <div className="relative z-10 w-32 h-32 bg-white rounded-full overflow-hidden border-4 border-white shadow-brand group-hover:scale-110 transition-transform duration-500">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-brand-navy mb-2">
                      {member.name}
                    </h3>
                    <div className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-brand-badge text-brand-badge-text">
                      {member.role}
                    </div>
                  </div>

                  <div className={`mb-6 transition-all duration-300 ${
                    hoveredMember === idx ? 'max-h-[600px] overflow-y-auto' : 'max-h-32 overflow-hidden'
                  }`}>
                    <p className="text-brand-muted leading-relaxed text-sm pr-2">
                      {member.bio}
                    </p>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    <button
                      className="btn-secondary flex-1 px-4 py-2 text-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Mail className="w-4 h-4" />
                      Contact
                    </button>
                    {idx === 0 ? (
                      <a
                        href="https://www.linkedin.com/in/paarth-sharma-11a3a6404/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Paarth Sharma on LinkedIn"
                        className="btn-secondary px-4 py-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        className="btn-secondary px-4 py-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Linkedin className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-brand-card border border-brand-border rounded-3xl p-12 overflow-hidden">
            <div className="relative z-10 text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-brand-green rounded-full flex items-center justify-center">
                <Award className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
                Want to Join Our Mission?
              </h2>
              <p className="text-xl text-brand-muted mb-8 max-w-2xl mx-auto">
                We're always looking for passionate individuals who want to make a difference in children's lives through sports.
              </p>

              <a
                href="mailto:sportsforwardfoundation@gmail.com"
                className="btn-primary"
              >
                <Mail className="w-5 h-5" />
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
              Our Team's Approach
            </h2>
            <p className="text-xl text-brand-muted">
              How we work together to create impact
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: 'Strategic Planning', description: 'Identifying communities in need' },
              { icon: '🤝', title: 'Partnerships', description: 'Building local connections' },
              { icon: '💡', title: 'Implementation', description: 'Executing projects efficiently' },
              { icon: '📊', title: 'Impact Measurement', description: 'Tracking our success' }
            ].map((approach, idx) => (
              <div
                key={idx}
                className="bg-brand-card border border-brand-border rounded-2xl p-8 text-center shadow-brand hover:shadow-brand-lg transition-all duration-300"
              >
                <div className="text-5xl mb-4">{approach.icon}</div>
                <h3 className="text-xl font-bold text-brand-navy mb-2">{approach.title}</h3>
                <p className="text-brand-muted text-sm">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TeamPage;