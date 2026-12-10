/* יומן מסע: נתוני ברירת המחדל. כל שדה ניתן לעריכה מתוך האפליקציה.
   k = רמת ידע: fact (מהמסמכים), est (הערכה), verify (לאמת בשטח). */
window.TRIP_VERSION = 3;

window.PLACES = {
  tlv:  {he:'נתב"ג, טרמינל 3', de:'Flughafen Tel Aviv', lat:32.0005, lng:34.8708, alt:41, q:'Ben Gurion Airport Terminal 3'},
  zrh:  {he:'נמל התעופה ציריך', de:'Zürich Flughafen', sw:'Züri Flughafe', lat:47.4504, lng:8.5624, alt:432, q:'Zürich Flughafen Bahnhof'},
  ost:  {he:'תחנת אינטרלקן מזרח', de:'Bahnhof Interlaken Ost', sw:'Interlaake Oscht', lat:46.6906, lng:7.8690, alt:567, q:'Bahnhof Interlaken Ost'},
  west: {he:'תחנת אינטרלקן מערב', de:'Bahnhof Interlaken West', lat:46.6826, lng:7.8514, alt:564, q:'Bahnhof Interlaken West'},
  gw:   {he:'תחנת גרינדלוולד', de:'Bahnhof Grindelwald', lat:46.6243, lng:8.0333, alt:1034, q:'Bahnhof Grindelwald'},
  lodge:{he:'מלון יונגפראו לודג\'', de:'Hotel Jungfrau Lodge, Dorfstrasse 49, 3818 Grindelwald', lat:46.6240, lng:8.0375, alt:1034, q:'Jungfrau Lodge Dorfstrasse 49 Grindelwald'},
  term: {he:'גרינדלוולד טרמינל', de:'Grindelwald Terminal', lat:46.6247, lng:8.0165, alt:943, q:'Grindelwald Terminal'},
  mann: {he:'מנליכן', de:'Männlichen', lat:46.6130, lng:7.9410, alt:2225, q:'Männlichen Bergstation'},
  ks:   {he:'קליינה שיידג', de:'Kleine Scheidegg', sw:'Chlii Scheidegg', lat:46.5852, lng:7.9610, alt:2061, q:'Kleine Scheidegg'},
  eig:  {he:'קרחון האייגר', de:'Eigergletscher', lat:46.5747, lng:7.9744, alt:2320, q:'Eigergletscher Station'},
  joch: {he:'יונגפראויוך, גג אירופה', de:'Jungfraujoch, Top of Europe', lat:46.5474, lng:7.9854, alt:3454, q:'Jungfraujoch'},
  first:{he:'פירסט', de:'Grindelwald First', lat:46.6590, lng:8.0540, alt:2168, q:'Firstbahn Talstation Grindelwald'},
  hir:  {he:'מלון הירשן, מאטן', de:'Hotel Hirschen, Hauptstrasse 11, 3800 Matten bei Interlaken', lat:46.6790, lng:7.8640, alt:570, q:'Hotel Restaurant Hirschen Hauptstrasse 11 Interlaken'},
  hoh:  {he:'הטיילת, הוהווג', de:'Höheweg, Interlaken', lat:46.6863, lng:7.8590, alt:567, q:'Höheweg Interlaken'},
  thun: {he:'תון', de:'Thun', lat:46.7548, lng:7.6296, alt:560, q:'Bahnhof Thun'},
  luz:  {he:'לוצרן', de:'Luzern', sw:'Luzärn', lat:47.0502, lng:8.3102, alt:436, q:'Bahnhof Luzern'},
  bern: {he:'ברן', de:'Bern', sw:'Bärn', lat:46.9490, lng:7.4390, alt:540, q:'Bahnhof Bern'}
};

