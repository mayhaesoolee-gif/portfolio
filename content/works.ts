export type WorkLink = {
  label: string;
  href: string;
};

export type WorkImage = {
  src: string;
  width: number;
  height: number;
  alt?: string;
};

export type Work = {
  slug: string;
  title: string;
  category: string;
  thumbnail: WorkImage;
  detailImages: WorkImage[];
  description: string;
  links: WorkLink[];
};

export const works: Work[] = [
  {
    slug: "ux-strategy-samsung",
    title: "UX Strategy — Samsung",
    category: "UX Strategy",
    thumbnail: {
      src: "/images/works/ux-strategy-samsung/thumbnail.png",
      width: 735,
      height: 766,
      alt: "UX Strategy — Samsung thumbnail",
    },
    detailImages: [
      {
        src: "/images/works/ux-strategy-samsung/details/detail-2.png",
        width: 736,
        height: 736,
        alt: "UX Strategy — Samsung process detail",
      },
    ],
    description:
      "Led UX strategy and visual alignment for consumer-facing mobile experiences across Samsung's global product portfolio. Partnered with cross-functional teams to define design principles, establish component systems, and drive final confirmations with major US telecom carriers and technology partners including Google.",
    links: [
      { label: "Behance", href: "https://www.behance.net/" },
      { label: "Dribbble", href: "https://dribbble.com/" },
    ],
  },
  {
    slug: "carrier-experience",
    title: "Carrier Experience Design",
    category: "Product Design",
    thumbnail: {
      src: "/images/works/carrier-experience/thumbnail.png",
      width: 736,
      height: 920,
      alt: "Carrier Experience Design thumbnail",
    },
    detailImages: [
      {
        src: "/images/works/carrier-experience/details/detail-2.png",
        width: 736,
        height: 977,
        alt: "Carrier Experience Design detail",
      },
      {
        src: "/images/works/carrier-experience/details/detail-3.jpg",
        width: 1024,
        height: 1024,
        alt: "Carrier Experience Design detail",
      },
    ],
    description:
      "Designed end-to-end carrier experience flows for major US telecom partners, translating complex technical requirements into intuitive visual languages. Managed design deliverables from concept through final sign-off, ensuring consistency across touchpoints while balancing stakeholder needs and consumer usability.",
    links: [{ label: "Behance", href: "https://www.behance.net/" }],
  },
  {
    slug: "brand-visual-system",
    title: "Brand Visual System",
    category: "Brand Design",
    thumbnail: {
      src: "/images/works/brand-visual-system/thumbnail.png",
      width: 736,
      height: 980,
      alt: "Brand Visual System thumbnail",
    },
    detailImages: [
      {
        src: "/images/works/brand-visual-system/details/detail-2.jpg",
        width: 735,
        height: 1238,
        alt: "Brand Visual System detail",
      },
    ],
    description:
      "Built a scalable brand visual communication system for retail and digital channels at Shinsegae. Defined typography, color, and layout standards that unified web, mobile, and marketing design operations—giving teams a shared language for consistent brand expression at scale.",
    links: [
      { label: "Dribbble", href: "https://dribbble.com/" },
      { label: "GitHub", href: "https://github.com/" },
    ],
  },
];

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}
