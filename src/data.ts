export interface CharacterStats {
  nationality: string;
  age: number;
  dob: string;
  bloodType: string;
  height: string;
  mbti: string;
  education: string;
  military: string;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  securityLevel: number;
  stats: CharacterStats;
  gallery?: string[];
}

export const characters: Character[] = [
  { 
    id: 'c1',
    name: "Aron Savile", 
    role: "CEO", 
    bio: "탈라사 바이오로직스 CEO",
    image: "https://joimage.uk/to/z/ar.webp",
    securityLevel: 1,
    stats: {
      nationality: "United Kingdom",
      age: 34,
      dob: "04.02",
      bloodType: "RH+ B",
      height: "189",
      mbti: "ISTJ",
      education: "University of Oxford (Valedictorian)",
      military: "22 SAS Regiment"
    },
    gallery: [
      "https://joimage.uk/to/z/1-2.webp",
      "https://joimage.uk/to/z/6.webp",
      "https://joimage.uk/to/z/16.webp"
    ]
  },
  { 
    id: 'c2',
    name: "Ryan Baek", 
    role: "DIRECTOR", 
    bio: "타르타로스 총괄 소장",
    image: "https://joimage.uk/to/z/ry.webp",
    securityLevel: 1,
    stats: {
      nationality: "USA / KOR (Dual)",
      age: 24,
      dob: "04.01",
      bloodType: "RH+ A",
      height: "186",
      mbti: "ESFP",
      education: "Stanford University (Dropped Out)",
      military: "Exempted"
    },
    gallery: [
      "https://joimage.uk/to/z/2-2.webp",
      "https://joimage.uk/to/z/7.webp",
      "https://joimage.uk/to/z/17.webp"
    ]
  },
  { 
    id: 'c3',
    name: "Vito Marino", 
    role: "CHIEF SECURITY OFFICER", 
    bio: "타르타로스 보안 팀장",
    image: "https://joimage.uk/to/z/vi.webp",
    securityLevel: 2,
    stats: {
      nationality: "Italy",
      age: 38,
      dob: "02.14",
      bloodType: "RH+ O",
      height: "195",
      mbti: "ENFP",
      education: "Military Academy of Italy (Dropped Out)",
      military: "9th Paratroopers Assault Reg. (Marksman)"
    },
    gallery: [
      "https://joimage.uk/to/z/3.webp",
      "https://joimage.uk/to/z/8.webp",
      "https://joimage.uk/to/z/18.webp"
    ]
  },
  { 
    id: 'c4',
    name: "Kenzo Lane", 
    role: "CHIEF RESEARCHER", 
    bio: "타르타로스 수석 연구원",
    image: "https://joimage.uk/to/z/ke.webp",
    securityLevel: 2,
    stats: {
      nationality: "USA (Born in JPN)",
      age: 26,
      dob: "06.06",
      bloodType: "RH+ AB",
      height: "198",
      mbti: "ISFJ",
      education: "MIT (Valedictorian)",
      military: "N/A"
    },
    gallery: [
      "https://joimage.uk/to/z/4.webp",
      "https://joimage.uk/to/z/9.webp",
      "https://joimage.uk/to/z/19.webp"
    ]
  },
  {
    id: 'c5',
    name: "Kaito Lane", 
    role: "SECURITY GUARD", 
    bio: "타르타로스 보안 요원",
    image: "https://joimage.uk/to/z/ka.webp",
    securityLevel: 4,
    stats: {
      nationality: "USA (Born in JPN)",
      age: 26,
      dob: "06.06",
      bloodType: "RH+ AB",
      height: "199",
      mbti: "INFP",
      education: "High School Diploma",
      military: "75th Ranger Reg. (Medical Discharge)"
    },
    gallery: [
      "https://joimage.uk/to/z/5.webp",
      "https://joimage.uk/to/z/10.webp",
      "https://joimage.uk/to/z/20.webp"
    ]
  }
];
