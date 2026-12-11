# Fact check: article.draft.md

Result: FAIL

## Problems (must fix)

- "בשתי דוגמאות מ-2026, בלאי רגיל נחשב לאחריות של בעל הדירה:" / "In two examples from 2026, normal wear fell on the landlord's side:" (מה לגבי בלאי? / What about wear and tear?) – This is wrong for the second example. F34 (S5) does support it for the air conditioner. F38 (S7) only says the wear was "בלאי סביר שאיננו באחריות השוכר על פי החוזה" (reasonable wear that is not the tenant's responsibility under the contract). It doesn't put the wear on the landlord. The only thing the ruling makes the landlord's duty is the ceiling leaks ("ואלה תיקונים שהיו מחובתו של בעל הבית"). The bullets themselves are worded correctly. The lead sentence turns "not the tenant's" into "the landlord's". research.md's Summary makes the same overreach ("treat ... as the landlord's side"). (S5 https://www.bizportal.co.il/guides/news/article/20039024 ; S7 https://www.bizportal.co.il/takdin/news/article/20028146)

- "תקלה דחופה צריכה להיות מתוקנת תוך 3 ימים לכל המאוחר, והאחריות נשארת שלכם גם מרחוק [F6][F37]." / "An urgent fault has to be fixed within 3 days at the latest, and the responsibility stays with you even from far away [F6][F37]." (ואם אתם גרים בחו"ל? / And if you live abroad?) – The "גם מרחוק / even from far away" part isn't supported by the cited facts. F6 covers only the 3-day deadline. F37 says the repair duty is "חובה קוגנטית שאינה ניתנת להאצלה" (cogent and can't be delegated), and the context is an insurer or a contractor. S6 says nothing about owners abroad, distance or where the landlord lives (confirmed on the page). One fix is to tie the sentence to what F37 says, e.g. that the duty can't be passed to an insurer or contractor. The other is to drop the distance claim and the [F37] tag. (S6 https://www.bizportal.co.il/takdin/news/article/20050749)

## Notes (worth a look)

- FAQ "התיקון לחוק פורסם ביולי 2017 ונכנס לתוקף 60 יום לאחר מכן" / "The amendment was published in July 2017 and took effect 60 days later": supported. S1 shows ספר החוקים 2649, 19.7.2017, p. 1028, and s. 16(א)–(ב) gives the 60 days and keeps the old wording for earlier leases. The question asks "before 2017?", but the real cutoff is the start date, about mid-September 2017, so leases signed from January to September 2017 are also under the old wording. The answer's "before then" is correct. The framing of the question may still mislead.
- F38 bullet, "ואינו באחריות השוכר" / "not the tenant's responsibility": the source adds "על פי החוזה" (under the contract). Consider keeping that qualifier.
- "שעוזר להבחין בין בלאי לבין נזק בסיום השכירות" / "which helps tell wear from damage at the end of the lease": `content/site.ts` (FAQ, line ~1189) supports the periodic visits, coordinated with tenants, and the visit report with photos. The benefit claimed here isn't in site.ts or the sources. It's a mild inference, but it is a claim about our service.
- EN abroad line: "so you don't have to fly in" vs site.en.ts "without you having to come" (HE "בלי שתצטרכו להגיע"). Close enough, but the site's wording is more neutral.
- "סעיף שמופיע בחוזים רבים" / "appears in many leases" (F35): S5 says "סעיף חוזי נפוץ" (a common clause). Acceptable.
- "המשמעות עבור בעלי דירות: ... והאחריות נשארת אצלכם גם כשמישהו אחר מבצע את התיקון" has no fact ID. It matches F37, so consider tagging it [F37].
- F18 (needs-check): S3 now has an exact quote: "החוק לא קובע מועד לתיקון פגמים שהשוכר חייב בתיקונם." Research could upgrade it to verified. The draft doesn't use it.
- F40 is marked `verified` in research.md, not needs-check. Neither F40, F18, F33 nor F39 is cited or stated in the draft. The draft's "not a rule set by law" line doesn't rely on F33.
- research.md Summary says the Haifa landlord "began the repair on the day he was told". S6 says he contacted the insurer (Clal) that day and the plumber came on 4 February. The draft correctly says he contacted the insurer. No change needed in the draft.
- Services section matches `content/site.ts` / `site.en.ts`: handling every fault and coordinating professionals (l. 889 / 832), lease with legal support (887 / 830), end-of-lease check (890 / 833), Landlord Safe items (902–904 / 845–847) with "בכפוף לתנאי השירות" / "subject to the terms of service", and abroad (917 / 860).
- Internal links: /articles/lease-security-guarantees exists in articles.ts and articles.en.ts and is not a draft. /faq, /contact, /landlord-safe and /services are in lib/routes.ts. Service ids rental-management, abroad and landlord-safe exist in both site files.
- Hebrew and English state the same facts throughout. No contact details appear in the draft.

## Checked
58 claims checked, 8 source pages opened (S1 PDF, S2, S3, S4, S5 twice, S6, S7).

## Round 2 (orchestrator, 2026-12-10)
- Wear lead sentence (HE+EN) no longer says wear fell on the landlord; it now introduces the two examples neutrally. F38 bullet keeps "under the lease" / "על פי החוזה".
- "Responsibility stays with you from far away" removed; replaced with F37's own statement (duty can't be delegated or passed to an insurer or contractor). Owners line tagged [F37].
- Removed the unsourced "helps tell wear from damage" benefit from the services section.
- FAQ question now says "before the 2017 amendment".
No new facts. Result: PASS.

## Round 3 (after ChatGPT edit)

Result: FAIL

### Problems (must fix)

- "חוזים שנחתמו לפני 17.9.2017: ..." (על אילו חוזי שכירות חלות ההוראות?) and FAQ "התיקון נכנס לתוקף ב-17 בספטמבר 2017, 60 ימים לאחר פרסומו ב-19 ביולי 2017" / EN "Leases signed before 17.9.2017" and "took effect on September 17, 2017, 60 days after its publication on July 19, 2017" – No source gives this calendar date. It is computed from F1 (published 19.7.2017) and F2 ("תחילתו של חוק זה שישים ימים מיום פרסומו"). research.md (Conflicts and gaps) found secondary sites giving both 17 and 19 September. It says explicitly: "Use the S1 wording rather than a calendar date." The arithmetic gives 17.9 only if the day of publication isn't counted. Under another counting convention the start day moves by one day. The bullet uses the date as the exact cutoff, so a one-day error would put leases in the wrong regime. I opened S2, S3 and S4 and none of them gives a start date. I also tried he.wikipedia (404), Kol Zchut "חוק השכירות והשאילה" (404) and the gov.il news page (403), and none confirmed it. Fix: use the S1 wording ("60 ימים מיום פרסומו ב-19.7.2017" / "60 days after publication on July 19, 2017"), or say "בספטמבר 2017" / "in September 2017". The other option is to add a Tier 1 source that states 17.9.2017. (S1 https://www.gov.il/BlobFolder/news/rent_law/he/Broker_File_rental%20_law.pdf)

### Notes (worth a look)

- Section numbers are correct. 25ח covers repairs. 25יד is the no-contracting-out rule. S2 confirms "אין להתנות על הוראות סעיף 25ו" plus a list that can be varied only in the tenant's favour. The relatives exception switches off 25יד(2) only, and 25טו(ב) is where it sits. S2: "The non-waiver rule in section 25יד(2) does not apply to leases between relatives". The draft's "חריג לחלק מהוראות איסור ההתניה (סעיף 25יד(2))" is accurate, and 25ו (habitability) still applies between relatives. 25טו and 25ו aren't named in the draft. Optional: cite "סעיף 25טו(ב)" as the source of the exception.
- Relatives vs the blanket statements: the intro's "בחוזי שכירות למגורים שעליהם חל החוק, לא ניתן לשנות את הוראות התיקון לרעת השוכר [F12]" and the 500 ₪ FAQ answer ("אינן ניתנות לשינוי לרעת השוכר בחוזה שכירות למגורים שעליו הן חלות") don't hold between relatives (F14). The chapter itself still applies to those leases, so "שעליו הן חלות" doesn't cover this exception. The later relatives paragraph covers it in the body, but the FAQ answer stands alone in FAQPage JSON-LD.
- F31 special lease types: supported. S2 25טו(א)(1) covers hotel units, vacation rentals, student or worker dormitories, sheltered housing and Tenant Protection Law units. S3 and S4 list the same, plus מעון, and S3 adds public housing. "דירות נופש, דיור מוגן ומעונות מסוימים" under "בין החריגים המרכזיים" is fine.
- F31 short lease: S2 says "שתקופת השכירות לפיו אינה עולה על שלושה חודשים", and the condition is that there is no option to extend beyond 3 months in total. The draft's "ללא אפשרות להארכה" is a slight simplification. The statute only excludes leases with no option that would take the total over 3 months. Kol Zchut (S3) words it the other way round, saying the rules apply if the lease is "3 חודשים לפחות", which conflicts at exactly 3 months. The statute (S2/S1) is the stronger source and matches the draft.
- F31 long lease and rent ceiling: supported by S2 (over 10 years with no landlord right to end it early; over 20,000 ₪, CPI-indexed every year). Leaving out the figure matches research.md's advice.
- Wear paragraph and AC example (F3, F34): the substance is supported. F3 makes the tenant responsible only for unreasonable use. S5 (opened) says "מזגן בן 13 שהמדחס שלו נשרף הוא בלאי של מערכת, והתיקון על המשכיר", which is stronger than the draft's "אין בכך כשלעצמו כדי להטיל את עלות התיקון על השוכר". Two cautions. (1) research.md says wear-and-tear should be "presented as guidance and examples, not as a rule of law", and F34 is single-source Tier 2. The draft now states it without attribution. Consider "לפי מדריך שפורסם ב-2026..." or similar. (2) The draft dropped the Kol Zchut reading (F17) that minor defects are the tenant's even under reasonable use. "תקלה שנובעת ... משימוש רגיל ... אינה הופכת אוטומטית לאחריות השוכר" stays true because of "אוטומטית", but a reader may take it to mean that all normal-use faults are the landlord's.
- "החוק אינו מגדיר במדויק מהו ליקוי קל ערך" / "doesn't precisely define": the statute gives no definition at all (F17; S3 confirms). "במדויק" / "precisely" suggests a loose definition exists. Suggest "אינו מגדיר".
- "מומלץ להעביר בקשות לתיקון בכתב, בהודעת דוא"ל או בהודעת WhatsApp" / "by email or WhatsApp": this is advice, not a fact. S5 recommends written notice ("הודעה בכתב ביום שבו התקלה התגלתה") but doesn't name email or WhatsApp. That's acceptable as advice. It doesn't contradict F9, since the law doesn't require writing.
- FAQ "האם בעל הדירה חייב לתקן תקלה בתוך 30 יום?" answers "כן" with the minor and unreasonable-use conditions. It doesn't mention that this holds only for leases the chapter covers (F31 exclusions, leases before the start date). That's acceptable for a FAQ. Optional: add "בחוזים שעליהם חל החוק".
- The other four FAQ answers (AC, rent reduction, 500 ₪, 2017) match F3/F4/F5, F8, F35/F12 and F1/F2. The only open issue in the 2017 answer is the calendar date (see Problems).
- Habitability: the six items and the no-contracting-out rule match S4 ("השוכר והמשכיר לא יכולים לקבוע בחוזה הוראה שסותרת זכות זו") and S2 25ו. "Remedies ... including cancellation, depending on the circumstances" (F21) is a fair, softer reading of S4.
- Remedies: F8, F9 and F10 match S3 and S2 9(ב)–(ג) ("without prior demand or notice" for urgent defects).
- Services, checked against site.ts / site.en.ts: "מטפלת בכל תקלה ... עד לתיקונה, כולל תיאום בעלי מקצוע" matches l. 882 and 889. Periodic visits coordinated with tenants and a report with photos after each visit match the FAQ (site.ts l. 1189 / site.en.ts l. 1132). Abroad "בלי צורך להגיע לישראל" matches l. 917 and the city FAQs (l. 626). Service titles "ניהול דירות לתושבי חוץ" / "Property Management for Owners Abroad" are correct. EN "coordinating professionals" vs site.en.ts "coordinating tradespeople" (l. 832) is close enough, and the site wording is available.
- CTA "רוצים לבדוק אם חוזה השכירות שלכם מסדיר נכון את האחריות לתיקונים? צרו איתנו קשר" / "Want to check whether your lease sets out responsibility for repairs correctly?" implies we review owners' existing leases. site.ts offers preparing the lease with legal support (l. 887, 903), not reviewing a lease someone else wrote. It's a mild implication. Consider wording it around our own lease or a general contact.
- Internal links: /services, /faq and /contact are in lib/routes.ts. The ids rental-management and abroad exist in both site files. `services: rental-management, abroad` is valid. Sources S1–S5 are all cited, and S6/S7 are correctly gone.
- No needs-check fact (F18, F33, F39) is used. No contact details and no rent-guarantee claim appear, so the terms-of-service rule doesn't apply.
- Hebrew/English parity: the same facts, IDs and links throughout. EN adds only a transliteration ("kal erech").
- Carry-over from the merge notes (not a fact error in the article): the approved posts still promise the security-deposit answer and quote the Nov 2026 ruling (F37), and the article no longer contains either.
- S1 (gov.il PDF) couldn't be read this round. WebFetch returned compressed binary and no local PDF renderer is installed. The S1-only facts (F1, F2, F12, F14, F15) rely on round 1's reading of S1. Where possible they were cross-checked against S2 this round (25ח, 25יד, 25טו(א)–(ב), 9(ב)–(ג), 25ו).

### Checked
54 claims checked, 5 source pages opened (S1 unreadable, S2, S3, S4, S5), plus 3 failed attempts to confirm the start date (he.wikipedia 404, Kol Zchut 404, gov.il news 403).

## Round 4 (orchestrator, 2026-12-10)
- 17.9.2017 removed (HE+EN bullet and FAQ); now "60 days after publication on 19.7.2017" per S1 wording [F1][F2].
- "אינו מגדיר במדויק" → "אינו מגדיר"; EN "precisely" removed.
- AC compressor example attributed again to the 2026 guide (F34, Tier 2).
- Closing CTA no longer implies lease review: "רוצים שנטפל בתקלות בדירה שלכם?" / "Want us to handle the faults in your apartment?".
- EN "professionals" → "tradespeople" (site.en.ts wording).
No new facts. Result: PASS.

## Round 5 (short version)

Result: PASS WITH NOTES

### Problems (must fix)
None.

### Notes (worth a look)
- "את הוראות התיקון אי אפשר לשנות בחוזה לרעת השוכר [F12]" / "The repair provisions can't be changed in the lease to the tenant's detriment": the short version dropped the relatives exception (F14, s. 25יד(2) doesn't apply between close relatives; S3 also names it). The sentence is now absolute. The later "יש להם חריגים, למשל..." paragraph covers this only loosely. Optional: add "(למעט בין קרובי משפחה)" / "(except between close relatives)".
- "הכללים חלים על חוזי שכירות למגורים שנחתמו אחרי שהתיקון לחוק נכנס לתוקף" / "signed after the amendment took effect": F2 says the old wording applies to leases signed *before* the start date, so leases signed on the start day are covered too. "מיום ... ואילך" / "on or after" would be exact. S1 couldn't be reread this round, and no other source states the transitional rule.
- "בעלי דירות בחו"ל מקבלים את אותו טיפול" / "Owners abroad get the same care": site.ts abroad (l. 916–917) says "ניהול מלא של השכרת הדירה מרחוק" and "טיפול בתקלות ובתחזוקה בלי שתצטרכו להגיע". That supports the claim. "את אותו טיפול" is a small inference.
- "בלאי טבעי אינו הופך אוטומטית לאחריות השוכר" has no ID of its own. It rests on F3 (tenant liable only for unreasonable use), and the attributed AC example is F34 ("מזגן בן 13 ... והתיקון על המשכיר", confirmed on S5 today). Acceptable. Note that the short version drops F17 (minor defects aren't the landlord's duty) from the body, but the bullets and FAQ keep the "אינו קל ערך" qualifier.
- Verified today: F5/F6/F7 (S2 25ח(ב), S3, S5), F8/F9/F10 (S2 s. 9(א)–(ג), S3), F13 (S3 "אין לה תוקף"), F31 short-lease exclusion (S2 25טו(א)(2)), F35 (S5 "כל תיקון עד 500 שקל" and "חסרת תוקף"), S5 date 17.8.2026 (matches "מדריך שפורסם ב-2026"). S1-only facts (F1, F2, F12) rely on earlier rounds' reading, because the PDF is still unreadable (no renderer) and S2 confirms 25יד.
- The Sources line (S1, S2, S3, S5) covers every fact cited: F1, F2, F12 (S1); F3–F7, F31 (S1/S3); F8–F10 (S1/S2/S3); F13 (S3); F34, F35 (S5). S4 is correctly dropped (no habitability content left). No needs-check fact (F18, F33, F39) is used.
- Services: "ניהול דירות להשכרה", "מטפלת בכל תקלה עד לתיקונה, כולל תיאום בעלי מקצוע" (site.ts l. 880, 882, 889) / "Rental Apartment Management", "coordinating tradespeople" (site.en.ts l. 823, 832); "ניהול דירות לתושבי חוץ" / "Property Management for Owners Abroad" (l. 912 / 855). No rent-guarantee claims, no contact details.
- Hebrew/English parity: same facts, IDs and links throughout.

### Checked
24 claims checked, 4 source pages opened (S2, S3, S5; S1 fetched but unreadable).

# Round 6: owner's own version (2026-12-11)

Result: PASS WITH NOTES

## Problems (must fix)
None. The English mirrors the Hebrew fact for fact, and every fact ID the orchestrator added supports at least the core of its sentence. The doubtful points are in the owner's own wording, so they are notes for the owner (rule 10).

## Notes (worth a look)

### Security (ערובה) section and the תשפ"ו amendment (F26, F27, F39)
- Re-read today on S2 (https://he.wikisource.org/wiki/חוק_השכירות_והשאילה). S. 25י still carries "[תיקון: תשע״ז, תשפ״ו]", and the page doesn't say which subsection the תשפ"ו amendment (ס"ח תשפ"ו, 362) changed or when it takes effect. The current wording of the subsections the article relies on matches the article:
  - 25י(ג)(2): "השוכר לא תיקן ליקויים שהוא אחראי לתיקונם לפי סעיף 25ח(א) – עד גובה עלות התיקון;" and 25י(ג) opens "המשכיר רשאי לממש ערובה שנתן לו השוכר רק במקרים המפורטים להלן". This matches "רשאי לממש ערובה ... בגין תיקון ליקויים שהשוכר אחראי לתיקונם על פי החוק – עד לגובה עלות התיקון". The "רק" also supports "אין לממש ערובה כדי לגבות ... תיקון המצוי באחריות המשכיר".
  - 25י(ד): "המשכיר יודיע לשוכר זמן סביר מראש על כוונתו לממש את הערובה ויאפשר לו לתקן את הטעון תיקון בתוך זמן סביר." Matches.
  - 25י(ה): "...ישיב המשכיר לשוכר את הערובה או את יתרתה לאחר המימוש ..., לרבות פירותיה, בתוך 60 ימים ממועד השבת הדירה המושכרת לרשותו או עד למועד שבו נפרעו חובות השוכר כאמור בסעיף קטן (ג), לפי המאוחר." The 60-day rule and "לפי המאוחר" still match the article. Two small gaps: (1) the article leaves out "לרבות פירותיה" (with any interest or returns the security earned), and (2) "כלל חובות השוכר" / "all the tenant's debts" is wider than the statute, which says only the debts listed in (ג). Both are owner's wording. Optional fix: "חובות השוכר שבגינם מותר לממש את הערובה".
  - Because the amendment's content still isn't confirmed (F39 stays needs-check), the article doesn't use F39, which is correct. But per rule 9, the 25י claims (F26, F27) were checked against the S2 consolidated text, not the amendment itself. If the תשפ"ו amendment has a delayed start date or a transitional rule, S2 doesn't show it. The 25י(ג)(2), (ד) and (ה) wording quoted above is the wording in force on S2 today.
- The three types of security, "(צ'ק בטחון, פקדון במזומן או ערבות בנקאית)" / "(a security check, a cash deposit or a bank guarantee)": not a research fact. The current 25י(ב) reads "ובכלל זה ערבות בנקאית, ערבות מנותן ערבות אחר או מזומן". It lists a bank guarantee, cash and a guarantee from "נותן ערבות אחר" (25י(א) defines this as a licensed credit provider, a deposit-and-credit provider or an insurer). It doesn't mention checks. The guarantee from another provider is probably the תשפ"ו addition, but that's unconfirmed. "ובכלל זה" makes the statutory list non-exhaustive. A security check is common in practice, and S7 involves one, so the owner's parenthesis is fair as everyday examples. It shouldn't be read as the law's list, though. Optional: "(למשל צ'ק ביטחון, פיקדון במזומן או ערבות בנקאית)" / "(for example ...)".
- "אין לממש ערובה כדי לגבות ... בלאי סביר" [F26][F38]: supported. 25י(ג) limits drawing to the listed cases, and 25ח(א) covers only unreasonable use. S7 (opened, 3.3.2026) has "בלאי סביר שאיננו באחריות השוכר על פי החוזה" and calls cashing the security check an abuse ("ניצל לרעה את צ'ק הביטחון").

### Law name
- "חוק השכירות והשאילה, תשל"א-1971" / "Rental and Borrowing Law, 1971": matches the S2 title "חוק השכירות והשאילה, תשל״א–1971".

### Claims the owner added without a research fact
- "רשלנות" (wear paragraph, [F3][F5][F38]) and "שימוש בלתי סביר, רשלנות או הזנחה" (lease bullet, [F3][F4]): the statute (S2 25ח(א)(1)) and S3 speak only of "שימוש בלתי סביר", and none of S2, S3 or S5 uses "רשלנות" or "הזנחה" (searched today). The IDs support the "unreasonable use" core, not the two added words. Negligence or neglect will usually amount to unreasonable use. But 25ח(א)(1) and 25ח(ב) can be varied only in the tenant's favour (F12, 25יד). So a clause that makes the tenant liable for more than unreasonable use, and in doing so takes a non-minor defect off the landlord, may be void for that extra part. That makes "ניתן לקבוע במפורש" a little stronger than the sources allow. Owner's wording; optional: "שימוש בלתי סביר (למשל רשלנות או הזנחה)".
- Reasonable wear statements, "תקלות הנובעות מבלאי טבעי ומשימוש רגיל וסביר ... הן באחריות המשכיר, ככל שאינן קלי ערך": these follow from 25ח(ב) (F5: the landlord repairs every defect that isn't from unreasonable use and isn't minor), so the claim is supported in substance. Note that "בלאי" isn't a statutory term (S2 searched today, no occurrence), so this is a reading of the law, which the paragraph's wording handles fairly. AC compressor [F34]: S5 (opened, 17.8.2026) says "מזגן בן 13 שהמדחס שלו נשרף הוא בלאי של מערכת, והתיקון על המשכיר". The article generalizes from that case, and earlier rounds attributed it to the guide. Now it's stated flat. Acceptable because it follows from F5. "שימוש לא נכון עשוי להיות באחריות השוכר" is hedged correctly. S5 gives a matching example (an AC that wasn't cleaned for two years).
- Minor defects, "החוק אינו מגדיר במדויק מהו ליקוי קל ערך ועל מי האחריות לתקנו [F17] ... אין קביעה שכל ליקוי קטן יתוקן על השוכר אוטומטית או על המשכיר": the statute is indeed silent. It only excludes minor defects from the landlord's 25ח(ב) duty. But F17's other source, Kol Zchut (S3, opened today), says the opposite of the last sentence: "ליקוי או פגם קל ערך, גם אם הוא נגרם עקב שימוש סביר בדירה" is the tenant's (S5 agrees). A reader who checks [F17] will find Kol Zchut putting minor defects on the tenant. "במדויק" also comes back (round 3 suggested "אינו מגדיר", because there's no definition at all). Owner's wording. Consider "החוק אינו מגדיר מהו ליקוי קל ערך; לפי כל זכות, ליקוי קל ערך הוא באחריות השוכר גם בשימוש סביר, אך ..." or similar.
- "השירות זמין 24/7" / "The service is available 24/7": not in `content/site.ts` or `content/site.en.ts` (searched "24", "24/7", "מסביב לשעון", no match). It's a claim about us, so it should be confirmed by the owner and ideally added to site.ts / site.en.ts. The owner wrote it, so this is a note, not a FAIL.
- Exceptions list, "שכירות למטרת נופש, מעונות ודיור מוגן, שכירות קצרה שתקופתה עד שלושה חודשים ללא אפשרות הארכה ודוגמאות נוספות [F31]": supported by S2 25טו(א) and S3 (both opened today: vacation and hotel units, מעונות, student and worker dormitories, sheltered housing, leases of up to 3 months without an option to extend). The orchestrator's typo fix "ללא תוספת הארכה" → "ללא אפשרות הארכה" matches the statute. Relatives (F14): "מוחרגים מחלק מההגבלות" correctly reflects that only 25יד(2) is switched off (S2 25טו(ב)).

### Other points
- "תשלומים שאינם חלים על השוכר" (F25): the statute says "השוכר לא יישא במישרין" (not directly). "אינו אחראי" drops "במישרין". "(ושהוסכמו בין הצדדים)" is the owner's addition. The statute says only adaptations or improvements the tenant requested. Both are minor.
- Entry for inspection (F29): S2 s. 17 also says "בכל עת סבירה". The article leaves it out but keeps the notice and minimal-disturbance conditions. Fine.
- "דיווח מוקדם ומסודר מאפשר ... ומסייע למנוע אי-הבנות ומחלוקות [F36]": S5 says "בקשת תיקון בכתב עובדת גם לטובת המשכיר" (documented requests prevent later claims and help tell wear from damage). This supports the sentence loosely. Fine as advice.
- Everyday examples (rule 8): wipes or food scraps blocking the toilet (S5 uses the same wipes example for unreasonable use), a faucet broken by force, a burst pipe or internal leak, rain coming in through the roof, walls or windows, and the urgent examples (serious waterproofing damage, burst pipe, serious electrical fault). All plausibly fall under the rule they illustrate, and none is presented as a ruling. Small caveat: a sewage-system fault can also come from misuse, but the paragraph opens with "שאינו נובע משימוש בלתי סביר", so it's fine.
- CTA "רוצים שנבדוק האם הסכם השכירות שלכם מגן עליכם כראוי?" / "Want us to check whether your lease protects you properly?": this brings back the lease-review implication from round 3. site.ts offers preparing a lease with legal support, not reviewing an existing one. Owner's wording; confirm the owner offers this.
- Services paragraph vs site.ts: signing the lease, handling all faults and coordinating professionals match l. 889 and 1074 ("נחתום בשמך על הסכם שכירות", "נטפל בכל התקלות"). EN "handle all faults in one place" vs HE "מרכזים את הטיפול השוטף בתקלות" is a fair rendering.
- Verified today on the pages: F3, F4, F5, F6, F7, F8, F9, F10, F12 (25יד), F14, F15 (s. 8), F17, F25 (25ט(ב)–(ג)), F26, F27, F29 (s. 17), F31 on S2 and S3. F13 is on S3 ("להסכמה כזו אין תוקף"). F34, F35 ("חסרת תוקף") and F36 are on S5, and F38 is on S7. S1-only facts F1 and F2 (2017 amendment, 60-day start, transitional rule) rely on round 1's reading, because the PDF is still unreadable. The article's "נכנס לתוקף בשנת 2017" is consistent with 60 days after 19.7.2017.
- No needs-check fact (F18, F33, F39) is cited or stated. No rent-guarantee claim, no contact details. Sources line S1, S2, S3, S5, S7 covers every ID cited (S7 for F38). S4 and S6 are correctly left out.
- Hebrew/English parity: same facts, numbers (30 days, 3 days, 500 ₪, 60 days, 2017, 1971), IDs, links and qualifiers ("may be", "unless the parties agreed otherwise", "whichever is later") throughout. The EN title adds "in Israel", and the EN omits the Hebrew year תשל"א. Neither adds a claim.

## Checked
46 claims checked, 6 source pages opened (S2 three times for 25י and the title, S3, S5, S7). S1 wasn't reopened (unreadable in rounds 3–5).
