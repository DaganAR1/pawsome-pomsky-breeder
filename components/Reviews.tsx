
import React from 'react';
import { REVIEWS, SOCIAL_LINKS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-teal-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            Trusted by Families
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
            Don't Just Take <span className="text-teal-600">Our Word</span> For It
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Join hundreds of happy families who have found their forever companions at Pawsome Pomsky.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col transition-all hover:-translate-y-2">
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-slate-600 italic mb-8 flex-grow leading-relaxed">
                "{review.text}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                <div className="w-12 h-12 bg-teal-600 text-white rounded-2xl flex items-center justify-center font-black text-sm shadow-lg shadow-teal-600/20">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest">{review.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">Verified Adoption</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="text-[10px] text-slate-400 font-medium">{review.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href={SOCIAL_LINKS.reviews} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-white border-2 border-teal-600 text-teal-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-teal-600 hover:text-white transition-all shadow-xl shadow-teal-600/5"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Read More Facebook Reviews
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
