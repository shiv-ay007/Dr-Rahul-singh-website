import React from 'react';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const HomeBlogSlider = () => {
    const blogData = [
        {
            id: 1,
            slug: "understanding-brain-tumors",
            title: "Understanding Brain Tumors: Symptoms & Treatment",
            category: "Neurosurgery",
            imageUrl: "https://picsum.photos/400/320?random=1",
            description: "Brain tumors can be life-threatening, but early diagnosis and proper treatment can greatly improve outcomes. This article explores common symptoms and treatment options.",
            updatedAt: "2024-12-14T10:30:00Z"
        },
        {
            id: 2,
            slug: "maintain-healthy-brain",
            title: "How to Maintain a Healthy Brain in Busy Life",
            category: "Health Tips",
            imageUrl: "https://picsum.photos/400/320?random=2",
            description: "Your brain needs as much care as your body. Learn daily habits and diet tips that can keep your brain sharp despite a hectic routine.",
            updatedAt: "2024-12-10T09:20:00Z"
        },
        {
            id: 3,
            slug: "spine-surgery-guide",
            title: "What to Expect Before and After Spine Surgery",
            category: "Surgery",
            imageUrl: "https://picsum.photos/400/320?random=3",
            description: "Spine surgeries are complex but effective when well-prepared. This guide helps you understand the journey from consultation to recovery.",
            updatedAt: "2024-12-05T08:00:00Z"
        },
        // {
        //     id: 4,
        //     slug: "early-signs-neuro-disorders",
        //     title: "Early Signs of Neurological Disorders in Adults",
        //     category: "Awareness",
        //     imageUrl: "https://picsum.photos/400/320?random=4",
        //     description: "Spotting the early signs of neurological issues is crucial for timely treatment. Know what symptoms shouldn't be ignored.",
        //     updatedAt: "2024-12-01T14:15:00Z"
        // }
    ];

    const navigate=useNavigate()

    const formatDate = (dateStr) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateStr).toLocaleDateString(undefined, options);
    };

    const handleReadMore = (slug) => {
       navigate("/blog/" + slug);
    };

    return (
        <section className="bg-gray-100 lg:py-16 py-10 px-4 sm:px-6 lg:px-8">
            <div className="w-full mx-auto">
                {/* Header */}
                <div className="text-center lg:mb-12 mb-6">
                    <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-gray-800 mb-3">Latest Blog Posts</h2>
                    <div className="w-24 h-1 mx-auto rounded-full" style={{ backgroundColor: '#13335b' }}></div>
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Stay updated with the latest insights and expert advice on health and medical topics
                    </p>
                </div>

                {/* Blog Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogData.map((post, index) => (
                        <div 
                            key={post.id} 
                            onClick={() => handleReadMore(post.slug)}
                            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100 cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={post.imageUrl}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                                
                                {/* Category Badge */}
                                <div className="absolute top-4 left-4">
                                    <div 
                                        className="flex items-center gap-1 px-3 py-1.5 rounded-full text-white text-xs font-medium backdrop-blur-sm"
                                        style={{ backgroundColor: 'rgba(19, 51, 91, 0.9)' }}
                                    >
                                        <Tag size={12} />
                                        {post.category}
                                    </div>
                                </div>

                                {/* Date Badge */}
                                <div className="absolute bottom-4 right-4">
                                    <div 
                                        className="flex items-center gap-1 px-3 py-1.5 rounded-full text-white text-xs font-medium backdrop-blur-sm"
                                        style={{ backgroundColor: 'rgba(59, 98, 139, 0.9)' }}
                                    >
                                        <Calendar size={12} />
                                        {formatDate(post.updatedAt)}
                                    </div>
                                </div>
                            </div>

                            {/* Content Container */}
                            <div className="lg:p-6 p-2">
                                {/* Title */}
                                <h3 className="text-xl font-bold text-gray-800 mb-3 leading-tight group-hover:text-[#13335b] transition-colors duration-300">
                                    {post.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                                    {post.description}
                                </p>

                                {/* Read More Button */}
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleReadMore(post.slug); }}
                                    className="group/btn w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 cursor-pointer"
                                    style={{ 
                                        background: 'linear-gradient(135deg, #13335b 0%, #3b628b 100%)',
                                    }}
                                >
                                    <span>Read More</span>
                                    <ArrowRight 
                                        size={16} 
                                        className="transition-transform duration-300 group-hover/btn:translate-x-1" 
                                    />
                                </button>
                            </div>

                            {/* Decorative Element */}
                            <div 
                                className="h-1 w-full"
                                style={{ 
                                    background: 'linear-gradient(90deg, #13335b 0%, #3b628b 50%, #13335b 100%)',
                                }}
                            ></div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <Link to={"/blog"} 
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105"
                        style={{ 
                            background: 'linear-gradient(135deg, #13335b 0%, #3b628b 100%)',
                        }}
                    >
                        <span>View All Blog Posts</span>
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default HomeBlogSlider;