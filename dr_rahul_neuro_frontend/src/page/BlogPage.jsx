import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Tag, ArrowRight, BookOpen } from "lucide-react";
import Breadcrumb from "../component/Breadcrumb";
import CTA from "../component/CTA";
import blogHeroImg from "../assets/gallery/img2.jpg";

const blogData = [
  {
    id: 1,
    slug: "understanding-brain-tumors",
    title: "Understanding Brain Tumors: Symptoms & Treatment",
    category: "Neurosurgery",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/400/320?random=1",
    description: `<p>Brain tumors can be life-threatening, but early diagnosis and proper treatment can greatly improve outcomes. This article explores common symptoms and treatment options.</p>`,
    updatedAt: "2024-12-14T10:30:00Z",
  },
  {
    id: 2,
    slug: "maintain-healthy-brain",
    title: "How to Maintain a Healthy Brain in Busy Life",
    category: "Health Tips",
    readTime: "3 min read",
    imageUrl: "https://picsum.photos/400/320?random=2",
    description: `<p>Your brain needs as much care as your body. Learn daily habits and diet tips that can keep your brain sharp despite a hectic routine.</p>`,
    updatedAt: "2024-12-10T09:20:00Z",
  },
  {
    id: 3,
    slug: "spine-surgery-guide",
    title: "What to Expect Before and After Spine Surgery",
    category: "Surgery",
    readTime: "5 min read",
    imageUrl: "https://picsum.photos/400/320?random=3",
    description: `<p>Spine surgeries are complex but effective when well-prepared. This guide helps you understand the journey from consultation to recovery.</p>`,
    updatedAt: "2024-12-05T08:00:00Z",
  },
  {
    id: 4,
    slug: "early-signs-neuro-disorders",
    title: "Early Signs of Neurological Disorders in Adults",
    category: "Awareness",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/400/320?random=4",
    description: `<p>Spotting the early signs of neurological issues is crucial for timely treatment. Know what symptoms shouldn't be ignored.</p>`,
    updatedAt: "2024-12-01T14:15:00Z",
  },
];

const categories = ["All", "Neurosurgery", "Health Tips", "Surgery", "Awareness"];

function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const filteredBlogs =
    activeCategory === "All"
      ? blogData
      : blogData.filter((post) => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Breadcrumb
        title="Latest Blogs"
        bgImage={blogHeroImg}
        bgPosition="center 30%"
        items={[
          { label: "Home", link: "/" },
          { label: "Blog", link: "/blog" },
        ]}
      />

      <section className="w-full bg-minimal-mint py-14 lg:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute -bottom-24 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header & Category Filter Bar */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 text-teal-800 border border-teal-200/70 text-xs font-semibold uppercase tracking-wider mb-3 shadow-2xs">
              <BookOpen className="w-3.5 h-3.5 text-teal-600" />
              <span>Neurosurgical Insights</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
              Articles & Patient Health Guides
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Evidence-based insights on brain health, minimally invasive spine surgery, and neurological recovery.
            </p>
          </div>

          {/* Animated Sliding Pill Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "bg-white/90 text-slate-600 hover:text-slate-900 border border-teal-100/80"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="blogCategoryPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-slate-900 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Editorial Blog Cards Grid */}
          {Array.isArray(filteredBlogs) && filteredBlogs.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {filteredBlogs.map((post, index) => (
                <motion.article
                  layout
                  key={post.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="group relative bg-white/95 rounded-2xl border border-teal-100/80 hover:border-teal-400 shadow-xs hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {/* Top Center-Outward Border Trace */}
                  <div className="h-1 w-full bg-slate-100 overflow-hidden">
                    <div className="h-full w-0 group-hover:w-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"></div>
                  </div>

                  {/* Image Container */}
                  <Link
                    to={`/blog/${post.slug}`}
                    className="relative overflow-hidden h-52 block bg-slate-100"
                  >
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"></div>

                    {/* Floating Category Badge */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-900/85 backdrop-blur-md text-teal-300 border border-white/15">
                        <Tag className="w-3 h-3" />
                        <span>{post.category}</span>
                      </span>
                    </div>

                    {/* Floating Date Badge */}
                    <div className="absolute bottom-3.5 right-3.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-white/90 backdrop-blur-md text-slate-900 shadow-sm">
                        <Calendar className="w-3 h-3 text-teal-600" />
                        <span>{formatDate(post.updatedAt)}</span>
                      </span>
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-[11px] font-semibold text-teal-700 uppercase tracking-wider mb-1.5">
                        {post.readTime || "Medical Guide"}
                      </span>

                      <Link to={`/blog/${post.slug}`} className="block">
                        <h3 className="text-lg font-bold text-slate-900 mb-2.5 line-clamp-2 group-hover:text-teal-700 transition-colors duration-200 leading-snug">
                          {post.title}
                        </h3>
                      </Link>

                      <div
                        className="text-slate-600 text-xs sm:text-sm mb-5 line-clamp-3 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: post.description }}
                      />
                    </div>

                    {/* Animated Read Article Action */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-teal-700 transition-colors"
                      >
                        <span>Read Full Article</span>
                        <span className="w-8 h-8 rounded-full bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:translate-x-1">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white rounded-3xl shadow-sm border border-teal-100 p-10 max-w-md mx-auto">
                <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <BookOpen className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  No Articles Found
                </h3>
                <p className="text-slate-600 text-sm">
                  Check back soon for new neurological insights and health tips.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTA />
    </div>
  );
}

export default BlogPage;
export { blogData };
