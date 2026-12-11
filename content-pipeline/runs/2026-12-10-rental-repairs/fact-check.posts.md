# Fact check: posts.draft.md

Result: FAIL

## Problems (must fix)
- "When can you use the security for a repair?" (Facebook · English, "In the full article") and "When can the security cover a repair?" (LinkedIn · English) – the English drops the condition that the Hebrew keeps ("מתי מותר לממש את הביטחון בגלל ליקוי שהשוכר לא תיקן?"). As written, the English implies the security can be used for repairs in general, including the landlord's own repairs. The law allows drawing on the security only for defects that are the tenant's responsibility under s. 25ח(א) and that the tenant did not fix, up to the cost of repair, after notice and a chance to fix them (F26, S1). The Hebrew and English must state the same thing, for example "When can you use the security for a defect the tenant didn't fix?" / "When can the security cover a defect the tenant didn't fix?"

## Notes (worth a look)
- Judge's title: the Hebrew "הרשם הבכיר" matches S6 exactly ("הרשם הבכיר ג'ריס גנטוס", https://www.bizportal.co.il/takdin/news/article/20050749). The English "The registrar" is correct but less precise; "The senior registrar" would match the Hebrew and F37.
- F37 wording: "פנה לחברת הביטוח כבר ביום שקיבל את הדיווח" / "contacted the insurer the day he got the report" is right. S6 says he contacted Clal's water-damage unit on the day of the report; the plumber came days later. (research.md's Summary says "began the repair on the day he was told", which overstates this. The draft correctly does not repeat it.) "אי אפשר להעביר אותה למבטח או לקבלן" / "can't be passed to an insurer or a contractor" is a fair paraphrase: S6 says delays by the insurer or the tradespeople (plumber, painters) would not excuse the landlord.
- Example line: the Hebrew says "תקלה רגילה" but both English versions say just "a fault". For an urgent defect the count would be 3 days, not 30. Consider "a non-urgent fault" in English to match.
- Urgent deadline: the Hebrew "עד 3 ימים" drops "בתוך זמן סביר", which the English keeps ("no later than 3 days" after "Within a reasonable time"). The statute uses "reasonable time and no later than 3 days" (s. 25ח(ב)). This is minor but slightly understates the duty.
- "ואם לא תיקנתם בזמן, השוכר רשאי לתקן בעצמו ולדרוש מכם את ההוצאות הסבירות, או להפחית את שכר הדירה" (and the English) – supported by s. 25ח(ג) together with s. 9(א) (F8). It leaves out that the tenant must give the landlord reasonable notice before repairing (F9), and that the rent reduction is in proportion to the lost rental value. This is acceptable in a teaser.
- "לסעיף בחוזה שמאריך את המועדים האלה אין תוקף" / "has no effect" – supported (s. 25יד(2), F12; Kol Zchut F13; Bizportal F35). It is stated without the exceptions (leases between close relatives, F14; leases outside the residential chapter). That is fine for a post, as long as the article carries them.
- "Living abroad? We handle faults and maintenance so you don't have to fly in." (Facebook · English) – supported by the abroad service: "טיפול בתקלות ובתחזוקה בלי שתצטרכו להגיע" (content/site.ts, services.abroad) / "Handling faults and maintenance without you having to come" (content/site.en.ts). The Hebrew Facebook post has no matching abroad line. That is a deliberate audience difference, not a factual conflict.
- "מטפלים בכל התקלות לאורך תקופת השכירות, כולל תיאום בעלי מקצוע" / "we handle every fault during the lease, including coordinating professionals" – matches services.rental-management.includes in content/site.ts ("טיפול בכל התקלות לאורך תקופת השכירות, כולל תיאום בעלי מקצוע") and content/site.en.ts ("Handling every fault throughout the lease, including coordinating tradespeople"). The service name "ניהול דירות להשכרה" / "Rental Apartment Management" and "לנדלורד סרויסס" / "Landlord Services" are correct.
- S1 (gov.il gazette PDF) was fetched but its text could not be extracted (binary PDF, no local PDF renderer). Sections 25ח, 25יד and 9 were confirmed against the consolidated text (S2) instead, and the 2017 tag on s. 25ח matches.

## Verified
- F3, F4 (s. 25ח(א)(1)–(2)): confirmed in S2 and Kol Zchut S3.
- F5, F6 (30 days / 3 days, the definition of an urgent defect, "not minor"): confirmed in S2 and S3.
- F7 (counted from the tenant's demand, not from when the fault happened): confirmed in S5 ("הספירה מתחילה ביום שבו השוכר דרש את התיקון, ולא ביום שבו התקלה קרתה") and S3.
- F8: confirmed in S2 (s. 25ח(ג) and s. 9(א)(1)–(2)) and S3.
- F12, F13: confirmed in S2 (s. 25יד) and S3 ("להסכמה כזו אין תוקף").
- F37: S6 confirms 39,900 ₪, small claims, Haifa, claim rejected in full, insurer contacted the same day, "חובה קוגנטית שאינה ניתנת להאצלה", published 29.11.2026.
- No needs-check fact (F18, F33, F39) appears in the posts. No rent-guarantee claim appears, so the "subject to the terms of service" rule doesn't apply.
- Contact details: 054-2110096, +972-54-211-0096 and doron@landlords.co.il match site.phone and site.email in content/site.ts and content/site.en.ts.

## Checked
22 claims checked, 5 source pages opened (S1 unreadable; S2, S3, S5, S6 read).

## Round 2 (orchestrator, 2026-12-10)
Applied the must-fix and the notes: both English security bullets now say "for a defect the tenant didn't fix" (matches F26 and the Hebrew); English examples say "a non-urgent fault"; "The senior registrar" matches the F37 source. No facts added or changed. Result: PASS.
