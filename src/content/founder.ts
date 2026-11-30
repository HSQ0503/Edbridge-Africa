// The founder's profile and letter, word for word from Sampson Kuzorli's document "Meet Our Founder & Message
// from the Founder" (received November 2026). His notes to the web developer are followed here, not published.

export type FounderBlock = { type: "paragraph" | "emphasis"; text: string };

export type FounderPortrait = { src: string; alt: string };

type Founder = { name: string; title: string; portrait: FounderPortrait | null };

export const founder: Founder = {
  name: "Sampson Kuzorli",
  title: "Founder, EdBridge Africa",
  // Sampson is sending his portrait. Until then both pages stand without one; to add it, put the file in public/
  // and set this to { src: "/founder.jpg", alt: "..." }.
  portrait: null,
};

export const founderHref = "/about#founder";
export const founderMessageHref = "/founders-message";

// Paragraphs he set in bold are marked "emphasis" and shown as pull quotes, in their place in the text.
export const founderProfile: { heading: string; blocks: FounderBlock[] } = {
  heading: "Meet Our Founder",
  blocks: [
    { type: "paragraph", text: "Behind every meaningful initiative is a story, a vision, and a commitment to creating change. The story of EdBridge Africa is rooted in personal experiences, the recognition of educational inequalities, and a firm belief that every individual deserves an opportunity to learn, grow, and fulfil their potential." },
    { type: "paragraph", text: "Growing up, Sampson Kuzorli experienced firsthand some of the challenges that prevent children and young people from accessing education. Following the loss of his father, his education was interrupted, and he spent four years out of school. Coming from a family facing significant financial challenges, continuing his education was never guaranteed. At one point, even the basic necessities required to attend school became difficult to afford. He remembers repairing and wearing a discarded pair of shoes simply to be able to attend school." },
    { type: "paragraph", text: "Through determination, perseverance, and educational scholarship opportunities, including support from the Japanese Government and a performance-based scholarship from the Government of Ghana, he was able to continue his education." },
    { type: "paragraph", text: "These experiences shaped his understanding of the transformative power of education and the devastating consequences of educational exclusion." },
    { type: "paragraph", text: "His encounters with children in communities who were unable to attend school, alongside his growing awareness of the barriers faced by young people and individuals with disabilities, strengthened his conviction that access to education should never be determined by poverty, disability, or social circumstances." },
    { type: "paragraph", text: "This conviction inspired the establishment of EdBridge Africa, an emerging organization committed to bridging educational inequalities and expanding opportunities for vulnerable children, young people, and individuals with disabilities across Africa." },
    { type: "paragraph", text: "Under his leadership, EdBridge Africa is working towards a future where education is inclusive, accessible, and responsive to the needs of underserved communities. Through education access initiatives, digital learning opportunities, disability inclusion, skills development, and community partnerships, the organization seeks to create pathways towards independence, dignity, and sustainable development." },
    { type: "emphasis", text: "His guiding belief is simple: Every individual deserves the opportunity to learn, the chance to develop their abilities, and the support needed to build a better future." },
    { type: "paragraph", text: "For Sampson, EdBridge Africa is more than an organization. It is a commitment to ensuring that the barriers he once experienced do not become permanent barriers to someone else's future." },
  ],
};

export const founderMessage: {
  heading: string;
  salutation: string;
  blocks: FounderBlock[];
  signOff: string;
  closingLine: string;
} = {
  heading: "A Message from Our Founder",
  salutation: "Dear Friends, Partners, Supporters, and Visitors,",
  blocks: [
    { type: "paragraph", text: "Welcome to EdBridge Africa." },
    { type: "paragraph", text: "I am delighted to welcome you to our organization and share with you the vision, experiences, and aspirations that inspired its establishment." },
    { type: "paragraph", text: "My journey towards founding EdBridge Africa is deeply connected to my personal experiences with educational exclusion. Having experienced the interruption of my own education because of financial difficulties and family circumstances, I understand that the opportunity to receive an education is not something everyone can take for granted." },
    { type: "paragraph", text: "I know what it means to face uncertainty about whether one will be able to return to school. I understand the difficulties families experience when they cannot afford basic educational necessities, and I appreciate how easily a child's dreams can be interrupted by circumstances beyond their control." },
    { type: "paragraph", text: "My experiences taught me an important lesson: talent and potential are widely distributed, but opportunities are not." },
    { type: "paragraph", text: "Across Africa, countless children and young people remain outside the education system or struggle to access the resources and support they need to succeed. For individuals with disabilities, these barriers can be even more pronounced, with inaccessible learning environments, limited educational resources, discrimination, and inadequate support systems preventing meaningful participation." },
    { type: "paragraph", text: "I believe these challenges deserve more than sympathy. They require practical interventions, inclusive solutions, meaningful partnerships, and a sustained commitment to change." },
    { type: "paragraph", text: "It was this conviction that inspired me to establish EdBridge Africa." },
    { type: "paragraph", text: "Our vision extends beyond helping children enrol in school. We want to contribute to building an educational environment where every individual, regardless of their economic circumstances, disability, background, or geographical location, has a fair opportunity to learn, develop their abilities, and participate meaningfully in society." },
    { type: "paragraph", text: "Through our work, we seek to advance education access and inclusion, literacy and academic development, digital and STEM education, vocational and entrepreneurship development, community empowerment, and disability inclusion and accessibility." },
    { type: "paragraph", text: "We also recognize that education does not happen in isolation. Families, teachers, communities, institutions, governments, businesses, and development partners all have important roles to play in creating sustainable educational opportunities." },
    { type: "paragraph", text: "As EdBridge Africa continues to grow, we are committed to building an organization that values accountability, transparency, inclusion, collaboration, and measurable impact. We want our work to be guided by the needs and aspirations of the communities we serve, particularly those who are often overlooked or underserved." },
    { type: "paragraph", text: "I recognize that the challenges facing education across Africa are significant, and no single organization can address them alone. That is why partnerships and collective action are central to our approach." },
    { type: "paragraph", text: "I invite individuals, foundations, corporations, development institutions, educational organizations, disability-led organizations, and other stakeholders to join us in advancing this shared vision." },
    { type: "paragraph", text: "Your support, whether through partnerships, volunteering, advocacy, technical assistance, or financial contributions, can help create opportunities that transform lives." },
    { type: "paragraph", text: "To the children and young people whose educational journeys have been interrupted, to individuals with disabilities who continue to encounter barriers to inclusion, and to families struggling to secure better opportunities for their children, I want you to know that your aspirations matter. Your circumstances should never define the limits of your potential." },
    { type: "emphasis", text: "At EdBridge Africa, we believe that no child should be denied an opportunity to learn, no young person should be left without a pathway to a better future, and no individual should be excluded from educational opportunities because of disability." },
    { type: "paragraph", text: "Thank you for taking the time to learn about EdBridge Africa. I invite you to explore our work, connect with our team, and become part of the movement towards a more inclusive and equitable educational future across Africa." },
    { type: "paragraph", text: "Together, we can bridge educational inequalities and create opportunities that extend beyond generations." },
  ],
  signOff: "With appreciation,",
  closingLine: "Bridging the Education Gap for Vulnerable Children, Young People, and Individuals with Disabilities.",
};
