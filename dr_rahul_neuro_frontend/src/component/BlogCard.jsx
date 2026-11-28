import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const BlogCard = ({ date, category, title, imageUrl, slug }) => {
  const formattedDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden h-full transition-all duration-300 hover:shadow-xl border-t-4 border-blue-600">
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl || "/api/placeholder/400/320"}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-medium rounded-tl-lg">
          {category}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <Calendar size={16} className="mr-1" />
          <span>{formattedDate(date)}</span>
        </div>
        
        <h3 className="text-xl font-bold text-blue-800 mb-3 line-clamp-2">{title}</h3>
        
        <div className="mt-auto pt-4">
          <Link 
            to={`/blog/${slug}`} 
            className="group inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-all duration-300"
          >
            Read Article
            <ArrowRight size={18} className="ml-2 transition-all duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;