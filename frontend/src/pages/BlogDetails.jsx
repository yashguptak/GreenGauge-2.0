import { useParams } from "react-router-dom";

const blogData = {

  "green-energy-future": {

    title: "Green Energy Future",

    content:
      "Renewable energy sources like solar and wind are helping reduce global carbon emissions and create a sustainable future."
  },

  "reduce-carbon-footprint": {

    title: "Reduce Carbon Footprint",

    content:
      "Simple actions like reducing electricity usage, using public transport, and recycling can lower your carbon footprint."
  },

  "ai-sustainability": {

    title: "AI & Sustainability",

    content:
      "Artificial Intelligence is transforming sustainability through smart energy optimization and climate prediction systems."
  }
};

const BlogDetails = () => {

  const { slug } = useParams();

  const blog = blogData[slug];

  if (!blog) {

    return (

      <div className="text-white p-10">

        Blog not found

      </div>
    );
  }

  return (

    <div className="min-h-screen text-white p-10">

      <h1 className="text-5xl font-bold mb-8">

        {blog.title}

      </h1>

      <p className="text-xl text-slate-300 leading-relaxed max-w-4xl">

        {blog.content}

      </p>

    </div>
  );
};

export default BlogDetails;