import type { PortfolioDataBundle } from '../types/portfolio';

export function exportDeveloperCV(data: PortfolioDataBundle): void {
  const { personalInfo, aboutMe, education, experience, awards, skillsData, projectsData } = data;

  const lines: string[] = [
    '================================================================',
    personalInfo.name.toUpperCase(),
    personalInfo.title,
    'Handle: ctrlaltnate',
    '================================================================',
    '',
    'CONTACT',
    `Email    : ${personalInfo.email}`,
    `Phone    : ${personalInfo.phone}`,
    `Location : ${personalInfo.location}`,
    `Birthday : ${personalInfo.birthday}`,
    `GitHub   : ${personalInfo.socials.github}`,
    `LinkedIn : ${personalInfo.socials.linkedin}`,
    `Facebook : ${personalInfo.socials.facebook}`,
    `Instagram: ${personalInfo.socials.instagram}`,
    '',
    'PROFILE SUMMARY',
    `${aboutMe.headlinePre} ${aboutMe.headlineHighlight} ${aboutMe.headlinePost}`,
    aboutMe.description,
    aboutMe.quote,
    '',
    'EDUCATION',
    ...education.map((e) => `- ${e.degree} | ${e.school} (${e.year})`),
    '',
    'EXPERIENCE',
    ...experience.flatMap((ex) => [
      `* ${ex.role} — ${ex.company} (${ex.period})`,
      ...ex.details.map((d) => `  - ${d}`),
    ]),
    '',
    'AWARDS & HONORS',
    ...awards.flatMap((aw) => [
      `* [${aw.year}] ${aw.title}`,
      ...aw.details.map((d) => `  - ${d}`),
    ]),
    '',
    'CORE SKILLS',
    ...skillsData.map((group) => `- ${group.category}: ${group.items.map((i) => i.name).join(', ')}`),
    '',
    'FEATURED PROJECTS',
    ...projectsData.map((p) => `- [${p.id}] ${p.title} (${p.category}): ${p.description}`),
    '',
    '================================================================',
    'Generated from ctrlaltnatedev portfolio',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Ekkaluck_Nate_Doungmusik_Developer_CV.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
