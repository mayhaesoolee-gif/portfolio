import { experience, profile } from "@/content/profile";
import { works } from "@/content/works";

const has = (text: string, keywords: string[]) =>
  keywords.some((keyword) => text.includes(keyword));

function recentWorkAnswer(): string {
  const current = experience[0];
  const featured = works
    .map((work) => `• ${work.title} (${work.category})`)
    .join("\n");

  return `Most recently, ${profile.name} has been working at ${current.company} as a ${current.role}\n\nSome featured case studies:\n${featured}\n\nWant details on any of these? Just ask, or check the Works section above.`;
}

function experienceAnswer(): string {
  const lines = experience
    .map((entry) => `• ${entry.period} — ${entry.company}: ${entry.role}`)
    .join("\n");

  return `Here's a quick look at ${profile.name}'s 15-year career:\n${lines}`;
}

function worksAnswer(): string {
  const lines = works
    .map((work) => `• ${work.title} — ${work.description}`)
    .join("\n\n");

  return `Selected works:\n\n${lines}`;
}

function skillsAnswer(): string {
  return `${profile.name} focuses on:\n${profile.skills
    .map((skill) => `• ${skill}`)
    .join("\n")}`;
}

function contactAnswer(): string {
  return `You can reach ${profile.name} at ${profile.email}, or connect on LinkedIn (${profile.linkedin}). For project inquiries, the Work request form in the Contact section is the fastest way.`;
}

function introAnswer(): string {
  return `Hi! I'm a small assistant for ${profile.name}'s portfolio. ${profile.bio}\n\nYou can ask me about her recent work, experience, skills, or how to get in touch.`;
}

export function generateReply(rawMessage: string): string {
  const message = rawMessage.trim().toLowerCase();

  if (!message) {
    return "Feel free to ask me about Haeley's work, experience, or how to reach her!";
  }

  if (
    has(message, [
      "recent",
      "최근",
      "요즘",
      "지금",
      "latest",
      "현재",
      "nowadays",
    ])
  ) {
    return recentWorkAnswer();
  }

  if (
    has(message, [
      "experience",
      "career",
      "경력",
      "이력",
      "커리어",
      "background",
      "일했",
    ])
  ) {
    return experienceAnswer();
  }

  if (
    has(message, [
      "work",
      "project",
      "portfolio",
      "작업",
      "프로젝트",
      "포트폴리오",
      "case",
      "사례",
    ])
  ) {
    return worksAnswer();
  }

  if (
    has(message, [
      "skill",
      "strength",
      "스킬",
      "전문",
      "잘하",
      "강점",
      "expert",
    ])
  ) {
    return skillsAnswer();
  }

  if (
    has(message, [
      "contact",
      "email",
      "reach",
      "hire",
      "연락",
      "이메일",
      "협업",
      "의뢰",
      "채용",
    ])
  ) {
    return contactAnswer();
  }

  if (
    has(message, [
      "who",
      "about",
      "intro",
      "소개",
      "누구",
      "hello",
      "hi",
      "안녕",
      "hey",
    ])
  ) {
    return introAnswer();
  }

  return `Good question! I'm a lightweight assistant, so I'm best at sharing details about ${profile.name}'s work, experience, skills, and contact info. Try asking something like "최근에 어떤 작업 하셨어요?" or "How can I get in touch?"`;
}
