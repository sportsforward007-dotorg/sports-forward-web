import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Users, ExternalLink, Filter, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const ProjectsPage = () => {
  useEffect(() => {
    document.title = 'Projects - Sports Forward';
  }, []);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      number: '01',
      title: 'Chandala Project',
      location: 'Chandala, Ghadchiroli, Maharashtra',
      status: 'Completed',
      description: 'Partnership to build a sports recreational area in a tribal village. Included volleyball court, kabbadi court, lighting, sports equipment, and area maintenance.',
      impact: 'First sports facility in the village',
      category: 'Infrastructure',
      galleryLink: '/chandala',
      fundraiserLink: 'https://www.gofundme.com/f/sports-recreation-area-in-chandala-india',
      image: '/images/projects/chandala/chandala-main.jpg'
    },
    {
      id: 2,
      number: '02',
      title: 'Hoops for Growth',
      location: 'Modern Public School, Tarikhet',
      status: 'Completed',
      description: 'First organized sports program at Modern Public School. Provided basketball equipment enabling children to pursue their passion through organized play.',
      impact: 'First sports initiative in school history',
      category: 'Equipment',
      galleryLink: '/hoops',
      image: '/images/projects/hoops/hoops-preview-1.png'
    },
    {
      id: 3,
      number: '03',
      title: 'Checkmate for Change',
      location: 'Channulal Navin Vidya Bhavan, Nagpur',
      status: 'Completed',
      description: 'Brought chess to kids in low-income families. Donated multiple chess sets, provided teacher for entire year, organized four tournaments with scholarships.',
      impact: 'Year-long chess program with tournaments',
      category: 'Equipment',
      galleryLink: '/checkmate',
      image: '/images/projects/chess/gallery/chess-1.png'
    },
    {
      id: 4,
      number: '04',
      title: 'Archery for All',
      location: 'Chak Mochanwala, Punjab',
      status: 'Completed',
      description: 'Introduced archery to kids in rural areas. Donated archery sets with essential safety equipment and target boards.',
      impact: 'First archery program in rural Punjab',
      category: 'Equipment',
      galleryLink: '/archery',
      image: '/images/projects/archery/archery-1.png'
    },
    {
      id: 5,
      number: '05',
      title: 'Fields of Opportunity',
      location: 'Uttar Pradesh',
      status: 'In Progress',
      description: 'Full set of sports equipment including soccer goalpost, soccer balls, and badminton sets to a school with no prior access.',
      impact: 'First sports equipment for the school',
      category: 'Equipment',
      galleryLink: '/field',
      image: '/images/projects/fields/gallery/fields-1.png'
    },
    {
      id: 6,
      number: '06',
      title: 'Odisha Opportunities',
      location: 'Rourkela, Odisha',
      status: 'Completed',
      description: 'Delivered variety of nets (volleyball, badminton), rackets, balls, bats, and shuttle corks to high school with no prior sports equipment access.',
      impact: 'Comprehensive sports equipment donation',
      category: 'Equipment',
      galleryLink: '/odisha',
      image: '/images/projects/odisha/odisha-1.png'
    },
    {
      id: 7,
      number: '07',
      title: 'Kumta Sports Opportunities',
      location: 'Karnataka, India',
      status: 'Completed',
      description: 'Provided custom-branded sports jerseys to students at MHPS Hegde in Kumta Taluk, giving young athletes a sense of team identity, pride, and motivation to participate in sports.',
      impact: 'Custom jerseys distributed to students at MHPS Hegde, Kumta',
      category: 'Equipment',
      galleryLink: '/kumta',
      image: '/images/projects/goa hegde/b62c7756-42e7-4791-8045-26053afc3d8c.jpeg'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter || p.status === filter);

  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Header */}
      <Navigation />
      <section className="relative page-banner px-6 overflow-hidden bg-brand-green">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Our Projects
          </h1>
          <p className="text-xl text-brand-on-dark max-w-3xl mx-auto">
            Transforming communities across India, one sports facility at a time
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="px-6 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {['all', 'Completed', 'In Progress', 'Infrastructure', 'Equipment'].map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  filter === filterOption
                    ? 'bg-brand-green text-white shadow-brand'
                    : 'bg-white text-brand-navy hover:bg-brand-bg border border-brand-border'
                }`}
              >
                {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => (
              <div
                key={project.id}
                className="group relative brand-card overflow-hidden hover:shadow-lg transition-all duration-500"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Project Number Badge */}
                <div className="absolute top-6 left-6 z-10">
                  <div className="w-16 h-16 bg-brand-green rounded-2xl flex items-center justify-center shadow-xl">
                    <span className="text-white font-bold text-xl">{project.number}</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="absolute top-6 right-6 z-10">
                  <span className="px-4 py-2 rounded-full text-sm font-semibold bg-brand-badge text-brand-badge-text">
                    {project.status}
                  </span>
                </div>

                {/* Image Placeholder */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-brand-navy mb-3">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-2 text-brand-muted mb-4">
                    <MapPin className="w-4 h-4 text-brand-green" />
                    <span className="text-sm">{project.location}</span>
                  </div>

                  <p className="text-brand-muted mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="bg-brand-bg border border-brand-border rounded-xl p-3 mb-6">
                    <p className="text-sm text-brand-green-hover font-semibold">
                      💡 Impact: {project.impact}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.galleryLink && (
                      <Link
                        to={project.galleryLink}
                        className="flex-1 px-4 py-3 bg-brand-green rounded-xl text-white font-semibold text-center hover:bg-brand-green-hover transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        View Gallery
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                    )}
                    {project.fundraiserLink && (
                      <a
                        href={project.fundraiserLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-3 bg-transparent border-2 border-brand-green rounded-xl text-brand-green font-semibold hover:bg-brand-green/10 transition-all duration-300 flex items-center gap-2"
                      >
                        Fundraiser
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-brand-green rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Want to Make a Difference?
          </h2>
          <p className="text-xl text-brand-on-dark mb-8">
            Help us bring sports and opportunities to more children across India
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/donations"
              className="btn-donate"
            >
              Donate Now
            </Link>
            <Link
              to="/request-project"
              className="btn-secondary-on-dark"
            >
              Submit a Project
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProjectsPage;