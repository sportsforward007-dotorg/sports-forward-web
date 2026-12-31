import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Shared card layout used by every fundraiser event on the Fundraisers page.
 * - `mainPhotoMode="cover"` crops the photo into a fixed 16:9 / 21:9 banner (used by events
 *   whose photo is meant to fill the width).
 * - `mainPhotoMode="natural"` renders the photo at its own aspect ratio with no fixed height,
 *   so the whole image stays visible at every screen width.
 */
const FundraiserCard = ({
  mainPhoto,
  mainPhotoMode = 'cover',
  title,
  eventDetails,
  description,
  ctaTo,
  ctaText,
}) => {
  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden">
      {mainPhotoMode === 'natural' ? (
        <img
          src={mainPhoto.src}
          alt={mainPhoto.alt}
          className="w-full h-auto"
        />
      ) : (
        <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
          <img
            src={mainPhoto.src}
            alt={mainPhoto.alt}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-8 md:p-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          {title}
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {eventDetails.map((detail, idx) => {
            const Icon = detail.icon;
            return (
              <div
                key={idx}
                className={`flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10${detail.fullWidth ? ' sm:col-span-2' : ''}`}
              >
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">{detail.label}</p>
                  <p className="text-white font-semibold">{detail.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-lg text-gray-300 leading-relaxed mb-8">
          {description}
        </p>

        <Link
          to={ctaTo}
          className="w-full md:w-auto inline-flex px-8 py-3 bg-gradient-to-r from-teal-500 to-orange-500 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105 items-center justify-center gap-2"
        >
          {ctaText}
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

export default FundraiserCard;
