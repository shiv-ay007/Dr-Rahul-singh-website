import React, { useState } from 'react';
import { ChevronRight, Brain, Stethoscope, Heart, Users, Shield, Award, Phone, Mail, MapPin, Clock, Star, CheckCircle, ArrowRight, Calendar, PlayCircle, Globe, Activity } from 'lucide-react';
import Breadcrumb from '../../component/Breadcrumb';
import NeurosurgeryHero from './TreatmentHero';
import { useNavigate } from 'react-router-dom';

const BrainSurgeryPage = () => {
    const [activeService, setActiveService] = useState(null);


    const navigate = useNavigate()

    const services = [
        {
            id: 1,
            title: "Brain Tumor Surgery",
            subtitle: "Advanced Microsurgical Techniques",
            description: "Precise removal of brain tumors using microsurgery, brain mapping, and real-time imaging for safer and effective outcomes.",
            icon: <Brain className="w-8 h-8" />,
            details: "Our specialized neurosurgery team employs the latest technologies including neuro-navigation systems, intraoperative MRI, fluorescence-guided surgery, and real-time brain mapping. We handle complex cases including gliomas, meningiomas, pituitary tumors, and metastatic brain lesions with precision and care.",
            benefits: ["Image-guided microsurgery", "Awake craniotomy techniques", "Intraoperative brain mapping", "Minimally invasive approaches", "Real-time tumor visualization", "Comprehensive post-operative care"],
            procedures: ["Craniotomy", "Stereotactic biopsy", "Endoscopic surgery", "Gamma knife radiosurgery"]
        },
        {
            id: 2,
            title: "Pediatric Brain Disorders",
            subtitle: "Specialized Child Neurosurgery",
            description: "Comprehensive care for children with brain disorders including tumors, hydrocephalus, and congenital malformations.",
            icon: <Users className="w-8 h-8" />,
            details: "Our pediatric neurosurgery division provides comprehensive care for infants, children, and adolescents. We specialize in treating complex conditions like craniosynostosis, spina bifida, Chiari malformation, and pediatric brain tumors with family-centered care approach.",
            benefits: ["Child-friendly surgical environment", "Specialized pediatric anesthesia", "Family counseling and support", "Multidisciplinary team approach", "Long-term development monitoring", "Minimally invasive techniques"],
            procedures: ["Cranial vault reconstruction", "Shunt placement", "Epilepsy surgery", "Tumor resection"]
        },
        {
            id: 3,
            title: "Infective Brain Disorders",
            subtitle: "Emergency Neurological Infections",
            description: "Urgent management of brain infections such as abscesses, meningitis complications, and subdural empyema for better outcomes.",
            icon: <Shield className="w-8 h-8" />,
            details: "Our 24/7 emergency neurosurgical service provides immediate intervention for life-threatening brain infections. We use advanced diagnostic imaging, stereotactic drainage techniques, and comprehensive antibiotic therapy protocols.",
            benefits: ["24/7 emergency availability", "Rapid diagnostic protocols", "Stereotactic drainage procedures", "ICU monitoring capabilities", "Multidisciplinary infection control", "Advanced antibiotic therapy"],
            procedures: ["Stereotactic aspiration", "Craniotomy and drainage", "Infected shunt removal", "Decompressive surgery"]
        },
        {
            id: 4,
            title: "CSF Rhinorrhea Repair",
            subtitle: "Cerebrospinal Fluid Leak Management",
            description: "Surgical repair of CSF leaks using endoscopic and microsurgical methods to prevent infections and preserve nasal function.",
            icon: <Stethoscope className="w-8 h-8" />,
            details: "We specialize in both endoscopic and open surgical approaches for CSF leak repair. Our techniques include tissue grafting, synthetic patch repairs, and advanced sealant applications with high success rates.",
            benefits: ["Endoscopic minimally invasive approach", "High closure success rates", "Rapid recovery protocols", "Reduced infection risk", "Preserve nasal function", "Long-term durability"],
            procedures: ["Endoscopic repair", "Craniotomy with patch graft", "Tissue flap reconstruction", "Synthetic graft placement"]
        },
        {
            id: 5,
            title: "Cerebrovascular Disorders",
            subtitle: "Aneurysms & Vascular Malformations",
            description: "Treatment of brain aneurysms, AVMs, and stroke-related issues using microsurgery and advanced endovascular techniques.",
            icon: <Heart className="w-8 h-8" />,
            details: "Our cerebrovascular program offers both microsurgical and endovascular treatment options. We handle complex aneurysms, AVMs, cavernous malformations, and moyamoya disease with state-of-the-art techniques.",
            benefits: ["Dual microsurgical-endovascular expertise", "Advanced imaging capabilities", "Emergency stroke intervention", "Personalized treatment planning", "Minimally invasive options", "Comprehensive rehabilitation"],
            procedures: ["Aneurysm clipping", "AVM resection", "Endovascular coiling", "Flow diverter placement"]
        },
        {
            id: 6,
            title: "Hydrocephalus Treatment",
            subtitle: "Advanced CSF Management",
            description: "Advanced care for hydrocephalus using programmable shunts, endoscopic procedures, and continuous monitoring systems.",
            icon: <Activity className="w-8 h-8" />,
            details: "We provide complete hydrocephalus care from diagnosis to long-term management. Our approach includes programmable shunts, endoscopic third ventriculostomy, and advanced monitoring systems.",
            benefits: ["Programmable shunt technology", "Endoscopic treatment options", "MRI-compatible systems", "Long-term monitoring", "Minimally invasive approaches", "Comprehensive follow-up care"],
            procedures: ["VP shunt placement", "Endoscopic third ventriculostomy", "Shunt revision surgery", "Lumboperitoneal shunt"]
        },
        {
            id: 7,
            title: "Geriatric Brain Disorders",
            subtitle: "Elderly Neurological Care",
            description: "Tailored neurosurgical care for elderly patients with tumors, subdural hematomas, and age-related neurological issues.",
            icon: <Clock className="w-8 h-8" />,
            details: "Our geriatric neurosurgery program addresses the unique needs of elderly patients, focusing on minimally invasive techniques and comprehensive perioperative care to optimize outcomes.",
            benefits: ["Age-appropriate surgical planning", "Minimally invasive techniques", "Comprehensive medical optimization", "Specialized anesthesia protocols", "Enhanced recovery programs", "Family-centered care"],
            procedures: ["Subdural hematoma drainage", "Tumor resection", "Normal pressure hydrocephalus treatment", "Decompression surgery"]
        },
        {
            id: 8,
            title: "Chronic Subdural Hematoma",
            subtitle: "Minimally Invasive Treatment",
            description: "Minimally invasive techniques for draining chronic subdural hematomas, offering faster recovery and fewer complications.",
            icon: <Brain className="w-8 h-8" />,
            details: "We offer various treatment approaches for chronic subdural hematomas, from simple burr hole drainage to complex craniotomy procedures, tailored to each patient's specific condition.",
            benefits: ["Minimally invasive burr hole technique", "Endoscopic visualization", "Reduced operative time", "Lower complication rates", "Faster recovery", "Outpatient procedures available"],
            procedures: ["Burr hole drainage", "Twist drill drainage", "Craniotomy evacuation", "Endoscopic hematoma removal"]
        },
        {
            id: 9,
            title: "Traumatic Brain Injury",
            subtitle: "Emergency Neurosurgical Care",
            description: "Emergency surgery and care for traumatic brain injuries with decompression, monitoring, and rehabilitation planning.",
            icon: <Shield className="w-8 h-8" />,
            details: "Our trauma neurosurgery team provides immediate life-saving interventions for severe brain injuries, followed by comprehensive rehabilitation and reconstructive procedures.",
            benefits: ["24/7 trauma response", "Advanced ICP monitoring", "Decompressive craniectomy", "Skull reconstruction", "Comprehensive rehabilitation", "Long-term follow-up"],
            procedures: ["Decompressive craniectomy", "ICP monitor placement", "Cranioplasty", "Evacuation of hematomas"]
        },
    ];


    const stats = [
        { number: "1500+", label: "Successful Brain Surgeries", icon: <Award className="w-6 h-6" /> },
        { number: "20+", label: "Years of Excellence", icon: <Clock className="w-6 h-6" /> },
        { number: "24/7", label: "Emergency Neurosurgery", icon: <Phone className="w-6 h-6" /> },
        { number: "99.2%", label: "Patient Satisfaction", icon: <Star className="w-6 h-6" /> }
    ];

    const testimonials = [
        {
            name: "Sarah Johnson",
            condition: "Brain Tumor Surgery",
            text: "The care I received was exceptional. The surgical team explained everything clearly and the recovery was faster than expected.",
            rating: 5
        },
        {
            name: "Michael Chen",
            condition: "Hydrocephalus Treatment",
            text: "My child's treatment was handled with such care and expertise. The pediatric team made the whole experience comfortable for our family.",
            rating: 5
        },
        {
            name: "Dr. Lisa Williams",
            condition: "Referring Physician",
            text: "I consistently refer my patients here. The surgical outcomes and patient care are truly world-class.",
            rating: 5
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">

            <Breadcrumb
                title="Brain Tumor"
                items={[
                    { label: "Home", link: "/" },
                    { label: "Treatment" },
                    { label: "Brain Tumor" },
                ]}
            />

            {/* <NeurosurgeryHero data={"Brain Tumor"} /> */}

            {/* Main Content Section */}
            <div className="py-12 bg-gray-100 relative">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center lg:mb-20 mb-10">
                        <div className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold mb-6" style={{ backgroundColor: '#3b628b20', color: '#13335b' }}>
                            <Brain className="w-4 h-4 mr-2" />
                            Comprehensive Neurosurgical Services
                        </div>
                        <h2 className="lg:text-5xl text-2xl sm:text-3xl  font-bold mb-6" style={{ color: '#13335b' }}>
                            Complete <span style={{ color: '#3b628b' }}>Brain Healthcare</span> Solutions
                        </h2>
                        <p className="text-xl text-gray-600 max-w-4xl mx-auto  text-justify ">
                            Our comprehensive neurosurgical center offers world-class treatment for all brain-related conditions. From routine procedures to complex surgeries, we combine advanced technology with compassionate care to deliver exceptional outcomes for every patient.
                        </p>
                    </div>

                    {/* Hero Content Card */}
                    <div className="mb-20 ">
                        <div className="relative  mx-auto">
                            {/* Background Elements */}
                            <div className="absolute inset-0 rounded-3xl transform rotate-1 opacity-20" style={{ background: `linear-gradient(135deg, #3b628b, #13335b)` }}></div>
                            <div className="absolute inset-0 rounded-3xl transform -rotate-1 opacity-30" style={{ background: `linear-gradient(225deg, #13335b, #3b628b)` }}></div>

                            {/* Main Content Container */}
                            <div className="relative rounded-3xl overflow-hidden px-4 shadow-2xl" style={{ background: `linear-gradient(135deg, #13335b, #3b628b)`, borderColor: '#3b628b50' }} >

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
                                            alt="Advanced Medical Technology"
                                            className="w-full h-full object-cover min-h-[500px] transform hover:scale-105 transition-transform duration-700"
                                        />

                                        {/* Overlay Pattern */}
                                        <div className="absolute inset-0 z-20" style={{ background: `linear-gradient(90deg, #13335bcc, transparent)` }}></div>

                                        {/* Stats Cards */}
                                        <div className="absolute bottom-8 left-8 z-30 space-y-4">
                                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                                <div className="text-2xl font-bold text-white">15+</div>
                                                <div className="text-sm opacity-80" style={{ color: '#e0e7ff' }}>Years Experience</div>
                                            </div>
                                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                                <div className="text-2xl font-bold text-white">500+</div>
                                                <div className="text-sm opacity-80" style={{ color: '#e0e7ff' }}>Successful Procedures</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="py-12  lg:py-16 lg:px-8 relative">
                                        {/* Decorative Elements */}
                                        <div className="absolute top-0 right-0 w-32 h-32 rounded-full" style={{ background: `linear-gradient(225deg, #3b628b33, transparent)` }}></div>
                                        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full" style={{ background: `linear-gradient(45deg, #13335b33, transparent)` }}></div>

                                        <div className="relative z-10">
                                            {/* Badge */}
                                            <div className="inline-flex items-center px-4 py-2 rounded-full mb-6" style={{ background: `linear-gradient(45deg, #3b628b33, #13335b33)`, borderColor: '#3b628b50' }}>
                                                <div className="w-2 h-2 rounded-full mr-2 animate-pulse" style={{ backgroundColor: '#3b628b' }}></div>
                                                <span className="text-sm font-medium" style={{ color: '#e0e7ff' }}>Specialized Care</span>
                                            </div>

                                            {/* Main Heading */}
                                            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight" style={{ background: `linear-gradient(45deg, #ffffff, #e0e7ff, #c7d2fe)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                                Complete Women's Brain Healthcare
                                            </h3>

                                            {/* Description */}
                                            <div className="space-y-6 leading-relaxed lg:text-justify text-justify" style={{ color: '#c7d2fe' }}>
                                                <p className="text-xl">
                                                    Our specialized neurosurgical services cover all aspects of brain health, from routine check-ups to complex surgical interventions. We believe that every patient deserves personalized care that addresses their unique neurological needs.
                                                </p>

                                                <p className="text-lg">
                                                    <span className="font-semibold" style={{ color: '#3b628b' }}>Dr. Rahul Singh</span> specializes in diagnosing and treating a wide range of brain conditions, providing preventive care, and offering guidance on neurological health throughout all stages of life.
                                                </p>

                                                <p className="text-lg">
                                                    With a compassionate approach and evidence-based treatments, we help patients maintain optimal brain health and address any concerns promptly and effectively.
                                                </p>
                                            </div>

                                            {/* Features */}
                                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {[
                                                    { icon: "🧠", text: "Advanced Diagnostics" },
                                                    { icon: "💝", text: "Compassionate Care" },
                                                    { icon: "🔬", text: "Evidence-Based Treatment" },
                                                    { icon: "👩‍⚕️", text: "Specialized Expertise" }
                                                ].map((feature, index) => (
                                                    <div key={index} className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                                                        <span className="text-2xl">{feature.icon}</span>
                                                        <span className="font-medium" style={{ color: '#c7d2fe' }}>{feature.text}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* CTA Button */}
                                            <div className="mt-10">
                                                <button className="group relative px-8 py-4 rounded-xl text-white font-semibold shadow-lg transition-all duration-300 hover:scale-105" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }}>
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
                                <button className="text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center cursor-pointer" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }} onClick={() => navigate("/contact")}   >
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

        </div>
    )
}

export default BrainSurgeryPage