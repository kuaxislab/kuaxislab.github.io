// ─── Research Areas ───────────────────────────────────────────────────────────

export interface ResearchArea {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  summary: string;
  highlight: { title: string; short: string; venue: string };
  details: string[];
  color: "teal" | "coral" | "gold";
  icon: string;
}

export const researchAreas: ResearchArea[] = [
  {
    id: "haptic-tech",
    title: "Enhancing User Experience with Haptic Technology",
    shortTitle: "Haptic Technology",
    description:
      "We develop tactile feedback systems — incorporating vibration, heat, and muscle movement — to create deeply immersive interactions. Our work spans virtual reality, robotics, and human-computer interaction.",
    summary: "Tactile feedback systems that make interactions in VR, robotics, and HCI feel real.",
    highlight: {
      title: "Posture-Adaptive Azimuthal Guidance via a Forearm Vibrotactile Interface for VR Navigation",
      short: "Posture-Adaptive Azimuthal Guidance",
      venue: "IEEE TVCG (ISMAR 2026)",
    },
    details: [
      "Vibrotactile rendering and perception",
      "Multimodal haptic feedback (vibration, heat, kinesthetic)",
      "Haptic devices for VR controllers",
      "Perceptual studies of touch and force feedback",
    ],
    color: "teal",
    icon: "hand",
  },
  {
    id: "vr-research",
    title: "Next-Generation Virtual Reality Research",
    shortTitle: "VR / AR Research",
    description:
      "We create multisensory virtual environments that combine visual, auditory, and haptic feedback to produce realistic digital worlds. We also investigate novel input methods designed for natural and intuitive user interactions.",
    summary: "Multisensory virtual environments, cross-modal perception, and cybersickness mitigation.",
    highlight: {
      title: "Feeling Visual Motion: Mitigating Cybersickness in VR Using Tactile Motion Cues",
      short: "Feeling Visual Motion",
      venue: "IEEE ISMAR 2026",
    },
    details: [
      "Immersive VR environment design",
      "Cross-modal perception in VR/AR",
      "Cybersickness measurement and mitigation",
      "Novel VR input device development",
    ],
    color: "coral",
    icon: "vr",
  },
  {
    id: "interface-prototyping",
    title: "Interface Prototyping and Application",
    shortTitle: "Interface Prototyping",
    description:
      "We design and fabricate physical interaction devices using techniques ranging from 3D printing to custom circuit design. Our goal is to bridge physical and digital technologies to develop more user-friendly experiences.",
    summary: "Physical interaction devices, from soft sensors to modular haptic controllers.",
    highlight: {
      title: "HaptiCraft: A Modular Multimodal Haptic Controller for Immersive Virtual Reality Interactions",
      short: "HaptiCraft",
      venue: "IEEE TVCG 2026",
    },
    details: [
      "Soft and flexible tactile sensors",
      "Custom haptic actuator design",
      "3D-printed interactive prototypes",
      "Circuit-level hardware for HCI systems",
    ],
    color: "gold",
    icon: "circuit",
  },
];
