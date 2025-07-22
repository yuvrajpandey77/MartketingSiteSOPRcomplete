import React from 'react';
import { useNavigate } from 'react-router-dom';

const Blogs = () => {
  const blogsData = [
    {
      img: 'blogs1.webp',
      subtitle: 'This is just a 3 min read!',
      title1: ' The Art of Social Media with a Desi Twist',
      title2: '- How Culture Builds Connection Online',
      title3: '',
      title4: '',
      ButtonTitle: '',
      titleColor: 'text-white',
    },
    {
      img: 'blogs2.webp',
      subtitle: 'This is just a 3 min read!',
      title1: 'From Streets to Screens - How Local',
      title2: 'Brands Are Winning with Social Media',
      title3: '',
      title4: '',
      ButtonTitle: '',
      titleColor: 'text-white',
    },
    {
      img: 'blogs3.webp',
      subtitle: 'This is just a 3 min read!',
      title1: 'Not Just a Startup, But a Story',
      title2: '  — The Birth of Social Pranaam',
      title3: '',
      title4: '',
      ButtonTitle: '',
      titleColor: 'text-white',
    },
  ];
  const navigate = useNavigate()
  return (
    <section id="blogs" className="-ml-10 -mr-10 lg:-mr-0 max-w-full lg:max-w-[1164px] xl:max-w-[1164px] 2xl:max-w-[1164px] lg:-ml-0 py-10 p-2 md:p-2 lg:p-2">
      <div className="w-full mx-auto ">
        <div className="text-center p-10 mb-6 animate-fadeInUp">
          <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
            <span className="silver-gradient-text">Words That </span><br />
            <span className="text-orange-gradient">Inspire Us</span>
          </h2>
          <p className="text-lg font-poppins text-gray-300 max-w-3xl mx-auto">
            Our clients are at the heart of everything we do. Their stories, feedback, and appreciation fuel our passion for creating meaningful work. </p>
        </div>
        <div className="mb-28 py-0 px-0">
          <div className="grid pl-8 lg:pl-0 hide-scrollbar grid-flow-col auto-cols-[90%] overflow-x-auto gap-6 lg:grid-cols-3 lg:grid-flow-row lg:auto-cols-auto lg:gap-7 p-2 lg:p-0">
            {blogsData.map((blog, idx) => (
              <div key={idx} className=" rounded-2xl p-0 flex flex-col items-center">
                <img
                  src={`/Photos-uploads/${blog.img}`}
                  onClick={() => navigate('/blogs')}
                  alt={blog.title1}
                  className="w-full h-60 object-cover rounded-xl mb-3"
                />
                <div className="w-full">
                  <p className="text-pink-200 text-sm mb-1">{blog.subtitle}</p>
                  <h2 className="text-white text-md font-poppins font-bold leading-tight">
                    {blog.title1} <br /> {blog.title2}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* <div className="grid  pl-11 lg:pl-0 hide-scrollbar grid-flow-col auto-cols-[90%]  gap-7 overflow-x-auto lg:grid-cols-3 lg:grid-flow-row lg:auto-cols-auto lg:gap-7 p-2 lg:p-0">
          {blogsData.map((blog, idx) => (
            <div key={idx} className=" rounded-2xl  p-0 flex flex-col items-center">
              <img
                src={`/Photos-uploads/${blog.img}`}
                alt={blog.title1}
                onClick={() => navigate('/blogs')}
                className=" w-full h-auto  object-cover rounded-xl mb-3"
              />
              <div className="w-full">
                <p className="text-pink-200 text-sm mb-1">{blog.subtitle}</p>
                <h2 className="text-white text-md font-poppins font-bold leading-tight">
                  {blog.title1} <br /> {blog.title2}
                </h2>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default Blogs;
