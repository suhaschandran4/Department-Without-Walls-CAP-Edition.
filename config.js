/* Department Without Walls: Child and Adolescent Psychiatry Edition. The one file to edit between releases.
   Nothing in this file is sent anywhere. */
window.DWW_CONFIG = {
  version: '0.5',
  updated: '2026-12-27',

  /* The look the edition opens in: 'terra', 'navy', 'plum', or '' for the look of the PG and Faculty Editions. A reader's own choice, made on the About page, is kept on their device and wins. */
  skin: 'terra',
  /* When you change the version, change V at the top of sw.js and the ?v= on every page to match (see README). */

  /* The other two editions. */
  pg: 'https://suhaschandran4.github.io/Department-without-walls/',
  faculty: 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/',

  /* Where error reports go. Leave the address empty and the report opens as text to copy. */
  feedback: { email: 'suhas.c@stjohns.in', form: '' },

  /* Hold back every part that no teacher has checked. With true, only the parts listed under reviewed are shown. */
  withhold: false,

  /* Hold back single parts by name, whatever else is set. Their tabs disappear. Example: hold: ['commonBox', 'vivaBox'] */
  hold: [],

  /* The first parts proposed for teachers to read. With onlyFirst: true, these are the only parts the edition shows, and everything else is hidden.
     A second group to read next, because residents will look things up in them: commonBox, examSec, mseSec, milesSec, testsSec, earlyBox. */
  first: ['firstdaySec', 'beforeBox', 'histSec', 'talkSec', 'wordsBox', 'roomwBox', 'debriefBox', 'observeBox', 'clockBox', 'voicesBox', 'detectiveBox', 'quietBox', 'twoBox', 'calibBox', 'testdayBox', 'wrongsBox', 'disagreeBox', 'uncertainBox', 'abcBox', 'schoolBox', 'wardBox', 'missingBox', 'pathsBox', 'postingBox', 'presentBox'],
  onlyFirst: false,

  /* Parts a teacher has checked. The key is the id of the part (see README for the list); by is the reviewer's name and post, on is the date.
     Example:  growBox: { by: 'Dr A. Teacher, Professor of Psychiatry, X Medical College', on: '2 January 2027' }
     Nothing is listed until a reviewer has said which parts they read. */
  reviewed: {},

  /* Every outside source the edition relies on, when it was read and how far the reading went. Shown on the About page. */
  facts: [
    {
        "t": "How to assess a child: several informants and visits, the child seen alone, physical examination, no standard set of tests, EEG for suspected seizures, new wetting or soiling as a reason to think of abuse, the phone as rarely the main problem",
        "where": "Reference: Examining a child, A child's mental state; Two formulations; Viva questions",
        "src": "Srinath S, Jacob P, Sharma E, Gautam A. Clinical Practice Guidelines for Assessment of Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):158-175. doi:10.4103/psychiatry.IndianJPsychiatry_580_18",
        "d": "27 December 2026",
        "how": "Read in full as text on PubMed Central. Its tables and boxes are pictures and were not read."
    },
    {
        "t": "ADHD: 5 to 7% of school-age children; two or more settings; scales not necessary and not a replacement for assessment; test scores falsely low until attention is helped",
        "where": "Reference: Twelve common presentations; Is today the day to test?",
        "src": "Shah R, Grover S, Avasthi A. Clinical Practice Guidelines for the Assessment and Management of Attention-Deficit/Hyperactivity Disorder. Indian J Psychiatry. 2019;61(Suppl 2):176-193. doi:10.4103/psychiatry.IndianJPsychiatry_543_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read. The sections on treatment were not."
    },
    {
        "t": "Intellectual disability: old norms, scores not to be read rigidly, everyday skills given more weight when the two disagree",
        "where": "Reference: Twelve common presentations, A guide to tests; A score is not an assessment",
        "src": "Kishore MT, Udipi GA, Seshadri SP. Clinical Practice Guidelines for Assessment and Management of intellectual disability. Indian J Psychiatry. 2019;61(Suppl 2):194-210. doi:10.4103/psychiatry.IndianJPsychiatry_507_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read."
    },
    {
        "t": "Learning difficulty: 5 to 17% of children in Indian studies",
        "where": "Reference: Twelve common presentations",
        "src": "Shah HR, Sagar JKV, Somaiya MP, Nagpal JK. Clinical Practice Guidelines on Assessment and Management of Specific Learning Disorders. Indian J Psychiatry. 2019;61(Suppl 2):211-225. doi:10.4103/psychiatry.IndianJPsychiatry_564_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read. The figure is one the guideline quotes from earlier studies."
    },
    {
        "t": "Autism: hearing first; tools support judgement; 30 to 45% with intellectual disability, 13 to 50% with symptoms of ADHD",
        "where": "Reference: Twelve common presentations",
        "src": "Subramanyam AA, Mukherjee A, Dave M, Chavda K. Clinical Practice Guidelines for Autism Spectrum Disorders. Indian J Psychiatry. 2019;61(Suppl 2):254-269. doi:10.4103/psychiatry.IndianJPsychiatry_542_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read. The figures are ones the guideline quotes from earlier studies."
    },
    {
        "t": "Low mood: irritability in place of sadness, falling marks and avoiding school as alarms",
        "where": "Reference: Twelve common presentations",
        "src": "Grover S, Avasthi A. Clinical Practice Guidelines for the management of depression in children and adolescents. Indian J Psychiatry. 2019;61(Suppl 2):226-240. doi:10.4103/psychiatry.IndianJPsychiatry_563_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read."
    },
    {
        "t": "Conduct problems: a pattern and not an act; \"delinquency\" a legal word; severe punishment increases aggression",
        "where": "Reference: Twelve common presentations",
        "src": "Sagar R, Patra BN, Patil V. Clinical Practice Guidelines for the management of conduct disorder. Indian J Psychiatry. 2019;61(Suppl 2):270-276. doi:10.4103/psychiatry.IndianJPsychiatry_539_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read."
    },
    {
        "t": "OCD: hidden out of embarrassment; the family drawn in",
        "where": "Reference: Twelve common presentations",
        "src": "Avasthi A, Sharma A, Grover S. Clinical Practice Guidelines for the Management of Obsessive-Compulsive Disorder in Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):306-316. doi:10.4103/psychiatry.IndianJPsychiatry_554_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read."
    },
    {
        "t": "Dissociative symptoms: a stressful event found in 62 to 82% in Indian studies; about 4% wrongly diagnosed; very rare in preschool children; normal tests not enough",
        "where": "Reference: Twelve common presentations; Viva questions",
        "src": "Agarwal V, Sitholey P, Srivastava C. Clinical Practice Guidelines for the management of Dissociative disorders in children and adolescents. Indian J Psychiatry. 2019;61(Suppl 2):247-253. doi:10.4103/psychiatry.IndianJPsychiatry_493_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read. The figures are ones the guideline quotes from earlier studies."
    },
    {
        "t": "Body symptoms: a positive reason, with the paediatrician kept involved",
        "where": "Reference: Twelve common presentations",
        "src": "Agarwal V, Srivastava C, Sitholey P. Clinical Practice Guidelines for the management of Somatoform Disorders in Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):241-246. doi:10.4103/psychiatry.IndianJPsychiatry_494_18",
        "d": "27 December 2026",
        "how": "Part of the section on assessment was read."
    },
    {
        "t": "Psychosis: when unsure, the diagnosis kept open and the child followed",
        "where": "Reference: Twelve common presentations",
        "src": "Grover S, Avasthi A. Clinical Practice Guidelines for the Management of Schizophrenia in Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):277-293. doi:10.4103/psychiatry.IndianJPsychiatry_556_18",
        "d": "27 December 2026",
        "how": "Part of the section on assessment was read."
    },
    {
        "t": "Bipolar disorder: disputed under the age of 12",
        "where": "Reference: Twelve common presentations",
        "src": "Gautam S, Jain A, Gautam M, Gautam A, Jagawat T. Clinical Practice Guidelines for Bipolar Affective Disorder (BPAD) in Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):294-305. doi:10.4103/psychiatry.IndianJPsychiatry_570_18",
        "d": "27 December 2026",
        "how": "The sections on assessment were read."
    },
    {
        "t": "School refusal: 33 young people, 87.9% with a diagnosis, 20 of the 30 followed for three months back at school",
        "where": "Reference: Twelve common presentations",
        "src": "Prabhuswamy M, Srinath S, Girimaji S, Seshadri S. Outcome of children with school refusal. Indian J Pediatr. 2007;74(4):375-9. doi:10.1007/s12098-007-0063-5",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "School refusal: 92 children in one Indian clinic, with emotional and anxiety disorders the most frequent",
        "where": "Reference: Twelve common presentations",
        "src": "Biswas H, Sahoo MK. A study on psychiatric conditions in children with school refusal- A clinic based study. J Family Med Prim Care. 2023;12(1):160-164. doi:10.4103/jfmpc.jfmpc_1200_22",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "Physical punishment: 69 studies over time, more behaviour problems later and no good outcome",
        "where": "Reference: Twelve common presentations; Children who are rarely in the book; Viva questions",
        "src": "Heilmann A, Mehay A, Watt RG, Kelly Y, Durrant JE, van Turnhout J, et al. Physical punishment and child outcomes: a narrative review of prospective studies. Lancet. 2021;398(10297):355-364. doi:10.1016/S0140-6736(21)00582-1",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "Bengaluru survey: bed-wetting among the most frequent diagnoses at 4 to 16; breath-holding spells among the commonest under 4",
        "where": "Reference: Twelve common presentations; The first three years",
        "src": "Srinath S, Girimaji SC, Gururaj G, Seshadri S, Subbakrishna DK, Bhola P, et al. Epidemiological study of child & adolescent psychiatric disorders in urban & rural areas of Bangalore, India. Indian J Med Res. 2005;122(1):67-79. PMID 16106093",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "Milestones: what 75% or more of children can do at each age",
        "where": "Reference: What most children can do",
        "src": "Zubler JM, Wiggins LD, Macias MM, Whitaker TM, Shaw JS, Squires JK, et al. Evidence-Informed Milestones for Developmental Surveillance Tools. Pediatrics. 2022;149(3). doi:10.1542/peds.2021-052138",
        "d": "27 December 2026",
        "how": "Only the abstract was read. The milestones themselves are from the checklists of the Centers for Disease Control and Prevention, 2025 edition, read through a web tool on the same day, twice. The words, the choice of items and the columns are ours."
    },
    {
        "t": "Six movements: 816 children in five countries, first and 99th percentiles",
        "where": "Reference: What most children can do; Viva questions",
        "src": "WHO Multicentre Growth Reference Study Group. WHO Motor Development Study: windows of achievement for six gross motor development milestones. Acta Paediatr Suppl. 2006;450:86-95. doi:10.1111/j.1651-2227.2006.tb02379.x",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "INDT-ASD: 154 children, sensitivity 98%, specificity 95%",
        "where": "Reference: A guide to tests",
        "src": "Juneja M, Mishra D, Russell PS, Gulati S, Deshmukh V, Tudu P, et al. INCLEN Diagnostic Tool for Autism Spectrum Disorder (INDT-ASD): development and validation. Indian Pediatr. 2014;51(5):359-65. doi:10.1007/s13312-014-0417-9",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "ISAA: 90 children, sensitivity 93.3% and specificity 97.4% at a score of 70",
        "where": "Reference: A guide to tests",
        "src": "Mukherjee SB, Malhotra MK, Aneja S, Chakraborty S, Deshpande S. Diagnostic accuracy of Indian Scale for Assessment of Autism (ISAA) in chidren aged 2-9 years. Indian Pediatr. 2015;52(3):212-6. doi:10.1007/s13312-015-0608-z",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "INDT-ADHD: specificity 97.2% against children with no difficulty, 42.9% against children with another developmental difficulty",
        "where": "Reference: A guide to tests",
        "src": "Mukherjee S, Aneja S, Russell PS, Gulati S, Deshmukh V, Sagar R, et al. INCLEN diagnostic tool for attention deficit hyperactivity disorder (INDT-ADHD): development and validation. Indian Pediatr. 2014;51(6):457-62. doi:10.1007/s13312-014-0436-6",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "Children in Indian child care institutions: 278 children, at least one adverse experience in 86.7%",
        "where": "Children who are rarely in the book (reading)",
        "src": "Srinivasan SP, Arumugam C, Anandan A, Ramachandran P. Do past and present adverse experiences impact the mental health of children? A study among children in the Juvenile Justice System in India. Indian J Psychiatry. 2023;65(8):869-877. doi:10.4103/indianjpsychiatry.indianjpsychiatry_153_23",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "What the practical examination in MD Psychiatry contains: a long case, a neurology short case, a psychiatry short case and a viva",
        "where": "Academic training: The child as a long case",
        "src": "National Medical Commission. Guidelines for competency based postgraduate training programme for MD in Psychiatry. The copy on the website of the Kalinga Institute of Medical Sciences.",
        "d": "27 December 2026",
        "how": "Read through a web tool in one college's copy. The Commission's own current file could not be opened, so check it before you rely on it."
    },
    {
        "t": "That many Indian medical colleges have no child psychiatry unit",
        "where": "Home page: Why this exists; Without a child psychiatry unit",
        "src": "Stated by Dr Suhas Chandran from experience.",
        "d": "27 December 2026",
        "how": "No count was found or looked for. If you know of one, please send it."
    },
    {
        "t": "Young psychiatrists' rating of their own training in child and adolescent psychiatry",
        "where": "Home page: Why this exists",
        "src": "Grover S, Sahoo S, Srinivas B, Tripathi A, Avasthi A. Evaluation of psychiatry training in India: a survey of young psychiatrists under the aegis of research, education, and training foundation of Indian Psychiatric Society. Indian J Psychiatry. 2018;60(4):445-460. doi:10.4103/psychiatry.IndianJPsychiatry_334_18",
        "d": "25 December 2026",
        "how": "The abstract was read in PubMed: an online survey of 451 psychiatrists aged 45 or under about their own postgraduate training, in which training in child and adolescent psychiatry was rated poor or very poor by 26.2%. The full paper was not read."
    },
    {
        "t": "What trainees and trainers in 27 countries said about training in child and adolescent psychiatry",
        "where": "Home page: Why this exists",
        "src": "Deschamps P, Jacobs B, Hansen AS, Wiguna T, Moussa S, Chachar AS, da Rosa ALST, Pereira-Sanchez V, Piot MA. Experiences in child and adolescent psychiatry training: an international qualitative study. Child Adolesc Psychiatry Ment Health. 2025;19(1):42. doi:10.1186/s13034-025-00871-y",
        "d": "25 December 2026",
        "how": "The abstract was read in PubMed: written accounts from 36 trainees and 54 trainers in 27 countries, analysed by theme. The full paper was not read."
    },
    {
        "t": "How far different informants agree about the same child",
        "where": "Clinical reasoning: Five voices",
        "src": "De Los Reyes A, Augenstein TM, Wang M, Thomas SA, Drabick DAG, Burgers DE, Rabinowitz J. The validity of the multi-informant approach to assessing child and adolescent mental health. Psychol Bull. 2015;141(4):858-900. doi:10.1037/a0038498",
        "d": "25 December 2026",
        "how": "The abstract was read in PubMed: a meta-analysis of 341 studies published between 1989 and 2014, in which reports from different informants corresponded at low to moderate levels (mean overall r = .28). The authors discuss reading such differences as information about the settings in which a child is seen. The full paper was not read."
    },
    {
        "t": "An open textbook of child and adolescent mental health",
        "where": "Supervision: A teaching unit in six parts (reading)",
        "src": "Rey JM, Martin A, editors. JM Rey's IACAPAP e-Textbook of Child and Adolescent Mental Health. Geneva: International Association for Child and Adolescent Psychiatry and Allied Professions; 2019. Published at iacapap.org",
        "d": "25 December 2026",
        "how": "A web search returned the textbook's own page, which describes it as an open-access publication under a Creative Commons Attribution Non-commercial licence. No chapter was read, and nothing in this edition is taken from it. It is named only as reading."
    }
]
};
