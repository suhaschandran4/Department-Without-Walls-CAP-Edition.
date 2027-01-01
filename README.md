# Department Without Walls: Child and Adolescent Psychiatry Edition

Version 0.20. Nothing in it has been checked by a teacher yet.

A static website. It has no accounts and no database, nothing in it counts or follows readers, and nothing a reader types, ticks or searches for leaves their device. No AI runs inside it. The company that serves the pages keeps its own record of the internet addresses that ask for them, as every website host does.

## Putting it online

Upload every file and the `fonts` folder to the top level of a GitHub Pages repository, as with the other two editions. Nothing needs building on the server.

Do not end the repository's name with a full stop. It becomes part of the address, and many mail and chat apps leave it out of a link.

## The files

| File | What it is |
|---|---|
| index.html, practice.html, develop.html, reason.html, treat.html, between.html, beyond.html, train.html, super.html, advanced.html, refer.html, map.html, about.html | The home page, the ten spaces, the map of 300 challenges, and About |
| config.js | The one file to edit between releases: version, the look the edition opens in (`skin`), where error reports go, `contacts`, `withhold`, `reviewed`, `hold`, `first`, `onlyFirst`, and the register of what was read. It is read in the head of every page |
| styles.css | The stylesheet shared with the PG and Faculty Editions, with this edition's own rules at the end: its three looks, its type and its illustrations |
| core.js | Storage, dates, dialogs and files: the Faculty Edition's file with this edition's own prefix (`dwwc.`), so no edition reads another's data |
| shell.js | The page frame: what to do when a child is in danger, the search, the question about the device, dialogs, the tabs, the labels, the choice of look, backup |
| cap.js | Every exercise and planning tool |
| cdata1.js to cdata19.js | The content of the exercises: one file used on every page, one for the home page, one or two for each space, and one for the map. Every person in them is invented |
| cindex.js | The search list |
| sw.js, manifest.json, icon-192.png, icon-512.png | Offline use and the home-screen icon |
| fonts/ | Fraunces and DM Sans for this edition's own looks; Inter, Barlow and Source Serif for the family look. Each has its licence beside it (SIL Open Font Licence 1.1) |

## Recording a review

Each exercise, tool and sheet has an id. When a teacher has checked one, add it under `reviewed` in config.js:

    reviewed: { growBox: { by: 'Dr A. Teacher, Professor of Psychiatry, X Medical College', on: '2 January 2027' } },

The line under its heading then names the reviewer and the date. With `withhold: true`, only the parts listed there are shown.

The 164 ids: beforeBox, tokenSec, histSec, talkSec, tenminSec, askingSec, invisibleBox, wordsBox, handoverBox, secondBox, todayBox, langsSec, phrasesSec, debriefBox, repeatBox, roomwBox, observeBox, describeBox, clockBox, earlyBox, contextBox, agesBox, turningBox, growBox, seventeenBox, archiveBox, simBox, pairBox, readerSec, againBox, stepsBox, voicesBox, detectiveBox, quietBox, assumeBox, negativeBox, changeBox, lensesBox, twoBox, fourpsBox, calibBox, prevdxBox, needdxBox, questionBox, testdayBox, scoreBox, opinionBox, threeBox, wrongsBox, strengthsBox, agendaBox, burdenBox, weekBox, uncertainBox, understoodBox, disagreeBox, repairBox, meetingBox, carerBox, goalsBox, forwhomBox, abcBox, differenceBox, openingsBox, mdtBox, leaveSec, adultsBox, takeBox, heardBox, waitBox, lostBox, housesBox, graphBox, editBox, nochildBox, nowordsBox, flopBox, schoolBox, missingBox, futureBox, writingSec, referralBox, bedsideBox, wardBox, cnoteSec, kitSec, serviceSec, lawSec, pathsBox, leaveBox, tendaysBox, firstdaySec, planBox, postingBox, followSec, nounitBox, circleSec, elsewhereSec, alliedBox, visitsSec, distanceSec, ladderBox, hundredBox, casemixBox, presentBox, longcaseBox, papersBox, vivaBox, fiveBox, aloneBox, careerBox, journalBox, evidenceBox, howmanyBox, thesisSec, enoughBox, mindBox, hiddenBox, blindBox, thinkBox, becomingBox, boundsBox, feedbackBox, reviewBox, caseSec, designSec, roomBox, cardstBox, classesBox, sessionsBox, scenesBox, sevenSec, judgesBox, stationSec, toolsSec, teamSec, unitSec, walkSec, formatsSec, auditBox, adoptSec, watchBox, skillsBox, keepsBox, firstBox, failedBox, blameBox, medmapBox, digitalSec, appsBox, machineBox, phoneBox, reviewsSec, twelveBox, mapBox, commonBox, flagsSec, nightSec, examSec, mseSec, milesSec, testsSec, termsBox, diariesSec.

Three of them, mindBox, hiddenBox and threeBox, hold reasoning drafted by the build. Their line says so until a reviewer is recorded.

Five of them are sheets that sit inside a part: nightSec (inside flagsSec), followSec (inside postingBox), caseSec (inside reviewBox), circleSec (inside nounitBox) and visitsSec (inside alliedBox). Each is signed, held or left out under its own id. A sheet shows only when its part shows too. Holding a sheet does not hide the part around it.

