import React from "react";
import {
  Activity,
  Brain,
  Stethoscope,
  Heart,
  Users,
  Shield,
  Zap,
  Eye,
  ShieldCheck,
  Microscope,
} from "lucide-react";
import TreatmentLayout from "./TreatmentLayout";
import neuroHeroImg from "../../assets/gallery/img10.jpg";
import spotlightImg from "../../assets/gallery/img1.jpg";

const NeurosurgeryPage = () => {
  const services = [
    {
      id: 1,
      title: "Endoscopic Skull Base Surgery",
      subtitle: "Keyhole Cranial Care",
      description:
        "Minimally invasive endoscopic procedures through natural corridors for pituitary adenomas and skull base lesions.",
      icon: <Eye className="w-5 h-5" />,
      details:
        "High-definition neuroendoscopy allows clear angled visualization without brain retraction or visible facial scars.",
      benefits: [
        "No external facial scars",
        "High-definition visualization",
        "Preserved hormonal & visual function",
        "Shorter hospital recovery",
      ],
      procedures: ["Endoscopic Pituitary Surgery", "CSF Leak Repair", "Skull Base Resection"],
    },
    {
      id: 2,
      title: "Ventricular Neuroendoscopy",
      subtitle: "ETV & Cyst Care",
      description:
        "Keyhole endoscopic third ventriculostomy (ETV) and intraventricular tumor/cyst management without permanent shunts.",
      icon: <Brain className="w-5 h-5" />,
      details:
        "Safe endoscopic navigation inside the brain ventricles to treat obstructive hydrocephalus, colloid cysts, and neurocysticercosis.",
      benefits: [
        "Shunt-free hydrocephalus relief",
        "Minimal keyhole burr hole",
        "Lower infection risk",
        "Rapid recovery",
      ],
      procedures: ["Endoscopic Third Ventriculostomy", "Colloid Cyst Excision", "Septostomy"],
    },
    {
      id: 3,
      title: "Endoscopic Spine Surgery",
      subtitle: "Keyhole Spine",
      description:
        "Ultra-minimally invasive endoscopic discectomy and canal decompression for lumbar and cervical disc herniation.",
      icon: <Activity className="w-5 h-5" />,
      details:
        "Performed through a tiny key-hole incision with continuous HD irrigation, sparing healthy muscles and ligaments.",
      benefits: [
        "Tiny keyhole incision",
        "Minimal blood loss",
        "Same-day or next-day walking",
        "Fast return to daily routine",
      ],
      procedures: ["Transforaminal Endoscopy", "Interlaminar Discectomy", "Foraminotomy"],
    },
    {
      id: 4,
      title: "Neuro-Oncology",
      subtitle: "Brain & Spine Tumors",
      description:
        "Comprehensive microsurgical and endoscopic care for benign and malignant brain and spinal tumors.",
      icon: <Microscope className="w-5 h-5" />,
      details:
        "Tailored resection strategies focused on preserving speech, vision, and motor function alongside coordinated adjuvant oncology care.",
      benefits: [
        "Precision tumor mapping",
        "Function-sparing resection",
        "Multidisciplinary follow-up",
        "Comprehensive patient support",
      ],
      procedures: ["Microsurgical Resection", "Stereotactic Biopsy", "Endoscopic Excision"],
    },
    {
      id: 5,
      title: "Epilepsy & Seizure Care",
      subtitle: "Seizure Control",
      description:
        "Detailed diagnostic workup and surgical options for drug-resistant epilepsy and structural seizure lesions.",
      icon: <Zap className="w-5 h-5" />,
      details:
        "Targeted evaluation of MRI lesions, cavernomas, and temporal lobe foci to achieve long-term seizure reduction.",
      benefits: [
        "Thorough seizure evaluation",
        "Lesion-targeted microsurgery",
        "Cognitive preservation",
        "Improved quality of life",
      ],
      procedures: ["Lesionectomy", "Temporal Resection", "Diagnostic Monitoring"],
    },
    {
      id: 6,
      title: "Vascular Neurosurgery",
      subtitle: "Stroke & Aneurysm",
      description:
        "Timely surgical management of cerebral aneurysms, AVMs, and stroke decompression for life-saving neurological protection.",
      icon: <Heart className="w-5 h-5" />,
      details:
        "Microsurgical aneurysm clipping, vascular malformation resection, and emergency decompressive surgery for stroke.",
      benefits: [
        "24/7 stroke & trauma readiness",
        "Microsurgical precision",
        "Rapid Neuro-ICU coordination",
        "Structured rehabilitation",
      ],
      procedures: ["Aneurysm Clipping", "AVM Surgery", "Decompressive Craniectomy"],
    },
    {
      id: 7,
      title: "Pediatric Neuroendoscopy",
      subtitle: "Child Brain Care",
      description:
        "Gentle endoscopic treatment for pediatric hydrocephalus, arachnoid cysts, and congenital brain conditions.",
      icon: <Users className="w-5 h-5" />,
      details:
        "Specialized keyhole neurosurgery minimizing operative trauma and avoiding lifelong shunt dependency where feasible.",
      benefits: [
        "Minimal trauma in children",
        "Shunt avoidance when suitable",
        "Family-first counseling",
        "Long-term growth monitoring",
      ],
      procedures: ["Pediatric ETV", "Cyst Fenestration", "Endoscopic Shunt Assist"],
    },
    {
      id: 8,
      title: "Peripheral Nerve Surgery",
      subtitle: "Nerve Repair",
      description:
        "Microsurgical decompression and reconstruction for nerve entrapments, brachial plexus injuries, and nerve tumors.",
      icon: <Stethoscope className="w-5 h-5" />,
      details:
        "Focused microsurgical release and repair to restore sensation, muscle strength, and relief from chronic neuropathic pain.",
      benefits: [
        "Microsurgical nerve release",
        "Functional recovery focus",
        "Targeted pain relief",
        "Rehabilitation guidance",
      ],
      procedures: ["Carpal Tunnel Release", "Ulnar Nerve Decompression", "Nerve Grafting"],
    },
    {
      id: 9,
      title: "Neurotrauma & Emergency",
      subtitle: "24/7 Critical Care",
      description:
        "Round-the-clock neurosurgical intervention for head injuries, intracranial bleeding, and acute spine trauma.",
      icon: <Shield className="w-5 h-5" />,
      details:
        "Rapid triage, emergency neuro-imaging review, and life-saving surgical decompression with dedicated Neuro-ICU support.",
      benefits: [
        "24/7 emergency response",
        "Rapid surgical intervention",
        "Critical Neuro-ICU care",
        "Family communication",
      ],
      procedures: ["Emergency Craniotomy", "Hematoma Evacuation", "Spinal Stabilization"],
    },
  ];

  return (
    <TreatmentLayout
      breadcrumb={{
        title: "Neuroendoscopy & Neurosurgery",
        bgImage: neuroHeroImg,
        bgPosition: "center 20%",
        items: [
          { label: "Home", link: "/" },
          { label: "Treatments" },
          { label: "Neuroendoscopy" },
        ],
      }}
      intro={{
        icon: <Stethoscope className="w-3.5 h-3.5 text-teal-600" />,
        eyebrow: "Keyhole Neuroendoscopy Fellowship Care",
        title: "Advanced Neuroendoscopy & Neurosurgery",
        description:
          "Fellowship-trained keyhole neuroendoscopic and microsurgical treatment for skull base tumors, hydrocephalus, spine discs, and complex neurological conditions.",
      }}
      spotlight={{
        image: spotlightImg,
        imageAlt: "Dr. Rahul Singh Consulting Patients in Lucknow OPD",
        stats: [
          { value: "HD Scope", label: "Keyhole Visualization" },
          { value: "Minimal", label: "Hospital Stay & Trauma" },
        ],
        badge: "Neuroendoscopy Specialist",
        heading: "Minimally Invasive Keyhole Neurosurgery",
        paragraphs: [
          "Dr. Rahul Singh holds specialized Fellowship training in Brain & Spine Neuroendoscopy, enabling safer access to deep-seated skull base, ventricular, and spinal lesions through minimal keyhole openings.",
          "With high-definition endoscopic visualization and gentle tissue handling, patients experience reduced post-operative discomfort, fewer complications, and faster recovery.",
        ],
        highlights: [
          { icon: <Eye className="w-4 h-4" />, text: "High-Definition Endoscopy" },
          { icon: <Brain className="w-4 h-4" />, text: "Skull Base & Ventricular Care" },
          { icon: <ShieldCheck className="w-4 h-4" />, text: "Reduced Tissue Trauma" },
          { icon: <Activity className="w-4 h-4" />, text: "Faster Return to Active Life" },
        ],
      }}
      services={services}
      cta={{
        heading: "Consult for Minimally Invasive Neuroendoscopic Care",
        description:
          "Find out if a keyhole endoscopic or microsurgical option is right for your condition. Book your appointment with Dr. Rahul Singh today.",
      }}
    />
  );
};

export default NeurosurgeryPage;
