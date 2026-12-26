# Department Without Walls: Child and Adolescent Psychiatry Edition

Version 0.4. Nothing in it has been checked by a teacher yet.

A static website. There is no server, no account and no tracking, and nothing a reader types leaves their device. No AI runs inside it.

## Putting it online

Upload every file and the `fonts` folder to the top level of a GitHub Pages repository, as with the other two editions. Nothing needs building on the server.

## The files

| File | What it is |
|---|---|
| index.html, practice.html, develop.html, reason.html, treat.html, beyond.html, train.html, super.html, advanced.html, map.html, about.html | The home page, the eight spaces, the map of 300 challenges, and About |
| config.js | The one file to edit between releases: version, the look the edition opens in (`skin`), where error reports go, `withhold`, `reviewed`, and the register of what was read. It is read in the head of every page |
| styles.css | The stylesheet shared with the PG and Faculty Editions, with this edition's own rules at the end: its three looks, its type and its illustrations |
| core.js | Storage, dates, dialogs and files: the Faculty Edition's file with this edition's own prefix (`dwwc.`), so no edition reads another's data |
| shell.js | The page frame: the question about the device, the search, the tabs, the labels, the choice of look, backup |
| cap.js | Every exercise and planning tool |
| cdata1.js to cdata11.js | The content of the exercises: one file used on every page, one for the home page, one for each space, and one for the map. Every person in them is invented |
| cindex.js | The search list |
| sw.js, manifest.json, icon-192.png, icon-512.png | Offline use and the home-screen icon |
| fonts/ | Fraunces and DM Sans for this edition's own looks; Inter, Barlow and Source Serif for the family look. Each has its licence beside it (SIL Open Font Licence 1.1) |

## Recording a review

Each exercise, tool and sheet has an id. When a teacher has checked one, add it under `reviewed` in config.js:

    reviewed: { growBox: { by: 'Dr A. Teacher, Professor of Psychiatry, X Medical College', on: '2 January 2027' } },

The line under its heading then names the reviewer and the date. With `withhold: true`, only the parts listed there are shown.

The 87 ids: beforeBox, histSec, talkSec, tenminSec, askingSec, invisibleBox, wordsBox, handoverBox, secondBox, todayBox, langsSec, debriefBox, repeatBox, observeBox, describeBox, clockBox, contextBox, agesBox, turningBox, growBox, archiveBox, voicesBox, detectiveBox, quietBox, assumeBox, negativeBox, changeBox, lensesBox, twoBox, fourpsBox, calibBox, prevdxBox, questionBox, scoreBox, opinionBox, strengthsBox, agendaBox, burdenBox, weekBox, uncertainBox, understoodBox, disagreeBox, repairBox, meetingBox, carerBox, goalsBox, abcBox, differenceBox, openingsBox, mdtBox, schoolBox, futureBox, writingSec, referralBox, bedsideBox, wardBox, cnoteSec, kitSec, serviceSec, firstdaySec, planBox, nounitBox, ladderBox, casemixBox, journalBox, mindBox, hiddenBox, blindBox, becomingBox, boundsBox, feedbackBox, reviewBox, designSec, roomBox, unitSec, formatsSec, auditBox, watchBox, keepsBox, firstBox, failedBox, blameBox, medmapBox, digitalSec, reviewsSec, twelveBox, mapBox.

Two of them, mindBox and hiddenBox, hold reasoning drafted by the build. Their line says so until a reviewer is recorded.

## The look

The edition opens in the look named by `skin` in config.js: `'terra'` (Terracotta and sand, the one it is set to), `'plum'` (Aubergine and apricot), `'navy'` (Navy and gold), or `''` for the look of the PG and Faculty Editions. A reader can choose another on the About page, and that choice is kept on their own device.

## Changing the version

Change `version` in config.js, `V` at the top of sw.js, and the `?v=` on every page, together. The build script does all three.

## What it is not

It is not a document of the NMC, the NBEMS or any university. It does not state the law, give doses or assess risk. Nothing done in it counts as supervised clinical work.
