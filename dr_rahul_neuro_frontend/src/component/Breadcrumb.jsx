import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaChevronRight } from 'react-icons/fa';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import bread from '../assets/bread.webp';

function Breadcrumb({ title, items }) {
  const navigate = useNavigate();

  return (
    <div
      className="relative h-[220px] sm:h-[250px] lg:h-[300px] w-full overflow-hidden bg-center bg-no-repeat bg-cover"
      style={{ backgroundImage: `url(${bread})` }}
    >
      {/* Overlay with gradient for better readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/25"></div>
      
      {/* Bottom Left Content */}
      <div className="absolute bottom-6 left-4 sm:left-8 md:left-12 text-white max-w-3xl pr-4">
        {/* Back Button with navigate(-1) */}
        <motion.button
          onClick={() => navigate(-1)}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          whileHover={{ scale: 1.05, x: -3 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-1.5 mb-2.5 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs sm:text-sm font-medium border border-white/25 transition-all cursor-pointer shadow-sm group"
          title="Go back"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
          <span>Back</span>
        </motion.button>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight drop-shadow-sm"
        >
          {title}
        </motion.h1>
        
        {/* Breadcrumb Navigation */}
        {items && (
          <motion.ul 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-2.5 flex flex-wrap items-center text-xs sm:text-sm lg:text-base text-gray-200"
          >
            {items?.map((item, index) => (
              <motion.li 
                key={index}
                className="flex items-center"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                {item.link ? (
                  <Link
                    to={item.link}
                    className="hover:text-white transition-colors duration-300 font-medium"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-gray-300 font-normal">{item.label}</span>
                )}
                {/* Only show arrow if it's not the last item */}
                {index < items.length - 1 && (
                  <FaChevronRight className="mx-2 sm:mx-3 text-[10px] text-gray-300" />
                )}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </div>
  );
}

export default Breadcrumb;
