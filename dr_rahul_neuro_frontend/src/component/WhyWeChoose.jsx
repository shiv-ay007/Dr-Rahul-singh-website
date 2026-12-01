import { Brain, Globe, GraduationCap, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

const WhyWeChooseUs = () => {
  const features = [
    {
      id: 1,
      title: "Expert Neurosurgical Care",
      description: "Specialized in brain, spine, and peripheral nerve surgeries with MCh Neurosurgery from the prestigious BHU, Varanasi.",
      icon: <Brain className="w-5 h-5 text-white" />,
      bgColor: "bg-teal-600",
    },
    {
      id: 2,
      title: "International Recognition",
      description: "International Fellow in the American Association of Neurological Surgeons (USA) adhering to global surgical safety protocols.",
      icon: <Globe className="w-5 h-5 text-white" />,
      bgColor: "bg-indigo-600",
    },
    {
      id: 3,
      title: "Comprehensive Training",
      description: "MS General Surgery from KGMU Lucknow and MBBS from Guwahati Medical College with over 15+ years of extensive clinical practice.",
      icon: <GraduationCap className="w-5 h-5 text-white" />,
      bgColor: "bg-slate-900",
    },
    {
      id: 4,
      title: "Prestigious Memberships",
      description: "Active member of American Association of Neurological Surgeons (AANS), Neuroendoscopy Society of India, and NSSI.",
      icon: <Users className="w-5 h-5 text-white" />,
      bgColor: "bg-emerald-600",
    }
  ];

  return (
    <section className="w-full bg-minimal-mint py-16 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Soft mint radial glow accents */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute -bottom-24 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Equal-Height 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 text-teal-800 border border-teal-200/70 text-xs font-semibold uppercase tracking-wider mb-4 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                <span>Why Choose Dr. Rahul Singh</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 leading-tight tracking-tight">
                Experienced Neurosurgical Care & Proven Clinical Excellence
              </h2>

              <p className="text-slate-600 mb-7 text-sm sm:text-base leading-relaxed">
                Dr. Rahul Singh combines deep surgical acumen with cutting-edge micro-neurosurgical technology, providing personalized, ethical, and compassionate care for complex conditions.
              </p>
            </div>

            {/* Feature Cards in Clean 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.id}
                  className="p-5 rounded-2xl bg-white/95 border border-teal-100/70 shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group flex flex-col"
                >
                  <div className={`${feature.bgColor} w-10 h-10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-xs`}>
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 mb-1.5 group-hover:text-teal-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Equal Top & Bottom Alignment with Left Column) */}
          <div className="flex flex-col justify-between gap-5 h-full">
            {/* Image Container filling remaining equal height */}
            <div className="flex-1 min-h-[280px] rounded-3xl overflow-hidden shadow-lg border border-teal-100/80 bg-white p-2.5">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Neurosurgeon Dr. Rahul Singh Brain & Spine Excellence"
                className="w-full h-full object-cover rounded-2xl"
                loading="lazy"
              />
            </div>

            {/* Key Credentials Card */}
            <div className="p-5 sm:p-6 bg-white/95 rounded-2xl shadow-xs border border-teal-100/70 border-l-4 border-l-teal-600">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
                Key Credentials & Accreditations
              </h4>
              <ul className="text-slate-600 text-xs sm:text-sm space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>MCh Neurosurgery - Institute of Medical Sciences, BHU Varanasi</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>MS General Surgery - King George's Medical University (KGMU), Lucknow</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>MBBS - Guwahati Medical College, Assam</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>International Fellow - American Association of Neurological Surgeons (USA)</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyWeChooseUs;
