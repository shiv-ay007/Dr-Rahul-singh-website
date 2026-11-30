import React, { useState } from 'react';
import { ChevronRight, Brain, Stethoscope, Heart, Users, Shield, Award, Phone, Mail, MapPin, Clock, Star, CheckCircle, ArrowRight, Calendar, PlayCircle, Globe, Activity, Zap, Eye, Headphones } from 'lucide-react';
import NeurosurgeryHero from './TreatmentHero';
import Breadcrumb from '../../component/Breadcrumb';
import { useNavigate } from 'react-router-dom';

const NeurosurgeryPage = () => {
    const [activeService, setActiveService] = useState(null);

    const navigate=useNavigate()

    const services = [
        {
            id: 1,
            title: "Spine Surgery",
            subtitle: "Advanced Spinal Interventions",
            description: "Comprehensive spinal surgery using minimally invasive techniques, robotic assistance, and advanced imaging for optimal patient outcomes.",
            icon: <Activity className="w-8 h-8" />,
            details: "Our spinal surgery division utilizes cutting-edge technology including robotic navigation, endoscopic procedures, and AI-guided surgical planning. We specialize in treating herniated discs, spinal stenosis, scoliosis, and complex spinal deformities with precision and minimal tissue damage.",
            benefits: ["Robotic-assisted precision", "Minimally invasive approaches", "Real-time spinal navigation", "Faster recovery times", "Reduced surgical trauma", "Advanced pain management"],
            procedures: ["Microdiscectomy", "Spinal fusion", "Laminectomy", "Artificial disc replacement"]
        },
        {
            id: 2,
            title: "Neuro-Oncology",
            subtitle: "Brain & Spinal Tumor Treatment",
            description: "Specialized treatment of brain and spinal tumors using advanced surgical techniques, targeted therapy, and multidisciplinary care approaches.",
            icon: <Brain className="w-8 h-8" />,
            details: "Our neuro-oncology program combines surgical expertise with cutting-edge treatment modalities including immunotherapy, precision medicine, and advanced radiation techniques. We treat primary brain tumors, metastatic lesions, and rare neurological cancers.",
            benefits: ["Precision tumor mapping", "Immunotherapy protocols", "Genetic testing integration", "Multidisciplinary team care", "Clinical trial access", "Comprehensive support services"],
            procedures: ["Stereotactic radiosurgery", "Tumor resection", "Biopsy procedures", "Chemotherapy delivery"]
        },
        {
            id: 3,
            title: "Epilepsy Surgery",
            subtitle: "Advanced Seizure Treatment",
            description: "Comprehensive epilepsy evaluation and surgical treatment including laser therapy, responsive neurostimulation, and precision resection procedures.",
            icon: <Zap className="w-8 h-8" />,
            details: "Our epilepsy center offers comprehensive evaluation using advanced EEG monitoring, brain mapping, and surgical interventions for medication-resistant epilepsy. We utilize laser ablation, responsive neurostimulation, and precision surgical techniques.",
            benefits: ["Advanced EEG monitoring", "Laser ablation therapy", "Responsive neurostimulation", "Seizure-free outcomes", "Cognitive preservation", "Quality of life improvement"],
            procedures: ["Temporal lobe resection", "Laser interstitial thermal therapy", "RNS implantation", "Vagus nerve stimulation"]
        },
        {
            id: 4,
            title: "Vascular Neurosurgery",
            subtitle: "Cerebrovascular Disease Management",
            description: "Expert treatment of stroke, aneurysms, arteriovenous malformations, and other vascular brain conditions using advanced techniques.",
            icon: <Heart className="w-8 h-8" />,
            details: "Our cerebrovascular program provides comprehensive care for complex vascular conditions including emergency stroke intervention, aneurysm repair, and AVM treatment using both surgical and endovascular approaches.",
            benefits: ["24/7 stroke response", "Endovascular expertise", "Microsurgical precision", "Advanced imaging guidance", "Minimally invasive options", "Rapid intervention protocols"],
            procedures: ["Aneurysm coiling", "Stent placement", "Thrombectomy", "Bypass surgery"]
        },
        {
            id: 5,
            title: "Pediatric Neurosurgery",
            subtitle: "Specialized Child Brain Care",
            description: "Dedicated pediatric neurosurgical care for children with congenital conditions, tumors, trauma, and developmental disorders.",
            icon: <Users className="w-8 h-8" />,
            details: "Our pediatric neurosurgery team specializes in treating infants, children, and adolescents with neurological conditions. We provide family-centered care with age-appropriate techniques and comprehensive developmental support.",
            benefits: ["Child-specialized techniques", "Family-centered approach", "Developmental monitoring", "Minimally invasive procedures", "Comprehensive rehabilitation", "Long-term follow-up care"],
            procedures: ["Craniosynostosis repair", "Tumor resection", "Shunt procedures", "Spina bifida closure"]
        },
        {
            id: 6,
            title: "Movement Disorders",
            subtitle: "Deep Brain Stimulation & More",
            description: "Advanced treatment for Parkinson's disease, dystonia, tremor, and other movement disorders using DBS and innovative therapies.",
            icon: <Activity className="w-8 h-8" />,
            details: "Our movement disorders program offers comprehensive evaluation and treatment including deep brain stimulation, focused ultrasound, and experimental therapies for Parkinson's disease, essential tremor, and dystonia.",
            benefits: ["DBS expertise", "Focused ultrasound therapy", "Personalized programming", "Comprehensive evaluation", "Clinical trial access", "Multidisciplinary care"],
            procedures: ["Deep brain stimulation", "Focused ultrasound", "Lesioning procedures", "Pump implantation"]
        },
        {
            id: 7,
            title: "Skull Base Surgery",
            subtitle: "Complex Cranial Base Procedures",
            description: "Specialized surgery for tumors and conditions at the skull base using endoscopic and microsurgical approaches.",
            icon: <Eye className="w-8 h-8" />,
            details: "Our skull base program combines neurosurgical and ENT expertise to treat complex conditions at the junction of the brain and skull. We use advanced endoscopic techniques and multi-specialty collaboration.",
            benefits: ["Endoscopic approaches", "Multi-specialty collaboration", "Minimally invasive techniques", "Functional preservation", "Advanced reconstruction", "Comprehensive care"],
            procedures: ["Endoscopic skull base surgery", "Acoustic neuroma removal", "Pituitary surgery", "Meningioma resection"]
        },
        {
            id: 8,
            title: "Peripheral Nerve Surgery",
            subtitle: "Nerve Repair & Reconstruction",
            description: "Expert treatment of peripheral nerve injuries, entrapments, and tumors using microsurgical reconstruction techniques.",
            icon: <Headphones className="w-8 h-8" />,
            details: "Our peripheral nerve surgery program provides comprehensive care for nerve injuries, compression syndromes, and nerve tumors. We use advanced microsurgical techniques and nerve transfer procedures.",
            benefits: ["Microsurgical expertise", "Nerve transfer techniques", "Functional restoration", "Pain relief", "Advanced diagnostics", "Rehabilitation integration"],
            procedures: ["Nerve repair", "Nerve grafting", "Carpal tunnel release", "Nerve tumor removal"]
        },
        {
            id: 9,
            title: "Neurotrauma",
            subtitle: "Emergency Brain & Spine Trauma",
            description: "24/7 emergency neurosurgical care for traumatic brain injury, spinal cord injury, and other neurological emergencies.",
            icon: <Shield className="w-8 h-8" />,
            details: "Our neurotrauma team provides immediate life-saving interventions for severe neurological injuries. We offer comprehensive acute care, surgical intervention, and long-term rehabilitation coordination.",
            benefits: ["24/7 emergency response", "Rapid intervention protocols", "Advanced monitoring", "Multidisciplinary trauma care", "Rehabilitation coordination", "Family support services"],
            procedures: ["Emergency craniotomy", "Spinal stabilization", "ICP monitoring", "Decompressive surgery"]
        }
    ];

    const stats = [
        { number: "2500+", label: "Neurosurgical Procedures", icon: <Award className="w-6 h-6" /> },
        { number: "25+", label: "Years of Excellence", icon: <Clock className="w-6 h-6" /> },
        { number: "24/7", label: "Emergency Neuro Care", icon: <Phone className="w-6 h-6" /> },
        { number: "98.7%", label: "Patient Satisfaction", icon: <Star className="w-6 h-6" /> }
    ];

    const testimonials = [
        {
            name: "David Rodriguez",
            condition: "Spine Surgery",
            text: "The minimally invasive spine surgery changed my life. I was back to work in weeks instead of months. The care was exceptional.",
            rating: 5
        },
        {
            name: "Jennifer Park",
            condition: "Brain Tumor Treatment",
            text: "The tumor was removed completely with no complications. The surgical team's expertise and compassion made all the difference.",
            rating: 5
        },
        {
            name: "Dr. Mark Thompson",
            condition: "Referring Physician",
            text: "I consistently refer my most complex cases here. The surgical outcomes and patient care consistently exceed expectations.",
            rating: 5
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">

                        <Breadcrumb
                title="Neuro Surgery"
                items={[
                    { label: "Home", link: "/" },
                    { label: "Treatment" },
                    { label: "Neuro Surgery" },
                ]}
            />

{/* 
            <NeurosurgeryHero data={"Neuro Surgery "} /> */}



            {/* Main Content Section */}
            <div className="py-12 bg-gradient-to-br from-blue-50 to-purple-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center lg:mb-20 mb-10">
                        <div className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold mb-6" style={{ backgroundColor: '#3b628b20', color: '#13335b' }}>
                            <Brain className="w-4 h-4 mr-2" />
                            Comprehensive Neurosurgical Services
                        </div>
                        <h2 className="lg:text-5xl text-2xl font-bold mb-6" style={{ color: '#13335b' }}>
                            Complete <span className="bg-gradient-to-r bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(to right, #3b628b, #13335b)` }}>Neurological</span> Care Solutions
                        </h2>
                        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify lg:text-center">
                            Our comprehensive neurosurgical center provides world-class treatment for all neurological conditions. From minimally invasive procedures to complex surgeries, we combine cutting-edge technology with compassionate care to deliver exceptional outcomes.
                        </p>
                    </div>

                    {/* Hero Content Card */}
                    <div className="lg:mb-20 mb-10 ">
                        <div className="relative  mx-auto">
                            {/* Background Gradient Overlays */}
                            <div className="absolute inset-0 rounded-3xl transform rotate-1 opacity-20" style={{ background: `linear-gradient(135deg, #3b628b, #13335b)` }}></div>
                            <div className="absolute inset-0 rounded-3xl transform -rotate-1 opacity-30" style={{ background: `linear-gradient(225deg, #13335b, #3b628b)` }}></div>

                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border" style={{ background: `linear-gradient(135deg, #13335b, #3b628b)`, borderColor: '#3b628b20' }}>

                                {/* Floating Gradient Bubbles */}
                                <div className="absolute top-10 right-10 w-20 h-20 rounded-full opacity-30 blur-xl animate-pulse" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }}></div>
                                <div className="absolute bottom-20 left-10 w-16 h-16 rounded-full opacity-20 blur-lg animate-pulse delay-1000" style={{ background: `linear-gradient(45deg, #13335b, #3b628b)` }}></div>
                                <div className="absolute top-1/2 left-1/4 w-12 h-12 rounded-full opacity-25 blur-md animate-pulse delay-500" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)` }}></div>

                                <div className="grid lg:grid-cols-2 relative z-10">
                                    {/* Left Image Section */}
                                    <div className="relative overflow-hidden">
                                        <div className="absolute inset-0 z-10" style={{ background: `linear-gradient(135deg, #3b628b40, #13335b30)` }}></div>
                                        <img
                                            src="https://tse2.mm.bing.net/th?id=OIP.9hf2MOluI78jve-bxh4VmwHaE7&pid=Api&P=0&h=180"
                                            alt="Neurosurgical Services"
                                            className="w-full h-full object-cover min-h-[500px] transform hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 z-20" style={{ background: `linear-gradient(90deg, #13335b80, transparent)` }}></div>

                                        <div className="absolute bottom-8 left-8 z-30 space-y-4">
                                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                                <div className="text-2xl font-bold text-white">15+</div>
                                                <div className="text-sm text-blue-200">Years Experience</div>
                                            </div>
                                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                                <div className="text-2xl font-bold text-white">500+</div>
                                                <div className="text-sm text-blue-200">Successful Procedures</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Content Section */}
                                    <div className="py-12 px-4 lg:py-16 lg:px-8 relative">
                                        <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20" style={{ background: `linear-gradient(135deg, #3b628b, transparent)` }}></div>
                                        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-20" style={{ background: `linear-gradient(45deg, #3b628b, transparent)` }}></div>

                                        <div className="relative z-10">
                                            <div className="inline-flex items-center px-4 py-2 rounded-full border mb-6" style={{ background: `linear-gradient(45deg, #3b628b20, #13335b20)`, borderColor: '#3b628b30' }}>
                                                <div className="w-2 h-2 rounded-full mr-2 animate-pulse" style={{ backgroundColor: '#3b628b' }}></div>
                                                <span className="text-blue-200 text-sm font-medium">Comprehensive Neurosurgical Services</span>
                                            </div>

                                            <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent leading-tight">
                                                Complete Neurological Care Solutions
                                            </h3>

                                            <div className="space-y-6 text-blue-100/90 leading-relaxed text-lg">
                                                <p className='text-justify'>
                                                    Our comprehensive neurosurgical center provides world-class treatment for all neurological conditions. From minimally invasive procedures to complex surgeries, we combine cutting-edge technology with compassionate care to deliver exceptional outcomes.
                                                </p>
                                                   <p className='text-justify '>
                                                    Our specialized neurosurgical services encompass all aspects of neurological health, from preventive care to complex surgical interventions. We believe every patient deserves personalized treatment that addresses their unique neurological needs.
                                                </p>
                                              <p className='text-justify '>
                                                    <span className="font-semibold" style={{ color: '#3b628b' }}>Dr. Rahul Singh</span> and our expert team specialize in diagnosing and treating the full spectrum of neurological conditions, providing comprehensive care and guidance throughout all stages of treatment and recovery.
                                                </p>
                                               <p className='text-justify '>
                                                    With advanced surgical techniques and evidence-based treatments, we help patients achieve optimal neurological health and address complex conditions with precision and care.
                                                </p>
                                            </div>

                                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {[
                                                    { icon: "🧠", text: "Advanced Neurosurgical Technology" },
                                                    { icon: "🏥", text: "Complete Neurological Healthcare" },
                                                    { icon: "🤝", text: "Personalized Patient Treatment" },
                                                    { icon: "👨‍⚕️", text: "Expert Team Led by Dr. Rahul Singh" }
                                                ].map((item, i) => (
                                                    <div key={i} className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition duration-300">
                                                        <span className="text-2xl">{item.icon}</span>
                                                        <span className="text-blue-100 font-medium">{item.text}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="mt-10">
                                                <button className="group relative px-8 py-4 rounded-xl text-white font-semibold shadow-lg transition-all duration-300 hover:scale-105" style={{ background: `linear-gradient(45deg, #3b628b, #13335b)`, boxShadow: '0 10px 25px rgba(59, 98, 139, 0.25)' }}>
                                                    <span className="relative z-10">Schedule Consultation</span>
                                                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `linear-gradient(45deg, #13335b, #3b628b)` }}></div>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Border Line */}
                                <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, #3b628b, #13335b, #3b628b)` }}></div>
                            </div>
                        </div>
                    </div>


                    {/* Services Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:mb-16 mb-8">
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


        </div>
    )
}

export default NeurosurgeryPage