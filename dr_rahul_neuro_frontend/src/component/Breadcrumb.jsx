import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaChevronRight } from 'react-icons/fa';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import bread from '../assets/bread.webp';

function Breadcrumb({ title, items, bgImage, bgPosition = 'center' }) {
  const navigate = useNavigate();

  return (
    <div
      className="relative h-[220px] sm:h-[250px] lg:h-[300px] w-full overflow-hidden bg-no-repeat bg-cover"
      style={{
        backgroundImage: `url(${bgImage || bread})`,
        backgroundPosition: bgPosition,
      }}
    >
      {/* Overlay with gradient for clear readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/55 to-slate-950/80"></div>

      {/* Centered Content */}
      <div className="relative z-10 h-full w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center text-white">
        {/* Back Button with navigate(-1) */}
        <motion.button
          onClick={() => navigate(-1)}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-1.5 mb-3 px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs sm:text-sm font-medium border border-white/25 transition-all cursor-pointer shadow-sm group"
          title="Go back"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
          <span>Back</span>
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight drop-shadow-md"
        >
          {title}
        </motion.h1>

        {/* Breadcrumb Navigation */}
        {items && (
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-2.5 flex flex-wrap items-center justify-center text-xs sm:text-sm lg:text-base text-slate-200"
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
                    className="hover:text-teal-300 transition-colors duration-300 font-medium"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-teal-300 font-medium">{item.label}</span>
                )}
                {index < items.length - 1 && (
                  <FaChevronRight className="mx-2 sm:mx-3 text-[10px] text-slate-300" />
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
