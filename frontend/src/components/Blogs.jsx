import { Link } from "react-router-dom";
const blogs = [

  {

    title:
      "Green Energy Future",
      
    slug: "green-energy-future",


    description:
      "Explore renewable energy technologies and sustainability innovation.",

    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276"
  },

  {

    title:
      "Reduce Carbon Footprint",

    slug: "reduce-carbon-footprint",


    description:
      "Simple lifestyle changes that create massive environmental impact.",

    image:
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1"
  },

  {

    title:
      "AI & Sustainability",
    slug: "ai-sustainability",

    description:
      "How artificial intelligence is transforming climate action worldwide.",

    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e"
  }
];

const Blogs = () => {

  return (

    <section className="py-20 px-8">

      <h2 className="text-5xl font-extrabold text-white mb-14">

        Sustainability Blogs

      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {

          blogs.map((blog, index) => (

            <div

              key={index}

              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.03] transition-all duration-300"

            >

              {/* IMAGE */}

              <img

                src={blog.image}

                alt={blog.title}

                className="h-60 w-full object-cover group-hover:scale-110 transition-all duration-500"
              />

              {/* CONTENT */}

              <div className="p-6">

                <h3 className="text-2xl font-bold text-white mb-4">

                  {blog.title}

                </h3>

                <p className="text-slate-400 leading-relaxed mb-6">

                  {blog.description}

                </p>

                {/* ACTION BUTTONS */}

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-6">

                    {/* LIKE */}

                    <button className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-all">

                      ❤️

                      <span>24</span>

                    </button>

                    {/* COMMENT */}

                    <button className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-all">

                      💬

                      <span>12</span>

                    </button>

                  </div>

                  {/* READ MORE */}
                  <Link
  to={`/blogs/${blog.slug}`}
  className="bg-emerald-500 hover:bg-emerald-400 text-black px-5 py-2 rounded-xl font-bold transition-all inline-block"
>

  Read More

</Link>



                </div>

              </div>

            </div>
          ))
        }

      </div>

    </section>
  );
};

export default Blogs;