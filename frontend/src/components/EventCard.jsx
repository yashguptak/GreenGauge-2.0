import React from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Global Sustainability Summit 2024",
      date: "Nov 15-17, 2024",
      location: "Virtual & Geneva, CH",
      attendees: "5k+",
      type: "Conference"
    },
    {
      id: 2,
      title: "AI in Climate Tech Workshop",
      date: "Dec 02, 2024",
      location: "San Francisco, CA",
      attendees: "350",
      type: "Workshop"
    },
    {
      id: 3,
      title: "Corporate ESG Reporting Webinar",
      date: "Dec 10, 2024",
      location: "Online",
      attendees: "1.2k",
      type: "Webinar"
    }
  ];

  return (
    <section id="events" className="py-20 relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-900/10 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Upcoming <span className="text-emerald-400">Events</span></h2>
          <p className="text-slate-400 max-w-2xl">Connect with industry leaders and stay ahead of sustainability regulations.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {events.map((event) => (
              <div key={event.id} className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-emerald-500/40">
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/20">
                      {event.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{event.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-emerald-400/70" /> {event.date}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-emerald-400/70" /> {event.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-emerald-400/70" /> {event.attendees}
                    </div>
                  </div>
                </div>
                <div>
                  <button className="w-full md:w-auto px-5 py-2.5 rounded-lg bg-white/5 hover:bg-emerald-500 hover:text-white border border-white/10 hover:border-emerald-500 transition-all text-sm font-medium">
                    Join Event
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="absolute inset-0 bg-emerald-500/5 rounded-3xl border border-emerald-500/10"></div>
            <div className="glass-card p-8 m-8 text-center max-w-md relative z-10">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Host Your Own Green Event</h3>
              <p className="text-slate-400 mb-8">Use our platform to organize and promote your company's sustainability initiatives to a global audience.</p>
              <button className="btn-primary w-full">Create Event</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
