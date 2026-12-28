// The official rulebook, shown as a flip book. Source: public/rulebook/Build-Forward-Rulebook.pdf.
// When the PDF changes, replace it and re-export each page as public/rulebook/page-N.webp (1400px wide),
// then update the descriptions here (and RULEBOOK_VERSION, so browsers don't keep the old images).
export const RULEBOOK_VERSION = '1.0'
export const RULEBOOK_PDF = '/rulebook/Build-Forward-Rulebook.pdf'

export const pages = [
  { tab: 'Cover', alt: 'Front cover: Official Rulebook 2026-27, The Houston Challenge. Free, online, any student, worldwide.' },
  { tab: 'Key dates', alt: 'Welcome and key dates, all Central: registration Jan 4, opening ceremony Jan 24, build starts Jan 25, team-building Feb 20, check-in Mar 6, submission Q&A Mar 20, deadline Mar 27 at 11:59 PM, finalists Apr 8, live pitches Apr 10, winners Apr 11.' },
  { tab: 'Who can join', alt: 'Section 1, eligibility: any enrolled middle school, high school or college student, including homeschool and GED, anywhere in the world. Organizers, judges, and immediate family of judges, sponsor and partner employees cannot compete. Under 13 needs parent consent. Free. Section 2: teams of 1 to 6, one team per person.' },
  { tab: 'Work & AI', alt: 'Section 3, original work: pick one nonprofit challenge and build during Jan 25 to Mar 27; past projects allowed if tailored and explained; credit all assets; never publish real client data. Section 4: AI tools are allowed and must be disclosed.' },
  { tab: 'Submissions', alt: 'Section 5: submit on Devpost a working demo, code repository, 2 to 3 minute demo video and one-page written summary, plus roster, chosen challenge, AI disclosure and credits. Deadline Mar 27, 2027, 11:59 PM CT.' },
  { tab: 'Judging', alt: 'Section 6, judging: impact for the nonprofit, technical execution, creativity and originality, and usability and clarity, 25% each. At least two judges score every entry.' },
  { tab: 'Conduct', alt: 'Section 7, conduct: be respectful; rule breakers may be removed. Challenge partners, sponsors, fiscal sponsor and quick answers.' },
  { tab: 'Back cover', alt: 'Back cover: registration opens January 4, 2027 at 9:00 AM Central. Register, pick a challenge, build and submit.' },
].map((p, i) => ({ ...p, n: i + 1, src: `/rulebook/page-${i + 1}.webp?v=${RULEBOOK_VERSION}` }))
