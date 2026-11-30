import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Breadcrumb from "../component/Breadcrumb";
import { blogData } from "./BlogPage";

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

  // if (status === "loading")
  //   return <div className="text-gray-800 text-xl my-24 font-semibold text-center">Loading...</div>;

  // if (error)
  //   return <div className="text-red-600 text-xl my-24 font-semibold text-center">{error}</div>;

  // if (!blog)
  //   return <div className="text-red-600 text-xl my-24 font-semibold text-center">Blog Not Found!</div>;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <Breadcrumb
        title="Blog Detail"
        items={[
          { label: "Home", link: "/" },
          { label: "Blogs", link: "/blog" },
          { label: blog?.title },
        ]}
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Blog Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-2 lg:p-8">
              {/* Blog Image */}
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full h-64 lg:h-80 object-cover rounded-lg mb-6"
              />

              {/* Blog Meta */}
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                <span className="text-sm text-gray-600">{formattedDate(blog.updatedAt)}</span>
                <span 
                  className="px-3 py-1 text-sm font-medium text-white rounded-full"
                  style={{ backgroundColor: '#3b628b' }}
                >
                  {blog.category}
                </span>
              </div>

              {/* Blog Title */}
              <h1 
                className="text-2xl lg:text-3xl font-bold mb-6 leading-tight"
                style={{ color: '#13335b' }}
              >
                {blog.title}
              </h1>

              {/* Blog Content */}
              <div
                className="prose max-w-none text-gray-700 mb-8 blog-content"
                dangerouslySetInnerHTML={{ __html: blog.description }}
              />

              {/* Back Button */}
              <motion.button
                onClick={() => navigate(-1)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 text-white font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer shadow-md"
                style={{ backgroundColor: '#13335b' }}
              >
                <ArrowLeft size={18} /> Back
              </motion.button>
            </div>
          </div>

          {/* Sidebar - Related Blogs */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm lg:p-4 p-2">
              <h2 
                className="text-lg font-bold mb-4 messiri"
                style={{ color: '#13335b' }}
              >
                Other Blogs
              </h2>

              <div className="space-y-3">
                {relatedBlogs.length === 0 ? (
                  <p className="text-gray-500 text-center py-3 text-sm">No other blogs available.</p>
                ) : (
                  relatedBlogs?.map((relatedBlog) => (
                    <Link
                      to={`/blog/${relatedBlog.slug}`}
                      key={relatedBlog.slug}
                      className="block border border-gray-200 rounded p-3 hover:shadow-md transition-shadow"
                    >
                      <img
                        src={relatedBlog.imageUrl}
                        alt={relatedBlog.title}
                        className="w-full h-20 object-cover rounded mb-2"
                      />
                      <p className="text-xs text-gray-500 mb-1">
                        {formattedDate(relatedBlog.updatedAt)}
                      </p>
                      <h3 
                        className="text-sm font-semibold line-clamp-2 hover:opacity-80"
                        style={{ color: '#13335b' }}
                      >
                        {relatedBlog.title}
                      </h3>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles for Blog Content */}
      <style>{`
        .blog-content h1, 
        .blog-content h2, 
        .blog-content h3, 
        .blog-content h4, 
        .blog-content h5, 
        .blog-content h6 {
          color: #13335b !important;
          font-weight: 600;
        }
        
        .blog-content a {
          color: #3b628b !important;
        }
        
        .blog-content a:hover {
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
};

export default BlogDetail;