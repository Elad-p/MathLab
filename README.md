# מעבדת החשבון · גרסה 1.3

## שימוש משפחתי

פתחו את dist/index.html בדפדפן. קובץ זה עצמאי ועובד גם ללא חיבור לרשת. בחרו כרטיס ואז עברו בין חקירה, הסבר ותרגול. בכרטיסים יש גם הנפשה בעת מיקוד במקלדת. הגדרת תנועה מופחתת במכשיר משביתה אותה. התרגול נשמר בעת מעבר בין לשוניות של אותה מעבדה עד היציאה ממנה או רענון הדף. אין חשבונות, שרת יישום או איסוף נתונים בקוד.

## פיתוח

Install Node.js 22.12+ or 24 and npm. Run the following commands from the extracted project folder.

- npm install
- npm run dev
- npm run build for the conventional multi-file Vite web build. Serve dist/ from the root of a static web server.
- node build.cjs for the portable single HTML build. This overwrites dist/index.html using TypeScript and react-runtime.js. The two build methods share the same source. The portable distribution includes the React 18.3.1 production runtime and React DOM with Scheduler under MIT. See NOTICE.txt.

## הרחבה

- src/main.tsx מרכז את רשימת המעבדות ואת הניווט. כתובות פנימיות מתחילות בסימן # ולכן פועלות גם מקובץ מקומי.
- src/shared.tsx מכיל את מבנה המעבדה, שאלות, מחוונים, חלון מידע ומנוע התרגול. האינדקס של התשובה הנכונה מתחיל באפס.
- src/art.tsx כולל את איורי הכרטיסים ורכיבי SVG משותפים. ההנפשות ומאפייני התצוגה נמצאים ב־src/style.css.
- כל נושא מקבל קובץ TSX ובו רכיבי Explore ו־Explain, שאלות ומושגים. להוספת נושא יש ליצור קובץ, לייבא ולצרף לרשימת labs, ולהוסיף איור וסגנון לכרטיס לפי מזהה הנושא.
- בבדיקת מנוף יש להשוות את מכפלות המסה והמרחק. זווית ההטיה מציינת כיוון בלבד. בפיתגורס סכום השטחים נשאר מדויק גם כאשר אורך היתר מעוגל. במגדלים בודקים חציון לאחר מיון.

## בדיקות מהירות

1. בפיתגורס בחרו 6 ו־8. היתר הוא 10, ושטחי הריבועים הם 36, 64 ו־100.
2. במנוף גררו את המשקולת השמאלית מ־2 ל־5. צד שמאל יורד. לחצו על איפוס כדי לשוב לאיזון.
3. במגדלים שנו את מגדל ד׳ ל־12. הממוצע יהיה 4.2 והחציון יישאר 2.
4. בדקו חזרה לדף הבית, סינון, רמז, תשובה שגויה ותשובה נכונה בכל נושא.

## גרסה 1.1

מעבדת גאוס נמצאת בקובץ src/gauss.tsx. לחיצה על איבר מדגישה את האיבר באותו מרחק מהקצה השני. בסדרה בעלת מספר אי־זוגי של איברים, האיבר האמצעי נספר פעם אחת. במסך ההסבר מדגימים את נוסחת הסכום בעזרת שתי שורות הפוכות.

בדיקה מהירה: בסדרה מ־1 עד 100, לחצו על 17 ובדקו ש־84 מודגש ושסכום הסדרה 5,050. בחרו בדוגמה של שבעה איברים ובדקו שהאמצעי הוא 11 והסכום 77.

## GitHub Pages

The publishing source is the docs folder on main. Run `node build.cjs` after changing the application. This generates identical standalone HTML files in dist and docs. Check the result and commit the source with both generated files and docs/.nojekyll. GitHub Pages publishes the committed docs folder. The separate Vite build does not refresh docs.

The public site contains only the browser application. Do not place private information or credentials in the project or its published files.

## מעבדות הפיזיקה בגרסה 1.2

* צפיפות וציפה (#density/explore). בניסוי ההשוואה תיבה של 540 גרם בנפח 600 מ״ל שוקעת בשמן, צפה במים עם 90% מנפחה בפנים וצפה במי מלח עם 75% בפנים. בחרו מים ו־600 גרם לאותה תיבה כדי להדגים ריחוף.
* דרך, מהירות וזמן (#motion/explore). בנסיעה לדוגמה במהירות של 60 קמ״ש במשך שעתיים עוברים 120 ק״מ. בחרו בכל אחד משלושת הגדלים ובדקו את התוצאה. ב־50% מהמסלול השעון מציג 1:00 והמרחק הוא 60 ק״מ.


## גרסה 1.3

- מסע בין ממדים (#dimensions/explore). עברו מנקודה לגוף, פרקו קובייה לשכבות וסובבו היטל של טסרקט או הזיזו חתך של כדור ארבע־ממדי.
- הסתברות (#chance/explore). ניסויי מטבע וקוביות עצמאיים עם השוואה להתפלגות התיאורטית. הטבלה מציגה את כל הזוגות הסדורים.
- רכבת הרים (#loop/explore). מסלול ללא חיכוך לקרונית נקודתית עם מגע חד־צדדי. הזמן מחושב לפי אורך קטעי המסילה ומהירות משימור אנרגיה. הניסוי נעצר באובדן מגע או באפס מהירות. ברדיוס 4 מטרים השוו שחרור מ־9.5 ומ־10 מטרים.
- שולחן ארכימדס הניסיוני (#archimedes/explore). דגם תלת־ממדי בהיטל אורתוגרפי ב־SVG. התוצאות מתארות שיווי משקל. תנועת השחרור להמחשה בלבד. התיבות מייצגות ערכי דוגמה של החומרים.
- אחרי הבנייה בפקודה node build.cjs מריצים node check.cjs לבדיקת המודולים, חישובי ההסתברות, הממדים, הלולאה והציפה.
