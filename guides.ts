import { urduGuidesTranslations } from "./guidesUrdu";

export interface ArticleSection {
  title: string;
  titleUr: string;
  content: string;
  contentUr: string;
  legalReference?: string;
}

export interface ArticleFaq {
  question: string;
  questionUr: string;
  answer: string;
  answerUr: string;
}

export interface ArticleStep {
  title: string;
  titleUr: string;
  desc: string;
  descUr: string;
}

export interface Article {
  id: string;
  category: string;
  categoryUr: string;
  parentSection: 'police' | 'court' | 'laws' | 'services';
  title: string;
  titleUr: string;
  shortDesc: string;
  shortDescUr: string;
  iconName: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  steps?: ArticleStep[];
  helplines?: { name: string; nameUr: string; number: string }[];
  relatedIds: string[];
}

const rawGuidesData: any[] = [
  {
    id: 'fir-guide',
    category: 'FIR Guide',
    parentSection: 'police',
    title: 'How to File a First Information Report (FIR)',
    shortDesc: 'Understand what an FIR is, who can file it, your rights, and step-by-step police procedures under Section 154 CrPC.',
    iconName: 'FileText',
    steps: [
      {
        title: 'Go to the Police Station',
        desc: 'Visit the local police station (Thana) having jurisdiction over the area where the crime occurred.'
      },
      {
        title: 'Provide the Statement',
        desc: 'Narrate the incident to the Station House Officer (SHO) or duty officer. This can be given orally or in written form.'
      },
      {
        title: 'Review and Verify',
        desc: 'The police officer must write down your oral statement. Listen to it carefully as it is read back, or read it yourself to ensure accuracy.'
      },
      {
        title: 'Sign the Document',
        desc: 'Sign the recorded statement. Under the law, the complainant must sign the written FIR report.'
      },
      {
        title: 'Get Your Free Copy',
        desc: 'The police must provide you with a certified copy of the FIR immediately, completely free of charge.'
      }
    ],
    sections: [
      {
        title: 'What is an FIR?',
        content: 'The First Information Report (FIR) is the earliest information about the commission of a cognizable offense recorded by the police. It sets the criminal law in motion. It is not an encyclopedic record of the crime, but a basic account of the incident containing the date, time, location, suspect details, and victim narrative.',
        legalReference: 'Section 154, Code of Criminal Procedure (CrPC) 1898'
      },
      {
        title: 'Cognizable vs. Non-Cognizable Offenses',
        content: 'Police can only file an FIR for "cognizable" offenses (crimes where the police can arrest suspects without a warrant, such as robbery, murder, kidnapping, or severe assault). For non-cognizable offenses (minor offenses like simple disputes), the police will record the details in the station diary (Roznamcha) but cannot investigate or make arrests without a court order.',
        legalReference: 'Section 4(f) & 4(n), CrPC 1898'
      },
      {
        title: 'What to do if Police Refuse to Register an FIR?',
        content: 'If the local police refuse to register your FIR, you have several legal remedies:\n\n1. **Approach High Police Officers**: Submit a written complaint to the Superintendent of Police (SP) or District Police Officer (DPO).\n2. **Justice of the Peace (Section 22-A / 22-B)**: File an application in the Sessions Court acting as the Justice of the Peace. The judge can order the police to immediately register the FIR if a cognizable offense is made out.\n3. **Writ Petition**: File a constitutional writ petition in the High Court for police negligence.',
        legalReference: 'Section 22-A & 22-B, CrPC 1898'
      },
      {
        title: 'Crucial Details to Include in an FIR',
        content: 'To build a strong case, ensure the following are clearly recorded:\n- Accurate date and time of the incident.\n- Precise location details.\n- Names or detailed physical descriptions of suspects.\n- Names of any eyewitnesses who saw the incident.\n- Sequential, logical description of how the crime took place.\n- Specific weapons used (if any).\n- Details of stolen property (if applicable).'
      }
    ],
    faqs: [
      {
        question: 'Does police charge any fee for writing an FIR?',
        answer: 'Absolutely not. Registering an FIR and obtaining a copy is 100% free under Section 154 CrPC.'
      },
      {
        question: 'Can a delay in filing an FIR harm my case?',
        answer: 'Yes, unnecessary delay can cause suspicion in court as it might suggest the story was fabricated. If there is a delay, explain the reason (such as seeking medical help first) inside the FIR statement.'
      },
      {
        question: 'What is a "Zero FIR"?',
        answer: 'If an emergency crime occurs, you can register an FIR at any police station regardless of jurisdiction. The station records it as a "Zero FIR" and then transfers it to the relevant police station.'
      }
    ],
    helplines: [
      { name: 'Police Helpline', number: '15' },
      { name: 'National Human Rights Commission', number: '1990' },
      { name: 'Punjab Police Complaints', number: '8787' }
    ],
    relatedIds: ['police-investigation', 'arrest', 'bail']
  },
  {
    id: 'police-investigation',
    category: 'Police Investigation',
    parentSection: 'police',
    title: 'The Police Investigation and Case File Process',
    shortDesc: 'Learn how police conduct investigations, use the Police Diary (Zimni), search houses, and handle physical vs judicial remand.',
    iconName: 'ShieldAlert',
    steps: [
      {
        title: 'Officer Appointment',
        desc: 'An Investigation Officer (IO) is formally assigned to the registered FIR case.'
      },
      {
        title: 'Crime Scene Visit',
        desc: 'The IO visits the location, secures evidence, draws a map (Naksha Mauqa), and records witness statements under Section 161 CrPC.'
      },
      {
        title: 'Recording Diaries (Zimni)',
        desc: 'The IO documents daily progress in chronological case diaries, which are submitted to the police hierarchy.'
      },
      {
        title: 'Final Challan (Section 173)',
        desc: 'Within 14 days, the police must compile the final investigation report (Challan) and submit it to the Magistrate.'
      }
    ],
    sections: [
      {
        title: 'Witness Statements (Section 161)',
        content: 'During an investigation, the police can summon and question anyone who knows about the case. These statements are written down under Section 161 of the CrPC. Crucially, statements made to the police are NOT admissible in court as direct evidence of guilt, but can be used to challenge witness consistency. A person has the right to refuse to answer questions that would incriminate them.',
        legalReference: 'Section 161, CrPC 1898; Article 43, Qanun-e-Shahadat Order 1984'
      },
      {
        title: 'Physical Remand vs. Judicial Remand',
        content: 'When a suspect is arrested, the police cannot keep them in custody for more than 24 hours without a Magistrate\'s permission. To keep them for questioning, police must request "Physical Remand".\n\n- **Physical Remand**: The suspect remains in police custody at the station for interrogation and recovery of evidence. The Magistrate can grant this in blocks, typically up to a maximum of 14 days.\n- **Judicial Remand**: The suspect is sent to jail (prison) to await trial. The police can no longer interrogate them without special judicial permission.',
        legalReference: 'Section 167 & 61, CrPC 1898'
      },
      {
        title: 'The Police Diary (Zimni)',
        content: 'Every investigation officer must maintain a daily record of their investigation. It contains the time of starting the search, places visited, statements recorded, and facts discovered. These diaries are confidential and are primarily used by the court to guide its inquiry, not as substantive evidence.',
        legalReference: 'Section 172, CrPC 1898'
      }
    ],
    faqs: [
      {
        question: 'Can the police search my house without a warrant?',
        answer: 'Generally, police need a search warrant from a magistrate. However, under Section 165 CrPC, if an officer believes evidence of a cognizable offense might be destroyed before a warrant is obtained, they can record their reasons in writing and conduct a search without a warrant, provided they immediately send a copy of the written reason to the nearest magistrate.'
      },
      {
        question: 'What is a "Challan"?',
        answer: 'A Challan is the official police report under Section 173 CrPC. It outlines the summary of evidence, accused persons in custody, absconders, and list of witnesses. It tells the court whether the police believe the suspect should be prosecuted.'
      }
    ],
    relatedIds: ['fir-guide', 'arrest', 'court-process']
  },
  {
    id: 'arrest',
    category: 'Arrest',
    parentSection: 'police',
    title: 'Your Legal Rights Upon Arrest',
    shortDesc: 'Understand constitutional protections, conditions for arrest without a warrant, and special rules for arresting women.',
    iconName: 'UserX',
    steps: [
      {
        title: 'Ask for the Reason',
        desc: 'You have a constitutional right to know the exact grounds of your arrest immediately.'
      },
      {
        title: 'Right to Counsel',
        desc: 'You have the right to consult and be defended by a legal practitioner (lawyer) of your choice.'
      },
      {
        title: '24-Hour Production Limit',
        desc: 'The police must present you before a Magistrate within 24 hours of your arrest (excluding travel time).'
      },
      {
        title: 'No Unnecessary Force',
        desc: 'You should not be subjected to more restraint or force than is strictly necessary to prevent escape.'
      }
    ],
    sections: [
      {
        title: 'Constitutional Protections (Article 10)',
        content: 'Article 10 of the Constitution of Pakistan guarantees fundamental protections against arbitrary arrest and detention. It mandates that no person shall be detained in custody without being informed of the grounds for arrest, nor shall they be denied the right to consult and be defended by a lawyer.',
        legalReference: 'Article 10, Constitution of Pakistan 1973'
      },
      {
        title: 'When Can Police Arrest Without a Warrant?',
        content: 'Under Section 54 of the CrPC, a police officer can arrest a person without a warrant under very specific circumstances, including:\n- Anyone who has been concerned in a cognizable offense.\n- Anyone in possession of housebreaking implements without lawful excuse.\n- Anyone proclaimed as an offender by the government.\n- Anyone in possession of stolen property suspected to be stolen.\n- Anyone obstructing a police officer in the execution of their duties.',
        legalReference: 'Section 54, CrPC 1898'
      },
      {
        title: 'Special Protections for Arresting Women',
        content: 'Pakistan\'s laws provide strict protections for female suspects:\n- Women cannot be arrested by male officers; a female police officer must make the arrest.\n- Women cannot be kept in a male police lockup; they must be kept in female-only cells or judicial custody (jail).\n- Searches of a woman must be done by another woman with strict regard to decency.\n- Arrests of women at night are highly restricted and generally require a special magistrate\'s permission.',
        legalReference: 'Section 52 & 167(2) Proviso, CrPC 1898'
      }
    ],
    faqs: [
      {
        question: 'Can police physically torture a suspect?',
        answer: 'Absolutely not. Torture or forced confessions are highly illegal under the Constitution (Article 14 - Inviolability of dignity of man) and the Torture and Custodial Death (Prevention and Punishment) Act. Any confession made under duress or police torture is legally invalid.'
      },
      {
        question: 'What is a search warrant?',
        answer: 'A search warrant is a written authorization issued by a Magistrate permitting police officers to search a specific location for documents, individuals, or stolen property.'
      }
    ],
    helplines: [
      { name: 'Legal Aid Society', number: '021-35630012' },
      { name: 'Human Rights Ministry Helpline', number: '1399' }
    ],
    relatedIds: ['fir-guide', 'bail', 'laws-ppc']
  },
  {
    id: 'bail',
    category: 'Bail',
    parentSection: 'police',
    title: 'A Guide to Bail and Pre-Arrest Protections',
    shortDesc: 'Everything you need to know about Bailable vs. Non-Bailable offenses, Pre-Arrest Bail, Post-Arrest Bail, and Bail Bonds.',
    iconName: 'Key',
    steps: [
      {
        title: 'Determine the Offense Type',
        desc: 'Check if the charge against you is bailable or non-bailable in the CrPC Schedule II.'
      },
      {
        title: 'Hire a Defense Lawyer',
        desc: 'Consult a criminal defense lawyer to draft a formal Bail Application specifying relevant legal grounds.'
      },
      {
        title: 'File the Application',
        desc: 'The lawyer submits the petition to the court (Sessions Court or High Court).'
      },
      {
        title: 'Submit Bail Bonds (Zamanat)',
        desc: 'If the court grants bail, you must submit surety bonds (usually property or cash guarantees) to secure release.'
      }
    ],
    sections: [
      {
        title: 'Bailable vs. Non-Bailable Offenses',
        content: '- **Bailable Offenses**: In minor crimes, bail is a matter of *right*. The police or court must release you upon presenting reasonable security.\n- **Non-Bailable Offenses**: In serious crimes (like murder, dacoity), bail is not a right but a *discretion of the court*. The court weighs evidence, flight risk, and severity of the crime before deciding.',
        legalReference: 'Section 496 & 497, CrPC 1898'
      },
      {
        title: 'Pre-Arrest Bail (Bail Before Arrest)',
        content: 'If you fear that you will be arrested in a false, malicious, or politically motivated case, you can apply for "Pre-Arrest Bail" (Protective/Anticipatory Zamanat). This keeps the police from arresting you. The court must be satisfied that the arrest is intended for humiliation or harassment, and that no prima facie case exists.',
        legalReference: 'Section 498, CrPC 1898'
      },
      {
        title: 'Post-Arrest Bail',
        content: 'If you have already been arrested, you apply for "Post-Arrest Bail" under Section 497. For offenses that do not fall under the "Prohibitory Clause" (crimes punishable with less than 10 years of imprisonment), the court generally favors granting bail. Even in serious crimes, bail can be granted for reasons of sickness, gender (women), or extreme delays in the trial.',
        legalReference: 'Section 497, CrPC 1898'
      },
      {
        title: 'The Prohibitory Clause of Bail',
        content: 'Under Section 497 CrPC, if an offense carries the death penalty, life imprisonment, or 10 years of imprisonment, it falls under the prohibitory clause. In these cases, bail is ordinarily refused unless there are exceptional grounds, such as "further inquiry" or the accused being a child or woman.'
      }
    ],
    faqs: [
      {
        question: 'What is a Surety Bond?',
        answer: 'A Surety Bond (Zamanat Nama) is a legal guarantee submitted by a citizen (the surety) pledging property documents or money. It guarantees that the accused will attend all court hearings. If the accused runs away, the state can seize the pledged property.'
      },
      {
        question: 'What is Transit Bail?',
        answer: 'If you are in one city (e.g., Lahore) and have a case registered against you in another (e.g., Karachi), you can get "Transit Bail" from the local court. This allows you a few days to safely travel to the relevant city\'s court to apply for pre-arrest bail without being arrested on the way.'
      }
    ],
    relatedIds: ['arrest', 'court-process', 'laws-ppc']
  },
  {
    id: 'court-process',
    category: 'Court Process',
    parentSection: 'court',
    title: 'The Criminal Trial and Court System in Pakistan',
    shortDesc: 'A clear guide on the hierarchy of courts, trial phases, framing of charges, evidence recording, and appeals.',
    iconName: 'Scale',
    steps: [
      {
        title: 'Filing of Challan',
        desc: 'Police submit the investigation report. The Court takes formal cognizance of the offense.'
      },
      {
        title: 'Supply of Copies',
        desc: 'The accused is provided copies of the FIR, Challan, and witness statements.'
      },
      {
        title: 'Framing of Charge (Fard-e-Jurm)',
        desc: 'The judge formally reads the charges to the accused. The accused pleads "Guilty" or "Not Guilty" (claims trial).'
      },
      {
        title: 'Prosecution Evidence',
        desc: 'The state examines its witnesses. The defense lawyer cross-examines (Jarah) each witness.'
      },
      {
        title: 'Statement of Accused',
        desc: 'The suspect records their statement under Section 342 CrPC without oath, answering court questions.'
      },
      {
        title: 'Defense Evidence & Arguments',
        desc: 'The defense presents witnesses (if any). Both lawyers present final verbal and written arguments.'
      },
      {
        title: 'Judgment',
        desc: 'The judge pronounces the verdict (Acquittal or Conviction with Sentence).'
      }
    ],
    sections: [
      {
        title: 'Hierarchy of Courts in Pakistan',
        content: 'Pakistan\'s judicial system has a clear hierarchy:\n\n1. **Supreme Court of Pakistan**: The highest court, handling constitutional interpretation and final appeals.\n2. **High Courts**: One in each province (Lahore, Karachi, Peshawar, Quetta) and Islamabad, handling major appeals and writ petitions.\n3. **District & Sessions Courts**: Located in every district, handling serious crimes (murder, major theft).\n4. **Magistrate Courts**: Handling minor and medium offenses (theft, forgery, simple fights). Magistrates are categorized as Class I, II, or III based on sentencing powers.',
        legalReference: 'Article 175, Constitution of Pakistan 1973'
      },
      {
        title: 'Role of a Prosecutor vs. Defense Lawyer',
        content: '- **Public Prosecutor**: A government-appointed lawyer who represents the state (since crimes are considered offenses against society). Their duty is to seek justice, not just convictions.\n- **Defense Lawyer**: Hired by the accused to protect their constitutional rights and argue their innocence or highlight cracks in the prosecution\'s case.'
      },
      {
        title: 'What Happens During Cross-Examination (Jarah)?',
        content: 'Cross-examination is the most critical phase of a trial. The defense lawyer questions the prosecution witnesses to test their truthfulness, memory, and credibility. Under the law, a witness can be questioned about their character, past statements, or any bias they might have against the accused.',
        legalReference: 'Article 131 to 140, Qanun-e-Shahadat Order 1984'
      }
    ],
    faqs: [
      {
        question: 'What is a "Saman" (Summon)?',
        answer: 'A summon is a formal written order issued by a court directing a person to appear as a witness or accused on a specific date. Disobeying a court summon is a criminal offense.'
      },
      {
        question: 'Can I appeal against a court judgment?',
        answer: 'Yes. If convicted by a Magistrate, you can appeal to the Sessions Court. If convicted by the Sessions Court, you appeal to the High Court. Appeals must be filed within strict statutory timelines (usually 7, 30, or 60 days).'
      }
    ],
    relatedIds: ['laws-crpc', 'laws-ppc', 'bail']
  },
  {
    id: 'laws-crpc',
    category: 'Criminal Procedure Code',
    parentSection: 'court',
    title: 'Understanding the Code of Criminal Procedure (CrPC)',
    shortDesc: 'A comprehensive primer on the CrPC 1898—the legal engine that runs all criminal investigations and trials in Pakistan.',
    iconName: 'BookOpen',
    sections: [
      {
        title: 'What is the CrPC?',
        content: 'The Code of Criminal Procedure (CrPC), enacted in 1898, is a procedural law. While the Pakistan Penal Code (PPC) defines *what* crimes are and *what* their punishments are, the CrPC provides the *machinery* to investigate those crimes, arrest suspects, collect evidence, grant bail, and conduct trials in courts.',
        legalReference: 'Code of Criminal Procedure (Act V of 1898)'
      },
      {
        title: 'The Code\'s Schedules and Forms',
        content: 'The CrPC contains multiple schedules. The most famous is **Schedule II**, which acts as a master matrix for all offenses under the PPC. It specifies:\n- Whether the offense is Cognizable or Non-Cognizable.\n- Whether it is Bailable or Non-Bailable.\n- Whether it is Compoundable (compromise is allowed) or Non-Compoundable.\n- Which specific court has the authority to try the case.'
      },
      {
        title: 'Key Provisions in the CrPC',
        content: 'Some of the most important sections frequently cited in Pakistan are:\n- **Section 154**: Registration of FIR.\n- **Section 54**: Arrest without a warrant.\n- **Section 103**: Rules for searching homes in the presence of local witnesses.\n- **Section 167**: Procedure for remand.\n- **Section 173**: The police Challan report.\n- **Section 497**: Grant of bail in non-bailable cases.\n- **Section 561-A**: Inherent powers of the High Court to prevent abuse of the judicial process.'
      }
    ],
    faqs: [
      {
        question: 'What is a "Compoundable Offense"?',
        answer: 'Under Section 345 CrPC, compoundable offenses are crimes where the victim and the accused can legally reach a compromise or forgive each other, leading to the acquittal of the accused (e.g., simple hurt, defamation, and some property disputes).'
      },
      {
        question: 'What does "Section 144" mean?',
        answer: 'Section 144 of the CrPC allows the District Administration (DC) to issue temporary orders banning public gatherings, protests, or carrying weapons in public to prevent immediate danger, riots, or public disturbance.'
      }
    ],
    relatedIds: ['court-process', 'laws-ppc', 'fir-guide']
  },
  {
    id: 'laws-ppc',
    category: 'Pakistan Penal Code',
    parentSection: 'laws',
    title: 'An Introduction to the Pakistan Penal Code (PPC)',
    shortDesc: 'Learn the primary penal law of Pakistan—defining major offenses, theft, murder (Qisas & Diyat), fraud, and their legal punishments.',
    iconName: 'BookMarked',
    sections: [
      {
        title: 'History and Scope of the PPC',
        content: 'The Pakistan Penal Code (PPC), drafted in 1860, is the substantive criminal law of Pakistan. It lists hundreds of offenses, defines what actions constitute a crime, and details the corresponding penalties (imprisonment, fines, or death). It covers crimes against the state, public tranquility, human body, property, and reputation.',
        legalReference: 'Pakistan Penal Code (Act XLV of 1860)'
      },
      {
        title: 'Understanding Qisas and Diyat (Chapter XVI)',
        content: 'In 1990, Islamic criminal laws of Qisas and Diyat were integrated into the PPC:\n\n- **Qisas (Retribution)**: Equal punishment matching the crime (e.g., life for life, eye for eye). It applies under strict evidentiary standards.\n- **Diyat (Blood Money)**: Monetary compensation paid by the offender to the victim\'s family. The minimum rate is set annually by the federal government (equal to 30,630 grams of silver).\n- **Arsh & Daman**: Monetary compensations paid for causing specific bodily injuries (like losing a finger, tooth, or causing scars).',
        legalReference: 'Sections 299 to 338, PPC 1860'
      },
      {
        title: 'Common Penal Code Sections Cited in Pakistan',
        content: 'Here are some commonly discussed PPC sections:\n- **Section 302**: Punishment for murder (Qatl-i-Amd).\n- **Section 379 & 380**: Theft (in houses or public space).\n- **Section 420**: Cheating and dishonestly inducing delivery of property (fraud).\n- **Section 489-F**: Issuing a dishonest cheque that bounces (dishonored cheque).\n- **Section 506**: Criminal intimidation (threatening someone with harm).'
      }
    ],
    faqs: [
      {
        question: 'What is the punishment for bouncing a cheque under Section 489-F?',
        answer: 'Writing a cheque while knowing your bank account doesn\'t have enough funds is a criminal offense under Section 489-F. It carries a punishment of up to 3 years of imprisonment, a fine, or both.'
      },
      {
        question: 'What is the difference between "Theft" (Chori) and "Robbery" (Dacoity)?',
        answer: 'Theft is secretly taking someone\'s property without consent. Robbery (Section 390) is theft committed by using force, violence, or immediate threat of death/hurt. Dacoity (Section 391) is robbery committed jointly by 5 or more people.'
      }
    ],
    relatedIds: ['laws-crpc', 'court-process', 'laws-family']
  },
  {
    id: 'laws-family',
    category: 'Family Laws',
    parentSection: 'laws',
    title: 'Marriage, Divorce, and Custody Laws in Pakistan',
    shortDesc: 'Navigate family laws in Pakistan including Nikahnama rights, Divorce/Khula, child custody guidelines, and maintenance claims.',
    iconName: 'Heart',
    steps: [
      {
        title: 'Read the Nikahnama',
        desc: 'Before signing, carefully read all 25 columns of the Nikahnama. Pay specific attention to Column 18 (Delegated Right of Divorce) and Column 13-16 (Mehr/Dower details).'
      },
      {
        title: 'Register the Nikah',
        desc: 'Ensure the Nikah Khawan registers the marriage certificate with the local Union Council immediately.'
      },
      {
        title: 'Maintenance Filing',
        desc: 'If a husband fails to support his wife or children, they can file a maintenance suit in the Family Court.'
      },
      {
        title: 'Arbitration Council',
        desc: 'For divorce or polygamy disputes, the local Union Council forms an Arbitration Council to seek reconciliation before issuing final certificates.'
      }
    ],
    sections: [
      {
        title: 'The Nikahnama and Women\'s Rights',
        content: 'The Nikahnama is a legally binding contract, not just a religious ritual. Crucial columns include:\n- **Column 13-16 (Dower/Mehr)**: The financial security promised by the husband. It can be Prompt (payable immediately) or Deferred (payable upon death or divorce).\n- **Column 18 (Talaq-e-Tafweez)**: The husband can delegate the right of divorce to the wife. If this column is checked "Yes", the wife can divorce her husband easily without going to court.\n- **Column 19**: Any special conditions (e.g., restricting the husband from taking a second wife without permission).',
        legalReference: 'Muslim Family Laws Ordinance (MFLO) 1961'
      },
      {
        title: 'Talaq (Divorce) vs. Khula',
        content: '- **Talaq**: Initiated by the husband. Under Section 7 of the MFLO, the husband must send a written notice of divorce to the local Union Council Chairman and a copy to the wife. A 90-day reconciliation period begins, after which the Union Council issues a Divorce Effectiveness Certificate.\n- **Khula**: Initiated by the wife through court. If Column 18 of her Nikahnama is blank, she must file a Khula suit in the Family Court. She has a constitutional right to Khula, but she usually must surrender her deferred Mehr or a portion of her dower in return.',
        legalReference: 'Section 7 & 8, MFLO 1961; Family Courts Act 1964'
      },
      {
        title: 'Child Custody (Hizanat) Rules',
        content: 'In custody disputes, the absolute paramount consideration is the **welfare of the minor**. Generally, under Islamic law principles adopted by courts:\n- The mother has the right to custody of young children (boys until age 7, girls until puberty).\n- However, the father remains the natural guardian responsible for all financial maintenance of the children.\n- Courts can alter these rules if it is proven that either parent is unfit, abusive, or if the child\'s health/education would suffer.',
        legalReference: 'Guardians and Wards Act 1890'
      }
    ],
    faqs: [
      {
        question: 'Is a verbal divorce valid in Pakistan?',
        answer: 'While legally debated under pure religious law, under statutory law (Section 7 MFLO), a divorce is NOT legally effective until a written notice is sent to the Union Council and the 90-day statutory period expires. Courts heavily penalize failure to notify the Union Council.'
      },
      {
        question: 'What is "Nan-Nafqah" (Maintenance)?',
        answer: 'It is the absolute legal duty of a husband to provide food, shelter, clothing, and medical expenses to his wife and children. If he refuses, the wife can file a suit, and courts can order immediate monthly maintenance payments.'
      }
    ],
    relatedIds: ['laws-ppc', 'services-nadra', 'court-process']
  },
  {
    id: 'services-nadra',
    category: 'NADRA',
    parentSection: 'services',
    title: 'NADRA Services: CNIC, FRC, and Corrections',
    shortDesc: 'A complete checklist for obtaining your Smart CNIC, Family Registration Certificate (FRC), correcting data, and online portal guides.',
    iconName: 'CreditCard',
    steps: [
      {
        title: 'Choose the Service Channel',
        desc: 'Decide whether to visit a physical NADRA Executive Center or use the online "Pak-Identity" web/mobile portal.'
      },
      {
        title: 'Gather Required Documents',
        desc: 'Prepare matric certificate, parents\' CNICs, birth certificate, or marriage certificate depending on the request.'
      },
      {
        title: 'Token & Biometrics',
        desc: 'At the office, get a token, capture your fingerprints, facial photo, and digital signature.'
      },
      {
        title: 'Data Verification',
        desc: 'Verify all data on the computer screen before the officer submits. Any typo here can take months to correct!'
      },
      {
        title: 'Delivery tracking',
        desc: 'Receive your tracking ID. Send an SMS with your tracking ID to 8400 to track the card printing status.'
      }
    ],
    sections: [
      {
        title: 'Smart CNIC vs. Simple CNIC',
        content: 'NADRA now primarily issues the Smart National Identity Card (SNIC). It contains a secure electronic chip hosting biometric data, preventing identity theft, and allowing integration with digital government systems, voting registries, and banking systems. It has a validity of 10 years (or lifetime for senior citizens aged 65+).',
        legalReference: 'National Database and Registration Authority (NADRA) Ordinance 2000'
      },
      {
        title: 'What is a Family Registration Certificate (FRC)?',
        content: 'An FRC is a crucial document showing your family structure. It is required for visas, inheritance, and legal matters. It can be categorized as:\n- **By Birth**: Shows you, your parents, and siblings.\n- **By Marriage**: Shows you, your spouse, and children.\n- *Tip*: FRC can be generated online in PDF format within 15 minutes through the Pak-Identity portal for a small fee.'
      },
      {
        title: 'How to Correct Errors on Your CNIC?',
        content: 'Correcting a CNIC name, age, or parentage has strict requirements:\n- **Name Correction**: Requires educational certificates (Matric/O-Level) or a gazette notification.\n- **Date of Birth (DOB) Correction**: NADRA allows correction of DOB only once, and it must match your matriculation certificate or institutional birth record. If the difference is more than 5 years, a medical board examination may be required.\n- **Marital Status**: Married women can change their husband\'s name on CNIC by presenting a registered Nikahnama.'
      }
    ],
    faqs: [
      {
        question: 'How do I check if my CNIC is registered with NADRA?',
        answer: 'Send your CNIC number (without dashes) via SMS to 7000. You will receive a verification reply detailing your name and family tree links.'
      },
      {
        question: 'What is the "Pak-Identity" app?',
        answer: 'It is NADRA\'s official mobile application that allows citizens to apply for CNIC renewals, FRCs, and modify marital status entirely from home, using the phone camera to capture biometric fingerprints.'
      }
    ],
    helplines: [
      { name: 'NADRA Toll-Free', number: '111-786-100' },
      { name: 'NADRA Mobile Help', number: '1777' }
    ],
    relatedIds: ['services-passport', 'laws-family', 'services-licence']
  },
  {
    id: 'services-passport',
    category: 'Passport',
    parentSection: 'services',
    title: 'How to Apply for a Pakistani Passport',
    shortDesc: 'Understand fees, online e-Passport features, required documents for minors/adults, and delivery categories.',
    iconName: 'Compass',
    steps: [
      {
        title: 'Pay the Fee',
        desc: 'Pay the passport fee beforehand using the "Asaan Passport" mobile app or designated banks. Keep the digital receipt.'
      },
      {
        title: 'Visit the Passport Office',
        desc: 'Go to the Regional Passport Office. No appointment is needed, but arriving early is recommended.'
      },
      {
        title: 'Biometric Capture',
        desc: 'Move through counter 1 to capture your high-quality fingerprints and digital facial photograph.'
      },
      {
        title: 'Data Entry & Interview',
        desc: 'The officer enters your details. You will have a short interview with the Assistant Director to verify your identity and sign the application form.'
      },
      {
        title: 'Collection',
        desc: 'Collect your passport on the scheduled date by bringing your original CNIC and fee receipt.'
      }
    ],
    sections: [
      {
        title: 'Required Documents',
        content: '**For Adults (18+ years)**:\n- Original valid CNIC or Smart Card.\n- Copy of CNIC.\n- Bank fee receipt.\n- Old passport (if renewing).\n\n**For Minors (Under 18 years)**:\n- Original NADRA Birth Certificate or Child Registration Certificate (B-Form).\n- Copies of parents\' CNICs.\n- Parents must be physically present at the office.',
        legalReference: 'Passport Act 1974'
      },
      {
        title: 'Passport Validity and Fee Categories',
        content: 'Passports are issued with either **5-year** or **10-year** validity, with pages of 36, 72, or 100 pages depending on travel frequency:\n\n- **Normal Processing**: Delivered in approximately 10 to 15 working days.\n- **Urgent Processing**: Delivered in 4 to 5 working days.\n- **Fast Track Processing**: Delivered in 2 working days (available in major cities).'
      },
      {
        title: 'The New e-Passport (Electronic Passport)',
        content: 'Pakistan has introduced the e-Passport featuring a contactless microprocessor chip embedded in the title page. The chip contains biometric data, digital signature, and security protocols compliant with ICAO standards. It allows faster immigration clearance through e-gates at international airports.'
      }
    ],
    faqs: [
      {
        question: 'Can I apply for a Pakistani passport renewal online?',
        answer: 'Yes, if you already hold a machine-readable passport and only need a renewal due to expiry or pages filling up, you can apply entirely online via the official Directorate General of Immigration & Passports web portal.'
      },
      {
        question: 'What if I lose my passport?',
        answer: 'If you lose your passport, you must first file a police report (FIR) at the local police station, then visit the passport office. A special double fee is charged for first-time lost passports.'
      }
    ],
    relatedIds: ['services-nadra', 'services-licence']
  },
  {
    id: 'services-licence',
    category: 'Driving Licence',
    parentSection: 'services',
    title: 'Driving Licence: Getting Your Learner and Permanent Permit',
    shortDesc: 'Your road map to obtaining a legal driving licence in Punjab, Sindh, KPK, or Islamabad. Test guidelines and renewals.',
    iconName: 'Award',
    steps: [
      {
        title: 'Get a Learner Permit',
        desc: 'Apply for a Learner Permit at any traffic police center or online (DLIMS portal) by submitting your CNIC and a small fee.'
      },
      {
        title: 'Observe the 42-Day Waiting Period',
        desc: 'By law, you must practice driving for at least 42 days under the supervision of a licensed driver before taking the test.'
      },
      {
        title: 'Take the Sign/Theory Test',
        desc: 'Take the computerized or physical test identifying traffic signs, symbols, and basic safety rules.'
      },
      {
        title: 'Take the Practical Driving Test',
        desc: 'Drive a car through an L-shaped track or parallel parking cones without touching them under the gaze of a traffic inspector.'
      },
      {
        title: 'Receive Your Licence',
        desc: 'If you pass, your permanent driving licence is printed and posted to your home address.'
      }
    ],
    sections: [
      {
        title: 'Licence Types and Eligibility',
        content: '- **Motorcycle/Motorcar**: Minimum age 18 years.\n- **Light Transport Vehicle (LTV)**: For driving commercial cars, vans, and pickups. Minimum age 21 years; requires holding a car licence for at least 1 year.\n- **Heavy Transport Vehicle (HTV)**: For driving trucks and buses. Minimum age 22 years.\n- **International Driving Permit**: Allows you to drive in foreign countries that signed the UN Convention. Requires a valid local permanent driving licence.',
        legalReference: 'Provincial Motor Vehicles Ordinance 1965'
      },
      {
        title: 'Computerized Sign Test Tips',
        content: 'To pass the theory sign test, you must correctly identify safety signs, warning signs, and regulatory signs. Common signs include:\n- **Mandatory Signs (Red circles)**: MUST be obeyed (e.g., Stop, Speed Limit, No Entry).\n- **Warning Signs (Triangles)**: Warn of hazards ahead (e.g., Sharp curve, slippery road, school crossing).\n- **Informational Signs (Blue/Green rectangles)**: Guide drivers (e.g., Hospital, Parking, Fuel Station).'
      },
      {
        title: 'DLIMS Online Portals',
        content: 'Provincial governments have digitalized licensing systems, such as **DLIMS** (Driving License Information Management System) in Punjab. You can check your license points, verify authenticity, and apply for renewals online without standing in queues.'
      }
    ],
    faqs: [
      {
        question: 'How long is a permanent driving licence valid?',
        answer: 'A permanent driving licence in Pakistan is usually valid for 5 years, after which it can be easily renewed online or at a Khidmat Markaz by submitting a medical fitness certificate.'
      },
      {
        question: 'What if I fail the practical driving test?',
        answer: 'If you fail the practical test, don\'t worry. You can re-apply and take the test again after a waiting period of 42 days.'
      }
    ],
    relatedIds: ['services-traffic', 'services-nadra']
  },
  {
    id: 'services-traffic',
    category: 'Traffic Rules',
    parentSection: 'services',
    title: 'Traffic Rules, Challans, and Safety Regulations',
    shortDesc: 'A guide to avoiding heavy traffic challans, understanding point deduction systems, and safety standards.',
    iconName: 'Milestone',
    sections: [
      {
        title: 'Major Traffic Violations and Safety Limits',
        content: 'Road safety laws are strictly enforced in major cities (by Lahore Traffic Police, Karachi Traffic Police, National Highways & Motorways Police). Common rules include:\n- **Seatbelts**: Compulsory for driver and front seat passenger.\n- **Helmets**: Absolutely mandatory for both motorcycle rider and pillion passenger (double-sawari).\n- **Mobile Phone Usage**: Strictly illegal to use or hold a mobile phone while driving.\n- **Speed Limits**: Strictly enforced via speed cameras and radar. General city limit is 50-60 km/h, motorways are 120 km/h.',
        legalReference: 'Provincial Motor Vehicles Rules 1969'
      },
      {
        title: 'How to Pay Traffic Challans?',
        content: 'Pakistan has transitioned to digital e-challan systems. If you get a challan:\n1. You will receive an SMS or a paper slip from the officer.\n2. Do NOT pay cash directly to the officer. It is highly illegal.\n3. Pay the fine electronically using **EasyPaisa**, **JazzCash**, **HBL Mobile App**, or any designated bank.\n4. Show the electronic digital receipt to the officer to retrieve your seized documents (CNIC/Licence).'
      },
      {
        title: 'Motorway Police (NHMP) Standards',
        content: 'The National Highways and Motorways Police (NHMP) maintain international standards of safety. They strictly enforce lane discipline, vehicle fitness, load limits, and issue heavy challans for over-speeding or sleepy driving. If your vehicle breaks down on the motorway, pull over to the emergency lane and dial **130** for immediate roadside assistance.'
      }
    ],
    faqs: [
      {
        question: 'What is an E-Challan?',
        answer: 'In cities like Lahore and Islamabad, safe city cameras automatically photograph vehicles violating traffic signals or speed limits. An "E-Challan" is sent directly to the home address of the vehicle owner registered in the excise database.'
      },
      {
        question: 'What is the helpline for Motorway assistance?',
        answer: 'Dial 130 on your mobile phone from anywhere in Pakistan for the Motorways & Highways Rescue and Assistance service.'
      }
    ],
    helplines: [
      { name: 'Motorway Police Help', number: '130' },
      { name: 'Traffic Police Helpline', number: '1915' }
    ],
    relatedIds: ['services-licence', 'services-nadra']
  },
  {
    id: 'laws-qso',
    category: 'Qanun-e-Shahadat Order',
    parentSection: 'laws',
    title: 'Qanun-e-Shahadat Order (QSO) 1984 & Evidence Law',
    shortDesc: 'Understand the core principles of evidence admissibility, witness qualifications, digital evidence legality under Article 164, and burden of proof in Pakistan.',
    iconName: 'Scale',
    steps: [
      {
        title: 'Determine Competence of Witness',
        desc: 'Assess whether the witness satisfies the basic qualifications under Article 3 of the QSO.'
      },
      {
        title: 'Identify Evidence Type',
        desc: 'Differentiate between Direct Oral Evidence and Documentary Evidence (Primary vs Secondary).'
      },
      {
        title: 'Incorporate Modern Devices',
        desc: 'Leverage modern technology like video recordings, audio transcripts, or digital prints under Article 164.'
      },
      {
        title: 'Establish Burden of Proof',
        desc: 'Submit logical evidence to satisfy the burden of proof which legally rests on the party asserting the facts.'
      }
    ],
    sections: [
      {
        title: 'Overview of the QSO / قانونِ شہادت کا جائزہ',
        content: 'English Explanation:\nThe Qanun-e-Shahadat Order (QSO) 1984 governs the law of evidence in Pakistan. It outlines how facts are proved in a court of law, what kinds of evidence are admissible, and who is competent to testify. The QSO replaced the old Evidence Act of 1872 to align legal proceedings with Islamic principles of justice.\n\nاردو وضاحت:\nقانونِ شہادت آرڈر 1984 پاکستان میں گواہی اور شواہد کے قوانین کو چلاتا ہے۔ یہ بتاتا ہے کہ عدالت میں حقائق کو کیسے ثابت کیا جائے گا، کس قسم کے شواہد قبول کیے جائیں گے اور کون گواہی دینے کا اہل ہے۔ یہ قانون برطانوی دور کے ایویڈینس ایکٹ 1872 کی جگہ نافذ کیا گیا تاکہ اسے اسلامی اصولوں کے مطابق بنایا جا سکے۔',
        legalReference: 'Qanun-e-Shahadat Order 1984 (Presidential Order No. 10 of 1984)'
      },
      {
        title: 'Competence of Witnesses / گواہ کی اہلیت',
        content: 'English Explanation:\nUnder Article 3 of the QSO, all persons are competent to testify unless the court considers they are prevented from understanding the questions put to them by reason of tender years (childhood), extreme old age, disease of body or mind, or any other cause. The court must determine competence in accordance with the injunctions of Islam.\n\nاردو وضاحت:\nقانونِ شہادت کے دفعہ (آرٹیکل) 3 کے مطابق، ہر شخص گواہی دینے کی صلاحیت رکھتا ہے بشرطیکہ وہ کم عمری، شدید بڑھاپے، یا ذہنی و جسمانی بیماری کی وجہ سے سوالات سمجھنے اور ان کے درست جواب دینے سے قاصر نہ ہو۔ عدالت گواہ کی حتمی اہلیت کا تعین اسلامی احکامات کی روشنی میں کرتی ہے۔',
        legalReference: 'Article 3, QSO 1984'
      },
      {
        title: 'Oral vs. Documentary Evidence / زبانی اور دفتری شہادت',
        content: 'English Explanation:\nFacts can be proved by either oral or documentary evidence. Oral evidence must always be direct (e.g., if it refers to a fact which could be seen, it must be the evidence of a witness who says he saw it). Documentary evidence can be Primary (the original document itself) or Secondary (certified copies, photocopies, or oral accounts of the content under specific exceptional conditions).\n\nاردو وضاحت:\nحقائق کو زبانی یا تحریری (دستاویزی) شہادت سے ثابت کیا جا سکتا ہے۔ زبانی گواہی کا ہمیشہ "براہ راست" (Direct) ہونا ضروری ہے، یعنی گواہ نے خود وہ واقعہ دیکھا یا سنا ہو۔ تحریری شواہد بنیادی (اصل دستاویز) یا ثانوی (تصدیق شدہ کاپیاں، فوٹو کاپی یا مخصوص حالات میں زبانی تفصیل) ہو سکتے ہیں۔',
        legalReference: 'Article 71 & 72, QSO 1984'
      },
      {
        title: 'Legality of Modern Digital Evidence / جدید آلات اور ڈیجیٹل شواہد کی قانونی حیثیت',
        content: 'English Explanation:\nArticle 164 of the QSO provides a revolutionary window for modern technology. The court may allow evidence that becomes available through modern devices or techniques, such as CCTV footage, audio recordings, mobile screenshots, email logs, and DNA testing. This digital evidence is subject to strict forensic verification to prevent tampering.\n\nاردو وضاحت:\nقانونِ شہادت کا آرٹیکل 164 جدید ٹیکنالوجی کو عدالت میں پیش کرنے کی اجازت دیتا ہے۔ عدالت جدید آلات جیسے سی سی ٹی وی (CCTV) فوٹیج، موبائل فون کی گفتگو کی ریکارڈنگ، اسکرین شاٹس، ای میلز، اور ڈی این اے ٹیسٹ کو بطور ثبوت قبول کر سکتی ہے۔ تاہم، ان شواہد کی فارنزک تصدیق لازمی ہوتی ہے تاکہ ان میں ردوبدل نہ کیا گیا ہو۔',
        legalReference: 'Article 164, QSO 1984'
      },
      {
        title: 'Burden of Proof / بارِ ثبوت کی ذمہ داری',
        content: 'English Explanation:\nThe burden of proof refers to the legal obligation to prove a fact in court. Under Article 117, whoever desires any court to give judgment as to any legal right or liability dependent on the existence of facts which he asserts, must prove that those facts exist. In criminal trials, the burden of proving the guilt of the accused beyond reasonable doubt always lies on the prosecution.\n\nاردو وضاحت:\nبارِ ثبوت سے مراد عدالت میں کسی دعوے یا حقیقت کو سچ ثابت کرنے کی قانونی ذمہ داری ہے۔ آرٹیکل 117 کے تحت، جو کوئی بھی عدالت سے اپنے حق میں فیصلہ چاہتا ہے، اسے اپنے بیان کردہ حقائق کو خود ثابت کرنا ہوگا۔ فوجداری مقدمات میں ملزم کا جرم ثابت کرنے کی تمام تر ذمہ داری ہمیشہ استغاثہ (سرکار) پر ہوتی ہے۔',
        legalReference: 'Article 117, QSO 1984'
      }
    ],
    faqs: [
      {
        question: 'Who can be a competent witness in a Pakistani court?',
        answer: 'Any person who can understand questions and give logical, rational answers is competent. There is no restriction of gender or religion for basic competence, though the court evaluates witness credibility strictly.'
      },
      {
        question: 'Is a WhatsApp voice note or message admissible in court?',
        answer: 'Yes, under Article 164 of the QSO 1984, digital recordings and messaging logs are admissible, provided they are authenticated through certified forensic labs to prove they have not been altered or fabricated.'
      },
      {
        question: 'What is meant by Burden of Proof in criminal cases?',
        answer: 'In criminal cases, the accused is presumed innocent until proven guilty. The burden is entirely on the prosecution (police/state) to prove guilt. The defense only needs to highlight reasonable doubts in the prosecution\'s story.'
      }
    ],
    relatedIds: ['court-process', 'laws-crpc', 'laws-ppc']
  },
  {
    id: 'laws-peca',
    category: 'Cyber Crime',
    parentSection: 'laws',
    title: 'Cyber Crime, Online Fraud, and PECA 2016 Guidelines',
    shortDesc: 'Learn about legal boundaries regarding cyber crimes, online harassment, identity theft, financial spamming, and the procedure to register a complaint with the FIA Cyber Crime Wing.',
    iconName: 'ShieldAlert',
    steps: [
      {
        title: 'Secure the Evidence',
        desc: 'Take screenshots, record URLs, save emails, or preserve chat logs immediately. Do not delete any messages.'
      },
      {
        title: 'File Online Complaint',
        desc: 'Visit the official Federal Investigation Agency (FIA) NR3C website and submit an online cyber crime complaint.'
      },
      {
        title: 'Visit FIA Circle office',
        desc: 'Bring a printed copy of your complaint, evidence sheets, and your original CNIC to the regional FIA Cyber Crime Wing.'
      },
      {
        title: 'Inquiry and FIR',
        desc: 'FIA officials will conduct a technical inquiry. If a prima facie offense under PECA is established, they register an FIR and arrest the suspect.'
      }
    ],
    sections: [
      {
        title: 'The Prevention of Electronic Crimes Act (PECA) 2016 / سائبر کرائم قانون کا تعارف',
        content: 'English Explanation:\nPECA is the comprehensive law in Pakistan enacted to prevent and prosecute electronic crimes. It criminalizes unauthorized access to data, online financial fraud, cyber-terrorism, identity theft, electronic forgery, and online harassment, protecting the digital lives of Pakistani citizens.\n\nاردو وضاحت:\nپریونشن آف الیکٹرانک کرائمز ایکٹ (PECA) 2016 پاکستان کا وہ بنیادی قانون ہے جو انٹرنیٹ اور الیکٹرانک آلات کے ذریعے ہونے والے جرائم کی روک تھام اور سزاؤں کا تعین کرتا ہے۔ یہ قانون ڈیٹا تک غیر قانونی رسائی، آن لائن مالیاتی دھوکہ دہی، شناخت کی چوری، اور آن لائن ہراساں کرنے جیسے جرائم پر قابو پاتا ہے۔',
        legalReference: 'Prevention of Electronic Crimes Act (PECA) 2016'
      },
      {
        title: 'Online Harassment and Defamation / آن لائن ہراساں کرنا اور بلیک میلنگ',
        content: 'English Explanation:\nSection 20 of PECA deals with offenses against the dignity of a natural person (online defamation/abuse). Section 21 criminalizes the non-consensual transmission of intimate photos or videos (cyber stalking, blackmailing, or morphing). The law imposes heavy prison sentences and massive fines on perpetrators.\n\nاردو وضاحت:\nپیکا (PECA) کی دفعہ 20 کسی بھی شخص کی عزت اور وقار کو آن لائن مجروح کرنے (بدنامی یا گالی گلوچ) سے متعلق ہے۔ دفعہ 21 کے تحت کسی کی مرضی کے بغیر اس کی ذاتی، نازیبا تصاویر یا ویڈیوز شیئر کرنا، بلیک میل کرنا یا ہراساں کرنا ایک سنگین جرم ہے جس پر سخت قید اور بھاری جرمانے عائد ہوتے ہیں۔',
        legalReference: 'Section 20 & 21, PECA 2016'
      },
      {
        title: 'Identity Theft and Financial Fraud / شناخت کی چوری اور آن لائن فراڈ',
        content: 'English Explanation:\nSection 13 of PECA makes identity theft a punishable offense (using another person\'s identity information like CNIC, photo, or name without authorization). Online banking scams, phishing, and fake investment schemes are prosecuted under electronic forgery and fraud provisions.\n\nاردو وضاحت:\nپیکا قانون کی دفعہ 13 کے تحت شناخت کی چوری (کسی دوسرے شخص کی معلومات جیسے شناختی کارڈ نمبر، نام یا تصویر کا غلط استعمال) ایک جرم ہے۔ بینکنگ فراڈ، فیس بک یا واٹس ایپ پر جھوٹے اکاونٹ بنا کر لوگوں کو لوٹنا الیکٹرانک جعل سازی کے زمرے میں آتا ہے جس پر سخت کارروائی کی جاتی ہے۔',
        legalReference: 'Section 13, PECA 2016'
      },
      {
        title: 'How to File an Official Cyber Crime Complaint / سائبر کرائم کی شکایت درج کروانے کا طریقہ',
        content: 'English Explanation:\nThe FIA (Federal Investigation Agency) has a specialized wing named NR3C (National Response Centre for Cyber Crimes) dedicated to handling digital offenses. Complaints can be filed through their online portal, email, or by physically visiting their offices situated in major divisions.\n\nاردو وضاحت:\nایف آئی اے (FIA) کا ایک خصوصی ونگ "نیشنل رسپانس سینٹر فار سائبر کرائمز" (NR3C) اس قسم کے الیکٹرانک جرائم سے نمٹتا ہے۔ شہری آن لائن پورٹل پر جا کر، ای میل کے ذریعے یا اپنے شہر میں موجود ایف آئی اے کے دفتر میں خود جا کر تحریری درخواست بمعہ ثبوت جمع کروا سکتے ہیں۔'
      },
      {
        title: 'Required Documents / مطلوبہ دستاویزات',
        content: '- Original CNIC & a photocopy.\n- Printed copies of all screenshots of abusive chats, profile links, fake accounts, or call logs.\n- Original digital media (USB/CD) containing audio, video, or data evidence.\n- Email printouts showing the headers (if applicable).\n- Bank statements showing fraudulent transactions (in case of financial fraud).'
      }
    ],
    faqs: [
      {
        question: 'What should I do if someone is blackmailing me with edited photos online?',
        answer: 'Do not panic and do not pay any blackmail money. Take screenshots of the blackmailer\'s account and threats, save their profile URL, and immediately lodge a complaint with the FIA Cyber Crime Wing. They keep victim identities highly confidential, especially for women.'
      },
      {
        question: 'Is stealing a social media account or WhatsApp a crime?',
        answer: 'Yes. Under Section 3 of PECA, unauthorized access to any information system or data (which includes hacking accounts or stealing WhatsApp) is a criminal offense.'
      },
      {
        question: 'Can the police register a PECA cyber crime FIR?',
        answer: 'Generally, local police stations cannot register PECA FIRs as they lack cyber-jurisdiction. Only the Federal Investigation Agency (FIA) has the legal authority to investigate and register FIRs under PECA.'
      }
    ],
    helplines: [
      { name: 'FIA Cyber Crime Toll-Free', number: '1991' },
      { name: 'FIA Headquarters', number: '051-9106384' }
    ],
    relatedIds: ['police-investigation', 'arrest', 'laws-ppc']
  },
  {
    id: 'laws-women-children',
    category: 'Women & Child Rights',
    parentSection: 'laws',
    title: 'Women\'s Rights, Domestic Violence & Child Protection Laws',
    shortDesc: 'Understand legal protections for women against harassment, domestic violence, child protection, child marriage restraints, and inheritance rights under Pakistani law.',
    iconName: 'Heart',
    steps: [
      {
        title: 'Identify the Violation',
        desc: 'Determine whether the offense involves physical violence, denial of inheritance, workplace harassment, or child abuse.'
      },
      {
        title: 'Reach out to Crisis Helplines',
        desc: 'In case of immediate threat or abuse, call the dedicated provincial or federal helplines (such as 1043 or 1121).'
      },
      {
        title: 'File a Complaint or Petition',
        desc: 'Submit a petition to the local Protection Officer (for domestic violence), the Ombudsperson (for workplace harassment), or the Family/Guardian Court.'
      },
      {
        title: 'Legal Prosecution',
        desc: 'Register an FIR with the help of a legal aid society or child protection department to initiate police action.'
      }
    ],
    sections: [
      {
        title: 'Protection against Domestic Violence / گھریلو تشدد کے خلاف تحفظ',
        content: 'English Explanation:\nDomestic violence (including physical abuse, psychological abuse, emotional distress, or economic deprivation) is strictly prohibited. Provincial assemblies have passed historic laws (like the Punjab Protection of Women Against Violence Act and the Sindh Domestic Violence Prevention Act) establishing protection centers, shelters (Dar-ul-Aman), and providing protection orders to victims.\n\nاردو وضاحت:\nگھریلو تشدد (جس میں جسمانی تشدد، ذہنی اذیت، گالی گلوچ، اور زبردستی محرومی شامل ہے) قانوناً ممنوع ہے۔ صوبائی حکومتوں نے اس کے خلاف باقاعدہ قوانین بنائے ہیں (جیسے پنجاب تحفظِ خواتین ایکٹ اور سندھ گھریلو تشدد ایکٹ)۔ ان کے تحت متاثرہ خواتین کو دارالامان (شیلٹر ہومز)، قانونی امداد اور عدالتی تحفظ فراہم کیا جاتا ہے۔',
        legalReference: 'Punjab Protection of Women Against Violence Act 2016; Sindh Domestic Violence Act 2013'
      },
      {
        title: 'Harassment in Public and Workplace / عوامی اور کام کی جگہ پر ہراساں کرنا',
        content: 'English Explanation:\nSection 509 of the PPC criminalizes sexual harassment, insulting modesty, or making physical advances in public places, carry up to 3 years in prison. For workplaces, the Protection Against Harassment of Women at Workplace Act mandates every organization to form an inquiry committee and appoints an Ombudsperson to hear complaints directly.\n\nاردو وضاحت:\nتعزیراتِ پاکستان کی دفعہ 509 کے تحت کسی خاتون کو سرِعام ہراساں کرنا، آوازیں کسنا، یا اشارے کرنا ایک جرم ہے جس کی سزا 3 سال تک قید ہو سکتی ہے۔ کام کی جگہ پر ہراساں کیے جانے کے خلاف وفاقی و صوبائی محتسب (Ombudsperson) مقرر کیے گئے ہیں جہاں خواتین براہ راست اپنی شکایت درج کروا سکتی ہیں۔',
        legalReference: 'Section 509, PPC 1860; Workplace Harassment Act 2010'
      },
      {
        title: 'Women\'s Inheritance Rights / خواتین کے وراثتی حقوق',
        content: 'English Explanation:\nDenying women their lawful share in inheritance (whether land, property, or assets) is a severe criminal offense under Section 498-A PPC. Under the Enforcement of Women\'s Property Rights Act, women can approach the provincial Ombudsperson to recover their rightful property without undergoing lengthy court trials.\n\nاردو وضاحت:\nخواتین کو ان کے شرعی اور قانونی وراثتی حصے (جائیداد، زمین یا رقم) سے محروم کرنا دفعہ 498-A کے تحت ایک سنگین قابلِ دست اندازی جرم ہے جس کی سزا 10 سال تک قید ہو سکتی ہے۔ حکومت نے خواتین کے جائیداد کے حقوق نافذ کرنے کا ایکٹ بنایا ہے جس کے تحت محتسب کے ذریعے جائیداد کا قبضہ واپس دلایا جاتا ہے۔',
        legalReference: 'Section 498-A, PPC 1860; Enforcement of Women\'s Property Rights Act'
      },
      {
        title: 'Child Abuse Protection and Child Labour / بچوں پر تشدد اور چائلڈ لیبر کی روک تھام',
        content: 'English Explanation:\nPakistan has strict federal and provincial laws prohibiting child abuse, exploitation, corporal punishment, and child labor. The Child Protection Welfare Bureau and local child courts provide rehabilitation, safety custody, and penalize anyone who employs minors for hazardous manual labor or subjects them to physical abuse.\n\nاردو وضاحت:\nپاکستان میں بچوں کے حقوق، چائلڈ ابیوز، چائلڈ لیبر (بچوں سے مشقت لینے) اور اسکولوں میں جسمانی سزا دینے کے خلاف انتہائی سخت قوانین موجود ہیں۔ چائلڈ پروٹیکشن اینڈ ویلفیئر بیورو ایسے بچوں کی بحالی اور تحویل کا ذمہ دار ہے جنہیں لاوارث چھوڑ دیا جائے یا جن پر ظلم کیا جائے۔ مشقت کروانے والوں کو قید اور جرمانے کی سزا دی جاتی ہے۔',
        legalReference: 'Zainab Alert Act 2020; Child Protection and Welfare Acts'
      },
      {
        title: 'Child Marriage Restraint Act / کم عمری کی شادی کی روک تھام کا قانون',
        content: 'English Explanation:\nThe Child Marriage Restraint Act strictly prohibits marrying off children. The legal minimum age for marriage in Sindh is 18 years for both genders, and in Punjab, it is 16 years for females. Anyone who performs, facilitates, or permits a child marriage is subject to arrest, imprisonment, and heavy fines.\n\nاردو وضاحت:\nچائلڈ میرج ریسٹرینٹ ایکٹ کم عمری میں بچوں کی شادی کروانے کی سختی سے ممانعت کرتا ہے۔ سندھ میں لڑکے اور لڑکی دونوں کی شادی کی کم از کم عمر 18 سال ہے، جبکہ پنجاب اور دیگر علاقوں میں لڑکی کے لیے کم از کم عمر 16 سال مقرر ہے۔ کم عمری میں شادی کروانے والے والدین، نکاح خواں اور سہولت کاروں کو قید اور جرمانے کی سزا دی جا سکتی ہے۔',
        legalReference: 'Child Marriage Restraint Act 1929 (with Provincial Amendments)'
      }
    ],
    faqs: [
      {
        question: 'How can a woman recover inherited property if her brothers refuse to give her share?',
        answer: 'Instead of going through slow civil courts, a woman can file a direct petition before the provincial "Ombudsperson for Protection Against Harassment & Property Rights". The Ombudsperson has the judicial power to direct the administration to handover the property share within days.'
      },
      {
        question: 'What is the "Zainab Alert" system?',
        answer: 'The Zainab Alert Act 2020 established a national agency to issue immediate emergency alerts (similar to Amber Alerts) across mobile networks, television, and police agencies when a child is reported missing, ensuring rapid search and rescue.'
      },
      {
        question: 'Is physical/corporal punishment illegal in schools?',
        answer: 'Yes, corporal punishment (physical beating, slapping, or torture) is completely banned in all public and private schools and madrassas across Pakistan under the Prohibition of Corporal Punishment Acts.'
      }
    ],
    helplines: [
      { name: 'Punjab Women Helpline', number: '1043' },
      { name: 'Child Protection Bureau', number: '1121' },
      { name: 'National Human Rights Helpline', number: '1399' }
    ],
    relatedIds: ['laws-family', 'court-process', 'fir-guide']
  },
  {
    id: 'services-certificates',
    category: 'Citizen Documents',
    parentSection: 'services',
    title: 'How to Obtain Character and Domicile Certificates',
    shortDesc: 'A step-by-step citizen handbook explaining how to apply for a Police Character Certificate (Clearance) and a Domicile/Residence Certificate in Pakistan.',
    iconName: 'Award',
    steps: [
      {
        title: 'Prepare Your Documents',
        desc: 'Gather required passport copies, photographs, CNIC copies, and local residential proof.'
      },
      {
        title: 'Visit Khidmat Markaz or e-Khidmat Portal',
        desc: 'Go to a Police Khidmat Markaz for character certificates, or an e-Khidmat Center/District Court for Domiciles.'
      },
      {
        title: 'Pay Processing Fee',
        desc: 'Pay the official government challan fee at the internal counter or designated National Bank branch.'
      },
      {
        title: 'Police/Revenue Verification',
        desc: 'The Special Branch or local Thana will verify your background. The local Patwari/Tehsildar will verify your land/residence.'
      },
      {
        title: 'Receive Certificate',
        desc: 'Collect your authenticated Police Character Certificate or Domicile on the designated delivery date.'
      }
    ],
    sections: [
      {
        title: 'The Police Character Certificate (Clearance) / پولیس کردار سرٹیفکیٹ',
        content: 'English Explanation:\nA Police Character Certificate (also known as a Police Clearance or No Criminal Record Certificate) is an official document verifying that an individual has no criminal history. It is highly required for citizens travelling abroad for study, immigration, or applying for government jobs.\n\nاردو وضاحت:\nپولیس کریکٹر سرٹیفکیٹ (یا پولیس کلیئرنس سرٹیفکیٹ) ایک سرکاری دستاویز ہے جو اس بات کی تصدیق کرتی ہے کہ متعلقہ شہری کا کوئی مجرمانہ ریکارڈ نہیں ہے۔ یہ سرٹیفکیٹ عام طور پر بیرونِ ملک تعلیم، ویزا، امیگریشن، یا سرکاری ملازمت کے لیے درخواست دیتے وقت لازمی طلب کیا جاتا ہے۔',
        legalReference: 'Police Rules 1934'
      },
      {
        title: 'Required Documents for Character Certificate / کریکٹر سرٹیفکیٹ کے لیے مطلوبہ دستاویزات',
        content: '- Original valid CNIC & photocopy.\n- Original valid Passport & photocopy.\n- Two passport-size photographs with blue background.\n- Proof of residence (Electricity bill, Tenant agreement, or Affidavit from local neighbors).\n- Authority letter (if applicant is abroad and applying through a relative).'
      },
      {
        title: 'What is a Domicile Certificate? / ڈومیسائل سرٹیفکیٹ کیا ہے؟',
        content: 'English Explanation:\nA Domicile Certificate is an official proof of permanent residence in a specific district of Pakistan. Under the Pakistan Citizenship Act, it is a vital document required to secure government employment, apply for admission in public medical/engineering colleges, and claim regional quotas.\n\nاردو وضاحت:\nڈومیسائل سرٹیفکیٹ پاکستان کے کسی مخصوص ضلع میں مستقل رہائش کا ایک سرکاری ثبوت ہے۔ پاکستان سٹیزن شپ ایکٹ کے تحت، یہ دستاویز سرکاری ملازمتوں کے حصول، سرکاری میڈیکل و انجینئرنگ کالجز میں داخلے، اور صوبائی یا ضلعی کوٹہ کے کلیمز کے لیے انتہائی ضروری ہے۔',
        legalReference: 'Section 17, Pakistan Citizenship Act 1951'
      },
      {
        title: 'Required Documents for Domicile Certificate / ڈومیسائل کے لیے مطلوبہ دستاویزات',
        content: '- Filled application form (Form-A) signed by the applicant.\n- Original CNIC (for ages 18+) or Child Registration Certificate / B-Form (for under 18).\n- Copy of father\'s or husband\'s CNIC.\n- Two recent passport-sized photographs.\n- Utility bill (Electricity, Gas, or Water) of the current residential address.\n- Matric certificate or school leaving certificate showing district of study.'
      }
    ],
    faqs: [
      {
        question: 'How long is a Police Character Certificate valid?',
        answer: 'Generally, a Police Character Certificate is considered valid for six (6) months from its date of issuance by foreign embassies and departments.'
      },
      {
        question: 'Can I apply for a Domicile Certificate online?',
        answer: 'Yes, in several provinces, governments have introduced smart apps (such as the Domicile App in Punjab or e-Portal in Islamabad) where citizens can fill out applications, upload documents, and track status online.'
      },
      {
        question: 'Can a person hold a Domicile Certificate for more than one district?',
        answer: 'No, under the law, a Pakistani citizen can hold a Domicile Certificate for only ONE district at a time. Holding multiple domiciles is illegal and can lead to immediate cancellation of admissions or jobs.'
      }
    ],
    relatedIds: ['services-nadra', 'services-passport', 'services-licence']
  },
  {
    id: 'services-citizen-portal',
    category: 'Government Services',
    parentSection: 'services',
    title: 'Arms License & Government Citizen Services Guide',
    shortDesc: 'A comprehensive guide detailing arms license requirements, vehicle verification/Excise, online land records (Fard), and filing grievance reports using the PM Citizen Portal.',
    iconName: 'BookOpen',
    steps: [
      {
        title: 'Identify the Portal/Office',
        desc: 'Select the relevant government portal (e.g., PMDU, Excise portal, Punjab Land Record Authority) or district administration.'
      },
      {
        title: 'Submit Application & Pay Challan',
        desc: 'Enter requested citizen details, upload proof of identity, and pay official fees using modern e-payment channels.'
      },
      {
        title: 'Complete Verification',
        desc: 'Visit NADRA (for arms biometrics) or the local land center (Arazi Record Center) for physical thumb impression verification.'
      },
      {
        title: 'Grievance Resolution',
        desc: 'For delayed public services, file a formal complaint on the PM Citizen Portal to trigger department investigation.'
      }
    ],
    sections: [
      {
        title: 'Legal Arms License Application / اسلحہ لائسنس کا طریقہ کار',
        content: 'English Explanation:\nCitizens who feel a threat to their safety can apply for a computerized arms license (non-prohibited bore like 9mm pistols). The Ministry of Interior or Provincial Home Departments issue quota approvals. Once approved, the applicant deposits fees and undergoes biometrics at a designated NADRA registration center to get their smart card license.\n\nاردو وضاحت:\nاپنی حفاظت کے پیشِ نظر شہری کمپیوٹرائزڈ اسلحہ لائسنس (غیر ممنوعہ بور جیسے 9 ایم ایم پسول) کے حصول کے لیے درخواست دے سکتے ہیں۔ وفاقی وزارتِ داخلہ یا صوبائی محکمہ داخلہ اس کا کوٹہ جاری کرتا ہے۔ منظوری کے بعد، درخواست گزار مقررہ فیس جمع کروا کے نادرا (NADRA) سے اپنے شناختی کارڈ کی طرح کا اسمارٹ کارڈ اسلحہ لائسنس حاصل کرتا ہے۔',
        legalReference: 'Pakistan Arms Ordinance 1965 (with amendments)'
      },
      {
        title: 'Excise, Taxation & Vehicle Registration / ایکسائز اور گاڑیوں کی رجسٹریشن',
        content: 'English Explanation:\nBuying or transferring vehicle ownership requires strict registration with the provincial Excise, Taxation & Motor Transaction Departments. Buyers must verify the vehicle chassis number and registration status online (MTMIS) before purchase. Payments of token tax and transfer of ownership can now be completed through smartphone applications (such as e-Pay Punjab).\n\nاردو وضاحت:\nگاڑی یا موٹر سائیکل خریدنے کے بعد اس کی رجسٹریشن یا اپنے نام ٹرانسفر کروانا قانونی طور پر لازمی ہے۔ شہریوں کو چاہیے کہ وہ خریدنے سے پہلے گاڑی کا چیسس نمبر اور ٹوکن ٹیکس کی تفصیلات آن لائن (MTMIS) پر لازمی چیک کریں۔ صوبائی ایکسائز کی ای-ایپس کے ذریعے اب ٹرانسفر کا عمل گھر بیٹھے بائیومیٹرک سے ممکن ہو گیا ہے۔',
        legalReference: 'Provincial Motor Vehicle Ordinances'
      },
      {
        title: 'Land Records (Fard) Verification / زمین کا ریکارڈ اور فرد کا حصول',
        content: 'English Explanation:\nThe Land Record Authorities (such as PLRA in Punjab) have computerized millions of rural and urban land records. Citizens no longer need to rely entirely on the local Patwari to prove land ownership. A digitized Land Title document (Fard) can be obtained from Arazi Record Centers, e-Khidmat Markaz, or online by verifying the CNIC and paying a minor service charge.\n\nاردو وضاحت:\nحکومت نے پٹواری نظام میں شفافیت لانے کے لیے اراضی ریکارڈ اتھارٹیز قائم کر رکھی ہیں جہاں دیہی و شہری زمینوں کا ریکارڈ کمپیوٹرائزڈ ہے۔ اب شہری اپنی زمین کا ریکارڈ اور "فرد" کا حصول اراضی ریکارڈ سینٹر (ARC)، ای-خدمت مرکز یا آن لائن ویب پورٹل سے اپنے شناختی کارڈ نمبر کے ذریعے منٹوں میں کر سکتے ہیں۔',
        legalReference: 'Land Revenue Act 1967'
      },
      {
        title: 'Prime Minister\'s Performance Delivery Unit (PMDU) / پاکستان سٹیزن پورٹل',
        content: 'English Explanation:\nThe Prime Minister\'s Performance Delivery Unit (PMDU) manages the "Pakistan Citizen Portal" mobile application. It is a nationwide grievance redressal system where citizens can lodge direct complaints against any federal or provincial government department, police station, hospital, or utility company. Complaints are assigned tracking IDs and must be resolved by officers within strict timelines.\n\nاردو وضاحت:\nپاکستان سٹیزن پورٹل (PMDU) ایک زبردست موبائل ایپلی کیشن ہے جہاں کوئی بھی عام شہری کسی بھی سرکاری محکمے، پولیس تھانے، اسپتال یا یوٹیلیٹی کمپنیوں کے خلاف براہ راست شکایت درج کروا سکتا ہے۔ ان شکایات پر سینیئر افسران خود ایکشن لیتے ہیں اور ایک متعین وقت کے اندر اندر مسئلے کو حل کرنے کے احکامات جاری کرتے ہیں۔'
      },
      {
        title: 'Required Documents / مطلوبہ دستاویزات',
        content: '**For Arms License**:\n- Complete application form & CNIC copy.\n- Tax return filer certificate (recommended).\n- Police character clearance certificate.\n- Active shooter training certificate (where applicable).\n\n**For Vehicle Transfer**:\n- Original registration book/card.\n- Biometric verification from both buyer and seller.\n- Sale deed/invoice.\n- Original CNIC copies.'
      }
    ],
    faqs: [
      {
        question: 'How do I verify vehicle details online before buying?',
        answer: 'You can use the official MTMIS web portal of the respective province (e.g., Excise Punjab, Sindh Excise) or the e-Government mobile application. Enter the registration number (e.g., LE-20-4562) to instantly get the owner\'s name, chassis number, token tax status, and if the vehicle has been blacklisted or reported stolen.'
      },
      {
        question: 'What is the penalty for carrying unlicensed arms?',
        answer: 'Under the Arms Act, carrying or possessing an unlicensed firearm (handgun, rifle, etc.) is a very serious non-bailable offense that carries severe prison sentences of up to 7 years along with confiscation of the weapon.'
      },
      {
        question: 'How can I lodge a complaint against a local police station (Thana) officer?',
        answer: 'If local officers refuse to work, solicit bribes, or commit excesses, you can file a direct detailed complaint on the Pakistan Citizen Portal (PMDU) under the "Police" category. The complaint goes to the DPO, CPO, or IGP office, who are legally bound to investigate the officer\'s behavior and submit reports.'
      }
    ],
    helplines: [
      { name: 'Excise & Taxation Department', number: '0800-08786' },
      { name: 'PM Citizen Portal (Support)', number: '051-9000111' }
    ],
    relatedIds: ['services-nadra', 'services-traffic', 'services-licence']
  }
];

