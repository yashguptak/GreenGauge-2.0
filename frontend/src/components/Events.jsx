const events = [

  {
    title: "Tree Plantation Drive",

    date: "June 10, 2026",

    location: "Delhi NCR",

    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",

    form:
      "https://docs.google.com/forms/d/e/1FAIpQLSdvY-IDBjpLkzgmxvwLeTicdno_v9gbSFjgyfVHpliIUoR4sQ/viewform"
  },

  {
    title: "Clean Energy Summit",

    date: "July 2, 2026",

    location: "Gurgaon",

    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276",

    form:
      "https://docs.google.com/forms/d/e/1FAIpQLSdvY-IDBjpLkzgmxvwLeTicdno_v9gbSFjgyfVHpliIUoR4sQ/viewform"
  },

  {
    title: "Climate Awareness Marathon",

    date: "August 18, 2026",

    location: "Noida",

    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",

    form:
      "https://docs.google.com/forms/d/e/1FAIpQLSdvY-IDBjpLkzgmxvwLeTicdno_v9gbSFjgyfVHpliIUoR4sQ/viewform"
  }
];

const Events = () => {

  return (

    <section className="py-20 px-8">

      <h2 className="text-5xl font-extrabold text-white mb-14">

        Sustainability Events

      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {events.map((event, index) => (

          <div
            key={index}
            className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300"
          >

            <img
              src={event.image}
              alt={event.title}
              className="h-60 w-full object-cover"
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-white mb-3">

                {event.title}

              </h3>

              <p className="text-slate-400 mb-2">

                📅 {event.date}

              </p>

              <p className="text-slate-400 mb-6">

                📍 {event.location}

              </p>

              <a
                href={event.form}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-6 py-3 rounded-2xl transition-all"
              >

                Join Event

              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Events;