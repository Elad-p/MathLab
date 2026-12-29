# מעבדת החשבון · גרסה 1.0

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
