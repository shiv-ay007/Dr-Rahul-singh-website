import React from "react";
import {
  Activity,
  Brain,
  Stethoscope,
  Users,
  Shield,
  Zap,
  Eye,
  ShieldCheck,
  Microscope,
} from "lucide-react";
import TreatmentLayout from "./TreatmentLayout";
import spineHeroImg from "../../assets/gallery/img3.jpg";
import spotlightImg from "../../assets/gallery/img7.jpg";

const SpineSurgeryPage = () => {
  const services = [
    {
      id: 1,
      title: "Spine Tumors",
      subtitle: "Microsurgical Spine",
      description:
        "Comprehensive spine tumor removal using precision microsurgical techniques and intraoperative monitoring for optimal outcomes.",
      icon: <Brain className="w-5 h-5" />,
      details:
        "Specialized management of intradural, extramedullary, and vertebral column tumors with real-time spinal cord safety and stability reconstruction.",
      benefits: [
        "Image-guided microsurgery",
        "Spinal cord preservation",
        "Minimally invasive decompression",
        "Structured post-op rehabilitation",
      ],
      procedures: ["Tumor Resection", "Vertebrectomy", "Spinal Reconstruction"],
    },
    {
      id: 2,
      title: "Congenital Spinal Disorders",
      subtitle: "Pediatric Spine",
      description:
        "Expert care for congenital spinal malformations, spina bifida, tethered cord syndrome, and developmental spinal conditions.",
      icon: <Users className="w-5 h-5" />,
      details:
        "Gentle, growth-preserving surgical solutions tailored for infants and children with complex congenital spinal conditions.",
      benefits: [
        "Growth-preserving techniques",
        "Family-centered counseling",
        "Minimal tissue disruption",
        "Long-term developmental care",
      ],
      procedures: ["Spina Bifida Repair", "Tethered Cord Release", "Deformity Stabilization"],
    },
    {
      id: 3,
      title: "Traumatic Spine Injury",
      subtitle: "24/7 Spine Trauma",
      description:
        "Urgent surgical stabilization for spinal fractures, disc dislocations, and spinal cord trauma with 24/7 emergency readiness.",
      icon: <Shield className="w-5 h-5" />,
      details:
        "Rapid decompression and rigid spinal fixation to protect neurological recovery and allow early mobilization after spine injuries.",
      benefits: [
        "24/7 emergency trauma team",
        "Rapid spinal stabilization",
        "Early mobilization support",
        "Neuro-ICU recovery care",
      ],
      procedures: ["Emergency Stabilization", "Spinal Fusion", "Decompression Surgery"],
    },
    {
      id: 4,
      title: "Spinal Deformity Correction",
      subtitle: "Alignment Care",
      description:
        "Surgical correction of scoliosis, kyphosis, and spondylolisthesis using modern instrumentation and minimally invasive fixation.",
      icon: <Zap className="w-5 h-5" />,
      details:
        "Restoring spinal balance, posture, and nerve decompression through accurate biomechanical planning and safe instrumentation.",
      benefits: [
        "Restored posture & balance",
        "Modern titanium instrumentation",
        "Long-term spinal stability",
        "Reduced chronic back pain",
      ],
      procedures: ["Posterior Spinal Fusion", "Pedicle Screw Fixation", "Osteotomy"],
    },
    {
      id: 5,
      title: "Spinal Infection & Disc Care",
      subtitle: "Slip Disc & Koch's",
      description:
        "Targeted surgical and endoscopic care for spinal tuberculosis (Pott's spine), epidural abscesses, and lumbar/cervical slip discs.",
      icon: <Stethoscope className="w-5 h-5" />,
      details:
        "Microdiscectomy, endoscopic disc surgery, and infection debridement focused on rapid pain relief and spinal nerve protection.",
      benefits: [
        "Keyhole microdiscectomy",
        "Minimal blood loss",
        "Rapid sciatica pain relief",
        "Short hospital stay",
      ],
      procedures: ["Endoscopic Discectomy", "Microdiscectomy", "Abscess Drainage"],
    },
    {
      id: 6,
      title: "CV Junction Anomaly",
      subtitle: "Cervical & Skull Base",
      description:
        "Specialized surgery for craniovertebral junction disorders affecting the junction between the skull and upper cervical spine.",
      icon: <Eye className="w-5 h-5" />,
      details:
        "Complex atlantoaxial fixation and occipitocervical stabilization performed with microsurgical precision for neurological preservation.",
      benefits: [
        "Specialized CV junction skill",
        "High-precision imaging guidance",
        "Spinal cord decompression",
        "Durable biomechanical stability",
      ],
      procedures: ["Atlantoaxial Fixation", "Occipitocervical Fusion", "Decompression"],
    },
  ];

  return (
    <TreatmentLayout
      breadcrumb={{
        title: "Spine Surgery",
        bgImage: spineHeroImg,
        bgPosition: "center 25%",
        items: [
          { label: "Home", link: "/" },
          { label: "Treatments" },
          { label: "Spine Surgery" },
        ],
      }}
      intro={{
        icon: <Activity className="w-3.5 h-3.5 text-teal-600" />,
        eyebrow: "Minimally Invasive & Micro-Spine",
        title: "Complete Spine Healthcare Solutions",
        description:
          "Advanced endoscopic and microsurgical treatment for slip disc, sciatica, cervical spondylosis, spinal tumors, and trauma in Lucknow.",
      }}
      spotlight={{
        image: spotlightImg,
        imageAlt: "Dr. Rahul Singh Consulting on Spine Models at Landmark Clinic",
        stats: [
          { value: "Keyhole", label: "Minimally Invasive Spine" },
          { value: "Faster", label: "Post-Op Mobilization" },
        ],
        badge: "Endoscopic Spine Care",
        heading: "Restoring Mobility Without Prolonged Recovery",
        paragraphs: [
          "Modern spine neurosurgery focuses on treating the root cause of nerve compression with minimal muscle trauma, smaller incisions, and minimal blood loss.",
          "Dr. Rahul Singh evaluates every spine MRI carefully — recommending conservative therapy first whenever possible and keyhole micro-spine surgery when clearly indicated.",
        ],
        highlights: [
          { icon: <Microscope className="w-4 h-4" />, text: "Keyhole Endoscopic Discectomy" },
          { icon: <Activity className="w-4 h-4" />, text: "Rapid Pain & Sciatica Relief" },
          { icon: <ShieldCheck className="w-4 h-4" />, text: "Minimal Muscle Trauma" },
          { icon: <Stethoscope className="w-4 h-4" />, text: "Honest Second Opinions" },
        ],
      }}
      services={services}
      cta={{
        heading: "Ready to Take the Next Step Toward a Pain-Free Spine?",
        description:
          "Bring your MRI or spine reports for a detailed evaluation and personalized treatment plan from Dr. Rahul Singh.",
      }}
    />
  );
};

export default SpineSurgeryPage;
