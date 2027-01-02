/* Department Without Walls: Child and Adolescent Psychiatry Edition. The one file to edit between releases.
   Nothing in this file is sent anywhere. */
window.DWW_CONFIG = {
  version: '0.22',
  updated: '2027-01-02',

  /* The look the edition opens in: 'terra', 'navy', 'plum', or '' for the look of the PG and Faculty Editions. A reader's own choice, made on the About page, is kept on their device and wins. */
  skin: 'terra',
  /* When you change the version, change V at the top of sw.js and the ?v= on every page to match (see README). */

  /* The other two editions. */
  pg: 'https://suhaschandran4.github.io/Department-without-walls/',
  faculty: 'https://suhaschandran4.github.io/Department-Without-Walls-Faculty-Edition/',

  /* Where error reports go. Leave the address empty and the report opens as text to copy. */
  feedback: { email: 'suhas.c@stjohns.in', form: '' },

  /* Your hospital's own numbers, shown to everyone who opens this copy, under "A child in danger now?". Work numbers only.
     Example: contacts: [{ who: 'Child psychiatry consultant on duty', tel: '080 0000 0000' }]
     Write a landline with its STD code. A number of ten digits or more, or a national short number such as 112, can be dialled from the page.
     Anything shorter is taken for an extension: it is shown, not dialled, with a line that says to use a hospital telephone. */
  contacts: [],

  /* Hold back every part that no teacher has checked. With true, only the parts listed under reviewed are shown. */
  withhold: false,

  /* Hold back single parts by name, whatever else is set. Their tabs disappear. Example: hold: ['commonBox', 'vivaBox'] */
  hold: [],

  /* The first parts proposed for teachers to read. With onlyFirst: true, these are the only parts the edition shows, and everything else is hidden.
     A second group to read next, because residents will look things up in them: commonBox, flagsSec, lawSec, examSec, mseSec, milesSec, testsSec, earlyBox, simBox, againBox, stepsBox, pairBox, nowordsBox, waitBox, takeBox, machineBox, appsBox, heardBox, thinkBox, alliedBox, papersBox, sessionsBox, evidenceBox, careerBox. */
  first: ['firstdaySec', 'beforeBox', 'histSec', 'talkSec', 'wordsBox', 'roomwBox', 'debriefBox', 'observeBox', 'clockBox', 'voicesBox', 'detectiveBox', 'quietBox', 'twoBox', 'calibBox', 'testdayBox', 'wrongsBox', 'disagreeBox', 'uncertainBox', 'abcBox', 'schoolBox', 'wardBox', 'missingBox', 'pathsBox', 'postingBox', 'presentBox'],
  onlyFirst: false,

  /* Parts a teacher has checked. The key is the id of the part (see README for the list); by is the reviewer's name and post, on is the date.
     Example:  growBox: { by: 'Dr A. Teacher, Professor of Psychiatry, X Medical College', on: '2 January 2027', h: '1a2b3c4d5e' }
     h is the fingerprint of the words that were read: copy it from the review register. If the part is reworded afterwards, the check
     comes off by itself, and the part says that an earlier wording was read, by whom and when. Without h the check stands whatever is changed later.
     Nothing is listed until a reviewer has said which parts they read. */
  reviewed: {},

  /* Every outside source the edition relies on, when it was read and how far the reading went. Shown on the About page. */
  facts: [
    {
        "t": "How to assess a child: several informants and visits, the child seen alone, physical examination, no standard set of tests, an EEG when seizures are suspected or in groups at high risk of them, new wetting or soiling as a reason to think of abuse, the phone as rarely the main problem",
        "where": "Reference: Examining a child, A child's mental state; Two formulations; Viva questions",
        "src": "Srinath S, Jacob P, Sharma E, Gautam A. Clinical Practice Guidelines for Assessment of Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):158-175. doi:10.4103/psychiatry.IndianJPsychiatry_580_18",
        "d": "27 December 2026",
        "how": "Read in full as text on PubMed Central. Its tables and boxes are pictures and were not read."
    },
    {
        "t": "ADHD: 5 to 7% of school-age children; two or more settings; scales not necessary and not a replacement for assessment; scores that can come out wrongly low; a teacher's account asked for with the parents' consent; explaining begins with what the family itself believes; a diagnosis not given to a school without consent",
        "where": "Reference: Twelve common presentations; Is today the day to test?; Cases that branch: Mehul",
        "src": "Shah R, Grover S, Avasthi A. Clinical Practice Guidelines for the Assessment and Management of Attention-Deficit/Hyperactivity Disorder. Indian J Psychiatry. 2019;61(Suppl 2):176-193. doi:10.4103/psychiatry.IndianJPsychiatry_543_18",
        "d": "27 December 2026",
        "how": "The sections on assessment, and on telling the family, were read. The sections on medicines were not."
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
        "t": "Low mood: irritability in place of sadness, falling marks and avoiding school as alarms; asking directly about suicidal thoughts; what to look at again before a depression is called resistant",
        "where": "Reference: Twelve common presentations; Cases that branch: Mira",
        "src": "Grover S, Avasthi A. Clinical Practice Guidelines for the management of depression in children and adolescents. Indian J Psychiatry. 2019;61(Suppl 2):226-240. doi:10.4103/psychiatry.IndianJPsychiatry_563_18",
        "d": "27 December 2026",
        "how": "The sections on assessment, poor response, resistant depression and safety were read. The sections on choosing medicines were not used."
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
        "t": "Dissociative symptoms: a stressful event found in 62 to 82% in Indian studies; about 4% wrongly diagnosed; very rare in preschool children; normal tests not enough; signs that suggest it and do not prove it; no confrontation; recovery to be expected",
        "where": "Reference: Twelve common presentations; Viva questions; Cases that branch: Tulsi",
        "src": "Agarwal V, Sitholey P, Srivastava C. Clinical Practice Guidelines for the management of Dissociative disorders in children and adolescents. Indian J Psychiatry. 2019;61(Suppl 2):247-253. doi:10.4103/psychiatry.IndianJPsychiatry_493_18",
        "d": "27 December 2026",
        "how": "The sections on assessment and on explaining it to the family were read. The figures are ones the guideline quotes from earlier studies. An outside audit of 1 January 2027 says that the 4% comes from studies that were mostly of adults. Not checked here; the card now says so."
    },
    {
        "t": "Body symptoms: a positive reason, with the paediatrician kept involved",
        "where": "Reference: Twelve common presentations",
        "src": "Agarwal V, Srivastava C, Sitholey P. Clinical Practice Guidelines for the management of Somatoform Disorders in Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):241-246. doi:10.4103/psychiatry.IndianJPsychiatry_494_18",
        "d": "27 December 2026",
        "how": "Part of the section on assessment was read."
    },
    {
        "t": "Psychosis: when it is not clear, the diagnosis kept open and the young person followed; great caution with the word schizophrenia; what should make you think of a physical cause",
        "where": "Reference: Twelve common presentations; Cases that branch: Raghu",
        "src": "Grover S, Avasthi A. Clinical Practice Guidelines for the Management of Schizophrenia in Children and Adolescents. Indian J Psychiatry. 2019;61(Suppl 2):277-293. doi:10.4103/psychiatry.IndianJPsychiatry_556_18",
        "d": "27 December 2026",
        "how": "The section on assessment was read. The sections on medicines were not."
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
        "t": "Bengaluru survey: bed-wetting among the most frequent diagnoses at 4 to 16; breath-holding spells among the most common from birth to 3",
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
        "t": "ISAA: 90 children; the abstract gives sensitivity 93.3% and specificity 97.4% at a score of 70",
        "where": "Reference: A guide to tests",
        "src": "Mukherjee SB, Malhotra MK, Aneja S, Chakraborty S, Deshpande S. Diagnostic accuracy of Indian Scale for Assessment of Autism (ISAA) in chidren aged 2-9 years. Indian Pediatr. 2015;52(3):212-6. doi:10.1007/s13312-015-0608-z",
        "d": "27 December 2026",
        "how": "Only the abstract was read. An outside audit of 1 January 2027 reports that the paper's table gives 92.3% and its text about 92% for sensitivity, and asks whether the two classes were the right way round. Not checked here; the page now says that neither figure is settled."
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
        "t": "Spaced practice and recall: 56 studies, with a benefit found in 43 of 63 experiments, mostly on marks",
        "where": "The second encounter; Five to go over (reading)",
        "src": "Trumble E, Lodge J, Mandrusiak A, Forbes R. Systematic review of distributed practice and retrieval practice in health professions education. Adv Health Sci Educ Theory Pract. 2024;29(2):689-714. doi:10.1007/s10459-023-10274-3",
        "d": "27 December 2026",
        "how": "Only the abstract was read. It is about marks in health professions education, and not about child psychiatry or about patients."
    },
    {
        "t": "Names in DSM-5 and ICD-11",
        "where": "Reference: Names that have changed",
        "src": "First MB, Gaebel W, Maj M, Stein DJ, Kogan CS, Saunders JB, et al. An organization- and category-level comparison of diagnostic requirements for mental disorders in ICD-11 and DSM-5. World Psychiatry. 2021;20(1):34-51. doi:10.1002/wps.20825",
        "d": "27 December 2026",
        "how": "The abstract, and the table that lists the names in both, were read."
    },
    {
        "t": "Names changed in DSM-5-TR",
        "where": "Reference: Names that have changed",
        "src": "First MB, Yousif LH, Clarke DE, Wang PS, Gogtay N, Appelbaum PS. DSM-5-TR: overview of what's new and what's changed. World Psychiatry. 2022;21(2):218-219. doi:10.1002/wps.20989",
        "d": "27 December 2026",
        "how": "The opening part was read, as a web search returned it."
    },
    {
        "t": "One programme, offered in two ways: 230 of 248 students finished it in school with a counsellor beside them",
        "where": "Before they leave",
        "src": "Gonsalves PP, Hodgson ES, Bhat B, Sharma R, Jambhale A, Michelson D, et al. App-based guided problem-solving intervention for adolescent mental health: a pilot cohort study in Indian schools. Evid Based Ment Health. 2021;24(1):11-18. doi:10.1136/ebmental-2020-300194",
        "d": "27 December 2026",
        "how": "Read in full as text, without its tables and figures. There was no comparison group."
    },
    {
        "t": "The same programme online, during the pandemic: 11 joined, and none of the five who were given it finished",
        "where": "Before they leave",
        "src": "Gonsalves PP, Bhat B, Sharma R, Jambhale A, Chodankar B, Verma M, et al. Pilot randomised controlled trial of a remotely delivered online intervention for adolescent mental health problems in India: lessons learned about low acceptability and feasibility during the COVID-19 pandemic. BJPsych Open. 2022;9(1):e7. doi:10.1192/bjo.2022.624",
        "d": "27 December 2026",
        "how": "The method, results and discussion were read. The authors say that they cannot tell which barrier mattered most."
    },
    {
        "t": "While families wait: 18 studies, 1,253 children, promising results, and mostly small or weak studies",
        "where": "The appointment is six weeks away",
        "src": "Valentine AZ, Hall SS, Sayal K, Hall CL. Waiting-list interventions for children and young people using child and adolescent mental health services: a systematic review. BMJ Ment Health. 2024;27(1). doi:10.1136/bmjment-2023-300844",
        "d": "27 December 2026",
        "how": "The abstract and part of the method were read."
    },
    {
        "t": "Parents working online with a therapist's support did no worse than usual treatment for a child's anxiety: 444 families",
        "where": "Something to take home",
        "src": "Creswell C, Taylor L, Giles S, Howitt S, Radley L, Whitaker E, et al. Digitally augmented, parent-led CBT versus treatment as usual for child anxiety problems in child mental health services in England and Northern Ireland: a pragmatic, non-inferiority, clinical effectiveness and cost-effectiveness randomised controlled trial. Lancet Psychiatry. 2024;11(3):193-209. doi:10.1016/S2215-0366(23)00429-7",
        "d": "27 December 2026",
        "how": "Only the abstract was read. The trial was in England and Northern Ireland. The correction was not seen. A correction to it has been published."
    },
    {
        "t": "Reminders at a community clinic near Bengaluru: 66 of 106 came on the day with a text message, 49 of 108 without. When those who had missed were telephoned, 66 of the 84 who answered came",
        "where": "The lost referral",
        "src": "Singh G, Manjunatha N, Rao S, Shashidhara HN, Moirangthem S, Madegowda RK, et al. Use of Mobile Phone Technology to Improve follow-up at a Community Mental Health Clinic: A Randomized Control Trial. Indian J Psychol Med. 2017;39(3):276-280. doi:10.4103/0253-7176.207325",
        "d": "27 December 2026",
        "how": "Read in full as text, without its tables and its flow diagram. Patients of all diagnoses, who could manage a message in English. The abstract gives 66 of 88. The text gives 99 who missed, 15 who could not be reached and 84 who were (34 and 50), so 84 is used here."
    },
    {
        "t": "What 73 mental health apps claimed: 64% that they work, one that cited a published paper",
        "where": "Would you recommend this app?",
        "src": "Larsen ME, Huckvale K, Nicholas J, Torous J, Birrell L, Li E, et al. Using science to sell apps: Evaluation of mental health app store quality claims. NPJ Digit Med. 2019;2:18. doi:10.1038/s41746-019-0093-1",
        "d": "27 December 2026",
        "how": "Only the abstract was read. The apps were for adults, and were looked at several years ago."
    },
    {
        "t": "Where the data go: 33 of 36 apps sent some to another company",
        "where": "Would you recommend this app?",
        "src": "Huckvale K, Torous J, Larsen ME. Assessment of the Data Sharing and Privacy Practices of Smartphone Apps for Depression and Smoking Cessation. JAMA Netw Open. 2019;2(4):e192542. doi:10.1001/jamanetworkopen.2019.2542",
        "d": "27 December 2026",
        "how": "Only the abstract was read. Apps for depression and for stopping smoking, looked at in 2018 in the United States and Australia."
    },
    {
        "t": "How long people go on: in 93 apps, a median of 3.9% were still using it after 15 days",
        "where": "Would you recommend this app?",
        "src": "Baumel A, Muench F, Edan S, Kane JM. Objective User Engagement With Mental Health Apps: Systematic Search and Panel-Based Usage Analysis. J Med Internet Res. 2019;21(9):e14567. doi:10.2196/14567",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "What a machine makes up and leaves out: 191 of the 12,999 sentences in its notes (1.47%) said something the consultation did not, and 1,712 of the 49,590 sentences of the consultations (3.45%) were left out. The two percentages are of different things",
        "where": "What the machine left out",
        "src": "Asgari E, Monta\u00f1a-Brown N, Dubois M, Khalil S, Balloch J, Yeung JA, et al. A framework to assess clinical safety and hallucination rates of LLMs for medical text summarisation. NPJ Digit Med. 2025;8(1):274. doi:10.1038/s41746-025-01670-7",
        "d": "27 December 2026",
        "how": "Read in full as text on 31 December 2026, without its figures. Until then only the abstract had been read, and this site gave both percentages as if they were of the same 12,999 sentences. It is by a company that makes such a tool, and is about notes of primary care consultations, not formulations."
    },
    {
        "t": "Children who look after an ill parent: they ask for information and support, and some speak of gains as well",
        "where": "Same referral, different decision",
        "src": "Ballal D, Navaneetham J, Chandra PS. Children of Parents with Mental Illness: The Need for Family Focussed Interventions in India. Indian J Psychol Med. 2019;41(3):228-234. doi:10.4103/IJPSYM.IJPSYM_430_18",
        "d": "27 December 2026",
        "how": "Read in full as text. It is a review, mostly of studies from other countries. The authors say that little is known from India."
    },
    {
        "t": "Few tests of learning disability exist in Indian languages",
        "where": "Same referral, different decision",
        "src": "Tom A, Madegowda RK, Manjunatha N, Kumar CN, Math SB. Specific Learning Disability: Ten Challenges and Ten Recommendations in Current Indian Context. Indian J Psychol Med. 2025:02537176251326108. doi:10.1177/02537176251326108",
        "d": "27 December 2026",
        "how": "The ten challenges were read. It names the NIMHANS battery in English, Kannada and Hindi, and the GLAD in English and Hindi."
    },
    {
        "t": "26.2% of 451 young psychiatrists rated their training in child and adolescent psychiatry as poor or very poor",
        "where": "Papers on training",
        "src": "Grover S, Sahoo S, Srinivas B, Tripathi A, Avasthi A. Evaluation of psychiatry training in India: A survey of young psychiatrists under the aegis of research, education, and training foundation of Indian Psychiatric Society. Indian J Psychiatry. 2018;60(4):445-460. doi:10.4103/psychiatry.IndianJPsychiatry_334_18",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "147 practice examinations with stations, 53 child psychiatry residents, 14 years",
        "where": "Which tool for which question?",
        "src": "Aras S, Serim Demirg\u00f6ren B. Performance-Based Assessment in Child and Adolescent Psychiatry Residency Training. Acad Psychiatry. 2022;46(1):31-39. doi:10.1007/s40596-021-01481-4",
        "d": "27 December 2026",
        "how": "Only the abstract was read. One programme."
    },
    {
        "t": "Five principles of assessment, from a work group of the American Academy of Child and Adolescent Psychiatry",
        "where": "Which tool for which question?",
        "src": "Sargent J, Sexson S, Cuffe S, Drell M, Dugan T, Ferren P, et al. Assessment of competency in child and adolescent psychiatry training. Acad Psychiatry. 2004;28(1):18-26. doi:10.1176/appi.ap.28.1.18",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "Adolescents as simulated patients: about one in five applicants was turned away at screening",
        "where": "Write a practice station",
        "src": "Hanson M, Tiberius R, Hodges B, MacKay S, McNaughton N, Dickens S, et al. Adolescent standardized patients: method of selection and assessment of benefits and risks. Teach Learn Med. 2002;14(2):104-13. doi:10.1207/S15328015TLM1402_07",
        "d": "27 December 2026",
        "how": "Only the abstract was read. The figure there is 21%."
    },
    {
        "t": "Watching took 14 minutes and feedback ten, across 113 observed encounters",
        "where": "Which tool for which question?",
        "src": "Meresh E, Daniels D, Sharma A, Rao M, Mehta K, Schilling D. Review of mini-clinical evaluation exercise (mini-CEX) in a psychiatry clerkship. Adv Med Educ Pract. 2018;9:279-283. doi:10.2147/AMEP.S160997",
        "d": "27 December 2026",
        "how": "Only the abstract was read. Medical students, one centre."
    },
    {
        "t": "Six programmes for non-specialists valued case discussion, role play and demonstration",
        "where": "A teacher who is somewhere else",
        "src": "Raj V, Raykar V, Robinson AM, Islam MR. Child and Adolescent Mental Health Training Programs for Non-specialist Mental Health Professionals in Low and Middle Income Countries: A Scoping Review of Literature. Community Ment Health J. 2022;58(1):154-165. doi:10.1007/s10597-021-00805-w",
        "d": "27 December 2026",
        "how": "Only the abstract was read."
    },
    {
        "t": "In a summer classroom, a stimulant medicine improved behaviour and the amount of seatwork finished on every day, with no detectable difference in how much of the taught material 173 children aged 7 to 12 learnt",
        "where": "Academic training: A study that changes the question",
        "src": "Pelham WE, Altszuler AR, Merrill BM, Raiker JS, Macphee FL, Ramos M, et al. The effect of stimulant medication on the learning of academic curricula in children with ADHD: A randomized crossover study. J Consult Clin Psychol. 2022;90(5):367-380. doi:10.1037/ccp0000725",
        "d": "28 December 2026",
        "how": "The abstract was read in PubMed. The paper was not read, so its methods and its figures beyond the abstract were not checked."
    },
    {
        "t": "In 124 young people aged 7 to 17 whose OCD had partly responded to medicine, 68.6% responded when a full course of CBT was added, 34.0% with instructions in CBT and 30.0% with medicine management alone",
        "where": "Academic training: A study that changes the question",
        "src": "Franklin ME, Sapyta J, Freeman JB, Khanna M, Compton S, Almirall D, et al. Cognitive behavior therapy augmentation of pharmacotherapy in pediatric obsessive-compulsive disorder: the Pediatric OCD Treatment Study II (POTS II) randomized controlled trial. JAMA. 2011;306(11):1224-32. doi:10.1001/jama.2011.1344",
        "d": "28 December 2026",
        "how": "The abstract was read in PubMed. The paper and its correction of 2012, which by its title concerns a financial disclosure, were not read. A correction to it has been published."
    },
    {
        "t": "In 251 adolescents in six government schools in New Delhi, problem solving with a lay counsellor lowered the problems that they had named themselves (3.52 against 4.60 at six weeks), with no clear difference on a questionnaire total (17.48 against 18.33)",
        "where": "Academic training: A study that changes the question",
        "src": "Michelson D, Malik K, Parikh R, Weiss HA, Doyle AM, Bhat B, et al. Effectiveness of a brief lay counsellor-delivered, problem-solving intervention for adolescent mental health problems in urban, low-income schools in India: a randomised controlled trial. Lancet Child Adolesc Health. 2020;4(8):571-582. doi:10.1016/S2352-4642(20)30173-5",
        "d": "28 December 2026",
        "how": "The abstract was read in PubMed. The paper and its correction of September 2020 were not read. A correction to it has been published."
    },
    {
        "t": "Twelve months after joining the Delhi school trial, 176 of the 250 adolescents were seen again. The problems they had named themselves were 0.75 points lower with the counsellor (95% confidence interval: 1.47 lower to 0.03 lower), and the questionnaire total 1.73 lower (3.47 lower to 0.02 higher). The follow-up was added after the trial had been planned",
        "where": "Academic training: A study that changes the question",
        "src": "Malik K, Michelson D, Doyle AM, Weiss HA, Greco G, Sahu R, et al. Effectiveness and costs associated with a lay counselor-delivered, brief problem-solving mental health intervention for adolescents in urban, low-income schools in India: 12-month outcomes of a randomized controlled trial. PLoS Med. 2021;18(9):e1003778. doi:10.1371/journal.pmed.1003778",
        "d": "31 December 2026",
        "how": "Read in full as text on 31 December 2026, without its tables and figures. Whether a later notice has been printed was not looked for."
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
        "t": "Child and adolescent psychiatry in the MD curriculum: three months in thirty-six, which may be changed slightly for what a college has. At least 100 hours of supervised psychological interventions in the whole course",
        "where": "Design a posting",
        "src": "National Medical Commission. Guidelines for competency based postgraduate training programme for MD in Psychiatry (revised), pages 12 and 13. nmc.org.in",
        "d": "27 December 2026",
        "how": "Read through a web tool in the Commission's own file."
    },
    {
        "t": "Child and adolescent psychiatry in the DNB curriculum: a posting of three months, and the weekly child guidance clinic during ward and outpatient postings",
        "where": "Design a posting",
        "src": "National Board of Examinations in Medical Sciences. Curriculum for DNB Psychiatry, pages 15, 17 and 18.",
        "d": "27 December 2026",
        "how": "Read through a web tool, in a copy on the Medical Dialogues website. The Board's own site did not answer. The document carries no date, so check the current one."
    },
    {
        "t": "Reporting a sexual offence against a child: who is asked to report, and to whom",
        "where": "Law and safeguarding; the safety notice",
        "src": "Protection of Children from Sexual Offences Act, 2012, sections 2(1)(d), 19 and 21. India Code.",
        "d": "27 December 2026",
        "how": "Those sections were read through a web tool in the copy on India Code. Not checked by a lawyer."
    },
    {
        "t": "Children in need of care and protection: where the Act speaks of the Child Welfare Committee, of children found alone, of cruelty and of corporal punishment",
        "where": "Law and safeguarding",
        "src": "Juvenile Justice (Care and Protection of Children) Act, 2015. Legislative Department, Government of India.",
        "d": "27 December 2026",
        "how": "The list of sections was read, and section 32 in part. Not checked by a lawyer."
    },
    {
        "t": "Minors in the Mental Healthcare Act: nominated representative, confidentiality, admission, emergency treatment, research",
        "where": "Law and safeguarding",
        "src": "Mental Healthcare Act, 2017, sections 15, 23, 24, 87, 94 and 99. Copy on the website of the National Health Systems Resource Centre.",
        "d": "27 December 2026",
        "how": "The headings, and sections 15 and 23, were read through a web tool. The first lines of section 87 were read in a web search. Not checked by a lawyer."
    },
    {
        "t": "Disability certificates: which sections of the Act, and that revised assessment guidelines were notified on 18 November 2026 (S.O. 6289(E)), in place of those of 14 March 2024",
        "where": "Law and safeguarding",
        "src": "Rights of Persons with Disabilities Act, 2016, sections 56 to 59. India Code. The list of documents of the Department of Empowerment of Persons with Disabilities, which names \"Revised Notified Guidelines dated 18th November 2026\".",
        "d": "1 January 2027",
        "how": "Only the headings of the Act and the Department's list were read. The 2026 notification was found through a web search, in that list and in news reports of 20 November 2026; it was not opened. Version 0.19 still gave the 2024 date: an outside audit pointed it out. Not checked by a lawyer."
    },
    {
        "t": "Physical punishment and mental harassment at school",
        "where": "Law and safeguarding",
        "src": "Right of Children to Free and Compulsory Education Act, 2009, section 17, as quoted on Vikaspedia, a portal of the Government of India.",
        "d": "27 December 2026",
        "how": "The first line of the section was read as quoted there. Not checked by a lawyer."
    },
    {
        "t": "Research with children has national ethical guidelines of its own",
        "where": "Law and safeguarding; Thesis questions",
        "src": "Indian Council of Medical Research. National Ethical Guidelines for Biomedical Research Involving Children. New Delhi, October 2017.",
        "d": "27 December 2026",
        "how": "Only its first pages were seen."
    },
    {
        "t": "Tele MANAS on 14416, free, day and night",
        "where": "The safety notice",
        "src": "Ministry of Health and Family Welfare. Press Information Bureau, 13 October 2024, and the Ministry's statement for World Mental Health Day 2026.",
        "d": "27 December 2026",
        "how": "Read as a web search returned them."
    },
    {
        "t": "1098 is the Child Helpline, day and night, and is joined to 112, the national emergency number",
        "where": "The safety notice",
        "src": "Ministry of Women and Child Development. Answers in Parliament on 11 December 2024 and 5 December 2025.",
        "d": "27 December 2026",
        "how": "The answers were read as a web search returned them."
    },
    {
        "t": "Scales and \"low, medium, high\" are not to be used to predict suicide or self-harm, or to decide who is treated",
        "where": "What this edition will not build",
        "src": "National Institute for Health and Care Excellence. Self-harm: assessment, management and preventing recurrence. NG225, 2022, recommendations 1.6.1 to 1.6.4.",
        "d": "27 December 2026",
        "how": "Those recommendations were read through a web tool. It is a British guideline."
    },
    {
        "t": "The company that serves these pages keeps a record of each visitor's internet address",
        "where": "About: Your data",
        "src": "GitHub Docs. What is GitHub Pages? Section on data collection.",
        "d": "27 December 2026",
        "how": "Read on the company's own page."
    },
    {
        "t": "A child found separated from a guardian is reported within twenty-four hours, not counting the journey",
        "where": "Law and safeguarding",
        "src": "Juvenile Justice (Care and Protection of Children) Act, 2015, section 32",
        "d": "27 December 2026",
        "how": "Read through a fetch tool's account of the text on 27 December 2026. Not checked by a lawyer."
    },
    {
        "t": "In the Right to Education Act a child is a child of six to fourteen years",
        "where": "Law and safeguarding",
        "src": "Right of Children to Free and Compulsory Education Act, 2009, section 2(c), on India Code",
        "d": "27 December 2026",
        "how": "Seen in a search result that quoted the Act, on 27 December 2026."
    },
    {
        "t": "The rules under the Digital Personal Data Protection Act were notified on 13 November 2025, and the main duties, those on children's data among them, begin eighteen months later, in May 2027",
        "where": "Law and safeguarding",
        "src": "Notes by several law firms on the notification; the Gazette itself was not read",
        "d": "27 December 2026",
        "how": "Seen in search results on 27 December 2026. The firms differ by a day on the date in May."
    },
    {
        "t": "Any person who fears that an offence under the POCSO Act is likely to be committed, or who knows that one has been, gives the information to the Special Juvenile Police Unit or the local police; the section names no time to wait in, and the twenty-four hours in it are for the police",
        "where": "Law and safeguarding",
        "src": "Protection of Children from Sexual Offences Act, 2012, sections 19 and 21, on India Code",
        "d": "27 December 2026",
        "how": "The Act was read through a fetch tool's account of it on 27 December 2026. The words of sub-section (1) of section 19 were then seen in a search result that quoted them, on the same day. Not checked by a lawyer."
    },
    {
        "t": "How a website is put on the home screen of an iPhone: in Safari, through the Share menu, \"Add to Home Screen\"",
        "where": "About: On your phone, and without a connection",
        "src": "Apple. iPhone User Guide: Bookmark a website in Safari on iPhone. support.apple.com",
        "d": "28 December 2026",
        "how": "Seen as a result of a web search. The page itself was not opened, and the words differ between versions of iOS."
    },
    {
        "t": "How a website is installed from Chrome on Android: the menu, \"Add to Home screen\", then \"Install app\"",
        "where": "About: On your phone, and without a connection",
        "src": "Chrome for Developers. How Chrome helps users install the apps they value. developer.chrome.com",
        "d": "28 December 2026",
        "how": "Seen as a result of a web search. The page itself was not opened."
    },
    {
        "t": "Which publications belong in a training library for child psychiatry",
        "where": "About: A reading library",
        "src": "A list of 100 publications drawn up by an outside reviewer and shared with us, with the records of Crossref and PubMed for each",
        "d": "28 December 2026",
        "how": "Each reference was matched to its record: 86 in Crossref, 12 more on PubMed with the DOI then resolved, and 2 not matched. None of the publications was read."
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
