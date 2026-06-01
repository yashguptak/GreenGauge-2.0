import React from 'react';
import { Heart, MessageSquare, ArrowRight } from 'lucide-react';

const BlogPreview = () => {
  const blogs = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800",
      category: "Sustainability",
      title: "The Future of Green Tech in Enterprise",
      excerpt: "How Fortune 500 companies are leveraging AI to meet their net-zero targets ahead of schedule.",
      likes: 245,
      comments: 42,
      date: "Oct 12, 2023"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800",
      category: "Innovation",
      title: "Understanding Scope 3 Emissions",
      excerpt: "A comprehensive guide to tracking and reducing your supply chain's carbon footprint.",
      likes: 189,
      comments: 28,
      date: "Oct 08, 2023"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800",
      category: "Case Study",
      title: "From Linear to Circular Economy",
      excerpt: "How adopting circular practices reduced material waste by 60% for a major manufacturer.",
      likes: 312,
      comments: 56,
      date: "Oct 02, 2023"
    }
  ];

  return (
    <section id="blogs" className="py-20 relative bg-dark-800/30">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Latest <span className="text-emerald-400">Insights</span></h2>
            <p className="text-slate-400 max-w-2xl">Stay updated with the latest trends, case studies, and innovations in sustainability.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="glass-card overflow-hidden group cursor-pointer flex flex-col h-full">
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-dark-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 rounded-full bg-dark-900/80 backdrop-blur-md text-emerald-400 text-xs font-semibold">
                    {blog.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs text-slate-500 mb-3">{blog.date}</div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{blog.title}</h3>
                <p className="text-slate-400 text-sm mb-6 flex-grow">{blog.excerpt}</p>
                
                <div className="flex justify-between items-center pt-4 border-t border-white/10 text-slate-400">
                  <div className="flex gap-4">
                    <button className="flex items-center gap-1.5 hover:text-red-400 transition-colors text-sm">
                      <Heart className="w-4 h-4" /> {blog.likes}
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-blue-400 transition-colors text-sm">
                      <MessageSquare className="w-4 h-4" /> {blog.comments}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="md:hidden w-full mt-8 flex justify-center items-center gap-2 text-emerald-400 font-medium p-4 glass-card">
          View All Articles <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default BlogPreview;
