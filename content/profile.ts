export type ExperienceEntry = {
  period: string;
  dateTime: string;
  company: string;
  role: string;
};

export const profile = {
  name: "Haeley Haesoo Lee",
  title: "Communication Designer",
  email: "mayhaesoolee@gmail.com",
  linkedin: "https://linkedin.com/in/haesoolee15/",
  bio: "Communication designer with 15 years of experience crafting user-centric visual languages at global IT companies. My work spans hands-on visual design, UX strategy, and international partnership projects focused on consumer experience.",
  skills: [
    "UX Strategy",
    "Product & Interface Design",
    "Brand Visual Systems",
    "Cross-functional collaboration with global partners",
  ],
};

export const experience: ExperienceEntry[] = [
  {
    period: "2022 - Present",
    dateTime: "2022",
    company: "Samsung Electronics",
    role: "UX/UI Project Lead (PL) leading design alignment and driving final confirmations with major US telecom carriers and big tech partners like Google.",
  },
  {
    period: "2019 - 2022",
    dateTime: "2019/2022",
    company: "Samsung Electronics",
    role: "Senior Strategist / Designer leading CX strategy, brand visual communication, and visual design strategy.",
  },
  {
    period: "2014 - 2019",
    dateTime: "2014/2019",
    company: "Shinsegae",
    role: "Senior UI/UX Designer and Marketing Design Part Leader managing web/mobile UI/UX and brand experience design.",
  },
  {
    period: "2011 - 2014",
    dateTime: "2011/2014",
    company: "Shinsegae",
    role: "Junior Web / UI/UX Designer managing graphic design and daily design operations.",
  },
];
