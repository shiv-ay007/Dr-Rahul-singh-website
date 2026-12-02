import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Award,
  Briefcase,
  FileText,
  MapPin,
  BookOpen,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Stethoscope,
  ArrowRight,
  Brain,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../component/Breadcrumb";
import CTA from "../../component/CTA";
import heroImg from "../../assets/gallery/img8.jpg";

export default function DrRahulSinghProfile() {
  const navigate = useNavigate();

  const specialties = [
    "Brain Surgery",
    "Spine Surgery",
    "Peripheral Nerve",
    "Neurosurgery",
    "Neuroendoscopy",
    "Neurotrauma",
  ];

  const areasOfInterest = [
    "Minimally Invasive Brain and Spine Surgery",
    "Endoscopic Skull Base Surgery",
    "Endovascular Neurosurgery",
    "Complex Brain Tumor and Neurovascular Surgery",
    "Peripheral Nerve Surgery",
    "Pediatric Neurosurgery",
    "Neurotrauma & Neuro-oncology",
  ];

  const qualifications = [
    {
      degree: "MCh Neurosurgery",
      institution: "Institute of Medical Sciences, BHU, Varanasi, UP",
    },
    {
      degree: "MS General Surgery (Gold Medal)",
      institution: "King George's Medical University (KGMU), Lucknow, UP",
    },
    {
      degree: "MBBS",
      institution: "Guwahati Medical College, Guwahati, Assam",
    },
    {
      degree: "Fellowship Neuroendoscopy",
      institution: "Brain & Spine Endoscopic Surgery",
    },
  ];

  const memberships = [
    "American Association of Neurological Surgeons (USA)",
    "Neuroendoscopy Society of India",
    "Neurological Surgeons' Society of India (NSSI)",
    "Associate Member, International Headache Society",
    "Certificate Course in Ventricular Endoscopy",
    "Endoscopic Skull Base Surgery Course",
  ];

  const experienceList = [
    {
      position: "Senior Resident",
      institution: "King George's Medical University (KGMU), Lucknow",
      period: "Neurosurgery & General Surgery",
    },
    {
      position: "Senior Resident",
      institution: "Institute of Medical Sciences (IMS-BHU), Varanasi",
      period: "MCh Neurosurgery Residency",
    },
    {
      position: "Senior Resident",
      institution: "Hind Institute of Medical Sciences (HIMS), Lucknow",
      period: "Clinical Surgical Practice",
    },
    {
      position: "ADMO",
      institution: "LNM Railway Hospital, Gorakhpur, Uttar Pradesh",
      period: "Medical & Surgical Care",
    },
  ];

  const publications = [
    "Giant Acute Extradural Hematoma following Titanium Mesh Cranioplasty",
    "A Prospective Study and Analysis of Ventriculoperitoneal Shunt Surgery: Their Indication and Complication in a Single Tertiary Care Center",
    "Evaluation of Cerebellopontine Angle Epidermoid Presenting with Cranial Nerve Deficit: A Surgical Perspective",
    "Traumatic Cerebellar Hematoma: A Tertiary Care Experience of 23 Conservatively Managed Cases",
    "Clinical and Outcome Analysis in Head Injury Patients with Fahr's Disease",
    "Evaluation of Pediatric Hydrocephalus: Clinical, Surgical, and Outcome Perspective in a Tertiary Center",
  ];

  const additionalResearch = [
    "Analysis of Clinical Presentation and Management Outcome of Operated Traumatic Acute Extradural Hematoma",
    "Clinical, surgical and postoperative outcome analysis of tumors occupying both posterior and middle cranial fossa",
    "Impact of COVID-19 Pandemic on Neurosurgical Practice in a Tertiary Care Center in India",
    "19+ international peer-reviewed papers indexed in PubMed, DOAJ, SCOPUS & Science Citation Index",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Centered Hero / Breadcrumb */}
      <Breadcrumb
        title="About Dr. Rahul Singh"
        bgImage={heroImg}
        bgPosition="center 20%"
        items={[
          { label: "Home", link: "/" },
          { label: "About Us" },
        ]}
      />

      {/* Section 1: Minimal Bento Profile Overview with Kinetic Brackets & Shimmer */}
      <section className="w-full bg-minimal-mint py-14 lg:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute -bottom-24 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Split Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 pb-8 border-b border-teal-200/50"
          >
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 text-teal-800 border border-teal-200/70 text-xs font-semibold uppercase tracking-wider mb-3 shadow-2xs">
                <Stethoscope className="w-3.5 h-3.5 text-teal-600" />
                <span>Senior Neurosurgeon • Lucknow</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-bold text-slate-900 leading-[1.15] tracking-tight">
                Dr. Rahul Singh
              </h2>
              <p className="text-sm sm:text-base font-semibold text-teal-800 mt-1.5">
                MBBS, MS Surgery (Gold Medal), MCh Neurosurgery (BHU)
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-4">
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed lg:text-right">
                Fellowship in Brain & Spine Neuroendoscopy • International Fellow, American Association of Neurological Surgeons (USA)
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => navigate("/contact")}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-teal-400" />
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:+918400136465"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 border border-teal-200/80 hover:border-teal-400 text-xs sm:text-sm font-semibold transition-all duration-300 shadow-2xs"
                >
                  <Phone className="w-4 h-4 text-teal-600" />
                  <span>+91 8400136465</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Asymmetrical Minimal Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Bento Card: Portrait with Kinetic Expanding Corner Brackets */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 group flex flex-col"
            >
              <div className="relative flex-1 min-h-[380px] lg:min-h-[460px] rounded-3xl bg-white p-3 shadow-sm border border-teal-100/80 hover:shadow-xl transition-all duration-500">
                {/* Animated Expanding Corner Brackets */}
                <span className="absolute top-1.5 left-1.5 w-6 h-6 border-t-2 border-l-2 border-teal-500/70 rounded-tl-2xl transition-all duration-500 group-hover:w-10 group-hover:h-10 group-hover:border-teal-600 pointer-events-none z-20"></span>
                <span className="absolute top-1.5 right-1.5 w-6 h-6 border-t-2 border-r-2 border-teal-500/70 rounded-tr-2xl transition-all duration-500 group-hover:w-10 group-hover:h-10 group-hover:border-teal-600 pointer-events-none z-20"></span>
                <span className="absolute bottom-1.5 left-1.5 w-6 h-6 border-b-2 border-l-2 border-teal-500/70 rounded-bl-2xl transition-all duration-500 group-hover:w-10 group-hover:h-10 group-hover:border-teal-600 pointer-events-none z-20"></span>
                <span className="absolute bottom-1.5 right-1.5 w-6 h-6 border-b-2 border-r-2 border-teal-500/70 rounded-br-2xl transition-all duration-500 group-hover:w-10 group-hover:h-10 group-hover:border-teal-600 pointer-events-none z-20"></span>

                <div className="relative w-full h-full min-h-[360px] rounded-2xl overflow-hidden">
                  <img
                    src="https://www.drrahulneurosurgeon.com/Content/assets/images/img2.jpg"
                    alt="Dr. Rahul Singh Neurosurgeon"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent"></div>

                  {/* Top Live Status Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-teal-300 text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
                      <span>Available for OPD & Emergency</span>
                    </span>
                  </div>

                  {/* Bottom Frosted Credential Cards */}
                  <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-3">
                    <div className="bg-slate-950/75 backdrop-blur-md rounded-xl p-3.5 border border-white/15 text-white transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="text-base sm:text-lg font-bold text-teal-400 leading-none">
                        BHU & KGMU
                      </div>
                      <div className="text-[11px] text-slate-200 mt-1">Gold Medalist Alumni</div>
                    </div>
                    <div className="bg-slate-950/75 backdrop-blur-md rounded-xl p-3.5 border border-white/15 text-white transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="text-base sm:text-lg font-bold text-teal-400 leading-none">
                        19+ Papers
                      </div>
                      <div className="text-[11px] text-slate-200 mt-1">PubMed Indexed</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Bento Stack */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex flex-col justify-between gap-5"
            >
              {/* Top Dark Snapshot Card with Auto Shimmer Sheen */}
              <div className="relative rounded-3xl bg-slate-900 text-white p-6 sm:p-7 shadow-lg border border-slate-800 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500"></div>
                {/* Ambient Shimmer Light Streak */}
                <div className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent animate-shimmer-auto"></div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4">
                    <ShieldCheck className="w-4 h-4 text-teal-400" />
                    <span>Direct Clinic & Academic Snapshot</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <a
                      href="mailto:info@drrahulneurosurgeon.com"
                      className="group/item flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/60 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:bg-teal-500 transition-all duration-300">
                        <Mail className="w-4 h-4 text-teal-300 group-hover/item:text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Email</p>
                        <p className="text-xs font-semibold text-white truncate">
                          info@drrahulneurosurgeon.com
                        </p>
                      </div>
                    </a>

                    <a
                      href="tel:+918400136465"
                      className="group/item flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/60 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:bg-teal-500 transition-all duration-300">
                        <Phone className="w-4 h-4 text-teal-300 group-hover/item:text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Helpline</p>
                        <p className="text-xs sm:text-sm font-semibold text-white">+91 8400136465</p>
                      </div>
                    </a>

                    <div className="group/item flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/60 transition-all duration-300 hover:-translate-y-0.5">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform duration-300">
                        <MapPin className="w-4 h-4 text-teal-300" />
                      </div>
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Location</p>
                        <p className="text-xs sm:text-sm font-semibold text-white">Jankipuram, Lucknow, UP</p>
                      </div>
                    </div>

                    <div className="group/item flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/60 transition-all duration-300 hover:-translate-y-0.5">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform duration-300">
                        <Award className="w-4 h-4 text-teal-300" />
                      </div>
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Fellowship</p>
                        <p className="text-xs sm:text-sm font-semibold text-white">AANS Fellow (USA)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Kinetic Shimmer-Streak Specialty Cards */}
              <div className="rounded-3xl bg-white/95 border border-teal-100/80 p-6 shadow-xs flex-1 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                    <Brain className="w-4 h-4 text-teal-600" />
                    <span>Core Surgical Specialties</span>
                  </div>
                  <span className="text-[11px] font-medium text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100">
                    Brain & Spine
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {specialties.map((specialty, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ y: -3, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      className="group/pill relative overflow-hidden px-3.5 py-2.5 rounded-xl bg-teal-50/70 border border-teal-100 hover:border-teal-500 hover:bg-white hover:shadow-md text-xs sm:text-sm font-semibold text-slate-800 transition-colors duration-300 flex items-center justify-between cursor-default"
                    >
                      {/* Light Sheen Streak Sweep on Hover */}
                      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-teal-200/45 to-transparent transform -skew-x-12 -translate-x-full group-hover/pill:translate-x-[350%] transition-transform duration-700 ease-out"></span>

                      <span className="relative z-10 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 group-hover/pill:scale-150 group-hover/pill:bg-emerald-500 transition-all duration-300"></span>
                        <span>{specialty}</span>
                      </span>
                      <ArrowRight className="relative z-10 w-3.5 h-3.5 text-teal-600 group-hover/pill:translate-x-1 transition-transform duration-300" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Biography & Kinetic 360° Flip Clinical Interest List */}
      <section className="w-full bg-minimal-mesh py-14 lg:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Biography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-teal-700 text-xs font-bold uppercase tracking-[0.16em] mb-2">
                <span className="w-6 h-[1.5px] bg-teal-600"></span>
                <span>Clinical Profile</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Dedicated to Precision Brain & Spine Care
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                <span className="font-semibold text-slate-900">
                  Dr. Rahul Singh is an experienced neurosurgeon in Lucknow specializing in brain, spine, and peripheral nerve surgeries.
                </span>{" "}
                He completed his MCh Neurosurgery from the prestigious Institute of Medical Sciences – Banaras Hindu University (BHU), Varanasi; MS General Surgery with Gold Medal from King George's Medical University (KGMU), Lucknow; and MBBS from Guwahati Medical College, Assam.
              </p>

              <p>
                He is a proud member of the American Association of Neurological Surgeons (USA), Neuroendoscopy Society of India, and Neurological Surgeons' Society of India. He has published over 19 international papers indexed in PubMed, DOAJ, SCOPUS, and Science Citation Index across neurosurgical subspecialties.
              </p>

              <p>
                Having served as Senior Resident at KGMU Lucknow, IMS-BHU Varanasi, and HIMS Lucknow, as well as ADMO at LNM Railway Hospital, Gorakhpur, Dr. Singh is highly proficient in managing complex brain and spine trauma cases, intractable headaches, chronic back pain, and epilepsy. He is also actively involved in community outreach programs to raise awareness about brain and spine health.
              </p>
            </div>
          </motion.div>

          {/* Right: 360-Flip Badge & Sliding Progress Highlight Rows */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="bg-white/95 rounded-3xl p-6 sm:p-7 shadow-xs border border-teal-100/80">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">Areas of Clinical Interest</h3>
                  <p className="text-xs text-slate-500">Specialized neurosurgical focus</p>
                </div>
              </div>

              <div className="space-y-2.5">
                {areasOfInterest.map((area, index) => (
                  <div
                    key={index}
                    className="group/area relative overflow-hidden flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-teal-400 hover:bg-white transition-all duration-300 hover:translate-x-1.5 hover:shadow-md"
                  >
                    {/* Bottom Expanding Progress Highlight */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-emerald-400 transform scale-x-0 group-hover/area:scale-x-100 origin-left transition-transform duration-500"></div>

                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 group-hover/area:scale-125 transition-transform duration-300" />
                      <span className="text-xs sm:text-sm font-medium text-slate-700 group-hover/area:text-slate-950 transition-colors">
                        {area}
                      </span>
                    </div>

                    <span className="w-6 h-6 rounded-full bg-teal-50 text-teal-700 group-hover/area:bg-teal-600 group-hover/area:text-white group-hover/area:rotate-[360deg] flex items-center justify-center text-[11px] font-bold transition-all duration-700 shrink-0">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Qualifications & Memberships (Orbiting Dashed Rings & Ripple Checks) */}
      <section className="w-full bg-minimal-rings py-14 lg:py-20 px-4 sm:px-6 lg:px-8 border-y border-teal-100/70">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-3 text-teal-700 text-xs font-bold uppercase tracking-[0.18em] mb-2.5">
              <span className="w-6 h-[1.5px] bg-teal-600/60"></span>
              <span>Credentials & Affiliations</span>
              <span className="w-6 h-[1.5px] bg-teal-600/60"></span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Qualifications & Professional Memberships
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Educational Qualifications: Orbiting Ring & Center-Outward Underline */}
            <div className="bg-white/95 rounded-3xl p-6 sm:p-7 border border-teal-100/80 shadow-xs flex flex-col">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Educational Qualifications</h3>
              </div>

              <div className="space-y-3 flex-1">
                {qualifications.map((qual, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="group/q relative overflow-hidden flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100 hover:bg-white hover:border-teal-400 hover:shadow-[0_14px_30px_-12px_rgba(13,148,136,0.28)] transition-all duration-300"
                  >
                    {/* Center-Outward Expanding Bottom Teal Line */}
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-500 transform scale-x-0 group-hover/q:scale-x-100 origin-center transition-transform duration-500"></span>

                    {/* Orbiting Dashed Ring Icon */}
                    <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                      <span className="absolute inset-0 rounded-full border border-dashed border-teal-400/0 group-hover/q:border-teal-500/80 group-hover/q:animate-[spin_8s_linear_infinite] transition-colors duration-300"></span>
                      <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center group-hover/q:bg-teal-600 group-hover/q:border-teal-600 transition-colors duration-300">
                        <BookOpen className="w-4 h-4 text-teal-600 group-hover/q:text-white transition-colors" />
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-sm text-slate-900 group-hover/q:text-teal-800 transition-colors">
                        {qual.degree}
                      </h4>
                      <p className="text-slate-500 text-xs mt-0.5">{qual.institution}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Memberships: Ping Ripple & Glass Sheen Sweep */}
            <div className="bg-white/95 rounded-3xl p-6 sm:p-7 border border-teal-100/80 shadow-xs flex flex-col">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                  <Award className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Memberships & Fellowships</h3>
              </div>

              <div className="space-y-2.5 flex-1">
                {memberships.map((membership, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="group/m relative overflow-hidden flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 hover:bg-white hover:border-emerald-400 hover:shadow-md transition-all duration-300"
                  >
                    {/* Glass Sheen Sweep */}
                    <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-emerald-100/60 to-transparent transform -skew-x-12 -translate-x-full group-hover/m:translate-x-[400%] transition-transform duration-700"></span>

                    {/* Ripple Check Badge */}
                    <div className="relative flex items-center justify-center shrink-0">
                      <span className="absolute w-5 h-5 rounded-full bg-teal-400/0 group-hover/m:bg-teal-400/35 group-hover/m:animate-ping"></span>
                      <CheckCircle2 className="relative z-10 w-4 h-4 text-teal-600 group-hover/m:text-emerald-600 transition-colors" />
                    </div>

                    <span className="relative z-10 text-slate-700 group-hover/m:text-slate-950 text-xs sm:text-sm font-medium transition-colors">
                      {membership}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Interactive Pulse-Node Institutional Experience Cards */}
      <section className="w-full bg-minimal-mesh py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-teal-700 text-xs font-bold uppercase tracking-[0.16em] mb-2">
                <span className="w-6 h-[1.5px] bg-teal-600"></span>
                <span>Clinical Journey</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Institutional & Surgical Experience
              </h2>
            </div>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 text-teal-800 border border-teal-200/70 text-xs font-semibold">
              <Briefcase className="w-4 h-4 text-teal-600" />
              Premier Medical Institutions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {experienceList.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl bg-white border border-teal-100/80 hover:border-teal-400 shadow-xs hover:shadow-[0_18px_38px_-14px_rgba(13,148,136,0.22)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Top Laser-Trace Gradient Bar */}
                <div className="h-1 w-full bg-slate-100 overflow-hidden">
                  <div className="h-full w-0 group-hover:w-full bg-gradient-to-r from-teal-500 via-emerald-400 to-slate-900 transition-all duration-500 ease-out"></div>
                </div>

                {/* Shimmer Sweep on Hover */}
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-teal-100/40 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-[420%] transition-transform duration-700"></span>

                <div className="relative z-10 p-6 flex items-start gap-4">
                  {/* Radar-Pulse Step Node */}
                  <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                    <span className="absolute inset-0 rounded-xl bg-teal-400/0 group-hover:bg-teal-400/30 group-hover:animate-ping"></span>
                    <div className="relative z-10 w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 group-hover:bg-slate-900 group-hover:text-teal-400 group-hover:border-slate-900 group-hover:rotate-12 flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-2xs">
                      0{index + 1}
                    </div>
                  </div>

                  <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-teal-700 mb-1">
                      {exp.period}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 group-hover:text-teal-800 mb-0.5 transition-colors">
                      {exp.position}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm">{exp.institution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Research & Publications with Animated Neural Wave */}
      <section className="w-full bg-minimal-mint py-14 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-teal-100/70">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500"></div>

            {/* Animated Flowing Waveform SVG in Background */}
            <svg
              className="absolute right-0 bottom-0 w-96 h-24 opacity-20 pointer-events-none"
              viewBox="0 0 320 60"
              fill="none"
            >
              <path
                d="M0 30 Q 40 5, 80 30 T 160 30 T 240 30 T 320 30"
                stroke="#2dd4bf"
                strokeWidth="2"
                className="animate-dash-flow"
              />
            </svg>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-2">
                <FileText className="w-4 h-4" />
                <span>Academic Excellence</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-1">
                Research & International Publications
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm">
                Indexed in PubMed, DOAJ, SCOPUS & Science Citation Index
              </p>
            </div>

            <div className="relative z-10 shrink-0 bg-white/10 border border-white/15 rounded-2xl px-6 py-4 text-center">
              <div className="text-3xl font-bold text-teal-400 leading-none">19+</div>
              <div className="text-[11px] uppercase tracking-wider text-slate-300 mt-1">Published Papers</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {publications.map((publication, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -3 }}
                className="group/pub relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-white/95 border border-teal-100/70 hover:border-teal-400 shadow-xs hover:shadow-lg transition-all duration-300 flex items-start gap-3"
              >
                {/* Top-Left-to-Right Trace Line */}
                <div className="absolute top-0 left-0 h-0.5 w-0 group-hover/pub:w-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"></div>

                <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 group-hover/pub:bg-teal-600 group-hover/pub:text-white group-hover/pub:rotate-12 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300">
                  {index + 1}
                </span>
                <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                  {publication}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-white/95 border border-teal-100/80 shadow-xs">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3.5">
              Additional Research & Clinical Studies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {additionalResearch.map((research, index) => (
                <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{research}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Home Page CTA Section */}
      <CTA />
    </div>
  );
}
