# Department Without Walls: Child and Adolescent Psychiatry Edition

Version 0.5. Nothing in it has been checked by a teacher yet.

A static website. There is no server, no account and no tracking, and nothing a reader types leaves their device. No AI runs inside it.

## Putting it online

Upload every file and the `fonts` folder to the top level of a GitHub Pages repository, as with the other two editions. Nothing needs building on the server.

## The files

| File | What it is |
|---|---|
| index.html, practice.html, develop.html, reason.html, treat.html, beyond.html, train.html, super.html, advanced.html, refer.html, map.html, about.html | The home page, the nine spaces, the map of 300 challenges, and About |
| config.js | The one file to edit between releases: version, the look the edition opens in (`skin`), where error reports go, `withhold`, `reviewed`, `hold`, `first`, `onlyFirst`, and the register of what was read. It is read in the head of every page |
| styles.css | The stylesheet shared with the PG and Faculty Editions, with this edition's own rules at the end: its three looks, its type and its illustrations |
| core.js | Storage, dates, dialogs and files: the Faculty Edition's file with this edition's own prefix (`dwwc.`), so no edition reads another's data |
| shell.js | The page frame: the question about the device, the search, the tabs, the labels, the choice of look, backup |
| cap.js | Every exercise and planning tool |
| cdata1.js to cdata15.js | The content of the exercises: one file used on every page, one for the home page, one or two for each space, and one for the map. Every person in them is invented |
| cindex.js | The search list |
| sw.js, manifest.json, icon-192.png, icon-512.png | Offline use and the home-screen icon |
| fonts/ | Fraunces and DM Sans for this edition's own looks; Inter, Barlow and Source Serif for the family look. Each has its licence beside it (SIL Open Font Licence 1.1) |

## Recording a review

Each exercise, tool and sheet has an id. When a teacher has checked one, add it under `reviewed` in config.js:

    reviewed: { growBox: { by: 'Dr A. Teacher, Professor of Psychiatry, X Medical College', on: '2 January 2027' } },

The line under its heading then names the reviewer and the date. With `withhold: true`, only the parts listed there are shown.

The 112 ids: beforeBox, histSec, talkSec, tenminSec, askingSec, invisibleBox, wordsBox, handoverBox, secondBox, todayBox, langsSec, phrasesSec, debriefBox, repeatBox, roomwBox, observeBox, describeBox, clockBox, earlyBox, contextBox, agesBox, turningBox, growBox, archiveBox, voicesBox, detectiveBox, quietBox, assumeBox, negativeBox, changeBox, lensesBox, twoBox, fourpsBox, calibBox, prevdxBox, questionBox, testdayBox, scoreBox, opinionBox, threeBox, wrongsBox, strengthsBox, agendaBox, burdenBox, weekBox, uncertainBox, understoodBox, disagreeBox, repairBox, meetingBox, carerBox, goalsBox, abcBox, differenceBox, openingsBox, mdtBox, schoolBox, missingBox, futureBox, writingSec, referralBox, bedsideBox, wardBox, cnoteSec, kitSec, serviceSec, pathsBox, firstdaySec, planBox, postingBox, nounitBox, elsewhereSec, ladderBox, casemixBox, presentBox, longcaseBox, vivaBox, aloneBox, journalBox, thesisSec, mindBox, hiddenBox, blindBox, becomingBox, boundsBox, feedbackBox, reviewBox, designSec, roomBox, cardstBox, classesBox, scenesBox, unitSec, formatsSec, auditBox, watchBox, keepsBox, firstBox, failedBox, blameBox, medmapBox, digitalSec, reviewsSec, twelveBox, mapBox, commonBox, examSec, mseSec, milesSec, testsSec, termsBox, diariesSec.

Three of them, mindBox, hiddenBox and threeBox, hold reasoning drafted by the build. Their line says so until a reviewer is recorded.

## Showing less

For a first release that teachers have read, set `onlyFirst: true` in config.js. The edition then shows only the 25 parts listed under `first`, and the tabs of all the others disappear. Change the list to suit what has been read.

To take away single parts, name them under `hold`, for example `hold: ['commonBox', 'vivaBox']`.

## Answers that wait

Most exercises open an answer only after the reader has written a few words, or has said that they answered aloud. What is typed stays on the page and is not kept. A teacher with a room can turn this off on the About page, under Settings, or under Run it with a room.

## The look

The edition opens in the look named by `skin` in config.js: `'terra'` (Terracotta and sand, the one it is set to), `'plum'` (Aubergine and apricot), `'navy'` (Navy and gold), or `''` for the look of the PG and Faculty Editions. A reader can choose another on the About page, and that choice is kept on their own device.

## Changing the version

Change `version` in config.js, `V` at the top of sw.js, and the `?v=` on every page, together. The build script does all three.

## What it is not

It is not a document of the NMC, the NBEMS or any university. It does not state the law, give doses or assess risk. Nothing done in it counts as supervised clinical work.
