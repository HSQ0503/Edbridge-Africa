// The founder's profile and letter, word for word from Sampson Kuzorli. The letter comes from his document "Meet Our
// Founder & Message from the Founder" (November 2026); the profile was replaced with his text of 12 December 2026.

export type FounderBlock = { type: "paragraph" | "emphasis" | "heading"; text: string };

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

// Sampson's replacement "Meet Our Founder" text (email of 12 December 2026), word for word. His sub-headings are
// "heading" blocks (trailing colons dropped) and his quoted lines are "emphasis" blocks, shown as pull quotes.
export const founderProfile: { heading: string; tagline: string; blocks: FounderBlock[] } = {
  heading: "Meet Our Founder",
  tagline: "Championing Education. Advancing Inclusion. Empowering Communities. Transforming Futures.",
  blocks: [
    { type: "emphasis", text: "“I envision an Africa where no child’s dreams are sacrificed to poverty, no person’s abilities are diminished by disability, and no young person’s future is limited by a lack of opportunity.”" },
    { type: "heading", text: "About the Founder" },
    { type: "paragraph", text: "Sampson Kuzorli is an education advocate, disability advocate, youth advocate, social-impact leader and community development advocate committed to advancing educational equity, social inclusion and sustainable development across Africa." },
    { type: "paragraph", text: "Driven by a profound belief that every individual deserves the opportunity to learn, grow and fulfil their potential, he founded EdBridge Africa to address educational inequalities and expand opportunities for vulnerable children, young people and individuals with disabilities." },
    { type: "paragraph", text: "His commitment to education and academic excellence has been strengthened by educational opportunities, including a scholarship from the Government of Japan and a performance-based scholarship from the Government of Ghana. These experiences reinforced his conviction that education is one of the most powerful instruments for individual empowerment, social transformation and national development." },
    { type: "paragraph", text: "Through his leadership, Sampson is working to develop EdBridge Africa into a credible, inclusive and sustainable institution advancing educational access, digital and STEM education, youth empowerment, disability inclusion, skills development and community transformation." },
    { type: "heading", text: "Championing Inclusion and Human Dignity" },
    { type: "paragraph", text: "Sampson believes that genuine development cannot be achieved while individuals and communities remain excluded from opportunities." },
    { type: "paragraph", text: "He is particularly passionate about ensuring that children, young people and individuals with disabilities are not merely included in development conversations but are empowered to participate, lead and shape their own futures." },
    { type: "paragraph", text: "His philosophy recognizes that Africa’s progress depends on investing in its people, removing barriers to opportunity and creating systems in which everyone’s abilities and contributions are valued." },
    { type: "emphasis", text: "“Africa’s greatest resource is not beneath its soil; it is within its people. When we invest in our children, empower our young people and include those too often overlooked, we invest in the future of an entire continent.”" },
    { type: "heading", text: "Leadership Philosophy and Lasting Impact" },
    { type: "paragraph", text: "Sampson’s leadership philosophy is grounded in integrity, inclusion, accountability, collaboration, innovation and sustainability." },
    { type: "paragraph", text: "He believes meaningful social change requires more than good intentions; it requires strong institutions, responsible leadership, strategic partnerships and measurable impact." },
    { type: "paragraph", text: "His ambition extends beyond establishing an organization. He is committed to building EdBridge Africa into an institution with the governance, leadership, partnerships and operational capacity to deliver meaningful change across generations." },
    { type: "emphasis", text: "“I do not aspire merely to build an organization; I aspire to help build an institution that outlives its founders, transforms communities and creates opportunities for generations yet unborn.”" },
    { type: "heading", text: "A Vision for Africa’s Future" },
    { type: "paragraph", text: "Sampson’s ultimate vision is an Africa where education opens doors rather than reinforces barriers; where disability does not mean exclusion; where young people have the knowledge, skills and opportunities to shape their destinies; and where communities are empowered to participate in their own development." },
    { type: "paragraph", text: "For him, leadership is ultimately measured not by titles, recognition or personal accomplishments, but by the lives strengthened, barriers removed, opportunities created and positive changes sustained." },
    { type: "paragraph", text: "His journey and work through EdBridge Africa reflect a commitment to a simple but powerful principle: every individual deserves the opportunity to realize their potential, and no community should be left behind in the pursuit of progress." },
    { type: "emphasis", text: "“Let our measure of success not be how much we accumulate, but how many lives we uplift, how many barriers we dismantle and how many opportunities we create for those who need them most.”" },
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
