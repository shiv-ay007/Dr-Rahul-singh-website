import React, { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
  Send,
  CheckCircle,
} from "lucide-react";
import Breadcrumb from "../component/Breadcrumb";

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
    // Form submission logic would go here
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
    }, 3000);
  };

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  const faqs = [
    {
      question: "What are Dr. Rahul Singh's office hours?",
      answer:
        "Dr. Singh sees patients Monday through Friday from 9:00 AM to 5:00 PM. We also offer limited Saturday appointments from 9:00 AM to 12:00 PM.",
    },
    {
      question: "Do you accept insurance?",
      answer:
        "Yes, we accept most major insurance plans. Please contact our office to verify if your specific insurance is accepted before your appointment.",
    },
    {
      question: "How do I schedule an appointment?",
      answer:
        "You can schedule an appointment by calling our office, using our online scheduling system, or filling out the contact form on this page.",
    },
    {
      question: "What should I bring to my first appointment?",
      answer:
        "Please bring your ID, insurance card, a list of current medications, and any relevant medical records or test results. Arriving 15 minutes early to complete necessary paperwork is also recommended.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "We request 24 hours notice for any appointment cancellations. Late cancellations or no-shows may incur a fee as outlined in our office policy.",
    },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      <Breadcrumb
        title="Contact Us"
        items={[
          { label: "Home", link: "/" },
          { label: "Contact Us" },
        ]}
      />

      <div className="container mx-auto px-2 lg:py-16 py-4 ">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl shadow-xl lg:p-8 p-2 border border-gray-100">
              <h2 className="lg:text-3xl text-xl md:text-2xl font-bold text-[#13335b] mb-8">
                Contact Information
              </h2>

              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="bg-gradient-to-br from-[#3b628b] to-[#13335b] lg:p-4 p-2 rounded-2xl mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <a
                      href="https://www.google.co.in/maps/place/Dr+Rahul+Singh,+Neurosurgeon+in+Lucknow+(Brain,+Spine+%26+Peripheral+nerve+Surgeon)/@26.9227029,80.9444065,17z/data=!3m1!4b1!4m6!3m5!1s0x399bff512d12f739:0x36467f3f86abd718!8m2!3d26.9226981!4d80.9469814!16s%2Fg%2F11rd2pc7wg?entry=ttu&g_ep=EgoyMDI1MDUyMS4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer">

                      <MapPin className="text-white h-6 w-6" />
                    </a>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#13335b] text-lg mb-2">
                      Office Address
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      <a
                        href="https://www.google.co.in/maps/place/Dr+Rahul+Singh,+Neurosurgeon+in+Lucknow+(Brain,+Spine+%26+Peripheral+nerve+Surgeon)/@26.9227029,80.9444065,17z/data=!3m1!4b1!4m6!3m5!1s0x399bff512d12f739:0x36467f3f86abd718!8m2!3d26.9226981!4d80.9469814!16s%2Fg%2F11rd2pc7wg?entry=ttu&g_ep=EgoyMDI1MDUyMS4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" hover:underline"
                      >
                        Landmark Advance Neurospine Care Super Speciality Hospital
                      </a>
                    </p>

                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-gradient-to-br from-[#3b628b] to-[#13335b] lg:p-4 p-2 rounded-2xl mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <a href="tel:+918400136465" >


                      <Phone className="text-white h-6 w-6" />
                    </a>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#13335b] text-lg mb-2">Phone</h3>
                    <p className="text-gray-700 font-semibold">
                      <a href="tel:+918400136465" className="hover:underline">
                        +91 8400136465
                      </a>
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Emergency:{" "}
                      <a href="tel:+918400136465" className="hover:underline text-gray-600">
                        +91 8400136465
                      </a>
                    </p>
                  </div>

                </div>

                <div className="flex items-start group">
                  <div className="bg-gradient-to-br from-[#3b628b] to-[#13335b] lg:p-4 p-2 rounded-2xl mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <a href="mailto:info@drrahulneurosurgeon.com">


                      <Mail className="text-white h-6 w-6" />
                    </a>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#13335b] text-lg mb-2">Email</h3>
                    <a href="mailto:info@drrahulneurosurgeon.com" className="hover:underline">
                      info@drrahulneurosurgeon.com
                    </a>

                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-gradient-to-br from-[#3b628b] to-[#13335b] lg:p-4 p-2 rounded-2xl mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <Clock className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#13335b] text-lg mb-2">
                      Office Hours
                    </h3>
                    <div className="text-gray-600 space-y-1">
                      <p className="flex justify-between">
                        <span>Monday - Friday:</span>
                        <span className="font-medium">9:00 AM - 5:00 PM</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Saturday:</span>
                        <span className="font-medium">9:00 AM - 12:00 PM</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Sunday:</span>
                        <span className="font-medium text-red-500">Closed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8 pt-8 border-t border-gray-100">
                <h3 className="font-bold text-[#13335b] text-lg mb-4">
                  Connect With Us
                </h3>
                <div className="flex space-x-3">
                  <a
                    href="#"
                    className="bg-gradient-to-br from-[#3b628b] to-[#13335b] hover:from-[#13335b] hover:to-[#3b628b] text-white p-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-gradient-to-br from-[#3b628b] to-[#13335b] hover:from-[#13335b] hover:to-[#3b628b] text-white p-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-gradient-to-br from-[#3b628b] to-[#13335b] hover:from-[#13335b] hover:to-[#3b628b] text-white p-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-gradient-to-br from-[#3b628b] to-[#13335b] hover:from-[#13335b] hover:to-[#3b628b] text-white p-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h3 className="font-bold text-[#13335b] text-lg mb-4">Our Location</h3>
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-74 rounded-xl overflow-hidden border border-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.3945773634146!2d80.94440647489535!3d26.922702859662163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bff512d12f739%3A0x36467f3f86abd718!2sDr%20Rahul%20Singh%2C%20Neurosurgeon%20in%20Lucknow%20(Brain%2C%20Spine%20%26%20Peripheral%20nerve%20Surgeon)!5e0!3m2!1sen!2sin!4v1748341716466!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                ></iframe>
              </div>
            </div>




          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-xl lg:p-8 p-4 border border-gray-100">
              <h2 className="g:text-3xl text-xl md:text-2xl font-bold text-[#13335b] mb-8">
                Send Us a Message
              </h2>

              {submitted ? (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8 flex items-center">
                  <div className="bg-green-500 p-3 rounded-full mr-6">
                    <CheckCircle className="text-white h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-green-800 text-xl mb-2">
                      Thank you for your message!
                    </h3>
                    <p className="text-green-700 text-lg">
                      We've received your inquiry and will get back to you within 24 hours.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[#13335b] font-semibold mb-3 text-sm uppercase tracking-wide"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3b628b] focus:border-[#3b628b] outline-none transition-all duration-300 text-gray-700 font-medium"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[#13335b] font-semibold mb-3 text-sm uppercase tracking-wide"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3b628b] focus:border-[#3b628b] outline-none transition-all duration-300 text-gray-700 font-medium"
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[#13335b] font-semibold mb-3 text-sm uppercase tracking-wide"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3b628b] focus:border-[#3b628b] outline-none transition-all duration-300 text-gray-700 font-medium"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-[#13335b] font-semibold mb-3 text-sm uppercase tracking-wide"
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3b628b] focus:border-[#3b628b] outline-none transition-all duration-300 text-gray-700 font-medium"
                      >
                        <option value="">Select a subject</option>
                        <option value="appointment">Schedule an Appointment</option>
                        <option value="consultation">Medical Consultation</option>
                        <option value="reports">Medical Reports</option>
                        <option value="insurance">Insurance Inquiry</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[#13335b] font-semibold mb-3 text-sm uppercase tracking-wide"
                    >
                      Message or Concern *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3b628b] focus:border-[#3b628b] outline-none transition-all duration-300 text-gray-700 font-medium resize-none"
                      placeholder="Please describe your concern or question in detail..."
                      required
                    ></textarea>
                  </div>

                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="consent"
                      className="h-5 w-5 text-[#3b628b] rounded border-2 border-gray-300 focus:ring-[#3b628b] mt-1"
                      required
                    />
                    <label
                      htmlFor="consent"
                      className="ml-3 text-gray-600 leading-relaxed"
                    >
                      I consent to having this website store my submitted information so they can respond to my inquiry. Your privacy is important to us.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#3b628b] to-[#13335b] hover:from-[#13335b] hover:to-[#3b628b] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Send className="mr-3 h-5 w-5" />
                    Send Message
                  </button>
                </div>
              )}
            </div>

            {/* FAQ Section */}
            <div>
              <h2 className=";g:text-3xl text-xl md:text-2xl font-bold text-[#13335b] lg:mb-8 mb-4">
                Frequently Asked Questions
              </h2>

              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-100 last:border-b-0 transition-all duration-300"
                  >
                    <button
                      className="flex justify-between items-center w-full px-8 py-6 text-left hover:bg-gray-50 transition-all duration-300"
                      onClick={() => toggleQuestion(index)}
                    >
                      <span className="font-semibold text-[#13335b] text-lg pr-4">
                        {faq.question}
                      </span>
                      <div className={`transform transition-transform duration-300 ${activeQuestion === index ? 'rotate-180' : ''}`}>
                        {activeQuestion === index ? (
                          <ChevronUp className="h-6 w-6 text-[#3b628b]" />
                        ) : (
                          <ChevronDown className="h-6 w-6 text-[#3b628b]" />
                        )}
                      </div>
                    </button>

                    <div className={`overflow-hidden transition-all duration-300 ${activeQuestion === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                      <div className="px-8 pb-6 text-gray-600 leading-relaxed text-lg">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Call to Action */}
      {/* <div className="bg-gradient-to-r from-[#13335b] to-[#3b628b] text-white py-16 mt-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -translate-y-48 translate-x-48"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">
              Need Urgent Medical Assistance?
            </h2>
            <p className="text-xl mb-8 text-blue-100 leading-relaxed">
              Our team is available 24/7 for emergency consultations. Don't hesitate to call our emergency line for immediate medical attention.
            </p>
            <a
              href="tel:+919876543211"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#13335b] font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Phone className="mr-3 h-6 w-6" />
              Call Emergency Hotline
            </a>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default ContactPage;