## Your hospital's own numbers

"A child in danger now?" is on every page about children, in the search window and on the home page. It gives 112 and the Child Helpline. Put your own duty and emergency numbers there for everyone who opens your copy, under `contacts` in config.js:

    contacts: [{ who: 'Child psychiatry consultant on duty', tel: '080 0000 0000' }],

They are then public, so use work numbers only. Write a landline with its STD code: a number of ten digits or more, or a national short number, becomes a link that dials. Anything shorter is taken for a hospital extension and is shown with a line that says to dial it from a hospital telephone. A reader can also add numbers for themselves, on Academic training, The first day. Those stay on their own device.

## The notice on reporting

What to do when a child tells you of abuse is written once, in shell.js (look for `protect:`). The same words open from the search and stand on the page about law. They say that a report of a sexual offence is made without waiting, and, from 0.9, that the duty falls on a person who fears that an offence is likely as well as on one who knows of it, as sub-section (1) of section 19 does. No lawyer and no child protection team has read them. Before you release your copy, have your hospital's legal cell read them, and change them to match your own written procedure.

## Showing less

For a first release that teachers have read, set `onlyFirst: true` in config.js. The edition then shows only the 25 parts listed under `first`, and the tabs of all the others disappear. Change the list to suit what has been read.

To take away single parts, name them under `hold`, for example `hold: ['commonBox', 'vivaBox']`.

## Answers that wait

Most exercises open an answer only after the reader has written a few words, has said that they answered aloud, or has said that they cannot answer yet. What is typed stays on the page and is not kept. A teacher with a room can turn this off on the About page, under Settings, or under Run it with a room.

## Addresses, and the question about the device

One of the ten paired referrals can be opened by name, as in reason.html#pair:yes. The names are dates, sheet, film, yes, exam, corridor, tick, update, eighty and observer. The old numbers still work, so do not change the order of the ten. The eight posting cards have names too, as in train.html#allied:neurology: neurology, paediatrics, liaison, development, psychology, therapy, community and school.

From 0.9, in every exercise that has a list to choose from, the address in the browser names the case that is open (a name where there is one, otherwise its number). A link copied from the address bar opens that case. Choosing a case does not add a step to the browser's Back button.

From 0.10 an address may open at a sheet inside a part: refer.html#flags:night, train.html#posting:follow, super.html#review:case, train.html#nounit:circle, train.html#allied:visits and train.html#thesis:outline. The part opens, and the page moves to the sheet.

## What search says when a thing is not here

A search for a medicine, a dose, monitoring, an EEG or a scan, a way of assessing risk, or consent is answered first with one sentence that says what this site does not hold and where to turn. The words that set these sentences off, and the sentences, are in cindex.js under DWWC_SAYS, and in build/c1/data30.py under NOTHERE30. The names of ten medicines are in that list so that a search for one of them is answered; no page names a medicine. If you add a reviewed part on one of these subjects, take its words out of the list.

A reader is asked whether the device is their own only when they first enter something that could be kept, and on the page about their data. Until they answer, nothing is kept after the tab closes.

Two small tables at the top of cindex.js decide which result leads: `first` for one word with two meanings ("exam"), and `phrase` for two words that mean one thing ("written exam"). Both are made by the build from data30.py and data31.py.

## The reading library

about.html#library is a list of publications that an outside reviewer drew up. It is built from refs_library.json in the build source. On 28 December 2026 each of 100 references was looked up in Crossref; 86 agreed with a record on title, year and first author, 12 more were found on PubMed and their DOIs then resolved at Crossref, and two could not be matched and are named without a link. On 30 December four papers were added beside entries that summarise them, so the page lists 102 with a link and two without. Three records name no authors, and their entries say so. Six carry a published correction, and none was marked as retracted on that day. Nobody read the papers for the page, and the reviewer's notes on what each is for were left out for that reason. Before adding a paper, match it to its record in the same way, and check it again for a retraction before each release. The titles in this list are the only place in the edition where a medicine is named.

Three of the four studies under A study that changes the question are in refs_lab.json, each as PubMed gave it on 28 December 2026; only their abstracts were read. The fourth was added in version 0.19, and the page of changes says how it was read.

## The look

The edition opens in the look named by `skin` in config.js: `'terra'` (Terracotta and sand, the one it is set to), `'plum'` (Aubergine and apricot), `'navy'` (Navy and gold), or `''` for the look of the PG and Faculty Editions. A reader can choose another on the About page, and that choice is kept on their own device.

## Changing the version

Change `version` in config.js, `V` at the top of sw.js, and the `?v=` on every page, together. The build script does all three.

## What it is not

It is not a document of the NMC, the NBEMS or any university. It gives no doses and does not assess risk. It says where the law is written, and not what it means. No lawyer has checked that page, or the notice on reporting. The minutes shown under each title are estimates that nobody has timed. Nothing done in it counts as supervised clinical work.

## Where the source is

These files are written by a build that Dr Suhas Chandran keeps outside this folder. Do not edit `cdata*.js` or any page by hand: the next build will overwrite it. Change `config.js` only.

Before each release three versions must agree: `config.js`, `sw.js`, and the `?v=` in every page. The build stops if they do not.