window.TRIP_DEFAULT = {
  title: 'שוויץ לפני הצבא',
  sub: 'ענת, נתן ועילאי · 11 עד 14.12.2026',
  rates: {CHF: 4.0, USD: 3.6},
  days: [
    {date:'2026-12-11', name:'שישי', title:'מגיעים ומתארגנים לסקי', de:'Ankunft', items:[
      {t:'02:00', tz:'IL', place:'tlv', title:'יציאה מהבית לנתב"ג', note:'כבודת יד בלבד, עד 8 ק"ג לנוסע. נוזלים עד 100 מ"ל. את הבגדים הכבדים לובשים.', k:'est'},
      {t:'04:45', tz:'IL', place:'tlv', title:'עלייה למטוס, טרמינל 3', note:'השער נסגר ב-05:05.', k:'fact'},
      {t:'05:20', tz:'IL', place:'tlv', title:'המראה, Swiss LX257', note:'תל אביב לציריך. לישון בטיסה: זה היום היחיד בלי שעות שינה.', k:'fact'},
      {t:'08:40', tz:'CH', place:'zrh', title:'נחיתה בציריך', note:'בלי מזוודות בבטן המטוס, יוצאים ישר לרכבת. תחנת הרכבת מתחת לטרמינל.', k:'fact'},
      {t:'09:15', tz:'CH', place:'zrh', title:'רכבת לאינטרלקן אוסט', note:'כשעתיים ורבע, בדרך כלל עם החלפה בברן. קונים באפליקציית SBB Mobile כרטיס עד Grindelwald. לשבת בצד שמאל בכיוון הנסיעה אחרי ברן: אגם תון.', k:'est', alts:[
        {title:'רכבת ישירה עד Grindelwald בכרטיס אחד', note:'כרטיס SBB אחד מכסה גם את רכבת ההרים BOB.'},
        {title:'עצירה של שעה בברן', note:'העיר העתיקה 5 דקות מהתחנה. רק אם לא עייפים.'}
      ]},
      {t:'11:35', tz:'CH', place:'ost', title:'החלפה לרכבת BOB לגרינדלוולד', note:'35 דקות. חשוב: לשבת בקרונות שמסומנים Grindelwald. הרכבת מתפצלת בדרך, וחצי ממנה נוסע ל-Lauterbrunnen.', k:'est'},
      {t:'12:15', tz:'CH', place:'lodge', title:'משאירים תיקים במלון', note:'5 דקות הליכה מהתחנה. מבקשים בקבלה את ה-Gästekarte: אוטובוסים מקומיים בחינם. צ\'ק-אין רק מ-16:00.', k:'fact'},
      {t:'12:45', tz:'CH', place:'gw', title:'צהריים בכפר', note:'סופר Coop ליד התחנה לארוחה זולה, או מסעדה ברחוב הראשי.', k:'est'},
      {t:'14:00', tz:'CH', place:'gw', title:'מדידת ציוד סקי, היום ולא מחר', note:'זה חוסך שעה בבוקר השבת, כשכולם עומדים בתור. משכירים מגפיים, מגלשיים, מקלות וקסדה לשלושה.', k:'est', alts:[
        {title:'מדידת ציוד ואז הליכה בכפר', note:'הכנסייה ונקודת התצפית על האייגר. שקיעה בערך ב-16:35.'},
        {title:'Eiger Express לתצפית', note:'15 דקות ברכבל ל-Eigergletscher, 2,320 מ\'. יקר, ולכן רק אם השמיים בהירים.'},
        {title:'מנוחה במלון', note:'אם טיסת הלילה הכריעה. מחר יום הסקי, והוא העיקר.'}
      ]},
      {t:'16:00', tz:'CH', place:'lodge', title:'צ\'ק-אין, Jungfrau Lodge', note:'עד 21:00. קונים כאן סקי-פס למחר אם לא נקנה באתר.', k:'fact'},
      {t:'18:30', tz:'CH', place:'gw', title:'ארוחת ערב מוקדמת ושינה', note:'פונדו או רושטי. לישון עד 21:30.', k:'est'}
    ]},
    {date:'2026-12-12', name:'שבת', title:'יום הסקי הראשון של עילאי', de:'Skitag', items:[
      {t:'07:15', tz:'CH', place:'lodge', title:'ארוחת בוקר במלון', note:'כלולה. בודקים את מצב המסלולים והרוח לפני שיוצאים.', k:'fact'},
      {t:'08:15', tz:'CH', place:'term', title:'לטרמינל', note:'רכבת תחנה אחת, או אוטובוס 121 בחינם עם כרטיס האורח. 11 עד 13 דקות.', k:'fact'},
      {t:'08:45', tz:'CH', place:'mann', title:'גונדולה למנליכן', note:'Männlichen נפתח היום לעונה. למעלה יש אזור מתחילים: שטיח נע, מעלית Pinocchio ומעלית קצרה של 350 מ\'. שם מתחילים. התחזית: בהיר וקר, מינוס 2 עד מינוס 7, עם אזהרת רוח. רוח חזקה עלולה לסגור רכבלים.', k:'fact', alts:[
        {title:'סקי במנליכן, מאזור המתחילים', note:'שעה על השטיח הנע, ורק אחר כך מסלול כחול. סקי-פס ליום שבת: מבוגר 83 פרנק, נוער 16 עד 19 45. פרנק'},
        {title:'שיעור פרטי של שעתיים, ואחר כך סקי לבד', note:'ההמלצה שלי. שלושה מתחילים בלי מדריך מבזבזים את הבוקר על נפילות. שעתיים של מדריך נותנות יומיים של סקי.'},
        {title:'Kleine Scheidegg דרך Eiger Express', note:'אם מנליכן סגור בגלל רוח. פתוח מסוף נובמבר, בתנאי שלג.'},
        {title:'בלי סקי: מזחלות והליכת חורף', note:'Schlitteln ו-Winterwandern. כרטיס הליכה ומזחלות ליום: מבוגר 64 פרנק בסוף שבוע, נוער 44. פרנק היום הבהיר היחיד בתחזית.'}
      ]},
      {t:'12:30', tz:'CH', place:'mann', title:'צהריים במסעדת ההר', note:'מביאים כריך ומים מהסופר וחוסכים. מרק חם במסעדה.', k:'est'},
      {t:'15:30', tz:'CH', place:'mann', title:'ירידה אחרונה', note:'הרכבלים נסגרים מוקדם בחורף, סביב 16:15 עד 16:30. בודקים את שעת הירידה האחרונה בעלייה.', k:'verify'},
      {t:'17:00', tz:'CH', place:'lodge', title:'מקלחת חמה ומנוחה', note:'', k:'est'},
      {t:'19:00', tz:'CH', place:'gw', title:'ארוחת ערב חגיגית', note:'הערב של עילאי. להזמין שולחן כבר ביום שישי.', k:'est'}
    ]},
    {date:'2026-12-13', name:'ראשון', title:'בוקר בהר, ערב באינטרלקן', de:'Umzug nach Interlaken', items:[
      {t:'07:30', tz:'CH', place:'lodge', title:'ארוחת בוקר וצ\'ק-אאוט', note:'צ\'ק-אאוט עד 11:00. משאירים את התיקים באחסון של המלון.', k:'fact'},
      {t:'08:30', tz:'CH', place:'mann', title:'בוקר שני בהר', note:'מנצלים את הבוקר לפני המעבר. הציוד עדיין אצלנו.', k:'est', alts:[
        {title:'חצי יום סקי נוסף', note:'היום השני הוא היום שבו מתחילים ליהנות. כיסוי ספורט החורף תקף עד 14.12.'},
        {title:'Jungfraujoch, גג אירופה', note:'3,454 מ\'. הלוך ושוב מהטרמינל מ-129.60 פרנק לאדם. התוספת המוזלת היא רק לסקי-פס של 3 ימים ומעלה. התחזית ליום ראשון: מעונן עם שלג קל, ולכן הנוף לא מובטח.'},
        {title:'First: Cliff Walk ותצפית', note:'אין סקי ב-First עד 19.12. הגונדולה חזרה לפעול ב-28.11, אבל לא אימתתי שה-Cliff Walk פתוח. לבדוק בבוקר.'},
        {title:'יציאה מוקדמת ושייט באגם תון', note:'ההפלגה היחידה ביום יוצאת מ-Interlaken West ב-14:10 ומגיעה לתון בערך ב-16:20. צריך לצאת מגרינדלוולד עד 12:45.'}
      ]},
      {t:'13:00', tz:'CH', place:'gw', title:'החזרת ציוד, צהריים ואיסוף תיקים', note:'', k:'est'},
      {t:'14:19', tz:'CH', place:'gw', title:'רכבת BOB לאינטרלקן אוסט', note:'35 דקות. רכבת בכל חצי שעה בערך, לבדוק ב-SBB.', k:'verify'},
      {t:'15:15', tz:'CH', place:'hir', title:'צ\'ק-אין, Hirschen במאטן', note:'1.2 ק"מ מהתחנה. אוטובוס או 15 דקות הליכה. צ\'ק-אין 14:00 עד 22:00.', k:'fact'},
      {t:'16:00', tz:'CH', place:'hoh', title:'טיילת Höheweg לקראת שקיעה', note:'הכר הגדול Höhematte מול היונגפראו. לראות את הפסגה נצבעת ורוד.', k:'est', alts:[
        {title:'Höheweg והעיר העתיקה Unterseen', note:'הליכה שטוחה של שעה.'},
        {title:'קניות של יום ראשון', note:'ב-13.12 החנויות באינטרלקן פתוחות 11:00 עד 17:00. שוקולד, סכינים ומזכרות.'},
        {title:'מנוחה במלון לפני הערב', note:'אחרי יומיים של סקי, גם זו תוכנית. פארק הקרח ושוק חג המולד נפתחים רק ב-18.12, ו-Harder Kulm סגור לחורף.'}
      ]},
      {t:'19:00', tz:'CH', place:'hir', title:'ארוחת ערב ב-Mattenwirtshaus', note:'המסעדה של המלון. מדורגת גבוה בביקורות ב-Booking.', k:'fact'}
    ]},
    {date:'2026-12-14', name:'שני', title:'יום שלם חופשי, הטיסה רק ב-22:45', de:'Rückreise', items:[
      {t:'08:00', tz:'CH', place:'hir', title:'ארוחת בוקר וצ\'ק-אאוט', note:'צ\'ק-אאוט עד 11:00. מבצעים צ\'ק-אין אונליין לטיסה.', k:'fact'},
      {t:'09:04', tz:'CH', place:'ost', title:'היום החופשי: בוחרים מסלול', note:'הטיסה בלילה, ולכן יש כמעט יום שלם. התיקים באים איתנו, ויש לוקרים בתחנות.', k:'est', alts:[
        {title:'לוצרן בדרך לשדה', note:'רכבת פנורמית דרך מעבר Brünig, כשעה ו-50 דקות. גשר הקפלה, העיר העתיקה, אנדרטת האריה. מלוצרן לשדה ציריך כשעה. ההמלצה שלי: התחזית ליום שני מעוננת עם גשם בערב, וזה יום של עיר ולא של הר.'},
        {title:'ברן בדרך לשדה', note:'50 דקות מאינטרלקן. העיר העתיקה, אתר מורשת עולמית, מגדל השעון, בור הדובים. מברן לשדה כשעה ורבע.'},
        {title:'Jungfraujoch מאינטרלקן', note:'כ-6 שעות הלוך ושוב, ומ-129.60 פרנק לאדם מהטרמינל. התחזית מעוננת, ולכן לא מומלץ.'},
        {title:'שייט באגם תון ועיר עתיקה', note:'הפלגה מ-Interlaken West ב-14:10, הגעה לתון בערך ב-16:20. מתון לשדה כשעה ו-40 דקות, ולכן מגיעים בערך ב-18:30. הבוקר פנוי לטיילת.'}
      ]},
      {t:'17:00', tz:'CH', place:'luz', title:'רכבת לשדה התעופה ציריך', note:'מלוצרן כשעה. מאינטרלקן כשעתיים ורבע, ואז היציאה לא אחרי 17:00. לבדוק את הרכבת המדויקת ב-SBB.', k:'verify'},
      {t:'19:45', tz:'CH', place:'zrh', title:'הגעה לשדה', note:'3 שעות לפני הטיסה. ארוחת ערב בשדה, וקניית שוקולד אחרי הביטחון.', k:'est'},
      {t:'22:45', tz:'CH', place:'zrh', title:'המראה, Swiss LX256', note:'ציריך לתל אביב. כבודת יד בלבד.', k:'fact'},
      {t:'03:35', tz:'IL', plus:1, place:'tlv', title:'נחיתה בנתב"ג, 15.12', note:'', k:'fact'}
    ]}
  ],
  tasks: [
    {title:'להוסיף לנתן כיסוי ספורט חורף', note:'בפוליסה של נתן אין שורת "ספורט חורף". לענת ולעילאי יש, 12 עד 14.12. מוקד הראל: 03-7547030, ובוואטסאפ 052-7544589. לסגור לפני העלייה להר בשבת.', urg:1, done:false},
    {title:'להפוך את הריפו לפרטי', note:'Interlaken-GH ציבורי כרגע, ויש בו פוליסות עם תעודות זהות וכרטיס טיסה עם קוד הזמנה. GitHub, Settings, General, Change visibility.', urg:1, done:false},
    {title:'לוודא שהמלונות הוזמנו', note:'Jungfrau Lodge ל-11 עד 13.12, ו-Hirschen ל-13 עד 14.12. לא מצאתי אישורי הזמנה במסמכים.', urg:1, done:false},
    {title:'להוריד SBB Mobile ומפה לא מקוונת', note:'בשדה, לפני ההמראה. SBB Mobile לכרטיסים, ו-Google Maps עם האזור אינטרלקן וגרינדלוולד.', urg:1, done:false},
    {title:'לבדוק רוח ורכבלים בשבת בבוקר', note:'מנליכן נפתח בשבת, אבל יש אזהרת רוח. בדף Slope Data של jungfrau.ch, לפני שיוצאים מהמלון.', urg:2, done:false},
    {title:'לקנות סקי-פס', note:'באתר Jungfrau Ski Region או בקבלת המלון. יומיים: מבוגר 156 פרנק, נוער 16 עד 19 88. פרנק לעילאי להציג דרכון.', urg:2, done:false},
    {title:'להחליט: Jungfraujoch כן או לא', note:'מ-129.60 פרנק לאדם, כ-390 פרנק לשלושה. היום הבהיר היחיד הוא שבת, יום הסקי. ההמלצה שלי: לוותר הפעם.', urg:2, done:false},
    {title:'להזמין שולחן לערב שבת', note:'הערב החגיגי של עילאי.', urg:3, done:false},
    {title:'צ\'ק-אין אונליין לטיסת החזור', note:'נפתח בדרך כלל 23 שעות לפני. ביום ראשון בערב.', urg:3, done:false},
    {title:'לבדוק רכבות ליום שני ב-SBB', note:'לוח הזמנים החדש של שוויץ נכנס לתוקף ב-13.12. השעות ביומן הן הערכה.', urg:3, done:false}
  ],
  pack: [
    {title:'דרכונים, שלושה', done:false},
    {title:'כרטיסי עלייה למטוס בטלפון', done:false},
    {title:'כרטיס אשראי בינלאומי ומעט פרנקים', done:false},
    {title:'מעיל, שכבה תרמית, גרביים חמים', done:false},
    {title:'כפפות, כובע, חם-צוואר', done:false},
    {title:'משקפי שמש וקרם הגנה, השמש בשלג חזקה', done:false},
    {title:'מתאם לשקע שוויצרי, סוג J', done:false},
    {title:'מטען נייד וכבלים', done:false},
    {title:'תרופות קבועות', done:false},
    {title:'בקבוק מים ריק, מי הברז מצוינים', done:false}
  ],
  pay: [
    {title:'ביטוח נסיעות, ענת', amt:77.75, cur:'USD', st:'paid', note:'הראל, כולל ספורט חורף'},
    {title:'ביטוח נסיעות, עילאי', amt:35.75, cur:'USD', st:'paid', note:'הראל, כולל ספורט חורף'},
    {title:'ביטוח נסיעות, נתן', amt:12.55, cur:'USD', st:'paid', note:'הראל, בלי ספורט חורף'},
    {title:'טיסות Swiss, שלושה', amt:0, cur:'ILS', st:'paid', note:'הסכום לא מופיע במסמכים. להשלים.'},
    {title:'Jungfrau Lodge, 2 לילות, 2 חדרים', amt:2881, cur:'ILS', st:'plan', note:'מחיר Booking במועד הבדיקה'},
    {title:'Hirschen, לילה, חדר משפחתי', amt:959, cur:'ILS', st:'plan', note:'כולל ארוחת בוקר'},
    {title:'רכבות לשלושה, הלוך ושוב', amt:291, cur:'CHF', st:'est', note:'הערכה מהתכנון הקודם'},
    {title:'סקי-פס, 2 ימים, שני מבוגרים ונוער', amt:400, cur:'CHF', st:'plan', note:'156 + 156 + 88, מחירון 2026/27'},
    {title:'השכרת ציוד סקי, 3 אנשים, 2 ימים', amt:0, cur:'CHF', st:'est', note:'להשלים בחנות'},
    {title:'אוכל, 4 ימים', amt:0, cur:'CHF', st:'est', note:'מנה במסעדה 25 עד 40. פרנק סופר זול בהרבה.'}
  ],
  docs: [
    {title:'כרטיס טיסה, הלוך וחזור', sub:'Swiss LX257 ו-LX256. כולל קוד ההזמנה.', href:'docs/flight-eticket-ilay.pdf', grp:'טיסה'},
    {title:'כרטיס עלייה, ענת', sub:'11.12, 05:20, טרמינל 3', href:'docs/boarding-3.jpg', grp:'טיסה'},
    {title:'כרטיס עלייה, נתן', sub:'11.12, 05:20, טרמינל 3', href:'docs/boarding-2.jpg', grp:'טיסה'},
    {title:'כרטיס עלייה, עילאי', sub:'11.12, 05:20, טרמינל 3', href:'docs/boarding-1.jpg', grp:'טיסה'},
    {title:'פוליסת ביטוח, ענת', sub:'הראל, 11 עד 15.12, עם ספורט חורף', href:'docs/insurance-anat.pdf', grp:'ביטוח'},
    {title:'פוליסת ביטוח, נתן', sub:'הראל, 11 עד 15.12, בלי ספורט חורף', href:'docs/insurance-natan.pdf', grp:'ביטוח'},
    {title:'פוליסת ביטוח, עילאי', sub:'הראל, 11 עד 15.12, עם ספורט חורף', href:'docs/insurance-ilay.pdf', grp:'ביטוח'},
    {title:'Jungfrau Lodge ב-Booking', sub:'Dorfstrasse 49, Grindelwald', href:'https://www.booking.com/hotel/ch/jungfrau-lodge.he.html', grp:'לינה'},
    {title:'Hirschen ב-Booking', sub:'Hauptstrasse 11, Matten', href:'https://www.booking.com/hotel/ch/hirschen-interlaken-matten.he.html', grp:'לינה'},
    {title:'מדריך סוף השבוע, 10 עמודים', sub:'נוצר ב-AI, לא מאומת', href:'docs/guide-dossier.pdf', grp:'השראה'},
    {title:'סרטון המדריך', sub:'נוצר ב-AI, לא מאומת', href:'docs/guide-video.mp4', grp:'השראה'},
    {title:'סיכום התכנון המקורי', sub:'המסמך המלא מהשיחה הקודמת', href:'docs/trip-notes.html', grp:'השראה'}
  ],
  links: [
    {title:'מצב מסלולים ורכבלים, חי', href:'https://jungfrau.ch/en-gb/live/slope-data/', grp:'הר'},
    {title:'מצלמות חיות', href:'https://www.jungfrau.ch/en-gb/live/webcams/', grp:'הר'},
    {title:'קניית סקי-פס', href:'https://www.jungfrau.ch/en-gb/jungfrau-ski-region/buy-skipass/', grp:'הר'},
    {title:'דוח ספורט חורף, גרינדלוולד', href:'https://grindelwald.swiss/en/service/operating-status/winter-sports-report.html', grp:'הר'},
    {title:'תחזית MeteoSwiss, גרינדלוולד', href:'https://www.meteoswiss.admin.ch/local-forecasts/grindelwald/3818.html', grp:'הר'},
    {title:'לוח רכבות SBB', href:'https://www.sbb.ch/en', grp:'תחבורה'},
    {title:'שייט באגם תון, BLS', href:'https://www.bls.ch/en/freizeit-und-ferien/schiff', grp:'תחבורה'},
    {title:'ניהול ההזמנה ב-Swiss', href:'https://www.swiss.com/il/en/book/manage-your-booking', grp:'תחבורה'},
    {title:'שדה התעופה ציריך, המראות', href:'https://www.flughafen-zuerich.ch/en/passengers/fly/flight-information/departures', grp:'תחבורה'}
  ],
  tips: [
    {grp:'חוסכים', title:'כרטיס האורח חינם', note:'Gästekarte מהמלון בגרינדלוולד: אוטובוסים 121, 122, 123 ואוטובוס הסקי בחינם. לא רכבות.', k:'fact'},
    {grp:'חוסכים', title:'Supersaver ב-SBB', note:'כרטיסים מוזלים לרכבת מסוימת, עד 70% הנחה, רק באפליקציה ורק מראש. לבדוק ליום שני כבר עכשיו.', k:'verify'},
    {grp:'חוסכים', title:'Half Fare Card', note:'חצי מחיר על כל הרכבות והרכבלים לחודש. משתלם רק אם סך הנסיעות לאדם עובר בערך פי שניים ממחיר הכרטיס. לחשב לפני Jungfraujoch.', k:'verify'},
    {grp:'חוסכים', title:'עילאי משלם מחיר נוער', note:'סקי-פס לגילאי 16 עד 19: 45 פרנק ליום במקום 79 עד 83, ו-88 פרנק ליומיים במקום 156. חיסכון של 68. פרנק', k:'fact'},
    {grp:'חוסכים', title:'עונת שפל עד 19.12', note:'אנחנו במחירי עונת השפל. סקי-פס ביום חול 79 פרנק, בסוף שבוע 83. פרנק', k:'fact'},
    {grp:'חוסכים', title:'סופר במקום מסעדה בצהריים', note:'Coop ו-Migros. ביום ראשון רוב הסופרים סגורים, חוץ מאלה שבתחנות הרכבת.', k:'est'},
    {grp:'חוסכים', title:'מי ברז ומזרקות', note:'המים בשוויץ מצוינים. בקבוק ריק חוסך 5 פרנק בכל פעם.', k:'fact'},
    {grp:'זמן', title:'ציוד סקי ביום שישי', note:'מודדים ושוכרים ביום ההגעה, ולא בבוקר שבת.', k:'est'},
    {grp:'זמן', title:'הרכבת מתפצלת', note:'ב-BOB מאינטרלקן: חצי רכבת ל-Grindelwald וחצי ל-Lauterbrunnen. לקרוא את השלט על הקרון.', k:'fact'},
    {grp:'זמן', title:'היום קצר', note:'זריחה בערך ב-08:05, שקיעה בערך ב-16:35. את ההר עושים בבוקר, את העיר אחר הצהריים.', k:'est'},
    {grp:'זמן', title:'לוקרים בתחנות', note:'6 עד 16 פרנק ליום לפי גודל. כך יום שני הופך ליום טיול מלא.', k:'verify'},
    {grp:'זמן', title:'מזג האוויר קובע את הסדר', note:'שישי: שלג כבד ורוח. שבת: בהיר וקר. ראשון: שלג קל אחר הצהריים. שני: מעונן וגשם בערב. לכן ההר בשבת, והעיר בשני.', k:'verify'},
    {grp:'בטיחות', title:'מספרי חירום', note:'112 חירום כללי. 144 אמבולנס. 1414 חילוץ אווירי Rega. 117 משטרה.', k:'fact'},
    {grp:'בטיחות', title:'מוקד הראל, 24 שעות', note:'טלפון ‎+972-3-7547030. וואטסאפ ‎+972-52-7544589. לפני כל טיפול רפואי מתקשרים למוקד.', k:'fact'},
    {grp:'בטיחות', title:'שלושה מתחילים', note:'רק מסלולים כחולים. קסדה לכולם. מפסיקים כשעייפים: רוב הפציעות קורות בירידה האחרונה.', k:'est'},
    {grp:'בטיחות', title:'גובה', note:'ב-Jungfraujoch, 3,454 מ\', הולכים לאט ושותים הרבה. סחרחורת קלה היא רגילה.', k:'est'},
    {grp:'רעיונות', title:'רגע לפני הצבא', note:'תמונה משפחתית אחת בכל יום באותה תנוחה, מול האייגר, בפסגה, בטיילת ובשדה. ארבע תמונות, סיפור אחד.', k:'est'},
    {grp:'רעיונות', title:'מכתב לעצמי', note:'עילאי כותב בגלויה מה-Jungfraujoch מכתב לעצמו. יש שם תיבת הדואר הגבוהה באירופה. הגלויה תגיע אחרי הגיוס.', k:'verify'},
    {grp:'רעיונות', title:'טעימות חובה', note:'פונדו, רקלט, רושטי, Älplermagronen, שוקולד חם ו-Nussgipfel מהמאפייה.', k:'est'}
  ],
  phrases: [
    {grp:'בסיס', de:'Grüezi', he:'שלום', say:'גְרִיצִי'},
    {grp:'בסיס', de:'Merci vilmal', he:'תודה רבה', say:'מֶרְסִי פִילְמָל'},
    {grp:'בסיס', de:'Bitte', he:'בבקשה', say:'בִּיטֶה'},
    {grp:'בסיס', de:'Entschuldigung', he:'סליחה', say:'אֶנְטְשׁוּלְדִיגוּנְג'},
    {grp:'בסיס', de:'Uf Wiederluege', he:'להתראות', say:'אוּף וִידֶרְלוּאֶגֶה'},
    {grp:'בסיס', de:'Sprechen Sie Englisch?', he:'אתם מדברים אנגלית?', say:'שְׁפְּרֶכֶן זִי אֶנְגְלִישׁ'},
    {grp:'דרך', de:'Wo ist der Bahnhof?', he:'איפה תחנת הרכבת?', say:'ווֹ אִיסְט דֶר בָּאנְהוֹף'},
    {grp:'דרך', de:'Fährt dieser Zug nach Grindelwald?', he:'הרכבת הזו נוסעת לגרינדלוולד?', say:'פֶרְט דִיזֶר צוּג נָאךְ גְרִינְדֶלְוָלְד'},
    {grp:'דרך', de:'Welches Gleis?', he:'איזה רציף?', say:'וֶלְכֶס גְלַייס'},
    {grp:'דרך', de:'Drei Billette nach Grindelwald, bitte', he:'שלושה כרטיסים לגרינדלוולד, בבקשה', say:'דְרַיי בִּילֶטֶה נָאךְ גְרִינְדֶלְוָלְד בִּיטֶה'},
    {grp:'דרך', de:'Wo sind die Schliessfächer?', he:'איפה הלוקרים?', say:'ווֹ זִינְד דִי שְׁלִיסְפֶכֶר'},
    {grp:'סקי', de:'Wir sind Anfänger', he:'אנחנו מתחילים', say:'וִיר זִינְד אַנְפֶנְגֶר'},
    {grp:'סקי', de:'Wo ist der Skiverleih?', he:'איפה משכירים ציוד סקי?', say:'ווֹ אִיסְט דֶר שִׁיפֶרְלַיי'},
    {grp:'סקי', de:'Welche Piste ist am einfachsten?', he:'איזה מסלול הכי קל?', say:'וֶלְכֶה פִּיסְטֶה אִיסְט אַם אַיינְפַכְסְטֶן'},
    {grp:'סקי', de:'Wann fährt die letzte Gondel?', he:'מתי הגונדולה האחרונה?', say:'וָאן פֶרְט דִי לֶצְטֶה גוֹנְדֶל'},
    {grp:'סקי', de:'Ist die Piste geöffnet?', he:'המסלול פתוח?', say:'אִיסְט דִי פִּיסְטֶה גֶאֶפְנֶט'},
    {grp:'אוכל', de:'Einen Tisch für drei, bitte', he:'שולחן לשלושה, בבקשה', say:'אַיינֶן טִישׁ פִיר דְרַיי בִּיטֶה'},
    {grp:'אוכל', de:'Hahnenwasser, bitte', he:'מי ברז, בבקשה', say:'הָאנֶנְוָסֶר בִּיטֶה'},
    {grp:'אוכל', de:'Die Rechnung, bitte', he:'חשבון, בבקשה', say:'דִי רֶכְנוּנְג בִּיטֶה'},
    {grp:'אוכל', de:'En Guete', he:'בתיאבון', say:'אֶן גוּאֶטֶה'},
    {grp:'אוכל', de:'Ohne Schweinefleisch, bitte', he:'בלי חזיר, בבקשה', say:'אוֹנֶה שְׁוַיינֶפְלַיישׁ בִּיטֶה'},
    {grp:'חירום', de:'Wir brauchen Hilfe', he:'אנחנו צריכים עזרה', say:'וִיר בְּרָאוּכֶן הִילְפֶה'},
    {grp:'חירום', de:'Wo ist die nächste Apotheke?', he:'איפה בית המרקחת הקרוב?', say:'ווֹ אִיסְט דִי נֶכְסְטֶה אַפּוֹטֶקֶה'},
    {grp:'חירום', de:'Ich habe mich verletzt', he:'נפצעתי', say:'אִיךְ הָאבֶּה מִיךְ פֶרְלֶצְט'}
  ],
  signs: [
    {de:'Gleis', he:'רציף'}, {de:'Abfahrt', he:'יציאה (רכבות)'}, {de:'Ankunft', he:'הגעה'}, {de:'Ausgang', he:'יציאה'},
    {de:'Eingang', he:'כניסה'}, {de:'Billett', he:'כרטיס'}, {de:'Talstation', he:'תחנה תחתונה'}, {de:'Bergstation', he:'תחנה עליונה'},
    {de:'Gondelbahn', he:'גונדולה'}, {de:'Piste', he:'מסלול'}, {de:'Anfängerpiste', he:'מסלול מתחילים'}, {de:'geöffnet', he:'פתוח'},
    {de:'gesperrt', he:'סגור'}, {de:'Skiverleih', he:'השכרת סקי'}, {de:'Schlitteln', he:'מזחלות'}, {de:'Winterwanderweg', he:'שביל חורף'},
    {de:'Schliessfach', he:'לוקר'}, {de:'Apotheke', he:'בית מרקחת'}, {de:'Notfall', he:'חירום'}, {de:'Kasse', he:'קופה'}
  ],
  log: []
};
