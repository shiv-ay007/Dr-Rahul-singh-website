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
        <section className="bg-minimal-rings lg:py-16 py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Ambient soft mint glows */}
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
            
            <div className="w-full mx-auto relative z-10">
                {/* Header */}
                <div className="text-center lg:mb-14 mb-8">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200/60 text-xs font-semibold uppercase tracking-wider mb-3">
                        Health Knowledge & Insights
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 tracking-tight">Latest Neurosurgical Articles</h2>
                    <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                        Stay informed with evidence-based insights, treatment guides, and expert medical advice from Dr. Rahul Singh.
                    </p>
                </div>

                {/* Blog Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogData.map((post, index) => (
                        <div 
                            key={post.id} 
                            onClick={() => handleReadMore(post.slug)}
                            className="group bg-white/95 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 overflow-hidden border border-teal-100/70 hover:border-teal-300 cursor-pointer flex flex-col justify-between"
                        >
                            {/* Image Container */}
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={post.imageUrl}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                                
                                {/* Category Badge */}
                                <div className="absolute top-4 left-4">
                                    <div 
                                        className="flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-[11px] font-medium backdrop-blur-md bg-slate-900/85 border border-white/20"
                                    >
                                        <Tag size={12} />
                                        {post.category}
                                    </div>
                                </div>

                                {/* Date Badge */}
                                <div className="absolute bottom-4 right-4">
                                    <div 
                                        className="flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-[11px] font-medium backdrop-blur-md bg-slate-900/85 border border-white/20"
                                    >
                                        <Calendar size={12} />
                                        {formatDate(post.updatedAt)}
                                    </div>
                                </div>
                            </div>

                            {/* Content Container */}
                            <div className="p-6 flex-1 flex flex-col justify-between">
                                <div>
                                    {/* Title */}
                                    <h3 className="text-lg font-bold text-slate-900 mb-2.5 leading-snug group-hover:text-teal-700 transition-colors duration-200">
                                        {post.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                                        {post.description}
                                    </p>
                                </div>

                                {/* Read More Button */}
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleReadMore(post.slug); }}
                                    className="group/btn w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl font-medium text-xs sm:text-sm text-teal-800 bg-teal-50 hover:bg-teal-600 hover:text-white transition-all duration-200 border border-teal-200/60 cursor-pointer shadow-xs"
                                >
                                    <span>Read Full Article</span>
                                    <ArrowRight 
                                        size={14} 
                                        className="transition-transform duration-200 group-hover/btn:translate-x-1" 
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