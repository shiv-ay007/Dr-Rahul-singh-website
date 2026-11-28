import React from "react";
import Breadcrumb from "../component/Breadcrumb";
import BlogCard from "../component/BlogCard";

const blogData = [
  {
    id: 1,
    slug: "understanding-brain-tumors",
    title: "Understanding Brain Tumors: Symptoms & Treatment",
    category: "Neurosurgery",
    imageUrl: "https://picsum.photos/400/320?random=1",
    description: `<p>Brain tumors can be life-threatening, but early diagnosis and proper treatment can greatly improve outcomes. This article explores common symptoms and treatment options.</p>`,
    updatedAt: "2024-12-14T10:30:00Z"
  },
  {
    id: 2,
    slug: "maintain-healthy-brain",
    title: "How to Maintain a Healthy Brain in Busy Life",
    category: "Health Tips",
    imageUrl: "https://picsum.photos/400/320?random=2",
    description: `<p>Your brain needs as much care as your body. Learn daily habits and diet tips that can keep your brain sharp despite a hectic routine.</p>`,
    updatedAt: "2024-12-10T09:20:00Z"
  },
  {
    id: 3,
    slug: "spine-surgery-guide",
    title: "What to Expect Before and After Spine Surgery",
    category: "Surgery",
    imageUrl: "https://picsum.photos/400/320?random=3",
    description: `<p>Spine surgeries are complex but effective when well-prepared. This guide helps you understand the journey from consultation to recovery.</p>`,
    updatedAt: "2024-12-05T08:00:00Z"
  },
  {
    id: 4,
    slug: "early-signs-neuro-disorders",
    title: "Early Signs of Neurological Disorders in Adults",
    category: "Awareness",
    imageUrl: "https://picsum.photos/400/320?random=4",
    description: `<p>Spotting the early signs of neurological issues is crucial for timely treatment. Know what symptoms shouldn't be ignored.</p>`,
    updatedAt: "2024-12-01T14:15:00Z"
  }
];

function BlogPage() {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Neurosurgery': 'bg-red-100 text-red-800',
      'Health Tips': 'bg-green-100 text-green-800',
      'Surgery': 'bg-blue-100 text-blue-800',
      'Awareness': 'bg-yellow-100 text-yellow-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <>
      <Breadcrumb
        title="Latest Blogs"
        items={[
          { label: "Home", link: "/" },
          { label: "Blog", link: "/blog" },
        ]}
      />
      


      {/* Main Content */}
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="container mx-auto lg:px-6 px-4">
          {Array.isArray(blogData) && blogData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogData.map((post) => (
                <article 
                  key={post.id} 
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Category Badge */}
                    {/* <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(post.category)}`}>
                        {post.category}
                      </span>
                    </div> */}
                  </div>

                  {/* Content */}
                  <div className="lg:p-6 p-2 md:p-4">
                    {/* Date */}
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {formatDate(post.updatedAt)}
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-bold text-[#13335b] mb-3 line-clamp-2 group-hover:text-[#3b628b] transition-colors duration-300">
                      {post.title}
                    </h2>

                    {/* Description */}
                    <div 
                      className="text-gray-600 text-sm mb-4 line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: post.description }}
                    />

                    {/* Read More Button */}
                    <div className="flex items-center justify-between">
                      <a
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center px-4 py-2 bg-[#13335b] text-white text-sm font-medium rounded-lg hover:bg-[#3b628b] transition-colors duration-300 group/btn"
                      >
                        Read More
                        <svg className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#13335b] mb-2">No Blogs Available</h3>
                <p className="text-gray-600">Check back later for new medical insights and health tips.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default BlogPage;
export { blogData };