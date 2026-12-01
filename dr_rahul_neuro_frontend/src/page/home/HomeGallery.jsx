import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const HomeGallery = () => {
    const scrollContainerRef = useRef(null);
    const navigate = useNavigate();

    // Sample data for gallery items - duplicated for seamless infinite scroll
    const galleryItems = [
        {
            id: 1,
            image: 'https://www.drrahulneurosurgeon.com/Content/assets/images/gallery/img.jpg',
        },
        {
            id: 2,
            image: 'https://www.drrahulneurosurgeon.com/Content/assets/images/event/img.jpg',
        },
        {
            id: 3,
            image: 'https://www.drrahulneurosurgeon.com/Content/assets/images/gallery/img3.jpg',
        },
        {
            id: 4,
            image: 'https://www.drrahulneurosurgeon.com/Content/assets/images/event/img1.jpg',
        },
        {
            id: 5,
            image: 'https://www.drrahulneurosurgeon.com/Content/assets/images/gallery/img1.jpg',
        },
        {
            id: 6,
            image: "http://drrahulneurosurgeon.com/Content/assets/images/event/img2.jpg",
        },
        {
            id: 7,
            image: 'https://www.drrahulneurosurgeon.com/Content/assets/images/gallery/img4.jpg',
        },
    ];

    // Duplicate items for infinite scroll
    const duplicatedItems = [...galleryItems, ...galleryItems, ...galleryItems];

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current;
        if (!scrollContainer) return;

        let scrollAmount = 0;
        const scrollStep = 1;
        const scrollDelay = 30;
        let scrollInterval;

        const autoScroll = () => {
            scrollAmount += scrollStep;
            scrollContainer.scrollLeft = scrollAmount;

            // Reset scroll position when we've scrolled through one complete set
            const itemWidth = 320 + 24; // 320px width + 24px gap
            const totalWidth = galleryItems.length * itemWidth;
            
            if (scrollAmount >= totalWidth) {
                scrollAmount = 0;
                scrollContainer.scrollLeft = 0;
            }
        };

        const startScrolling = () => {
            scrollInterval = setInterval(autoScroll, scrollDelay);
        };

        const stopScrolling = () => {
            if (scrollInterval) {
                clearInterval(scrollInterval);
                scrollInterval = null;
            }
        };

        // Start initial scrolling
        startScrolling();

        // Event listeners for hover pause
        const handleMouseEnter = () => stopScrolling();
        const handleMouseLeave = () => startScrolling();

        scrollContainer.addEventListener('mouseenter', handleMouseEnter);
        scrollContainer.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            stopScrolling();
            if (scrollContainer) {
                scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
                scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, [galleryItems.length]);

    return (
        <div className="bg-minimal-rings py-16 lg:py-20 w-full relative overflow-hidden">
            {/* Ambient soft mint glows */}
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
            <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
            
            {/* Full width container */}
            <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200/60 text-xs font-semibold uppercase tracking-wider mb-3">
                        Glimpse of Excellence
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-2 tracking-tight">Clinical & Academic Highlights</h2>
                    <p className="text-sm sm:text-base text-slate-600">Dedicated neurosurgical care, surgical fellowships, and clinical workshops in Lucknow</p>
                </div>

                {/* Full Width Auto Scrolling Gallery */}
                <div className="w-full overflow-hidden">
                    <div
                        ref={scrollContainerRef}
                        className="flex gap-6 overflow-x-hidden scrollbar-hide"
                        style={{
                            width: '100%',
                            willChange: 'scroll-position'
                        }}
                    >
                        {duplicatedItems.map((item, index) => (
                            <div
                                key={`${item.id}-${index}`}
                                onClick={() => navigate('/gallery')}
                                className="flex-shrink-0 w-80 h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer border border-gray-100"
                            >
                                <img
                                    src={item.image}
                                    alt={`Gallery Image ${item.id}`}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};

export default HomeGallery;