export const guidesData: Article[] = rawGuidesData.map((guide) => {
  const translation = urduGuidesTranslations[guide.id];
  if (!translation) {
    throw new Error(`Missing Urdu translation for article: ${guide.id}`);
  }

  return {
    ...guide,
    categoryUr: translation.categoryUr,
    titleUr: translation.titleUr,
    shortDescUr: translation.shortDescUr,
    steps: guide.steps?.map((step: any, idx: number) => ({
      ...step,
      titleUr: translation.steps?.[idx]?.titleUr || step.title,
      descUr: translation.steps?.[idx]?.descUr || step.desc,
    })),
    sections: guide.sections.map((sec: any, idx: number) => ({
      ...sec,
      titleUr: translation.sections?.[idx]?.titleUr || sec.title,
      contentUr: translation.sections?.[idx]?.contentUr || sec.content,
    })),
    faqs: guide.faqs.map((faq: any, idx: number) => ({
      ...faq,
      questionUr: translation.faqs?.[idx]?.questionUr || faq.question,
      answerUr: translation.faqs?.[idx]?.answerUr || faq.answer,
    })),
    helplines: guide.helplines?.map((hp: any, idx: number) => ({
      ...hp,
      nameUr: translation.helplines?.[idx]?.nameUr || hp.name,
    })),
  };
});


