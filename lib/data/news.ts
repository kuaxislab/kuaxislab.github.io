// ─── News ────────────────────────────────────────────────────────────────────

export type NewsType = "paper" | "award" | "event" | "grant" | "service";

export interface NewsItem {
  date: string;
  year: number;
  description: string;
  type: NewsType;
  image?: string;
  link?: { label: string; href: string };
  papers?: string[];
}

export const news: NewsItem[] = [
  // ── 2026 ────────────────────────────────────────────────────────────────
  {
    date: "December 2026",
    year: 2026,
    description:
      "Three papers were accepted to ACM CHI 2027. Congratulations to everyone involved! See you in Pittsburgh!",
    type: "paper",
    image: "/images/news/news_2027_chi.png",
    papers: [
      "Afford2Hap: Generating Multimodal Haptic Feedback from Object Affordances for VR Interactions",
      "Tactimation Button: State-representing Button Control with Spatio-temporal Tactile Feedback Surface",
      "Beyond Basic Gaze: Ocular Kinematics for Cybersickness Prediction and Mitigation in Virtual Reality",
    ],
  },
  {
    date: "December 2026",
    year: 2026,
    description:
      "A paper was conditionally accepted to IEEE VR 2027.",
    type: "paper",
    image: "/images/news/news_2027_vr.png",
  },
  {
    date: "November 2026",
    year: 2026,
    description:
      "Prof. Park gave an invited talk at the KAIST Graduate School of Metaverse.",
    type: "event",
    image: "/images/news/news_talk2026_kaist.png",
  },
  {
    date: "October 2026",
    year: 2026,
    description:
      "Our team received the Best Demo Award at AI Tech Day 2026. Congratulations to Jaehyeong and Hyeseong!",
    type: "award",
    image: "/images/news/news_aitechday2026.png",
  },
  {
    date: "October 2026",
    year: 2026,
    description:
      "Our paper received the Best Paper Award at IEEE ISMAR 2026 (roughly 1%). Congratulations to Jaehyeong and Hyeseong!",
    type: "award",
    image: "/images/news/news_2026_ismar_best.png",
    papers: [
      "Posture-Adaptive Azimuthal Guidance via a Forearm Vibrotactile Interface for VR Navigation",
    ],
  },
  {
    date: "October 2026",
    year: 2026,
    description:
      "AXIS Lab attended IEEE ISMAR 2026 in Bari, Italy, giving four oral paper presentations.",
    type: "event",
    image: "/images/news/news_2026_ismar_all.png",
  },
  {
    date: "September 2026",
    year: 2026,
    description:
      "A paper was accepted to IEEE Transactions on Haptics.",
    type: "paper",
    image: "/images/news/news_2026_toh.png",
    papers: [
      "Fingertip Pressure Feedback Increases the Perceived Length of a Handheld Object",
    ],
  },
  {
    date: "August 2026",
    year: 2026,
    description:
      "Our research paper received the Best Paper Honorable Mention Award at KHC 2026. Congratulations to Hyeseong and Jaehyeong!",
    type: "award",
    image: "/images/news/news_khc2026_award.png",
  },
  {
    date: "August 2026",
    year: 2026,
    description:
      "AXIS Lab participated in the 4th Korea Haptics Conference (KHC 2026). Chaeyong introduced our lab at the Newcomer Research & Lab Session, and Jaehyeong and Hyeseong presented their recent research papers in the oral sessions.",
    type: "event",
    image: "/images/news/news_khc2026.png",
  },
  {
    date: "June 2026",
    year: 2026,
    description:
      "Three papers were conditionally accepted to IEEE ISMAR 2026 — two as IEEE TVCG journal papers and one as a conference paper. See you in Bari!",
    type: "paper",
    image: "/images/news/news_2026_ismar.png",
    papers: [
      "[TVCG] Posture-Adaptive Azimuthal Guidance via a Forearm Vibrotactile Interface for VR Navigation",
      "[TVCG] Cybersickness Reduction Effects of Visual and Vestibular Player-Fixed Rest Frames",
      "[Conference] Feeling Visual Motion: Mitigating Cybersickness in VR Using Tactile Motion Cues",
    ],
  },
  {
    date: "April 2026",
    year: 2026,
    description:
      "AXIS Lab participated in ITRC 인재양성대전 2026 with several VR demonstrations, showcasing our latest research to the public. Watch the video below.",
    type: "event",
    image: "/images/news/news_2026_itrc.png",
    link: { label: "Watch Video", href: "https://youtu.be/F-La324By7Y?si=N5m9txEo3AhvXGFC&t=137" },
  },
  {
    date: "April 2026",
    year: 2026,
    description:
      "A paper was accepted to IEEE Transactions on Visualization and Computer Graphics (Q1 Journal · JCR top 5.4%).",
    type: "paper",
    image: "/images/news/news_2026_tvcg.png",
    papers: [
      "HaptiCraft: A Modular Multimodal Haptic Controller for Immersive Virtual Reality Interactions",
    ],
  },
  {
    date: "March 2026",
    year: 2026,
    description:
      "Prof. Chaeyong Park was selected for the Outstanding Young Researcher Grant by NRF, providing 94M KRW/year over three years.",
    type: "grant",
    image: "/images/news/news_2026_nrf.png",
  },
  {
    date: "February 2026",
    year: 2026,
    description:
      "A paper was accepted to IEEE Transactions on Haptics.",
    type: "paper",
    image: "/images/news/news_2026_toh.png",
    papers: [
      "Representing Egocentric Directions with Torso-Applied Vibrotactile Stimuli",
    ],
  },
  {
    date: "February 2026",
    year: 2026,
    description:
      "A paper was accepted to Advanced Intelligent Systems (Q1 Journal).",
    type: "paper",
    image: "/images/news/news_2026_ais.png",
    papers: [
      "Proactive Robotic Grasp Stability via Tactile Safety Margin Feedback",
    ],
  },
  {
    date: "January 2026",
    year: 2026,
    description:
      "Two papers were accepted to ACM CHI 2026.",
    type: "paper",
    image: "/images/news/news_2026_chi.png",
    papers: [
      "HaRing: A Haptic Ring Interface for One-Handed Interaction with High-Dimensional Spatial Information",
      "Effects of Haptic Feedback on Gaming Experiences: A Case Study Comparing Players and Spectators in FPS Games",
    ],
  },
  {
    date: "January 2026",
    year: 2026,
    description:
      "One poster was accepted to IEEE VR 2026.",
    type: "paper",
    image: "/images/news/news_2026_vr.png",
    papers: [
      "Implicit and Explicit Visual Framing Effects on Illusory Relative Weight Perception in Virtual Reality",
    ],
  },
  {
    date: "January 2026",
    year: 2026,
    description:
      "Prof. Chaeyong Park was appointed as Poster Associate Chair (AC) for ACM CHI 2026.",
    type: "service",
    image: "/images/news/news_2026_chi.png",
  },

  // ── 2025 ────────────────────────────────────────────────────────────────
  {
    date: "December 2025",
    year: 2025,
    description:
      "A paper was accepted to ACS Applied Materials & Interfaces.",
    type: "paper",
    image: "/images/news/news_2025_acs.png",
    papers: [
      "Wearable Soft Ionic Tactile Controller for Virtual Reality: Decoupling Normal and Shear Forces without Motion Artifacts",
    ],
  },
  {
    date: "December 2025",
    year: 2025,
    description:
      "A paper was accepted to IEEE Haptics Symposium 2026.",
    type: "paper",
    image: "/images/news/news_2025_haptics.png",
    papers: [
      "Effects of Spatiotemporal Parameters on Forearm Vibrotactile Stimulus Identification",
    ],
  },
  {
    date: "September 2025",
    year: 2025,
    description:
      "Prof. Chaeyong Park has been appointed as an Assistant Professor at Korea University, Department of Computer Science and Engineering.",
    type: "event",
    image: "/images/news/news_2025_appointment.png",
  },
  {
    date: "February 2025",
    year: 2025,
    description:
      "A paper was published to Advanced Materials Technologies (Q1 Journal).",
    type: "paper",
    image: "/images/news/news_2025_amt.png",
    papers: [
      "Simple-Architectured Elastic Touch Sensor with High Spatiotemporal Resolution",
    ],
  },
];
