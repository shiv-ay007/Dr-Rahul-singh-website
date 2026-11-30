import React, { useState } from 'react';
import { ChevronRight, Brain, Stethoscope, Heart, Users, Shield, Award, Phone, Mail, MapPin, Clock, Star, CheckCircle, ArrowRight, Calendar, PlayCircle, Globe, Activity, Zap, Eye, User } from 'lucide-react';
import NeurosurgeryHero from './TreatmentHero';
import Breadcrumb from '../../component/Breadcrumb';
import { useNavigate } from 'react-router-dom';

const SpineSurgeryPage = () => {
    const [activeService, setActiveService] = useState(null);

    const navigate=useNavigate()

    const services = [
        {
            id: 1,
            title: "Spine Tumors",
            subtitle: "Advanced Microsurgical Techniques",
            description: "Comprehensive spine tumor removal using cutting-edge microsurgical techniques, intraoperative imaging, and precision surgery for optimal patient outcomes.",
            icon: <Brain className="w-8 h-8" />,
            details: "Our specialized spine tumor surgery team employs the latest technologies including neuro-navigation systems, intraoperative imaging, fluorescence-guided surgery, and real-time spinal cord monitoring. We handle complex cases including primary spinal tumors, metastatic lesions, and vertebral column tumors with precision and care.",
            benefits: ["Image-guided microsurgery", "Intraoperative spinal monitoring", "Minimally invasive approaches", "Real-time tumor visualization", "Comprehensive post-operative care", "Multidisciplinary team approach"],
            procedures: ["Tumor resection", "Vertebrectomy", "Spinal reconstruction", "Stereotactic biopsy"]
        },
        {
            id: 2,
            title: "Congenital Spinal Disorders",
            subtitle: "Specialized Pediatric Spine Care",
            description: "Expert care for children with congenital spinal malformations, scoliosis, spina bifida, and other developmental spinal conditions.",
            icon: <Users className="w-8 h-8" />,
            details: "Our pediatric spine surgery division provides comprehensive care for infants, children, and adolescents. We specialize in treating complex conditions like severe scoliosis, kyphosis, spina bifida, and other congenital anomalies with family-centered care approach.",
            benefits: ["Child-friendly surgical environment", "Specialized pediatric anesthesia", "Family counseling and support", "Growth-preserving techniques", "Long-term development monitoring", "Minimally invasive options"],
            procedures: ["Scoliosis correction", "Spina bifida repair", "Growth rod insertion", "Vertebral column resection"]
        },
        {
            id: 3,
            title: "Traumatic Spine Injury",
            subtitle: "Emergency Spinal Trauma Care",
            description: "Urgent surgical management of spinal fractures, spinal cord injuries, and trauma-related spinal complications with 24/7 availability.",
            icon: <Shield className="w-8 h-8" />,
            details: "Our 24/7 emergency spine trauma service provides immediate intervention for life-threatening spinal injuries. We use advanced diagnostic imaging, emergency stabilization techniques, and comprehensive rehabilitation protocols.",
            benefits: ["24/7 emergency availability", "Rapid trauma response", "Advanced stabilization procedures", "ICU monitoring capabilities", "Comprehensive rehabilitation", "Multidisciplinary trauma team"],
            procedures: ["Emergency stabilization", "Spinal fusion", "Fracture reduction", "Decompression surgery"]
        },
        {
            id: 4,
            title: "Spinal Deformity Correction",
            subtitle: "Advanced Curvature Correction",
            description: "Comprehensive surgical correction of spinal deformities including scoliosis, kyphosis, and complex spinal curvatures using modern techniques.",
            icon: <Zap className="w-8 h-8" />,
            details: "We specialize in both traditional and minimally invasive approaches for spinal deformity correction. Our techniques include advanced instrumentation, osteotomy procedures, and computer-assisted surgical planning with high success rates.",
            benefits: ["Computer-assisted planning", "Minimally invasive options", "Advanced instrumentation", "Reduced recovery time", "Improved cosmetic outcomes", "Long-term stability"],
            procedures: ["Posterior spinal fusion", "Anterior spinal fusion", "Vertebral column resection", "Pedicle subtraction osteotomy"]
        },
        {
            id: 5,
            title: "Spinal Infection",
            subtitle: "Comprehensive Infection Management",
            description: "Specialized treatment of spinal infections including osteomyelitis, discitis, epidural abscesses, and other serious spinal infections.",
            icon: <Stethoscope className="w-8 h-8" />,
            details: "Our spinal infection program offers both conservative and surgical treatment options. We handle complex infections with advanced diagnostic techniques, targeted antibiotic therapy, and surgical drainage when necessary.",
            benefits: ["Advanced diagnostic imaging", "Targeted antibiotic therapy", "Minimally invasive drainage", "Infection source control", "Comprehensive monitoring", "Multidisciplinary care team"],
            procedures: ["Surgical debridement", "Abscess drainage", "Infected hardware removal", "Reconstruction surgery"]
        },
        {
            id: 6,
            title: "CV Junction Anomaly",
            subtitle: "Craniovertebral Junction Surgery",
            description: "Specialized treatment for craniovertebral junction disorders affecting the connection between skull and upper cervical spine.",
            icon: <Eye className="w-8 h-8" />,
            details: "We provide complete craniovertebral junction care from diagnosis to surgical management. Our approach includes atlantoaxial fixation, occipitocervical fusion, and decompression procedures for various CV junction anomalies.",
            benefits: ["Specialized CV junction expertise", "Advanced imaging techniques", "Precise surgical planning", "Neurological preservation", "Improved quality of life", "Long-term stability"],
            procedures: ["Atlantoaxial fixation", "Occipitocervical fusion", "Transoral decompression", "Posterior decompression"]
        }
    ];

    const stats = [
        { number: "2000+", label: "Successful Spine Surgeries", icon: <Award className="w-6 h-6" /> },
        { number: "15+", label: "Years of Excellence", icon: <Clock className="w-6 h-6" /> },
        { number: "24/7", label: "Emergency Spine Care", icon: <Phone className="w-6 h-6" /> },
        { number: "98.5%", label: "Patient Satisfaction", icon: <Star className="w-6 h-6" /> }
    ];

    const testimonials = [
        {
            name: "Sarah Johnson",
            condition: "Spinal Deformity Correction",
            text: "The spine surgery completely changed my life. The surgical team explained everything clearly and the recovery was smoother than expected.",
            rating: 5
        },
        {
            name: "Michael Chen",
            condition: "Traumatic Spine Injury",
            text: "After my accident, I thought I'd never walk again. The emergency spine surgery and rehabilitation program were exceptional.",
            rating: 5
        },
        {
            name: "Dr. Lisa Williams",
            condition: "Referring Physician",
            text: "I consistently refer my spine patients here. The surgical outcomes and patient care are truly world-class.",
            rating: 5
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50">
            {/* Hero Section */}

            {/* <NeurosurgeryHero data={"Spine Surgery "} /> */}

                        <Breadcrumb
                title="Spine Surgery"
                items={[
                    { label: "Home", link: "/" },
                    { label: "Treatment" },
                    { label: "Spine Surgery" },
                ]}
            />



            {/* Main Content Section */}
            <div className="py-12 bg-gradient-to-br from-blue-50 to-yellow-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center lg:mb-20 mb-8">
                        {/* <div className="inline-flex items-center bg-blue-100 px-6 py-3 rounded-full text-sm font-semibold mb-6" style={{ backgroundColor: '#3b628b20', color: '#13335b' }}>
                            <Activity className="w-4 h-4 mr-2" />
                            Comprehensive Spine Surgical Services
                        </div>
                        <h2 className="text-5xl font-bold text-blue-900 mb-6">
                            Complete <span className="text-[#13335b] bg-gradient-to-r from-yellow-600 to-yellow-500 bg-clip-text ">Spine Healthcare</span> Solutions
                        </h2> */}


                        <div className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold mb-6" style={{ backgroundColor: '#3b628b20', color: '#13335b' }}>
                            <Brain className="w-4 h-4 mr-2" />
                            Comprehensive Spine Surgical Services
                        </div>
                        <h2 className="lg:text-5xl text-2xl md:text-3xl font-bold mb-6" style={{ color: '#13335b' }}>
                            Complete <span style={{ color: '#3b628b' }}>Spin Healthcare</span> Solutions
                        </h2>
                        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify md:text-center">
                            Our comprehensive spine surgical center offers world-class treatment for all spinal conditions. From routine procedures to complex surgeries, we combine advanced technology with compassionate care to deliver exceptional outcomes for every patient.
                        </p>
                    </div>

                    {/* Hero Content Card */}
                    <div className="lg:mb-20 mb-8 px-2 ">
                        <div className="relative  mx-auto">
                            {/* Background Elements */}
                            <div className="absolute inset-0 rounded-3xl transform rotate-1 opacity-20" style={{ background: `linear-gradient(135deg, #3b628b, #13335b)` }}></div>
                            <div className="absolute inset-0 rounded-3xl transform -rotate-1 opacity-30" style={{ background: `linear-gradient(225deg, #13335b, #3b628b)` }}></div>

                            {/* Main Content Container */}
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl px-2" style={{ background: `linear-gradient(135deg, #13335b, #3b628b)`, borderColor: '#3b628b50' }} >
                                {/* Floating Elements */}
                                <div className="absolute top-10 right-10 w-20 h-20 rounded-full opacity-30 blur-xl animate-pulse" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }}></div>
                                <div className="absolute bottom-20 left-10 w-16 h-16 rounded-full opacity-20 blur-lg animate-pulse delay-1000" style={{ background: `linear-gradient(45deg, #13335b, #3b628b)` }}></div>
                                <div className="absolute top-1/2 left-1/4 w-12 h-12 rounded-full opacity-25 blur-md animate-pulse delay-500" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }}></div>

                                <div className="grid lg:grid-cols-2 gap-0 relative z-10">
                                    {/* Image Section */}
                                    <div className="relative overflow-hidden">
                                        <div className="absolute inset-0 z-10" style={{ background: `linear-gradient(135deg, #3b628b66, #13335b44)` }}></div>
                                        <img
                                            src="https://tse2.mm.bing.net/th?id=OIP.9hf2MOluI78jve-bxh4VmwHaE7&pid=Api&P=0&h=180"
                                            alt="Spine Surgical Services"
                                            className="w-full h-full object-cover min-h-[500px] transform hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 z-20" style={{ background: `linear-gradient(90deg, #13335bcc, transparent)` }}></div>

                                        <div className="absolute bottom-8 left-8 z-30 space-y-4">
                                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                                <div className="text-2xl font-bold text-white">15+</div>
                                                <div className="text-sm text-blue-200">Years Experience</div>
                                            </div>
                                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                                <div className="text-2xl font-bold text-white">500+</div>
                                                <div className="text-sm text-blue-200">Successful Surgeries</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="py-12  lg:py-16 lg:px-8 relative">
                                        <div className="absolute top-0 right-0 w-32 h-32 opacity-20 rounded-full" style={{ background: `linear-gradient(135deg, #3b628b, transparent)` }}></div>
                                        <div className="absolute bottom-0 left-0 w-24 h-24 opacity-20 rounded-full" style={{ background: `linear-gradient(45deg, #3b628b, transparent)` }}></div>

                                        <div className="relative z-10">
                                            {/* Badge */}
                                            <div className="inline-flex items-center px-4 py-2 rounded-full border mb-6" style={{ background: `linear-gradient(45deg, #3b628b20, #13335b20)`, borderColor: '#3b628b30' }}>
                                                <div className="w-2 h-2 rounded-full mr-2 animate-pulse" style={{ backgroundColor: '#3b628b' }}></div>
                                                <span className="text-blue-200 text-sm font-medium">Comprehensive Care</span>
                                            </div>

                                            {/* Main Heading */}
                                            <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent leading-tight">
                                                Complete Spine Healthcare Solutions
                                            </h3>

                                            {/* Description */}
                                            <div className="space-y-6 text-blue-100/90 leading-relaxed">
                                                <p className="text-xl text-justify ">
                                                    Our comprehensive spine surgical center offers world-class treatment for all spinal conditions. From routine procedures to complex surgeries, we combine advanced technology with compassionate care to deliver exceptional outcomes for every patient.
                                                </p>
                                                <p className="text-lg text-justify ">
                                                    <span className="font-semibold" style={{ color: '#3b628b' }}>Dr. Rahul Singh</span> specializes in diagnosing and treating a wide range of spinal conditions, providing comprehensive spine care, and offering guidance on spinal health throughout all stages of life.
                                                </p>
                                                <p className="text-lg text-justify ">
                                                    With a compassionate approach and evidence-based treatments, we help patients restore spinal function and address any concerns promptly and effectively.
                                                </p>
                                            </div>

                                            {/* Features */}
                                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {[
                                                    { icon: "🔍", text: "Advanced Diagnostics" },
                                                    { icon: "💝", text: "Compassionate Care" },
                                                    { icon: "🧬", text: "Evidence-Based Treatment" },
                                                    { icon: "🧑‍⚕️", text: "Specialized Expertise" }
                                                ].map((feature, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
                                                    >
                                                        <span className="text-2xl">{feature.icon}</span>
                                                        <span className="text-blue-100 font-medium">{feature.text}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* CTA Button */}
                                            <div className="mt-10">
                                                <button className="group relative px-8 py-4 rounded-xl text-white font-semibold shadow-lg transition-all duration-300 hover:scale-105" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)`, boxShadow: '0 10px 25px rgba(59, 98, 139, 0.25)' }}>
                                                    <span className="relative z-10">Schedule Consultation</span>
                                                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `linear-gradient(45deg, #13335b, #3b628b)` }}></div>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, #3b628b, #13335b, #3b628b)` }}></div>
                            </div>
                        </div>
                    </div>


                    {/* Services Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                        {services.map((service) => (
                            <div
                                key={service.id}
                                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 cursor-pointer group overflow-hidden flex flex-col"
                            >
                                <div className="px-4 py-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg, #3b628b, #13335b)` }}>
                                    <div className="absolute top-0 right-0 w-32 h-16 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                                    <div className="relative z-10">
                                        <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                            {service.icon}
                                        </div>
                                        <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                                        <p className="text-sm font-medium" style={{ color: '#c7d2fe' }}>{service.subtitle}</p>
                                    </div>
                                </div>

                                {/* Main content grows to push footer buttons to bottom */}
                                <div className="flex flex-col flex-grow lg:px-4 py-3 p-4">
                                    <div className="flex-grow">
                                        <p className="text-gray-600 mb-0  leading-relaxed">{service.description}</p>

                                        {activeService === service.id && (
                                            <div className="border-t pt-6 mt-6 animate-fade-in">
                                                <p className="text-gray-700 mb-6 leading-relaxed">{service.details}</p>

                                                <div className="mb-6">
                                                    <h4 className="font-bold mb-4 flex items-center" style={{ color: '#13335b' }}>
                                                        <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                                                        Key Benefits:
                                                    </h4>
                                                    <div className="grid grid-cols-1 gap-2">
                                                        {service.benefits.map((benefit, index) => (
                                                            <div key={index} className="flex items-center gap-3">
                                                                <div className="w-2 h-2 rounded-full" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }}></div>
                                                                <span className="text-sm text-gray-600">{benefit}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {service.procedures && (
                                                    <div className="mb-2">
                                                        <h4 className="font-bold mb-3 flex items-center" style={{ color: '#13335b' }}>
                                                            <Stethoscope className="w-5 h-5 mr-2" style={{ color: '#3b628b' }} />
                                                            Common Procedures:
                                                        </h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {service.procedures.map((procedure, index) => (
                                                                <span key={index} className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#3b628b20', color: '#13335b' }}>
                                                                    {procedure}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Buttons at the very bottom */}
                                    <div className="flex items-center justify-between pt-2 border-t mt-2">
                                        <button
                                            className="font-semibold flex items-center gap-2 group transition-colors"
                                            style={{ color: '#3b628b' }}
                                            onClick={() => setActiveService(activeService === service.id ? null : service.id)}
                                        >
                                            Learn More
                                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                        <button
                                            className="text-white px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg cursor-pointer"
                                            style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }}
                                            onClick={() => navigate("/contact")}
                                        >
                                            Book Consultation
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA Section */}
                    <div className="rounded-3xl py-12 px-4 lg:px-12 text-center text-white shadow-2xl lg:mb-16 mb-6" style={{ background: `linear-gradient(135deg, #13335b, #3b628b)` }}>
                        <div className="max-w-4xl mx-auto">
                            <h3 className="lg:text-4xl text-xl md:text-3xl font-bold mb-6 ">Ready to Take the Next Step in Your Brain Health Journey?</h3>
                            <p className="text-xl mb-8 text-justify md:text-center" style={{ color: '#c7d2fe' }}>Don't wait - early intervention and expert care can make all the difference. Schedule your consultation today.</p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                <button className="text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center cursor-pointer" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }}  onClick={()=>navigate("/contact")}   >
                                    <Calendar className="w-5 h-5 mr-3" />
                                    Schedule Free Consultation
                                </button>
                                {/* <button className="border-2 border-white hover:bg-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center" style={{ color: 'white', ':hover': { color: '#13335b' } }}>
                                    <PlayCircle className="w-5 h-5 mr-3" />
                                    Watch Patient Stories
                                </button> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            {/* <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-blue-800 text-white py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center bg-yellow-500/20 text-yellow-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
                                <Star className="w-4 h-4 mr-2" />
                                Why Choose Our Center
                            </div>
                            <h2 className="text-5xl font-bold mb-8">
                                Why Choose Our <span className="text-yellow-400">Spine Surgery</span> Center?
                            </h2>
                            <div className="space-y-8">
                                <div className="flex items-start gap-6">
                                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-4 rounded-2xl mt-1 shadow-lg">
                                        <Award className="w-6 h-6 text-blue-900" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-3">World-Class Spine Surgeons</h3>
                                        <p className="text-blue-100 leading-relaxed">Board-certified spine surgeons with international training and decades of experience in complex spinal procedures. Our team has performed over 2000 successful surgeries.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-6">
                                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-4 rounded-2xl mt-1 shadow-lg">
                                        <Activity className="w-6 h-6 text-blue-900" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-3">Cutting-Edge Technology</h3>
                                        <p className="text-blue-100 leading-relaxed">State-of-the-art surgical equipment including intraoperative imaging, spinal navigation systems, and advanced microsurgical tools for precise spine procedures.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-6">
                                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-4 rounded-2xl mt-1 shadow-lg">
                                        <Heart className="w-6 h-6 text-blue-900" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-3">Compassionate Care</h3>
                                        <p className="text-blue-100 leading-relaxed">Patient-centered approach with comprehensive support throughout your spine surgery journey. We treat not just the condition, but the whole person.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="relative">
                                <img
                                    src="data:image/jpeg;base64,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"
                                    alt="Spine Surgery Team"
                                    className="rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                                />
                                <div className="absolute -top-8 -right-8 bg-gradient-to-r from-yellow-500 to-yellow-600 text-blue-900 p-8 rounded-3xl shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-500">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold">24/7</div>
                                        <div className="text-sm font-semibold">Emergency</div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-2xl">
                                    <div className="flex items-center gap-3 text-white">
                                        <CheckCircle className="w-6 h-6 text-yellow-400" />
                                        <span className="font-semibold">ISO Certified</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}

        </div>
    )

}

export default SpineSurgeryPage