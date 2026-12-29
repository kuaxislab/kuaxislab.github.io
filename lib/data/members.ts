// ─── Members ─────────────────────────────────────────────────────────────────

export type MemberRole =
  | "Principal Investigator"
  | "PhD Student"
  | "MS-PhD Student"
  | "BS-PhD Student"
  | "Research Intern";

export interface Member {
  name: string;
  koreanName?: string;
  role: MemberRole;
  email: string;
  photo: string;
  interests?: string;
  education?: string;
  links?: { label: string; href: string }[];
  status: "current" | "incoming" | "past";
  since?: string;
}

export const professor: Member = {
  name: "Chaeyong Park",
  role: "Principal Investigator",
  email: "chaeyong@korea.ac.kr",
  photo: "/images/members/chaeyong-park.jpg",
  interests: "HCI, Haptics, VR/AR",
  education: "Ph.D & B.S., POSTECH",
  links: [
    { label: "CV", href: "https://drive.google.com/file/d/1nIYFRh2rvCbGW482EfEHvA3JnT2zryK9/view" },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=OM-ySi4AAAAJ",
    },
    { label: "Personal Page", href: "https://chaeyongpark.github.io/" },
  ],
  status: "current",
};

export const students: Member[] = [
  {
    name: "Jaehyeong Hwang",
    koreanName: "황재형",
    role: "MS-PhD Student",
    email: "",
    photo: "/images/members/jaehyeong-hwang.png",
    links: [{ label: "Personal Page", href: "https://jaehyeonghwang.github.io/" }],
    status: "current",
  },
  {
    name: "Hyeseong Jin",
    koreanName: "진혜성",
    role: "BS-PhD Student",
    email: "",
    photo: "/images/members/hyeseong-jin.png",
    status: "current",
  },
];

export const interns: Member[] = [
  {
    name: "Jae-Yong Choi",
    koreanName: "최재용",
    role: "Research Intern",
    email: "",
    photo: "/images/members/jae-yong-choi.jpg",
    status: "current",
  },
  {
    name: "Heeyeon Kim",
    koreanName: "김희연",
    role: "Research Intern",
    email: "",
    photo: "/images/members/heeyeon-kim.jpg",
    education: "MS, POSTECH",
    status: "current",
  },
  {
    name: "Minjae Jo",
    koreanName: "조민재",
    role: "Research Intern",
    email: "",
    photo: "/images/members/minjae-jo.png",
    education: "MS, KAIST",
    status: "current",
  },
];

export const pastInterns: Member[] = [
  {
    name: "Heewon Jeong",
    koreanName: "정희원",
    role: "Research Intern",
    email: "",
    photo: "/images/members/heewon-jeong.jpeg",
    status: "past",
  },
];
