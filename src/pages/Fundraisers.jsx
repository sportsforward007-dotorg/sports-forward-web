import React from 'react';
import { Calendar, Clock, MapPin, Users, Heart, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import FundraiserCard from '../components/FundraiserCard';
import FundraiserVideo from '../components/FundraiserVideo';
import FundraiserGallery from '../components/FundraiserGallery';

const FundraisersPage = () => {
  const pickleballMainPhoto = {
    src: '/images/Fundraisers/pickleball-main.jpg',
    alt: 'Players and organizers cheering together with Sports Forward signs'
  };

  const pickleballPhotos = [
    {
      src: '/images/Fundraisers/pickleball-1.jpg',
      alt: 'A player serving during a doubles pickleball match',
      caption: 'Serving it up'
    },
    {
      src: '/images/Fundraisers/pickleball-2.jpg',
      alt: 'Four smiling players holding pickleball paddles',
      caption: 'All smiles with paddles in hand'
    },
    {
      src: '/images/Fundraisers/pickleball-3.jpg',
      alt: 'A player lunging for the ball while others watch from behind the fence',
      caption: 'Going all out for the ball'
    },
    {
      src: '/images/Fundraisers/pickleball-4.jpg',
      alt: 'Four players posing with paddles and a pickleball',
      caption: 'Ready to play'
    },
    {
      src: '/images/Fundraisers/pickleball-5.jpg',
      alt: 'The winning couple holding a small potted tree with a Sports Forward sign, standing with an organizer',
      caption: 'Our tournament winners!'
    },
    {
      src: '/images/Fundraisers/pickleball-6.jpg',
      alt: 'The other finalist couple holding a small potted tree with a Sports Forward sign, standing with an organizer',
      caption: 'Our tournament finalists'
    },
    {
      src: '/images/Fundraisers/pickleball-7.jpg',
      alt: 'A doubles match on an indoor pickleball court, seen from above',
      caption: 'Doubles action from above'
    },
    {
      src: '/images/Fundraisers/pickleball-8.jpg',
      alt: 'Both finalist couples holding potted trees with Sports Forward signs, standing with an organizer',
      caption: 'Our two finalist couples, including the winners'
    }
  ];

  const pickleballEventDetails = [
    {
      icon: Calendar,
      label: 'Date',
      value: 'December 6, 2026'
    },
    {
      icon: Clock,
      label: 'Time',
      value: '10:00 AM - 1:00 PM'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Santa Clara, CA'
    },
    {
      icon: Users,
      label: 'Teams',
      value: '6 couples'
    },
    {
      icon: DollarSign,
      label: 'Raised',
      value: '$2,000',
      fullWidth: true
    }
  ];

  const yogaPhotos = [
    {
      src: '/images/Fundraisers/IMG_0023.jpeg',
      alt: 'Community yoga session at Chaat Bhavan Field'
    },
    {
      src: '/images/Fundraisers/IMG_2611.jpeg',
      alt: 'Instructor leading yoga session on stage'
    },
    {
      src: '/images/Fundraisers/dc694313.png',
      alt: 'Speaker addressing the crowd at Family Yoga Day'
    }
  ];

  const yogaMainPhoto = yogaPhotos[0];

  const yogaEventDetails = [
    {
      icon: Calendar,
      label: 'Date',
      value: 'August 8, 2026'
    },
    {
      icon: Clock,
      label: 'Time',
      value: '7:00 AM - 9:00 AM'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Chaat Bhavan Field at Eisenhower Elementary'
    },
    {
      icon: Users,
      label: 'Partner',
      value: 'Isha Foundation'
    },
    {
      icon: DollarSign,
      label: 'Raised',
      value: '$3,000',
      fullWidth: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600/20 to-orange-600/20" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 text-orange-300 rounded-full border border-orange-500/30">
            <Heart className="w-4 h-4" />
            <span className="text-sm font-semibold">Past Fundraisers</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-teal-300 via-white to-orange-300 bg-clip-text text-transparent">
            Fundraisers
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Community-driven events that bring people together to fund sports programs
            for underprivileged children.
          </p>
        </div>
      </section>

      {/* Couples Pickleball for a Cause */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <FundraiserCard
            mainPhoto={pickleballMainPhoto}
            mainPhotoMode="natural"
            title="Couples Pickleball for a Cause"
            eventDetails={pickleballEventDetails}
            description="Six couples, all parents, teamed up at a newly opened pickleball facility for a morning of friendly competition and giving. Every donation goes directly toward helping kids in underprivileged communities play sports."
            ctaTo="/donations"
            ctaText="Support This Cause"
          />
        </div>
      </section>

      <FundraiserVideo
        src="/images/Fundraisers/pickleball-video.mp4"
        poster="/images/Fundraisers/pickleball-video-poster.jpg"
        label="Overhead view of a doubles pickleball rally"
      />

      <FundraiserGallery title="Couples Pickleball for a Cause Gallery" photos={pickleballPhotos} />

      {/* Community Yoga for a Cause */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <FundraiserCard
            mainPhoto={yogaMainPhoto}
            mainPhotoMode="cover"
            title="Community Yoga for a Cause"
            eventDetails={yogaEventDetails}
            description="Join us for a morning of wellness, reflection, and giving — every dollar raised goes toward establishing sports programs in underserved schools."
            ctaTo="/donations"
            ctaText="Support This Cause"
          />
        </div>
      </section>

      <FundraiserGallery title="Community Yoga for a Cause Gallery" photos={yogaPhotos} />

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-teal-600/20 to-orange-600/20 backdrop-blur-lg border border-white/10 rounded-3xl p-10 md:p-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Make an Impact?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Join our next fundraiser and be part of something bigger.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/donations"
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105"
              >
                Donate Now
              </Link>
              <a
                href="mailto:sportsforwardfoundation@gmail.com"
                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FundraisersPage;
