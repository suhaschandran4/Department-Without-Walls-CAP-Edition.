/* Department Without Walls: Child and Adolescent Psychiatry Edition. The one file to edit between releases.
   Nothing in this file is sent anywhere. */
window.DWW_CONFIG = {
  version: '0.4',
  updated: '2026-12-25',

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

  /* Parts a teacher has checked. The key is the id of the part (see README for the list); by is the reviewer's name and post, on is the date.
     Example:  growBox: { by: 'Dr A. Teacher, Professor of Psychiatry, X Medical College', on: '2 January 2027' }
     Nothing is listed until a reviewer has said which parts they read. */
  reviewed: {},

  /* Every outside source the edition relies on, when it was read and how far the reading went. Shown on the About page. */
  facts: [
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
        "t": "The Indian guideline on assessing children and adolescents",
        "where": "Supervision: A teaching unit in six parts (reading)",
        "src": "Srinath S, Jacob P, Sharma E, Gautam A. Clinical Practice Guidelines for Assessment of Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):158-175. doi:10.4103/psychiatry.IndianJPsychiatry_580_18",
        "d": "25 December 2026",
        "how": "The record was found in PubMed, which gives no abstract for it. The paper was not read, and nothing in this edition is taken from it. It is named only as reading."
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
