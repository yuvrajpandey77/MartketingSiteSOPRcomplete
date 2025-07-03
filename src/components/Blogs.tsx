
import React from 'react';

const Blogs = () => {
  const blogs = [
    {
      category: "This is just a 2 min read!",
      title: "Building Cross-Generational Marketing Strategies to Appeal to Both Boomers and Gen Z",
      image: "💻",
      readTime: "2 min read"
    },
    {
      category: "This is just a 3 min read!",
      title: "How to Use Hashtags: Join the Conversation",
      image: "📱",
      readTime: "3 min read"
    },
    {
      category: "This is just a 3 min read!",
      title: "How Health & Fitness Influencers are Redefining Online Success",
      image: "❤️",
      readTime: "3 min read"
    }
  ];

  return (
    <section id="blogs" className="  -ml-10 -mr-10 lg:-mr-0 lg:-ml-0 py-10 relative ">
      <div className="container mx-auto lg:px-12 ">
        <div className="text-center p-10 mb-16 animate-fadeInUp">
          <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
            <span className="silver-gradient-text">Words That </span><br/>
            <span className="text-orange-gradient">Inspire Us</span>

          </h2>
          <p className="text-lg font-poppins text-gray-300 max-w-3xl mx-auto">
          Our clients are at the heart of everything we do. Their stories, feedback, and appreciation fuel our passion for creating meaningful work. </p>
        </div>

        <div className="grid custom-scrollbar grid-cols-3  gap-[105%] overflow-auto md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {blogs.map((blog, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br w-80 lg:w-80 h-85 from-purple-600 to-purple-800 rounded-3xl  grid grid-flow-row justify-center mx-6   items-center gap-0   p-5 lg:p-8 hover:scale-105 transition-all duration-300 cursor-pointer animate-fadeInUp animate-delay-${(index + 1) * 100}`}
            >
              <div className="text-6xl mb-6 text-center">{blog.image}</div>
              <div className="text-sm font-poppins text-white/80 mb-4">{blog.category}</div>
              <h3 className="text-xl font-poppins font-bold text-white mb-4 leading-tight">{blog.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
