import React, { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Phone,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Stethoscope,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../component/Breadcrumb";

const TreatmentLayout = ({
  breadcrumb,
  intro,
  spotlight,
  services,
  cta,
}) => {
  const [activeService, setActiveService] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Centered Page Hero */}
      <Breadcrumb
        title={breadcrumb.title}
        bgImage={breadcrumb.bgImage}
        bgPosition={breadcrumb.bgPosition || "center"}
        items={breadcrumb.items}
      />

      {/* Section 1: Minimal Bento Editorial Overview & Animated Highlight Tiles */}
      <section className="w-full bg-minimal-mint py-14 lg:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute -bottom-24 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Top Split Editorial Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 lg:mb-12 pb-8 border-b border-teal-200/50">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 text-teal-800 border border-teal-200/70 text-xs font-semibold uppercase tracking-wider mb-3 shadow-2xs">
                {intro.icon}
                <span>{intro.eyebrow}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-bold text-slate-900 leading-[1.15] tracking-tight">
                {intro.title}
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-4">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed lg:text-right">
                {intro.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => navigate("/contact")}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-teal-400" />
                  <span>Schedule Consultation</span>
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
          </div>

          {/* Asymmetrical Minimal Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Bento Card: Clinical Photo + Frosted Glass Stats */}
            <div className="lg:col-span-5 group flex flex-col">
              <div className="relative flex-1 min-h-[360px] lg:min-h-[460px] rounded-3xl overflow-hidden bg-white p-2.5 shadow-sm border border-teal-100/80 hover:shadow-xl transition-all duration-500">
                <div className="relative w-full h-full min-h-[340px] rounded-2xl overflow-hidden">
                  <img
                    src={spotlight.image}
                    alt={spotlight.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>

                  {/* Top Live Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-teal-300 text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
                      <span>{spotlight.badge}</span>
                    </span>
                  </div>

                  {/* Bottom Frosted Glass Stats */}
                  <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-3">
                    {spotlight.stats.map((stat, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-950/75 backdrop-blur-md rounded-xl p-3.5 border border-white/15 text-white transition-transform duration-300 group-hover:-translate-y-1"
                      >
                        <div className="text-lg sm:text-xl font-bold text-teal-400 leading-none">
                          {stat.value}
                        </div>
                        <div className="text-[11px] text-slate-200 mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Bento Stack: Dark Clinical Card + 2x2 Hover-Animated Highlight Tiles */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              {/* Top Dark Minimal Spotlight Card */}
              <div className="relative rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-lg border border-slate-800 overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500"></div>
                <div className="absolute -top-12 -right-12 w-56 h-56 bg-teal-500/15 rounded-full blur-3xl pointer-events-none group-hover:bg-teal-400/20 transition-colors duration-500"></div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-2.5">
                    <ShieldCheck className="w-4 h-4 text-teal-400" />
                    <span>Surgical Precision & Safety</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3 text-white">
                    {spotlight.heading}
                  </h3>

                  <div className="space-y-2.5 text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {spotlight.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom 2x2 Hover-Animated Corner-Sweep Highlight Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {spotlight.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="group/tile relative rounded-2xl bg-white/95 border border-teal-100/80 p-5 shadow-xs hover:shadow-xl hover:border-teal-500/60 transition-all duration-500 hover:-translate-y-1 overflow-hidden flex items-center justify-between gap-3"
                  >
                    {/* Mini Diagonal Corner Sweep Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-bl from-teal-700 via-slate-900 to-slate-950 transition-transform duration-500 ease-out transform scale-0 group-hover/tile:scale-100 origin-top-right pointer-events-none z-0">
                      <div className="absolute -top-8 -right-8 w-24 h-24 bg-teal-400/20 rounded-full blur-xl"></div>
                    </div>

                    <div className="relative z-10 flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 shrink-0 group-hover/tile:bg-teal-500 group-hover/tile:text-white group-hover/tile:border-teal-400 group-hover/tile:scale-110 group-hover/tile:rotate-6 transition-all duration-300">
                        {item.icon}
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover/tile:text-white transition-colors duration-300">
                        {item.text}
                      </span>
                    </div>

                    <span className="relative z-10 text-sm font-extrabold text-slate-200 group-hover/tile:text-teal-300/60 transition-colors duration-300 select-none">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Minimal Hover-Animated Procedures Grid */}
      <section className="w-full bg-minimal-rings py-14 lg:py-20 px-4 sm:px-6 lg:px-8 border-y border-teal-100/70">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-3 text-teal-700 text-xs font-bold uppercase tracking-[0.18em] mb-2.5">
              <span className="w-6 h-[1.5px] bg-teal-600/60"></span>
              <span>Conditions & Procedures</span>
              <span className="w-6 h-[1.5px] bg-teal-600/60"></span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
              Specialized Surgical Procedures
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Hover over any procedure card or select View Details for clinical benefits and techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const isOpen = activeService === service.id;
              const numLabel = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={service.id}
                  className={`group relative rounded-2xl bg-white/95 border transition-all duration-500 flex flex-col overflow-hidden ${
                    isOpen
                      ? "border-teal-400 shadow-xl"
                      : "border-teal-100/80 shadow-xs hover:border-teal-500/60 hover:shadow-2xl hover:-translate-y-1.5"
                  }`}
                >
                  {/* Animated Diagonal Corner Sweep Overlay on Hover */}
                  {!isOpen && (
                    <div
                      className="absolute inset-0 bg-gradient-to-bl from-teal-700 via-slate-900 to-slate-950 transition-transform duration-500 ease-out transform scale-0 group-hover:scale-100 origin-top-right pointer-events-none z-0"
                    >
                      <div className="absolute -top-12 -right-12 w-40 h-40 bg-teal-400/20 rounded-full blur-2xl"></div>
                      <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-emerald-400/10 rounded-full blur-2xl"></div>
                    </div>
                  )}

                  {/* Subtle Animated Index Watermark */}
                  <span
                    className={`absolute top-4 right-5 text-3xl font-extrabold tracking-tighter pointer-events-none transition-all duration-500 z-10 select-none ${
                      isOpen
                        ? "text-teal-600/15"
                        : "text-slate-900/5 group-hover:text-teal-300/20 group-hover:scale-110 group-hover:-translate-x-1"
                    }`}
                  >
                    {numLabel}
                  </span>

                  {/* Card Content */}
                  <div className="relative z-10 p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-5 pr-10">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center border shrink-0 transition-all duration-300 ${
                            isOpen
                              ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                              : "bg-teal-50 text-teal-700 border-teal-100 group-hover:bg-teal-500 group-hover:text-white group-hover:border-teal-400 group-hover:scale-110 group-hover:rotate-6 shadow-2xs"
                          }`}
                        >
                          {service.icon}
                        </div>

                        <span
                          className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? "bg-teal-50 text-teal-800 border-teal-200"
                              : "bg-teal-50/90 text-teal-700 border-teal-100 group-hover:bg-white/15 group-hover:text-teal-200 group-hover:border-white/20"
                          }`}
                        >
                          {service.subtitle}
                        </span>
                      </div>

                      <h3
                        className={`text-lg font-bold mb-2 transition-colors duration-300 ${
                          isOpen
                            ? "text-slate-900"
                            : "text-slate-900 group-hover:text-white"
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed transition-colors duration-300 ${
                          isOpen
                            ? "text-slate-600"
                            : "text-slate-600 group-hover:text-slate-200"
                        }`}
                      >
                        {service.description}
                      </p>

                      {isOpen && (
                        <div className="mt-5 pt-5 border-t border-slate-100 space-y-4">
                          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                            {service.details}
                          </p>

                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                              <span>Key Benefits</span>
                            </h4>
                            <ul className="space-y-1.5">
                              {service.benefits.map((benefit, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-xs text-slate-600"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0"></span>
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {service.procedures && (
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                                <Stethoscope className="w-3.5 h-3.5 text-teal-600" />
                                <span>Procedures</span>
                              </h4>
                              <div className="flex flex-wrap gap-1.5">
                                {service.procedures.map((proc, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-teal-50 text-teal-800 border border-teal-200/60"
                                  >
                                    {proc}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div
                      className={`flex items-center justify-between pt-4 mt-5 border-t transition-colors duration-300 ${
                        isOpen
                          ? "border-slate-100"
                          : "border-slate-100 group-hover:border-white/15"
                      }`}
                    >
                      <button
                        onClick={() =>
                          setActiveService(isOpen ? null : service.id)
                        }
                        className={`inline-flex items-center gap-1 text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                          isOpen
                            ? "text-teal-700 hover:text-teal-900"
                            : "text-teal-700 group-hover:text-teal-300"
                        }`}
                      >
                        <span>{isOpen ? "Show Less" : "View Details"}</span>
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        )}
                      </button>

                      <button
                        onClick={() => navigate("/contact")}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                          isOpen
                            ? "bg-slate-900 hover:bg-teal-600 text-white"
                            : "bg-slate-900 text-white group-hover:bg-teal-500 group-hover:shadow-lg group-hover:shadow-teal-500/25"
                        }`}
                      >
                        <span>Book Visit</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>

                  {/* Animated Bottom Glide Line */}
                  <div
                    className={`h-0.5 bg-gradient-to-r from-teal-400 to-emerald-400 transition-all duration-500 ${
                      isOpen ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Minimal Bottom CTA */}
      <section className="w-full bg-minimal-mesh py-14 lg:py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl border border-slate-800 overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-left max-w-2xl">
                <span className="inline-block px-3.5 py-1 rounded-full bg-teal-500/15 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-teal-500/25">
                  Expert Second Opinion & Care
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
                  {cta.heading}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {cta.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
                <a
                  href="tel:+918400136465"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold border border-white/20 transition-all"
                >
                  <Phone className="w-4 h-4 text-teal-300" />
                  <span>Call +91 8400136465</span>
                </a>

                <button
                  onClick={() => navigate("/contact")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-semibold shadow-lg hover:shadow-teal-500/25 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TreatmentLayout;
