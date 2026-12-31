import React from 'react';

/**
 * Shared photo gallery grid used by every fundraiser event on the Fundraisers page.
 * Two columns on desktop, one column on phones, each photo shown at 4:3.
 * An optional short caption renders below each photo (not on top of it).
 */
const FundraiserGallery = ({ title, photos }) => {
  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-brand-navy mb-6 text-center">
          {title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {photos.map((photo, idx) => (
            <div key={idx} className="flex flex-col">
              <div className="group relative rounded-3xl overflow-hidden aspect-[4/3] hover:scale-[1.02] transition-transform duration-300 shadow-brand">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-3xl group-hover:rounded-2xl transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white font-semibold">{photo.alt}</p>
                </div>
              </div>
              {photo.caption && (
                <p className="mt-3 text-sm text-brand-muted text-center">
                  {photo.caption}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FundraiserGallery;

