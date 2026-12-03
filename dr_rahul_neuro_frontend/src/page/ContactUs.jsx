import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Send,
  CheckCircle2,
  Facebook,
  Youtube,
  Linkedin,
  Instagram,
  ExternalLink,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import Breadcrumb from "../component/Breadcrumb";
import contactHeroImg from "../assets/gallery/img6.jpg";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 3500);
  };

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  const faqs = [
    {
      question: "What are Dr. Rahul Singh's office hours?",
      answer:
        "Dr. Singh sees patients Monday through Friday from 9:00 AM to 5:00 PM. We also offer Saturday appointments from 9:00 AM to 12:00 PM.",
    },
    {
      question: "Do you accept insurance?",
      answer:
        "Yes, we accept most major insurance plans. Please contact our office to verify if your specific insurance is accepted before your appointment.",
    },
    {
      question: "How do I schedule an appointment?",
      answer:
        "You can schedule an appointment by calling our helpline directly at +91 8400136465 or by filling out the inquiry form on this page.",
    },
    {
      question: "What should I bring to my first appointment?",
      answer:
        "Please bring your ID, previous MRI/CT scans or medical reports, and a list of current medications. Arriving 15 minutes early is recommended.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "We request 24 hours advance notice for any appointment rescheduling or cancellation so another patient can be accommodated.",
    },
  ];

  const mapsUrl =
    "https://www.google.co.in/maps/place/Dr+Rahul+Singh,+Neurosurgeon+in+Lucknow+(Brain,+Spine+%26+Peripheral+nerve+Surgeon)/@26.9227029,80.9444065,17z/data=!3m1!4b1!4m6!3m5!1s0x399bff512d12f739:0x36467f3f86abd718!8m2!3d26.9226981!4d80.9469814!16s%2Fg%2F11rd2pc7wg?entry=ttu";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Breadcrumb
        title="Contact Us"
        bgImage={contactHeroImg}
        items={[
          { label: "Home", link: "/" },
          { label: "Contact Us" },
        ]}
      />

      {/* Section 1: Clean Spacious Contact Grid */}
      <section className="w-full bg-minimal-mint py-14 lg:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute -bottom-24 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column (5/12): Clean Contact Information & Map */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 flex flex-col justify-between gap-6"
            >
              {/* Clinic Contact Card */}
              <div className="bg-white/95 rounded-3xl shadow-sm border border-teal-100/80 overflow-hidden">
                {/* Compact Dark Header */}
                <div className="bg-slate-900 text-white p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500"></div>
                  <div className="inline-flex items-center gap-1.5 text-teal-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                    <span>24/7 Neuro Helpline Available</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                    Clinic Information
                  </h2>
                </div>

                {/* Clean Info List */}
                <div className="p-6 space-y-5">
                  {/* Address */}
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 p-3 rounded-2xl hover:bg-teal-50/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                        Hospital Address
                      </p>
                      <p className="text-sm font-medium text-slate-800 leading-relaxed group-hover:text-teal-800 transition-colors">
                        Landmark Advance Neurospine Care Super Speciality Hospital, Jankipuram, Lucknow, UP
                      </p>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+918400136465"
                    className="group flex items-start gap-3.5 p-3 rounded-2xl hover:bg-teal-50/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                        Phone & Emergency
                      </p>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                        +91 8400136465
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Direct OPD & Emergency Line
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:info@drrahulneurosurgeon.com"
                    className="group flex items-start gap-3.5 p-3 rounded-2xl hover:bg-teal-50/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                        Email
                      </p>
                      <p className="text-sm font-medium text-slate-800 break-all group-hover:text-teal-700 transition-colors">
                        info@drrahulneurosurgeon.com
                      </p>
                    </div>
                  </a>

                  {/* Office Hours (Clean Non-Wrapping Single-Line Rows) */}
                  <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50/80 border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        OPD & Clinic Hours
                      </p>
                      <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-slate-500 whitespace-nowrap">Mon – Fri</span>
                          <span className="font-semibold text-slate-900 whitespace-nowrap">
                            9:00 AM – 5:00 PM
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-slate-500 whitespace-nowrap">Saturday</span>
                          <span className="font-semibold text-slate-900 whitespace-nowrap">
                            9:00 AM – 12:00 PM
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-slate-500 whitespace-nowrap">Sunday</span>
                          <span className="font-semibold text-rose-600 whitespace-nowrap">
                            Closed (Emergency Only)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Follow Us
                    </span>
                    <div className="flex items-center gap-2">
                      {[
                        { icon: <Facebook className="w-4 h-4" />, href: "https://facebook.com", label: "Facebook" },
                        { icon: <Youtube className="w-4 h-4" />, href: "https://youtube.com", label: "YouTube" },
                        { icon: <Linkedin className="w-4 h-4" />, href: "https://linkedin.com", label: "LinkedIn" },
                        { icon: <Instagram className="w-4 h-4" />, href: "https://instagram.com", label: "Instagram" },
                      ].map((social, idx) => (
                        <a
                          key={idx}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-teal-400 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Map Card */}
              <div className="bg-white/95 rounded-3xl shadow-sm p-5 border border-teal-100/80 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    Clinic Location Map
                  </h3>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex-1 min-h-[220px] rounded-2xl overflow-hidden border border-slate-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.3945773634146!2d80.94440647489535!3d26.922702859662163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bff512d12f739%3A0x36467f3f86abd718!2sDr%20Rahul%20Singh%2C%20Neurosurgeon%20in%20Lucknow%20(Brain%2C%20Spine%20%26%20Peripheral%20nerve%20Surgeon)!5e0!3m2!1sen!2sin!4v1748341716466!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Dr. Rahul Singh Location Map"
                  ></iframe>
                </div>
              </div>
            </motion.div>

            {/* Right Column (7/12): Clean Appointment & Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 flex flex-col justify-between gap-6"
            >
              <div className="bg-white/95 rounded-3xl shadow-sm p-6 sm:p-8 lg:p-10 border border-teal-100/80 flex-1 flex flex-col justify-center">
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200/60 text-xs font-semibold uppercase tracking-wider mb-3">
                    <MessageSquare className="w-3.5 h-3.5 text-teal-600" />
                    <span>Schedule & Enquiries</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    Have a question about brain or spine symptoms, MRI evaluation, or booking an OPD visit? Reach out below.
                  </p>
                </div>

                {submitted ? (
                  <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-6 sm:p-8 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg mb-1">
                        Thank you for reaching out!
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        We have received your message and our clinic coordinator will contact you shortly. For urgent help, call +91 8400136465.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/25 focus:border-teal-500 outline-none transition-all text-slate-800 text-sm"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/25 focus:border-teal-500 outline-none transition-all text-slate-800 text-sm"
                          placeholder="Enter your email address"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/25 focus:border-teal-500 outline-none transition-all text-slate-800 text-sm"
                          placeholder="+91 XXXXX XXXXX"
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Consultation Type
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/25 focus:border-teal-500 outline-none transition-all text-slate-800 text-sm"
                        >
                          <option value="">Select a subject</option>
                          <option value="appointment">Schedule an Appointment</option>
                          <option value="consultation">Medical Consultation</option>
                          <option value="reports">MRI / Medical Report Review</option>
                          <option value="insurance">Insurance Inquiry</option>
                          <option value="feedback">Feedback</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Message or Concern *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        className="w-full px-4 py-3.5 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500/25 focus:border-teal-500 outline-none transition-all text-slate-800 text-sm resize-none"
                        placeholder="Please describe your symptoms, reports, or appointment preference..."
                        required
                      ></textarea>
                    </div>

                    <div className="flex items-start gap-3 pt-1">
                      <input
                        type="checkbox"
                        id="consent"
                        className="h-4 w-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500 mt-1 cursor-pointer"
                        required
                      />
                      <label
                        htmlFor="consent"
                        className="text-xs sm:text-sm text-slate-600 leading-relaxed cursor-pointer"
                      >
                        I consent to sharing my inquiry details so Dr. Rahul Singh's clinic team can contact me regarding my consultation.
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-slate-900 hover:bg-teal-600 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-teal-400" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Direct Quick Action Desk Card (Balances Left & Right Column Heights) */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500"></div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-teal-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
                      <span>Priority Assistance & MRI Review</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      Need Urgent Neuro Consultation?
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm">
                      Share your MRI/CT reports directly on WhatsApp or call our 24/7 neuro helpline.
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                    <a
                      href="tel:+918400136465"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 text-teal-400" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={`https://wa.me/918400136465?text=${encodeURIComponent("Hello Dr. Rahul Singh's Clinic, I would like to book a consultation / share MRI reports.")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Clinic</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Centered Minimal FAQs (Soft Mint Concentric Rings) */}
      <section className="w-full bg-minimal-rings py-14 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-teal-100/70">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 text-teal-700 text-xs font-bold uppercase tracking-[0.18em] mb-2">
              <span className="w-6 h-[1.5px] bg-teal-600/60"></span>
              <span>Common Queries</span>
              <span className="w-6 h-[1.5px] bg-teal-600/60"></span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeQuestion === index;
              return (
                <div
                  key={index}
                  className={`bg-white/95 rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-teal-400 shadow-md"
                      : "border-teal-100/80 hover:border-teal-300 shadow-xs"
                  }`}
                >
                  <button
                    className="flex justify-between items-center w-full px-6 py-4 text-left cursor-pointer"
                    onClick={() => toggleQuestion(index)}
                  >
                    <span className="font-semibold text-slate-900 text-sm sm:text-base pr-4">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-teal-600 text-white rotate-180"
                          : "bg-teal-50 text-teal-700"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-6 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                      <p className="pt-2">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
