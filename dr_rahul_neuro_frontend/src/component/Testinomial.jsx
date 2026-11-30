import React from 'react';

const Testinomial = () => {
    const primaryColor = "#13335b"; // Rose/pink
    const secondaryColor = "#3b628b"; // Deep purple

    return (
        <section className="bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="w-full mx-auto text-center">

                <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-purple-900 mb-3" style={{ color: secondaryColor }}>
                    Our Testimonial
                </h2>
                <p className="text-base sm:text-lg max-w-3xl mx-auto mb-8" style={{ color: primaryColor }}>
                    Dr. Rahul Singh is a skilled neurosurgeon based in Lucknow. His expertise and compassionate care make patients feel truly supported throughout their treatment journey.
                </p>

                <div className="shadow-lg rounded-lg overflow-hidden ">
                    <iframe
                        src="https://widgets.sociablekit.com/google-reviews/iframe/25558445"
                        frameBorder="0"
                        width="100%"
                        height="400"

                        title="Customer Testimonials"
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default Testinomial;
