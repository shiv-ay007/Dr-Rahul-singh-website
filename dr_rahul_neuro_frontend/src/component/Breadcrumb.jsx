import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import bread from '../assets/bread.webp';

function Breadcrumb({ title, items, bgImage, bgPosition = 'center' }) {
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
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-tight drop-shadow-md"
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
                  <ChevronRight className="mx-1.5 sm:mx-2.5 w-3.5 h-3.5 text-slate-300" />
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
