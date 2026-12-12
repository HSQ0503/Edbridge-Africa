// The FAQ page, word for word from Sampson Kuzorli's document "EdBridge Africa 75 FAQs" (emailed 10 December 2026).
// It numbers its 12 categories and its 75 questions separately, both from 1. The page shows only the question
// numbers, and they make each question's link: /faq#faq-12 opens his question 12.

// Question 9's answer is the only one with a list: its items follow the answer's opening line.
export type FaqQuestion = { number: number; question: string; answer: string; list?: string[] };

export type FaqCategory = { id: string; title: string; questions: FaqQuestion[] };

export const faqPage = {
  title: "Frequently Asked Questions",
  tagline: "Bridging Educational Gaps. Creating Opportunities. Transforming Lives Across Africa.",
  intro: "Welcome to the EdBridge Africa Frequently Asked Questions page. This document provides information about our mission, programs, intended beneficiaries, opportunities for support, and ways individuals and institutions may engage with our work. It is intended to help beneficiaries, parents and guardians, donors, volunteers, partners, and members of the public understand the organization and its aspirations.",
};

export const faqCategories: FaqCategory[] = [
  {
    id: "about-edbridge-africa",
    title: "About EdBridge Africa",
    questions: [
      {
        number: 1,
        question: "What is EdBridge Africa?",
        answer: "EdBridge Africa is an emerging nonprofit educational and social-impact organization committed to bridging educational inequalities and expanding access to quality, inclusive, and equitable learning opportunities for vulnerable children, young people, and individuals with disabilities across Africa. We work toward a future in which every individual, regardless of economic circumstances, geographical location, disability, or social background, has the opportunity to learn, develop, and achieve their full potential.",
      },
      {
        number: 2,
        question: "What does EdBridge Africa stand for?",
        answer: "EdBridge Africa represents the belief that education should be a bridge to opportunity, dignity, independence, and sustainable development. We seek to connect underserved communities with educational resources, opportunities, partnerships, and support systems that can transform lives.",
      },
      {
        number: 3,
        question: "What is the mission of EdBridge Africa?",
        answer: "Our mission is to bridge educational gaps by expanding access to inclusive, equitable, quality education and developmental opportunities for vulnerable children, young people, and individuals with disabilities across Africa.",
      },
      {
        number: 4,
        question: "What is the vision of EdBridge Africa?",
        answer: "Our vision is an Africa where every child, young person, and individual with a disability has equitable access to education, opportunities, and the resources needed to reach their full potential.",
      },
      {
        number: 5,
        question: "Why was EdBridge Africa established?",
        answer: "EdBridge Africa was established in response to persistent educational inequalities affecting vulnerable populations across African communities. Many children and young people face barriers such as poverty, school-related expenses, inadequate educational resources, geographical isolation, and disability-related exclusion. We believe that these circumstances should not determine anyone's educational future.",
      },
      {
        number: 6,
        question: "Where does EdBridge Africa operate?",
        answer: "EdBridge Africa has an Africa-wide mission and seeks to work with underserved communities across the continent. Our programs and activities will be developed through local partnerships, community engagement, and available resources.",
      },
      {
        number: 7,
        question: "Is EdBridge Africa a religious or political organization?",
        answer: "EdBridge Africa is established around an educational and social-development mission. Its programs are intended to serve eligible individuals without discrimination based on religious, political, cultural, or social background.",
      },
      {
        number: 8,
        question: "Who founded EdBridge Africa?",
        answer: "EdBridge Africa was founded by Sampson Kuzorli, an education advocate and social-impact leader committed to expanding educational access and opportunities for underserved populations.",
      },
    ],
  },
  {
    id: "our-programs-and-initiatives",
    title: "Our Programs and Initiatives",
    questions: [
      {
        number: 9,
        question: "What programs does EdBridge Africa implement?",
        answer: "Our work is organized around eight major program areas:",
        list: [
          "Education Access and Inclusion.",
          "Literacy, Numeracy and Academic Development.",
          "Digital, ICT, STEM and Innovation Education.",
          "Career, Vocational and Entrepreneurship Development.",
          "Teacher, Parent, Youth and Community Development.",
          "Educational Infrastructure, Resources and Child Welfare.",
          "Agricultural, Environmental and Climate Education.",
          "Educational Research, Partnerships and Community Outreach.",
        ],
      },
      {
        number: 10,
        question: "What is the Bridging the Educational Gap Initiative?",
        answer: "This is EdBridge Africa's overarching initiative, designed to address barriers that prevent vulnerable individuals from accessing, participating in, and completing quality education. It brings together different educational interventions, campaigns, partnerships, and community-based activities.",
      },
      {
        number: 11,
        question: "What is the Back-to-School Campaign?",
        answer: "The Back-to-School Campaign is intended to support children and young people who face financial barriers to returning to school or continuing their education. Depending on available resources, assistance may include school fees and approved educational levies; school uniforms; school shoes; school bags; textbooks and exercise books; stationery and learning materials; and other essential educational supplies.",
      },
      {
        number: 12,
        question: "What is Every Ability Deserves an Opportunity?",
        answer: "Every Ability Deserves an Opportunity is an inclusion-focused campaign dedicated to promoting educational access, dignity, participation, and opportunities for persons with disabilities. The campaign recognizes that disability should never be a reason for denying anyone an opportunity to learn, develop, and contribute to society.",
      },
      {
        number: 13,
        question: "What is One Child, One Digital Opportunity?",
        answer: "This initiative seeks to reduce the digital divide by expanding access to computers, digital learning resources, ICT education, and technology-based opportunities for underserved children and young people.",
      },
      {
        number: 14,
        question: "Does EdBridge Africa provide scholarships?",
        answer: "EdBridge Africa seeks to facilitate educational support and opportunities for eligible beneficiaries. Scholarship opportunities may be offered or facilitated when funding, institutional partnerships, and program arrangements permit. Specific scholarship availability and eligibility requirements will be announced through official channels.",
      },
      {
        number: 15,
        question: "Does EdBridge Africa provide vocational training?",
        answer: "Yes. Vocational and skills development form part of our program priorities. Opportunities may include technical training, entrepreneurship, digital skills, and practical career development.",
      },
      {
        number: 16,
        question: "Does EdBridge Africa support individuals with disabilities?",
        answer: "Absolutely. Disability inclusion is a central element of our organizational mission. We seek to promote accessible learning environments, inclusive educational opportunities, assistive resources, disability awareness, and participation for individuals with disabilities.",
      },
    ],
  },
  {
    id: "beneficiary-registration-and-assistance",
    title: "Beneficiary Registration and Assistance",
    questions: [
      {
        number: 17,
        question: "Who qualifies to receive support from EdBridge Africa?",
        answer: "Our intended beneficiaries include children from economically disadvantaged households; children who have dropped out of school or are at risk of dropping out; orphans and vulnerable children; children from underserved communities; young people who need educational or skills-development opportunities; and individuals with disabilities facing educational barriers. Eligibility depends on the specific program, available funding, and established selection criteria.",
      },
      {
        number: 18,
        question: "How can a child or young person register for assistance?",
        answer: "Interested applicants, parents, guardians, or authorized representatives will be able to submit applications through the official EdBridge Africa website or designated registration channels when applications are open.",
      },
      {
        number: 19,
        question: "Is registration free?",
        answer: "EdBridge Africa does not intend to charge beneficiaries simply for expressing interest in receiving charitable educational support. Any exceptional program-related fees, if applicable, must be clearly communicated through official channels.",
      },
      {
        number: 20,
        question: "What information is required during registration?",
        answer: "Depending on the program, applicants may be asked to provide the beneficiary's full name; age and date of birth; country, region, district, and community; current educational institution, if applicable; educational background; parent or guardian contact details; a description of educational needs; and supporting documents where necessary.",
      },
      {
        number: 21,
        question: "Can parents or guardians register children on their behalf?",
        answer: "Yes. Parents, guardians, and legally authorized representatives may submit applications on behalf of eligible children.",
      },
      {
        number: 22,
        question: "Can individuals with disabilities apply?",
        answer: "Yes. Individuals with disabilities are encouraged to apply for relevant programs. Reasonable accessibility accommodations should be considered throughout the application and participation process.",
      },
      {
        number: 23,
        question: "Does submitting an application guarantee assistance?",
        answer: "No. Registration does not automatically guarantee selection or financial assistance. Applications are assessed according to program eligibility, identified needs, available resources, and selection procedures.",
      },
      {
        number: 24,
        question: "How will beneficiaries know whether they have been selected?",
        answer: "Successful applicants will be contacted through the official communication channels provided during registration.",
      },
      {
        number: 25,
        question: "Can beneficiaries apply more than once?",
        answer: "Yes, individuals may express interest in different programs where eligible. However, receiving assistance under one program does not automatically guarantee support under another.",
      },
    ],
  },
  {
    id: "donations-and-financial-support",
    title: "Donations and Financial Support",
    questions: [
      {
        number: 26,
        question: "How can I donate to EdBridge Africa?",
        answer: "Individuals, organizations, foundations, churches, corporations, and other supporters will be able to contribute through officially designated donation channels published on the EdBridge Africa website.",
      },
      {
        number: 27,
        question: "What types of donations does EdBridge Africa accept?",
        answer: "We welcome different forms of support, including financial contributions; computers and laptops; tablets and digital learning devices; textbooks and educational materials; school uniforms and shoes; backpacks and stationery; educational equipment; assistive technology and accessibility equipment; and other appropriate resources that advance our mission.",
      },
      {
        number: 28,
        question: "Can I sponsor a child's education?",
        answer: "Yes. EdBridge Africa intends to facilitate educational sponsorship opportunities through initiatives such as its beneficiary sponsorship and Virtual Adoption concept. Interested sponsors may support an eligible child or young person through approved arrangements, subject to beneficiary protection, privacy, and safeguarding requirements.",
      },
      {
        number: 29,
        question: "What is Virtual Adoption?",
        answer: "Virtual Adoption is a proposed sponsorship approach that allows individuals, families, and organizations to support the educational development of an eligible child or young person without assuming legal parental responsibility. Sponsors may contribute toward approved educational needs through EdBridge Africa's designated arrangements.",
      },
      {
        number: 30,
        question: "Can I make a monthly donation?",
        answer: "Yes. Recurring monthly donations are an important potential source of sustainable support. Monthly giving arrangements will be made available through approved donation channels.",
      },
      {
        number: 31,
        question: "Can I donate from outside Africa?",
        answer: "Yes. EdBridge Africa welcomes support from individuals and institutions internationally, subject to applicable laws, payment arrangements, and fundraising requirements.",
      },
      {
        number: 32,
        question: "Can my company or organization sponsor a program?",
        answer: "Absolutely. We welcome corporate sponsorships, institutional partnerships, and program-specific funding arrangements. Organizations may support educational campaigns, digital inclusion, scholarships, infrastructure, disability inclusion, and other approved initiatives.",
      },
      {
        number: 33,
        question: "How does EdBridge Africa use donations?",
        answer: "Contributions are intended to support the organization's charitable mission and approved programs, including beneficiary assistance, educational resources, community initiatives, program implementation, and necessary administrative and operational costs. Funds are managed in accordance with applicable financial controls and organizational policies.",
      },
      {
        number: 34,
        question: "Will I receive confirmation of my donation?",
        answer: "Donors should receive an appropriate acknowledgement or confirmation through the official donation channel used.",
      },
      {
        number: 35,
        question: "Can I donate in someone's honour or memory?",
        answer: "Yes. EdBridge Africa welcomes discussions about memorial donations, birthday fundraising, commemorative contributions, and other purpose-driven giving arrangements.",
      },
    ],
  },
  {
    id: "volunteering-and-careers",
    title: "Volunteering and Careers",
    questions: [
      {
        number: 36,
        question: "Can I volunteer with EdBridge Africa?",
        answer: "Yes. We welcome individuals who are passionate about education, disability inclusion, youth development, community empowerment, and social impact.",
      },
      {
        number: 37,
        question: "Who can become a volunteer?",
        answer: "Depending on the position and applicable safeguarding requirements, volunteers may include university students; teachers and educators; IT professionals; researchers; social workers; development professionals; accountants and finance professionals; lawyers; communications specialists; and community development practitioners.",
      },
      {
        number: 38,
        question: "Can I volunteer remotely from another country?",
        answer: "Yes. We intend to provide opportunities for remote and international volunteers in areas such as research, communications, fundraising support, digital development, and administrative assistance.",
      },
      {
        number: 39,
        question: "Does EdBridge Africa offer internships?",
        answer: "Internship opportunities may be developed in areas relevant to our mission, subject to available supervision, resources, and program requirements.",
      },
      {
        number: 40,
        question: "Are volunteer positions paid?",
        answer: "Volunteer positions are generally unpaid unless a particular position is expressly advertised as compensated. Any compensation or reimbursement arrangements will be communicated before engagement.",
      },
      {
        number: 41,
        question: "How can I apply to volunteer?",
        answer: "Interested individuals will be able to submit applications through the official volunteer application channel when opportunities are announced.",
      },
    ],
  },
  {
    id: "partnerships-and-institutional-collaboration",
    title: "Partnerships and Institutional Collaboration",
    questions: [
      {
        number: 42,
        question: "Does EdBridge Africa collaborate with other organizations?",
        answer: "Yes. Strategic partnerships are essential to expanding educational access and creating sustainable impact. We welcome collaboration with international nonprofit organizations; foundations and philanthropic institutions; educational institutions and universities; government agencies; corporate organizations; faith-based institutions; disability rights organizations; community-based organizations; and development agencies.",
      },
      {
        number: 43,
        question: "How can an organization become a partner?",
        answer: "Organizations interested in collaboration may contact EdBridge Africa through its official communication channels with a brief introduction, organizational profile, and proposed area of partnership.",
      },
      {
        number: 44,
        question: "Can universities partner with EdBridge Africa?",
        answer: "Yes. Potential areas of collaboration include research, scholarships, educational exchange, student volunteering, digital learning, teacher development, and community outreach.",
      },
      {
        number: 45,
        question: "Does EdBridge Africa accept institutional grants?",
        answer: "Yes. We welcome opportunities to apply for or receive grants from eligible foundations, philanthropic institutions, corporate social responsibility programs, and development partners, subject to applicable requirements.",
      },
      {
        number: 46,
        question: "Can international organizations implement programs with EdBridge Africa in African communities?",
        answer: "Yes. We are interested in developing partnerships that combine resources, expertise, local knowledge, and implementation capacity to address educational challenges across African communities.",
      },
    ],
  },
  {
    id: "transparency-accountability-and-safeguarding",
    title: "Transparency, Accountability and Safeguarding",
    questions: [
      {
        number: 47,
        question: "How does EdBridge Africa ensure accountability?",
        answer: "EdBridge Africa recognizes that public trust is essential. We aim to maintain appropriate governance structures, financial records, internal controls, program documentation, and reporting mechanisms.",
      },
      {
        number: 48,
        question: "Does EdBridge Africa publish reports?",
        answer: "The organization intends to publish relevant organizational updates, program reports, impact information, and financial accountability information as appropriate and available.",
      },
      {
        number: 49,
        question: "How does EdBridge Africa protect children?",
        answer: "Child safeguarding is fundamental to our work. We aim to establish and enforce safeguarding policies covering child protection, appropriate staff and volunteer conduct, reporting procedures, beneficiary interactions, and responsible use of children's images and information.",
      },
      {
        number: 50,
        question: "How does EdBridge Africa protect personal information?",
        answer: "Personal information collected through applications, registrations, donations, or other interactions should be handled responsibly and in accordance with applicable data protection laws and organizational privacy policies.",
      },
      {
        number: 51,
        question: "Will beneficiary photographs and stories be published?",
        answer: "Beneficiary photographs, videos, and personal stories will only be used in accordance with applicable consent, safeguarding, privacy, and child-protection requirements.",
      },
      {
        number: 52,
        question: "Can I report misconduct or make a complaint?",
        answer: "Yes. EdBridge Africa intends to maintain appropriate channels through which beneficiaries, parents, staff, volunteers, partners, and members of the public can raise concerns or report misconduct.",
      },
    ],
  },
  {
    id: "accessibility-and-disability-inclusion",
    title: "Accessibility and Disability Inclusion",
    questions: [
      {
        number: 53,
        question: "Is EdBridge Africa committed to disability inclusion?",
        answer: "Yes. Disability inclusion is an important part of our identity, organizational structure, and long-term development priorities.",
      },
      {
        number: 54,
        question: "Does EdBridge Africa support children with physical disabilities?",
        answer: "We seek to support children with physical disabilities through inclusive educational opportunities, accessibility initiatives, assistive resources, and relevant partnerships, depending on program availability.",
      },
      {
        number: 55,
        question: "Does EdBridge Africa support children with visual or hearing impairments?",
        answer: "Yes. Our inclusion priorities recognize the educational barriers experienced by individuals with visual and hearing impairments. We seek to promote accessible learning materials, assistive technologies, appropriate accommodations, and inclusive educational environments.",
      },
      {
        number: 56,
        question: "Can persons with disabilities volunteer or work with EdBridge Africa?",
        answer: "Absolutely. We believe individuals with disabilities should have meaningful opportunities to participate in leadership, volunteering, employment, decision-making, and organizational development.",
      },
      {
        number: 57,
        question: "Does EdBridge Africa provide wheelchairs and assistive devices?",
        answer: "Assistive equipment and mobility support may form part of relevant disability-inclusion interventions, subject to needs assessments, partnerships, and available resources.",
      },
    ],
  },
  {
    id: "website-communication-and-general-enquiries",
    title: "Website, Communication and General Enquiries",
    questions: [
      {
        number: 58,
        question: "How can I contact EdBridge Africa?",
        answer: "Visitors can contact the organization through the official contact details published on its website.",
      },
      {
        number: 59,
        question: "How can I follow EdBridge Africa's activities?",
        answer: "Members of the public can follow our official social media platforms and website for announcements, campaigns, educational resources, and organizational updates.",
      },
      {
        number: 60,
        question: "Can journalists and media organizations contact EdBridge Africa?",
        answer: "Yes. Media organizations, journalists, researchers, and content creators are welcome to contact us regarding interviews, features, campaigns, and relevant educational initiatives.",
      },
      {
        number: 61,
        question: "Can I share EdBridge Africa's campaigns with my friends and community?",
        answer: "Absolutely. Sharing our campaigns, educational initiatives, and verified announcements is a valuable way to help expand awareness and mobilize support.",
      },
      {
        number: 62,
        question: "How can I report an incorrect representation of EdBridge Africa?",
        answer: "Please contact the organization through its official communication channels so that the matter can be reviewed and addressed.",
      },
    ],
  },
  {
    id: "frequently-asked-questions-for-donors-and-international-supporters",
    title: "Frequently Asked Questions for Donors and International Supporters",
    questions: [
      {
        number: 63,
        question: "Why should I support EdBridge Africa?",
        answer: "Supporting EdBridge Africa means contributing toward a mission that seeks to address educational inequality, promote inclusion, empower vulnerable communities, and expand opportunities for future generations.",
      },
      {
        number: 64,
        question: "Can I support a particular child or community?",
        answer: "Subject to available programs and beneficiary protection arrangements, supporters may express interest in contributing toward a particular approved educational need, community, or initiative.",
      },
      {
        number: 65,
        question: "Can I organize a fundraising campaign for EdBridge Africa?",
        answer: "Yes. Individuals, institutions, community groups, and corporate supporters may propose fundraising activities, subject to prior authorization and appropriate fundraising arrangements.",
      },
      {
        number: 66,
        question: "Can I become an ambassador for EdBridge Africa?",
        answer: "We welcome individuals and organizations interested in helping promote our mission. Ambassador opportunities and responsibilities will be established through official organizational procedures.",
      },
      {
        number: 67,
        question: "Can I donate my professional services instead of money?",
        answer: "Yes. Pro bono professional services, technical expertise, mentorship, legal assistance, accounting support, research, and other professional contributions can be valuable forms of support.",
      },
      {
        number: 68,
        question: "How can I introduce EdBridge Africa to a potential donor or foundation?",
        answer: "You may share our official website, organizational profile, approved campaign information, and partnership materials. Prospective institutional supporters may also contact us directly to discuss collaboration.",
      },
    ],
  },
  {
    id: "governance-and-organizational-structure",
    title: "Governance and Organizational Structure",
    questions: [
      {
        number: 69,
        question: "Does EdBridge Africa have a governing board?",
        answer: "EdBridge Africa is committed to establishing and maintaining appropriate governance and oversight arrangements in accordance with its applicable organizational structure and legal requirements.",
      },
      {
        number: 70,
        question: "How are decisions made within the organization?",
        answer: "Organizational decisions are intended to follow established governance procedures, delegated responsibilities, internal policies, and appropriate oversight mechanisms.",
      },
      {
        number: 71,
        question: "Can I apply to become a board member?",
        answer: "Board recruitment opportunities may be announced periodically. Interested individuals should review the published eligibility criteria and application requirements.",
      },
      {
        number: 72,
        question: "Does EdBridge Africa work with international organizations?",
        answer: "Yes. Our mission is Africa-wide, and we welcome constructive international partnerships that advance educational equity, inclusion, and sustainable development.",
      },
    ],
  },
  {
    id: "a-final-message-to-our-community",
    title: "A Final Message to Our Community",
    questions: [
      {
        number: 73,
        question: "What makes EdBridge Africa different?",
        answer: "We believe education is not simply about attending school. It is about access, inclusion, opportunity, dignity, empowerment, and the ability to shape one's future. Our approach recognizes that educational inequalities affect people differently. Therefore, our work seeks to address not only the absence of educational opportunities but also the financial, social, technological, geographical, and disability-related barriers that prevent individuals from reaching their potential.",
      },
      {
        number: 74,
        question: "How can I become part of the EdBridge Africa movement?",
        answer: "You can become part of our movement by volunteering, donating, partnering with us, sharing our campaigns, sponsoring educational opportunities, contributing your professional expertise, or helping us reach underserved communities.",
      },
      {
        number: 75,
        question: "What is the ultimate goal of EdBridge Africa?",
        answer: "Our ultimate goal is to contribute to an Africa where no child or young person is denied an opportunity to learn, develop, and pursue a meaningful future because of poverty, disability, social circumstances, or lack of educational resources.",
      },
    ],
  },
];

export const faqQuestions = faqCategories.flatMap((category) => category.questions);

export const faqAnchor = (question: FaqQuestion) => `faq-${question.number}`;

export const faqHref = (question: FaqQuestion) => `/faq#${faqAnchor(question)}`;
