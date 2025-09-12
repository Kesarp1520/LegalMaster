export interface LawCategory {
  id: string;
  name: string;
  description: string;
  laws: LawItem[];
}

export interface LawItem {
  id: string;
  section: string;
  title: string;
  description: string;
  content: string;
}

export const LAWS_DATABASE: LawCategory[] = [
  {
    id: "constitutional",
    name: "Constitutional Law",
    description: "Fundamental rights and constitutional provisions",
    laws: [
      {
        id: "article-19",
        section: "Article 19",
        title: "Freedom of Speech",
        description: "Protection of freedom of speech and expression",
        content: "All citizens shall have the right to freedom of speech and expression.",
      },
      {
        id: "article-21", 
        section: "Article 21",
        title: "Right to Life",
        description: "Right to life and personal liberty",
        content: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
      },
      {
        id: "article-14",
        section: "Article 14", 
        title: "Equality",
        description: "Right to equality before law",
        content: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
      },
    ],
  },
  {
    id: "criminal",
    name: "Criminal Law",
    description: "Criminal offenses and penalties", 
    laws: [
      {
        id: "section-420",
        section: "Section 420",
        title: "Cheating", 
        description: "Dishonestly inducing delivery of property",
        content: "Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, shall be punished with imprisonment for a term which may extend to seven years, and shall also be liable to fine.",
      },
      {
        id: "section-302",
        section: "Section 302",
        title: "Murder",
        description: "Punishment for murder", 
        content: "Whoever commits murder shall be punished with death, or imprisonment for life, and shall also be liable to fine.",
      },
    ],
  },
  {
    id: "corporate",
    name: "Corporate Law", 
    description: "Business and corporate regulations",
    laws: [
      {
        id: "section-2-20",
        section: "Section 2(20)",
        title: "Company Definition",
        description: "Definition of company under Companies Act",
        content: "Company means a company incorporated under this Act or under any previous company law.",
      },
      {
        id: "section-164", 
        section: "Section 164",
        title: "Director Disqualification",
        description: "Disqualifications for appointment as director",
        content: "A person shall not be eligible for appointment as a director of a company, if he has been convicted by a court of any offence, whether involving moral turpitude or otherwise, and sentenced in respect thereof to imprisonment for not less than six months and a period of five years has not elapsed from the date of expiry of the sentence.",
      },
    ],
  },
];
