import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Tag, BookOpen } from "lucide-react";
import Breadcrumb from "../component/Breadcrumb";
import CTA from "../component/CTA";
import { blogData } from "./BlogPage";
import blogDetailHeroImg from "../assets/gallery/img1.jpg";

const formattedDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const blog = blogData.find((item) => item.slug === slug);
  const relatedBlogs = blogData.filter((item) => item.slug !== blog?.slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!blog) {
    return (
      <div className="min-h-screen bg-minimal-mint flex flex-col items-center justify-center px-4 text-center">
        <BookOpen className="w-12 h-12 text-teal-600 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Article Not Found</h2>
        <p className="text-slate-600 text-sm mb-6">
          The requested article could not be found.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Blogs</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Breadcrumb
        title="Blog Detail"
        bgImage={blogDetailHeroImg}
        bgPosition="center 35%"
        items={[
          { label: "Home", link: "/" },
          { label: "Blogs", link: "/blog" },
          { label: blog?.title },
        ]}
      />

      <section className="w-full bg-minimal-mesh py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Article */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-8"
            >
              <div className="bg-white rounded-3xl shadow-sm border border-teal-100/80 p-5 sm:p-8 lg:p-10">
                <div className="rounded-2xl overflow-hidden mb-6 border border-slate-100">
                  <img
                    src={blog.imageUrl}
                    alt={blog.title}
                    className="w-full h-64 sm:h-80 object-cover"
                  />
                </div>

                {/* Meta Row */}
                <div className="flex flex-wrap justify-between items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
                    <Calendar className="w-4 h-4 text-teal-600" />
                    <span>{formattedDate(blog.updatedAt)}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/70 rounded-full">
                    <Tag className="w-3.5 h-3.5 text-teal-600" />
                    <span>{blog.category}</span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 leading-snug tracking-tight">
                  {blog.title}
                </h1>

                <div
                  className="prose max-w-none text-slate-600 text-sm sm:text-base leading-relaxed mb-8 blog-content"
                  dangerouslySetInnerHTML={{ __html: blog.description }}
                />

                <motion.button
                  onClick={() => navigate("/blog")}
                  whileHover={{ x: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Articles</span>
                </motion.button>
              </div>
            </motion.div>

            {/* Sidebar - Related Articles */}
            <aside className="lg:col-span-4">
              <div className="bg-white rounded-3xl shadow-sm border border-teal-100/80 p-5 sm:p-6 sticky top-24">
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100">
                  <BookOpen className="w-4 h-4 text-teal-600" />
                  <h2 className="text-base font-bold text-slate-900">More Articles</h2>
                </div>

                <div className="space-y-3.5">
                  {relatedBlogs.length === 0 ? (
                    <p className="text-slate-500 text-center py-3 text-sm">
                      No other blogs available.
                    </p>
                  ) : (
                    relatedBlogs.map((relatedBlog) => (
                      <Link
                        to={`/blog/${relatedBlog.slug}`}
                        key={relatedBlog.slug}
                        className="group/rel relative overflow-hidden flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 border border-slate-100 hover:bg-white hover:border-teal-400 hover:shadow-md transition-all duration-300"
                      >
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-600 scale-y-0 group-hover/rel:scale-y-100 transition-transform duration-300 origin-center"></div>

                        <img
                          src={relatedBlog.imageUrl}
                          alt={relatedBlog.title}
                          className="w-18 h-16 object-cover rounded-xl shrink-0 group-hover/rel:scale-105 transition-transform duration-300"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] text-slate-400 mb-1">
                            {formattedDate(relatedBlog.updatedAt)}
                          </p>
                          <h3 className="text-xs sm:text-sm font-bold text-slate-800 group-hover/rel:text-teal-700 line-clamp-2 transition-colors">
                            {relatedBlog.title}
                          </h3>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-600 mt-1">
                            <span>Read</span>
                            <ArrowRight className="w-3 h-3 group-hover/rel:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTA />

      <style>{`
        .blog-content h1, 
        .blog-content h2, 
        .blog-content h3, 
        .blog-content h4 {
          color: #0f172a !important;
          font-weight: 700;
        }
        
        .blog-content a {
          color: #0d9488 !important;
        }
        
        .blog-content a:hover {
          opacity: 0.85;
        }
      `}</style>
    </div>
  );
};

export default BlogDetail;
