import React from "react";
import {
  Brain,
  Stethoscope,
  Heart,
  Users,
  Shield,
  Clock,
  Activity,
  Microscope,
  ShieldCheck,
} from "lucide-react";
import TreatmentLayout from "./TreatmentLayout";
import spotlightImg from "../../assets/gallery/img3.jpg";

const BrainSurgeryPage = () => {
  const services = [
    {
      id: 1,
      title: "Brain Tumor Surgery",
      subtitle: "Microsurgical Care",
      description:
        "Precise removal of brain tumors using microsurgery, brain mapping, and real-time imaging for safer and effective outcomes.",
      icon: <Brain className="w-5 h-5" />,
      details:
        "Our specialized neurosurgery approach employs modern technologies including neuro-navigation systems, fluorescence-guided resection, and real-time functional mapping for gliomas, meningiomas, pituitary tumors, and metastatic brain lesions.",
      benefits: [
        "Image-guided microsurgery",
        "Awake craniotomy techniques",
        "Intraoperative brain mapping",
        "Minimally invasive approaches",
        "Comprehensive post-operative care",
      ],
      procedures: ["Craniotomy", "Stereotactic Biopsy", "Endoscopic Surgery"],
    },
    {
      id: 2,
      title: "Pediatric Brain Disorders",
      subtitle: "Child Neurosurgery",
      description:
        "Comprehensive care for children with brain disorders including tumors, hydrocephalus, and congenital malformations.",
      icon: <Users className="w-5 h-5" />,
      details:
        "Dedicated neurosurgical care for infants, children, and adolescents treating craniosynostosis, spina bifida, Chiari malformation, and pediatric brain tumors with family-centered clinical guidance.",
      benefits: [
        "Child-friendly surgical care",
        "Specialized pediatric anesthesia",
        "Family counseling & support",
        "Long-term developmental follow-up",
        "Minimally invasive options",
      ],
      procedures: ["Cranial Reconstruction", "Shunt Placement", "Tumor Resection"],
    },
    {
      id: 3,
      title: "Infective Brain Disorders",
      subtitle: "Neuro Infections",
      description:
        "Urgent management of brain infections such as abscesses, meningitis complications, and subdural empyema for better recovery.",
      icon: <Shield className="w-5 h-5" />,
      details:
        "24/7 emergency neurosurgical intervention for critical brain infections combining advanced diagnostic imaging, stereotactic aspiration, and targeted antimicrobial therapy.",
      benefits: [
        "24/7 emergency availability",
        "Rapid diagnostic protocols",
        "Stereotactic drainage procedures",
        "Comprehensive Neuro-ICU monitoring",
      ],
      procedures: ["Stereotactic Aspiration", "Craniotomy & Drainage", "Decompressive Surgery"],
    },
    {
      id: 4,
      title: "CSF Rhinorrhea Repair",
      subtitle: "Fluid Leak Care",
      description:
        "Surgical repair of cerebrospinal fluid leaks using endoscopic and microsurgical methods to prevent infection and restore safety.",
      icon: <Stethoscope className="w-5 h-5" />,
      details:
        "Endoscopic transnasal and microsurgical CSF leak closure using tissue grafting and multilayer reconstruction for durable outcomes.",
      benefits: [
        "Endoscopic keyhole approach",
        "High closure success rates",
        "Reduced meningitis risk",
        "Rapid post-op recovery",
      ],
      procedures: ["Endoscopic Repair", "Tissue Flap Reconstruction", "Patch Grafting"],
    },
    {
      id: 5,
      title: "Cerebrovascular Disorders",
      subtitle: "Aneurysms & AVMs",
      description:
        "Treatment of brain aneurysms, AVMs, and stroke-related vascular lesions using microsurgical clipping and advanced care.",
      icon: <Heart className="w-5 h-5" />,
      details:
        "Comprehensive management of complex intracranial aneurysms, arteriovenous malformations (AVMs), and cavernous malformations.",
      benefits: [
        "Microsurgical precision",
        "Advanced vascular imaging",
        "Emergency stroke response",
        "Personalized rehabilitation",
      ],
      procedures: ["Aneurysm Clipping", "AVM Resection", "Vascular Bypass"],
    },
    {
      id: 6,
      title: "Hydrocephalus Treatment",
      subtitle: "CSF Management",
      description:
        "Advanced care for hydrocephalus using programmable VP shunts, endoscopic third ventriculostomy, and careful monitoring.",
      icon: <Activity className="w-5 h-5" />,
      details:
        "Complete hydrocephalus evaluation and treatment tailored to pediatric and adult patients using programmable shunts and endoscopic techniques.",
      benefits: [
        "Programmable shunt systems",
        "Endoscopic ventriculostomy (ETV)",
        "MRI-compatible valves",
        "Long-term clinical follow-up",
      ],
      procedures: ["VP Shunt Placement", "Endoscopic Third Ventriculostomy", "Shunt Revision"],
    },
    {
      id: 7,
      title: "Geriatric Brain Disorders",
      subtitle: "Elderly Neuro Care",
      description:
        "Tailored neurosurgical care for senior patients with tumors, normal pressure hydrocephalus, and age-related brain conditions.",
      icon: <Clock className="w-5 h-5" />,
      details:
        "Focused on minimally invasive surgical planning and careful medical optimization to maximize safety and recovery in older adults.",
      benefits: [
        "Age-tailored surgical planning",
        "Minimal surgical trauma",
        "Enhanced recovery protocols",
        "Family-centered guidance",
      ],
      procedures: ["Subdural Drainage", "NPH Shunt Care", "Microsurgical Resection"],
    },
    {
      id: 8,
      title: "Chronic Subdural Hematoma",
      subtitle: "Keyhole Drainage",
      description:
        "Minimally invasive burr hole and endoscopic drainage of chronic subdural hematomas for rapid neurological relief.",
      icon: <Brain className="w-5 h-5" />,
      details:
        "Prompt and minimally invasive hematoma evacuation under local or general anesthesia, ensuring reduced hospital stay and low recurrence.",
      benefits: [
        "Minimally invasive burr hole",
        "Reduced operative time",
        "Faster neurological recovery",
        "Low complication rates",
      ],
      procedures: ["Burr Hole Drainage", "Endoscopic Evacuation", "Craniotomy"],
    },
    {
      id: 9,
      title: "Traumatic Brain Injury",
      subtitle: "24/7 Trauma Care",
      description:
        "Emergency neurosurgery for severe head injuries with hematoma evacuation, decompression, and Neuro-ICU monitoring.",
      icon: <Shield className="w-5 h-5" />,
      details:
        "Immediate life-saving cranial trauma intervention followed by structured rehabilitation and reconstructive cranioplasty.",
      benefits: [
        "24/7 emergency trauma team",
        "ICP monitoring & Neuro-ICU",
        "Decompressive craniectomy",
        "Structured recovery plan",
      ],
      procedures: ["Decompressive Craniectomy", "Hematoma Evacuation", "Cranioplasty"],
    },
  ];

  return (
    <TreatmentLayout
      breadcrumb={{
        title: "Brain Surgery",
        bgImage:
          "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1600&q=80",
        items: [
          { label: "Home", link: "/" },
          { label: "Treatments" },
          { label: "Brain Surgery" },
        ],
      }}
      intro={{
        icon: <Brain className="w-3.5 h-3.5 text-teal-600" />,
        eyebrow: "Comprehensive Cranial Neurosurgery",
        title: "Complete Brain & Cranial Care Solutions",
        description:
          "Evidence-based neurosurgical treatment for brain tumors, neurovascular conditions, hydrocephalus, and emergency cranial trauma in Lucknow.",
      }}
      spotlight={{
        image: spotlightImg,
        imageAlt: "Dr. Rahul Singh performing Microsurgical Brain Surgery",
        stats: [
          { value: "15+ Yrs", label: "Clinical Experience" },
          { value: "2500+", label: "Brain & Spine Surgeries" },
        ],
        badge: "Microsurgical Excellence",
        heading: "Precision Micro-Neurosurgery by Dr. Rahul Singh",
        paragraphs: [
          "Our brain surgery program integrates high-magnification microsurgery, neuro-navigation, and keyhole neuroendoscopy to maximize tumor removal while safeguarding critical brain function.",
          "Dr. Rahul Singh provides clear diagnosis, transparent surgical planning, second opinions, and compassionate post-operative support for every patient and family.",
        ],
        highlights: [
          { icon: <Microscope className="w-4 h-4" />, text: "High-Precision Microsurgery" },
          { icon: <Brain className="w-4 h-4" />, text: "Neuro-Navigation Mapping" },
          { icon: <ShieldCheck className="w-4 h-4" />, text: "Safe Cranial Protocols" },
          { icon: <Stethoscope className="w-4 h-4" />, text: "24/7 Neuro-ICU Support" },
        ],
      }}
      services={services}
      cta={{
        heading: "Ready to Discuss Your Brain Surgery Treatment Plan?",
        description:
          "Early diagnosis and specialized microsurgical care can make all the difference. Book an in-person consultation or second opinion with Dr. Rahul Singh.",
      }}
    />
  );
};

export default BrainSurgeryPage;
