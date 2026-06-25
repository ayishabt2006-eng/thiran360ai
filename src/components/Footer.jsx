import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 px-6 py-10 border-t-4 border-red-700 text-center md:text-left">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-black uppercase text-lg mb-2">Sri Bannari Amman Mess</h3>
          <p className="text-sm font-light leading-relaxed">Serving pristine, authentic, homemade South Indian traditional dining experiences every day.</p>
        </div>
        <div>
          <h4 className="text-amber-400 font-bold uppercase text-sm tracking-wider mb-2">Timings</h4>
          <p className="text-sm">Lunch: 11:30 AM - 4:00 PM</p>
          <p className="text-sm">Dinner: 6:30 PM - 10:30 PM</p>
        </div>
        <div>
          <h4 className="text-amber-400 font-bold uppercase text-sm tracking-wider mb-2">Location</h4>
          <p className="text-sm">NH Road, Near Bannari Amman Temple,</p>
          <p className="text-sm">Tamil Nadu, India.</p>
        </div>
      </div>
      <div className="text-center text-xs mt-8 pt-4 border-t border-slate-800">
        &copy; {new Date().getFullYear()} Sri Bannari Amman Mess. All rights reserved.
      </div>
    </footer>
  );
}