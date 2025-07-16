import React from 'react';
import BlogsTitleComponent from './BlogsTitleComponent';
import { useNavigate } from 'react-router-dom';

const blogsData = [
  {
    img: 'blogs1.jpg',
    subtitle: 'This is just a 3 min read!',
    title1: 'How to Use Hashtags:',
    title2: 'Join the Conversation',
    title3: '',
    title4: '',
    ButtonTitle: '',
    titleColor: 'text-white',
  },
  {
    img: 'blogs2.jpg',
    subtitle: 'This is just a 3 min read!',
    title1: 'How Health & Fitness Influencers are',
    title2: 'Redefining Online Success',
    title3: '',
    title4: '',
    ButtonTitle: '',
    titleColor: 'text-white',
  },
  {
    img: 'blogs3.jpg',
    subtitle: 'This is just a 3 min read!',
    title1: 'Beyond the Selfie; The Evolution of',
    title2: 'Visual Storytelling on Instagram',
    title3: '',
    title4: '',
    ButtonTitle: '',
    titleColor: 'text-white',
  },
];

const BlogsOverview = () => {
  const navigate = useNavigate()
  return (
    <div className=" min-h-screen py-10 px-0">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogsData.map((blog, idx) => (
          <div key={idx} className=" rounded-2xl p-0 flex flex-col items-center">
            <img
              src={`/Photos-uploads/${blog.img}`}
              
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
  );
};

export default BlogsOverview;
