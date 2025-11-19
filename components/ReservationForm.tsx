import React from 'react';

const ReservationForm: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-950 relative" id="reserve">
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-amber-900/20 rounded-full blur-[100px]"></div>
            <div className="absolute -left-20 bottom-0 w-72 h-72 bg-orange-900/10 rounded-full blur-[80px]"></div>
        </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-smoke-900/80 backdrop-blur-md border border-neutral-800 p-8 md:p-12 rounded-lg shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl text-ember-50 mb-4">Reserve Your Table</h2>
            <p className="font-serif text-neutral-400">Join us for an evening of fire, smoke, and flavor.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-500">Name</label>
                <input type="text" className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 text-amber-100 focus:border-amber-600 focus:outline-none transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-500">Guests</label>
                <select className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 text-amber-100 focus:border-amber-600 focus:outline-none transition-colors">
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>5+ Guests</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-500">Date</label>
                <input type="date" className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 text-amber-100 focus:border-amber-600 focus:outline-none transition-colors [color-scheme:dark]" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-500">Time</label>
                <select className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 text-amber-100 focus:border-amber-600 focus:outline-none transition-colors">
                  <option>6:00 PM</option>
                  <option>7:00 PM</option>
                  <option>8:00 PM</option>
                  <option>9:00 PM</option>
                </select>
              </div>
            </div>
            
            <button className="w-full bg-amber-700 hover:bg-amber-600 text-white font-sans font-bold text-sm uppercase tracking-[0.2em] py-4 mt-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              Confirm Reservation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ReservationForm;