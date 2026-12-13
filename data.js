/* יומן מסע: נתוני ברירת המחדל. כל שדה ניתן לעריכה מתוך האפליקציה.
   k = רמת ידע: fact (מהמסמכים), est (הערכה), verify (לאמת בשטח). */
window.TRIP_VERSION = 28;

window.PLACES = {
  tlv:  {he:'נתב"ג, טרמינל 3', de:'Flughafen Tel Aviv', lat:32.0005, lng:34.8708, alt:41, q:'Ben Gurion Airport Terminal 3'},
  zrh:  {st:'Zürich Flughafen', he:'נמל התעופה ציריך', de:'Zürich Flughafen', sw:'Züri Flughafe', lat:47.4504, lng:8.5624, alt:432, q:'Zürich Flughafen Bahnhof'},
  ost:  {st:'Interlaken Ost', he:'תחנת אינטרלקן מזרח', de:'Bahnhof Interlaken Ost', sw:'Interlaake Oscht', lat:46.6906, lng:7.8690, alt:567, q:'Bahnhof Interlaken Ost'},
  west: {st:'Interlaken West', he:'תחנת אינטרלקן מערב', de:'Bahnhof Interlaken West', lat:46.6826, lng:7.8514, alt:564, q:'Bahnhof Interlaken West'},
  gw:   {st:'Grindelwald', he:'תחנת גרינדלוולד', de:'Bahnhof Grindelwald', lat:46.6243, lng:8.0333, alt:1034, q:'Bahnhof Grindelwald'},
  lodge:{st:'Grindelwald, Bahnhof', he:'מלון יונגפראו לודג\'', de:'Hotel Jungfrau Lodge, Dorfstrasse 49, 3818 Grindelwald', lat:46.6240, lng:8.0375, alt:1034, q:'Jungfrau Lodge Dorfstrasse 49 Grindelwald'},
  term: {st:'Grindelwald Terminal', he:'גרינדלוולד טרמינל', de:'Grindelwald Terminal', lat:46.6247, lng:8.0165, alt:943, q:'Grindelwald Terminal'},
  mann: {st:'Männlichen (Gondelbahn)', he:'מנליכן', de:'Männlichen', lat:46.6130, lng:7.9410, alt:2225, q:'Männlichen Bergstation'},
  ks:   {st:'Kleine Scheidegg', he:'קליינה שיידג', de:'Kleine Scheidegg', sw:'Chlii Scheidegg', lat:46.5852, lng:7.9610, alt:2061, q:'Kleine Scheidegg'},
  eig:  {st:'Eigergletscher', he:'קרחון האייגר', de:'Eigergletscher', lat:46.5747, lng:7.9744, alt:2320, q:'Eigergletscher Station'},
  joch: {st:'Jungfraujoch', he:'יונגפראויוך, גג אירופה', de:'Jungfraujoch, Top of Europe', lat:46.5474, lng:7.9854, alt:3454, q:'Jungfraujoch'},
  first:{st:'Grindelwald (Firstbahn)', he:'פירסט', de:'Grindelwald First', lat:46.6590, lng:8.0540, alt:2168, q:'Firstbahn Talstation Grindelwald'},
  hir:  {st:'Matten b. I., Hotel Regina', he:'מלון הירשן, מאטן', de:'Hotel Hirschen, Hauptstrasse 11, 3800 Matten bei Interlaken', lat:46.6817, lng:7.8623, alt:570, q:'Hotel Restaurant Hirschen Hauptstrasse 11 Interlaken'},
  hoh:  {st:'Interlaken, Kursaal', he:'הטיילת, הוהווג', de:'Höheweg, Interlaken', lat:46.6863, lng:7.8590, alt:567, q:'Höheweg Interlaken'},
  thun: {st:'Thun', he:'תון', de:'Thun', lat:46.7548, lng:7.6296, alt:560, q:'Bahnhof Thun'},
  luz:  {st:'Luzern', he:'לוצרן', de:'Luzern', sw:'Luzärn', lat:47.0502, lng:8.3102, alt:436, q:'Bahnhof Luzern'},
  choc: {he:'סדנת השוקולד Funky Chocolate Club', de:'Funky Chocolate Club, Postgasse 10, 3800 Interlaken', st:'Interlaken West', lat:46.6838, lng:7.8545, alt:566, q:'Funky Chocolate Club Postgasse 10 Interlaken'},
  unt: {he:'העיר העתיקה אונטרזן', de:'Altstadt Unterseen', st:'Interlaken West', lat:46.6862, lng:7.8478, alt:567, q:'Stadthausplatz Unterseen'},
  bern: {st:'Bern', he:'ברן', de:'Bern', sw:'Bärn', lat:46.9490, lng:7.4390, alt:540, q:'Bahnhof Bern'}
};

window.TRIP_DEFAULT = {
  title: 'שוויץ לפני הצבא',
  sub: 'ענת, נתן ועילאי · 11 עד 14.12.2026',
  rates: {CHF: 4.0, USD: 3.6},
  days: [
    {date:'2026-12-11', name:'שישי', title:'מגיעים, שעתיים באינטרלקן, ועולים להר', de:'Ankunft', items:[
      {t:'02:00', tz:'IL', place:'tlv', title:'יציאה מהבית לנתב"ג', note:'כבודת יד: תיק אחד עד 8 ק"ג ופריט אישי קטן לכל נוסע. נוזלים עד 100 מ"ל. את הבגדים הכבדים לובשים.', k:'est'},
      {t:'04:45', tz:'IL', place:'tlv', title:'עלייה למטוס, טרמינל 3', note:'השער נסגר ב-05:05.', k:'fact'},
      {t:'05:20', tz:'IL', place:'tlv', title:'המראה, Swiss LX257', note:'תל אביב לציריך. לישון בטיסה: זה היום היחיד בלי שעות שינה.', k:'fact'},
      {t:'08:40', tz:'CH', place:'zrh', title:'נחיתה בציריך', note:'בלי מזוודות בבטן המטוס, יוצאים ישר. תחנת הרכבת מתחת לטרמינל. קפה, מים, וכרטיסים באפליקציית SBB Mobile.', k:'fact'},
      {t:'09:46', tz:'CH', place:'zrh', title:'רכבת לאינטרלקן, עם החלפה בברן', note:'ברן 10:58, ממשיכים ב-11:04. היום הרכבת מסתיימת ב-Interlaken West ולא ב-Ost, בגלל עבודות על המסילה עד הלילה. אחרי ברן לשבת בצד שמאל: אגם תון.', k:'fact'},
      {t:'11:53', tz:'CH', place:'west', title:'אינטרלקן: מה עושים עד הצ\'ק-אין', note:'הצ\'ק-אין בגרינדלוולד רק ב-16:00. יש כאן שעתיים טובות. התחזית לאינטרלקן: גשם ושלג רטוב, 2 עד 6 מעלות. לכן כל חלופה כוללת מקום מקורה. בוחרים אחת:', k:'fact', chosen:0, alts:[
        {title:'מערב עד מזרח ברגל, עם צהריים בדרך', note:'מהתחנה לאורך Bahnhofstrasse ו-Höheweg עד Interlaken Ost: 25 דקות הליכה שטוחה, כל העיר בקו אחד. באמצע הכר הגדול Höhematte מול היונגפראו, וארוחת צהריים במקום מקורה. התיקים על הגב, 8 ק"ג. רכבת ההרים מ-Ost ב-14:04. ההמלצה שלי.'},
        {title:'סדנת שוקולד ב-14:00', note:'Funky Chocolate Club, Postgasse 10, חמש דקות מהתחנה. סדנאות ב-12:00, 14:00, 16:00 ו-18:00, בהרשמה מראש, כ-65 פרנק לאדם. מקורה לגמרי, ומתאים ליום של גשם. רכבת ההרים ב-15:34, ומגיעים למלון ב-16:15.'},
        {title:'העיר העתיקה Unterseen וקפה', note:'חמש דקות מ-Interlaken West, מעבר לנהר. כיכר Stadthausplatz, בתים מהמאה ה-15, ושקט. שעה אחת, ואז אוטובוס 21 ל-Ost.'},
        {title:'ישר להר, בלי עצירה', note:'אוטובוס חלופי EV3 ב-11:57 ל-Wilderswil, רכבת ב-12:10, גרינדלוולד ב-12:40. משאירים תיקים במלון ומודדים ציוד סקי בנחת. הכי נכון אם העייפות מכריעה או אם השלג כבד.'}
      ]},
      {t:'12:00', tz:'CH', place:'west', title:'איפה שומרים תיקים לכמה שעות', note:'שלוש אפשרויות. לוקרים בתחנת Interlaken West ובתחנת Interlaken Ost, בתשלום בכרטיס או במזומן: מתאים אם חוזרים לאותה תחנה. אפליקציית Bounce מציעה נקודות שמירה בחנויות בעיר. והפשוט ביותר עם כבודת יד: התיק על הגב. מחיר הלוקרים לא אומת, בשוויץ הוא בדרך כלל 6 עד 16 פרנק ליום לפי גודל.', k:'verify'},
      {t:'13:00', tz:'CH', place:'hoh', title:'צהריים על Höheweg', note:'מרק חם או רושטי במקום מקורה. בסופר Coop שליד תחנת Ost יש ארוחה זולה ומקום לשבת.', k:'est'},
      {t:'14:04', tz:'CH', place:'ost', title:'רכבת ההרים BOB לגרינדלוולד', note:'יוצאת בדקה 04 ובדקה 34, 36 דקות. לשבת בקרונות שמסומנים Grindelwald: הרכבת מתפצלת בדרך.', k:'fact'},
      {t:'14:45', tz:'CH', place:'lodge', title:'תיקים למלון וכרטיס אורח', note:'Dorfstrasse 49, חמש דקות הליכה מהתחנה. מבקשים בקבלה את ה-Gästekarte: אוטובוסים מקומיים בחינם.', k:'fact'},
      {t:'15:00', tz:'CH', place:'gw', title:'מדידת ציוד סקי, היום ולא מחר', note:'חוסך שעה בבוקר השבת, כשכולם בתור. מגפיים, מגלשיים, מקלות וקסדה לשלושה. באותה הזדמנות סוגרים שיעור פרטי למחר בבוקר.', k:'est'},
      {t:'16:00', tz:'CH', place:'lodge', title:'צ\'ק-אין, Jungfrau Lodge', note:'עד 21:00. קונים כאן סקי-פס למחר אם לא נקנה באתר.', k:'fact'},
      {t:'18:30', tz:'CH', place:'gw', title:'ארוחת ערב מוקדמת ושינה', note:'פונדו או רושטי. לישון עד 21:30. בחוץ שלג כבד עד חצות: מחר בבוקר הכול לבן.', k:'est'}
    ]},
    {date:'2026-12-12', name:'שבת', title:'יום הסקי הראשון של עילאי', de:'Skitag', items:[
      {t:'07:15', tz:'CH', place:'lodge', title:'ארוחת בוקר במלון', note:'כלולה. בודקים את מצב המסלולים והרוח לפני שיוצאים.', k:'fact'},
      {t:'08:15', tz:'CH', place:'term', title:'לטרמינל', note:'אוטובוס 121 מתחנת הרכבת לטרמינל, 7 דקות, למשל 08:46. או רכבת תחנה אחת.', k:'fact'},
      {t:'08:45', tz:'CH', place:'mann', chosen:1, title:'גונדולה למנליכן', note:'Männlichen נפתח היום לעונה. למעלה יש אזור מתחילים: שטיח נע, מעלית Pinocchio ומעלית קצרה של 350 מ\'. שם מתחילים. התחזית: בהיר וקר, מינוס 2 עד מינוס 7, עם אזהרת רוח. רוח חזקה עלולה לסגור רכבלים.', k:'fact', alts:[
        {title:'סקי במנליכן, מאזור המתחילים', note:'שעה על השטיח הנע, ורק אחר כך מסלול כחול. סקי-פס ליום שבת: מבוגר 83 פרנק, נוער 16 עד 19 45. פרנק'},
        {title:'שיעור פרטי של שעתיים, ואחר כך סקי לבד', note:'ההמלצה שלי. שלושה מתחילים בלי מדריך מבזבזים את הבוקר על נפילות. שעתיים של מדריך נותנות יומיים של סקי. מחיר לשעה: מ-76 פרנק ב-Buri Sport ומ-96 פרנק בבית הספר השווייצרי, לפי אתר השוואה.'},
        {title:'Kleine Scheidegg דרך Eiger Express', note:'אם מנליכן סגור בגלל רוח. פתוח מסוף נובמבר, בתנאי שלג.'},
        {title:'בלי סקי: מזחלות והליכת חורף', note:'Schlitteln ו-Winterwandern. כרטיס הליכה ומזחלות ליום: מבוגר 64 פרנק בסוף שבוע, נוער 44. פרנק היום הבהיר היחיד בתחזית.'}
      ]},
      {t:'12:30', tz:'CH', place:'mann', title:'צהריים במסעדת ההר', note:'מביאים כריך ומים מהסופר וחוסכים. מרק חם במסעדה.', k:'est'},
      {t:'15:30', tz:'CH', place:'mann', title:'ירידה אחרונה', note:'גונדולת מנליכן: עלייה ראשונה 08:00, עלייה אחרונה 16:00, ירידה אחרונה 16:30. לא מחכים לאחרונה.', k:'fact'},
      {t:'17:00', tz:'CH', place:'lodge', title:'מקלחת חמה ומנוחה', note:'', k:'est'},
      {t:'19:00', tz:'CH', place:'gw', title:'ארוחת ערב חגיגית', note:'הערב של עילאי. להזמין שולחן כבר ביום שישי.', k:'est'}
    ]},
    {date:'2026-12-13', name:'ראשון', title:'בוקר בהר, ערב באינטרלקן', de:'Umzug nach Interlaken', items:[
      {t:'07:30', tz:'CH', place:'lodge', title:'ארוחת בוקר וצ\'ק-אאוט', note:'צ\'ק-אאוט עד 11:00. משאירים את התיקים באחסון של המלון.', k:'fact'},
      {t:'08:30', tz:'CH', place:'mann', title:'בוקר בקרחון, Eigergletscher', note:'מנצלים את הבוקר לפני המעבר. הציוד עדיין אצלנו.', k:'est', alts:[
        {title:'חצי יום סקי נוסף', note:'היום השני הוא היום שבו מתחילים ליהנות. כיסוי ספורט החורף תקף עד 14.12.'},
        {title:'Jungfraujoch, גג אירופה', note:'3,454 מ\'. הלוך ושוב מהטרמינל מ-129.60 פרנק לאדם. התוספת המוזלת היא רק לסקי-פס של 3 ימים ומעלה. התחזית ליום ראשון: מעונן עם שלג קל, ולכן הנוף לא מובטח.'},
        {title:'First: Cliff Walk ותצפית', note:'אין סקי ב-First עד 19.12. הגונדולה חזרה לפעול ב-28.11, אבל לא אימתתי שה-Cliff Walk פתוח. לבדוק בבוקר.'},
        {title:'יציאה מוקדמת ושייט באגם תון', note:'ההפלגה היחידה ביום יוצאת מ-Interlaken West ב-14:10 ומגיעה לתון בערך ב-16:20. צריך לצאת מגרינדלוולד עד 12:45.'}
      ]},
      {t:'13:00', tz:'CH', place:'gw', title:'החזרת ציוד, צהריים ואיסוף תיקים', note:'', k:'est'},
      {t:'14:17', tz:'CH', place:'gw', title:'רכבת BOB, יורדים ב-Wilderswil', note:'29 דקות. יוצאת בדקה 17 ובדקה 47. לוח הזמנים החדש נכנס היום לתוקף, לבדוק בלשונית דרך.', k:'verify'},
      {t:'15:15', tz:'CH', place:'hir', title:'צ\'ק-אין, Hirschen במאטן', note:'יורדים מהרכבת ב-Wilderswil, אוטובוס 105 לתחנה Matten b. I., Jungfraublick, 85 מטר מהמלון. המסלול המלא בלשונית דרך. מבקשים כרטיס אורח: אוטובוסים באינטרלקן בחינם. צ\'ק-אין 14:00 עד 22:00.', k:'fact'},
      {t:'16:00', tz:'CH', place:'hoh', title:'טיילת Höheweg לקראת שקיעה', note:'הכר הגדול Höhematte מול היונגפראו. לראות את הפסגה נצבעת ורוד.', k:'est', alts:[
        {title:'Höheweg והעיר העתיקה Unterseen', note:'הליכה שטוחה של שעה.'},
        {title:'קניות של יום ראשון', note:'ב-13.12 החנויות באינטרלקן פתוחות 11:00 עד 17:00. שוקולד, סכינים ומזכרות.'},
        {title:'מנוחה במלון לפני הערב', note:'אחרי יומיים של סקי, גם זו תוכנית. פארק הקרח ושוק חג המולד נפתחים רק ב-18.12, ו-Harder Kulm סגור לחורף.'}
      ]},
      {t:'19:00', tz:'CH', place:'hir', title:'ארוחת ערב ב-Mattenwirtshaus', note:'המסעדה של המלון. מדורגת גבוה בביקורות ב-Booking.', k:'fact'}
    ]},
    {date:'2026-12-14', name:'שני', title:'יום בברן, בדרך לטיסה של 22:45', de:'Rückreise', items:[
      {t:'08:00', tz:'CH', place:'hir', title:'ארוחת בוקר וצ\'ק-אאוט', note:'צ\'ק-אאוט עד 11:00. מבצעים צ\'ק-אין אונליין לטיסה.', k:'fact'},
      {t:'09:45', tz:'CH', place:'west', title:'ברגל לתחנת Interlaken West', note:'13 דקות מהמלון, עם התיקים.', k:'fact'},
      {t:'10:04', tz:'CH', place:'west', title:'רכבת ישירה לברן', note:'IC 81 לכיוון Romanshorn, רציף 1. מגיעים ב-10:56. המסלול המלא, צעד אחר צעד, בלשונית דרך.', k:'fact'},
      {t:'10:56', tz:'CH', place:'bern', title:'ברן: תיקים ללוקר ויוצאים לעיר העתיקה', note:'לוקרים בקומה Galerie Obergeschoss. משם ברגל מתחת לקשתות: Käfigturm, Zytglogge בשעה 12:00, הבית של איינשטיין.', k:'fact'},
      {t:'12:45', tz:'CH', place:'bern', title:'הקתדרלה ושוק חג המולד', note:'Berner Münster פתוחה בחורף 12:00 עד 16:00. מגדל: 6 פרנק, 344 מדרגות. בכיכר: שוק חג המולד.', k:'fact'},
      {t:'14:00', tz:'CH', place:'bern', title:'צהריים ליד הדובים', note:'Altes Tramdepot, מבשלת בירה מעל הנהר. הדובים בשנת חורף.', k:'fact'},
      {t:'15:15', tz:'CH', place:'bern', title:'התצפית מ-Rosengarten', note:'כל העיר העתיקה בלולאת הנהר. אחר כך אוטובוס 12 חזרה למרכז, ושוק חג המולד ב-Waisenhausplatz.', k:'est'},
      {t:'18:02', tz:'CH', place:'bern', title:'רכבת ישירה לשדה התעופה', note:'IC 8 לכיוון Romanshorn, רציף 2. לא יורדים ב-Zürich HB. רכבת אחרונה סבירה: 18:31.', k:'fact'},
      {t:'19:14', tz:'CH', place:'zrh', title:'הגעה לשדה', note:'שלוש שעות וחצי לפני הטיסה. ארוחת ערב בשדה, וקניית שוקולד אחרי הביטחון.', k:'fact'},
      {t:'22:45', tz:'CH', place:'zrh', title:'המראה, Swiss LX256', note:'ציריך לתל אביב. כבודת יד בלבד.', k:'fact'},
      {t:'03:35', tz:'IL', plus:1, place:'tlv', title:'נחיתה בנתב"ג, 15.12', note:'', k:'fact'}
    ]}
  ],
  tasks: [
    {title:'להוסיף לנתן כיסוי ספורט חורף', note:'בפוליסה של נתן אין שורת "ספורט חורף". לענת ולעילאי יש, 12 עד 14.12. מוקד הראל: 03-7547030, ובוואטסאפ 052-7544589. לסגור לפני העלייה להר בשבת.', urg:1, done:false},
    {title:'לוודא שהמלונות הוזמנו', note:'Jungfrau Lodge ל-11 עד 13.12, ו-Hirschen ל-13 עד 14.12. לא מצאתי אישורי הזמנה במסמכים.', urg:1, done:false},
    {title:'להוריד SBB Mobile ומפה לא מקוונת', note:'בשדה, לפני ההמראה. SBB Mobile לכרטיסים, ו-Google Maps עם האזור אינטרלקן וגרינדלוולד.', urg:1, done:false},
    {title:'לבדוק רוח ורכבלים בשבת בבוקר', note:'מנליכן נפתח בשבת, אבל יש אזהרת רוח. בדף Slope Data של jungfrau.ch, לפני שיוצאים מהמלון.', urg:2, done:false},
    {title:'לקנות סקי-פס', note:'באתר Jungfrau Ski Region או בקבלת המלון. יומיים: מבוגר 156 פרנק, נוער 16 עד 19 88. פרנק לעילאי להציג דרכון.', urg:2, done:false},
    {title:'הוחלט: מוותרים על Jungfraujoch', note:'כ-390 פרנק לשלושה, והיום הבהיר היחיד הוא יום הסקי. נשאר לפעם הבאה.', urg:3, done:true},
    {title:'לסגור שיעור סקי פרטי לשבת בבוקר', note:'שעתיים לשלושה. ביום שישי אחר הצהריים, בחנות הציוד או בבית הספר לסקי בכפר.', urg:2, done:false},
    {title:'להירשם לסדנת השוקולד, אם בוחרים בה', note:'Funky Chocolate Club, סדנה ב-14:00 ביום שישי. הרשמה מראש באתר.', urg:2, done:false},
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
  cover: {haiku:['שלג על האייגר.','שלושה זוגות עקבות','לפני הדרך שלו.'], vision:'ארבעה ימים שבהם שום דבר לא דחוף, חוץ מלהיות יחד.', goal:'שכל רגע יהיה מוכן מראש, כדי שבזמן אמת נשאר רק לבחור.'},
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
    {title:'אינטרלקן, אתר התיירות', href:'https://www.interlaken.swiss/en', grp:'מקומות'},
    {title:'גרינדלוולד, אתר התיירות', href:'https://grindelwald.swiss/en', grp:'מקומות'},
    {title:'לוצרן, אתר התיירות', href:'https://www.luzern.com/en/', grp:'מקומות'},
    {title:'Funky Chocolate Club, הרשמה לסדנה', href:'https://funkychocolateclub.com', grp:'מקומות'},
    {title:'מנליכן, שעות הגונדולה', href:'https://www.maennlichen.ch/en/winter/information/timetable.html', grp:'הר'},
    {title:'סכנת מפולות, SLF', href:'https://www.slf.ch/en/avalanche-bulletin-and-snow-situation.html', grp:'הר'},
    {title:'שמירת תיקים, Bounce', href:'https://usebounce.com/city/interlaken', grp:'תחבורה'},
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
    {grp:'מידע חשוב', title:'אזהרות מזג אוויר ביום שישי', note:'אזהרת שלג ברמה 3 מעל 1,400 מטר עד חצות, ורוח עם משבים של 100 עד 130 קמ"ש מעל 2,000 מטר עד שבת בצהריים. סכנת מפולות משמעותית באזור. המשמעות: נשארים רק במסלולים מסומנים ופתוחים, ובשבת בבוקר בודקים אילו רכבלים פועלים.', k:'fact'},
    {grp:'מידע חשוב', title:'היום אין רכבת בין West ל-Ost', note:'עד סוף יום שישי 11.12 נוסעים בין שתי התחנות באוטובוס חלופי EV1, או באוטובוסים 21, 102, 103 ו-104. משבת הכול חוזר לסדר.', k:'fact'},
    {grp:'מידע חשוב', title:'כבודת יד ב-Swiss', note:'תיק אחד עד 8 ק"ג, 55 על 40 על 23 ס"מ, ועוד פריט אישי קטן, 40 על 30 על 15. בלי מזוודה בבטן המטוס.', k:'fact'},
    {grp:'מידע חשוב', title:'שני כרטיסי אורח', note:'בגרינדלוולד וגם באינטרלקן המלון נותן כרטיס אורח, והאוטובוסים המקומיים בחינם. מבקשים בצ\'ק-אין.', k:'fact'},
    {grp:'מידע חשוב', title:'לוח רכבות חדש מיום ראשון', note:'ב-13.12 מתחלף לוח הזמנים בכל שוויץ. השעות ביומן נבדקו מול הלוח, ועדיין כדאי לבדוק כל נסיעה בלשונית דרך.', k:'fact'},
    {grp:'מידע חשוב', title:'מה סגור עכשיו', note:'Grindelwald-First לסקי עד 19.12. Harder Kulm עד מרץ. שייט באגם בריינץ. שוק חג המולד ופארק הקרח באינטרלקן נפתחים רק ב-18.12.', k:'fact'},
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
    {grp:'בסיס', de:'Grüessech', he:'שלום, כך אומרים באינטרלקן ובגרינדלוולד', say:'גְרִיסֶך'},
    {grp:'בסיס', de:'Grüezi', he:'שלום, בציריך ובלוצרן', say:'גְרִיצִי'},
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
    {grp:'חירום', de:'Ich habe mich verletzt', he:'נפצעתי', say:'אִיךְ הָאבֶּה מִיךְ פֶרְלֶצְט'},
    {grp:'דרך', de:'Wo kann ich das Gepäck lassen?', he:'איפה אפשר להשאיר את התיקים?', say:'ווֹ קַאן אִיךְ דַאס גֶפֶּק לַאסֶן'},
    {grp:'דרך', de:'Welcher Bus fährt nach Matten?', he:'איזה אוטובוס נוסע למאטן?', say:'וֶלְכֶר בּוּס פֶרְט נָאךְ מַאטֶן'},
    {grp:'דרך', de:'Ist dieser Platz frei?', he:'המקום הזה פנוי?', say:'אִיסְט דִיזֶר פְּלַאץ פְרַיי'},
    {grp:'בסיס', de:'Was kostet das?', he:'כמה זה עולה?', say:'וַאס קוֹסְטֶט דַאס'},
    {grp:'בסיס', de:'Kann ich mit Karte bezahlen?', he:'אפשר לשלם בכרטיס?', say:'קַאן אִיךְ מִיט קַארְטֶה בֶּצָאלֶן'},
    {grp:'בסיס', de:'Wo ist die Toilette?', he:'איפה השירותים?', say:'ווֹ אִיסְט דִי טוֹאַלֶטֶה'},
    {grp:'בסיס', de:'Ich verstehe nicht', he:'אני לא מבין', say:'אִיךְ פֶרְשְׁטֵיאֶה נִיכְט'},
    {grp:'סקי', de:'Wir möchten zwei Stunden Privatunterricht', he:'אנחנו רוצים שעתיים שיעור פרטי', say:'וִיר מֶכְטֶן צְוַויי שְׁטוּנְדֶן פְּרִיבָאט־אוּנְטֶרִיכְט'},
    {grp:'סקי', de:'Drei Skipässe für zwei Tage, einer Jugend', he:'שלושה סקי-פסים ליומיים, אחד נוער', say:'דְרַיי שִׁיפֶּסֶה פִיר צְוַויי טָאגֶה, אַיינֶר יוּגֶנְט'},
    {grp:'מלון', de:'Wir haben eine Reservierung', he:'יש לנו הזמנה', say:'וִיר הָאבֶּן אַיינֶה רֶזֶרְוִירוּנְג'},
    {grp:'מלון', de:'Können wir das Gepäck hier lassen?', he:'אפשר להשאיר כאן את התיקים?', say:'קֶנֶן וִיר דַאס גֶפֶּק הִיר לַאסֶן'},
    {grp:'מלון', de:'Die Gästekarte, bitte', he:'את כרטיס האורח, בבקשה', say:'דִי גֶסְטֶקַארְטֶה בִּיטֶה'},
  ],
  words: [
    {de:'ja', he:'כן'},{de:'nein', he:'לא'},{de:'heute', he:'היום'},{de:'morgen', he:'מחר'},{de:'links', he:'שמאלה'},{de:'rechts', he:'ימינה'},{de:'geradeaus', he:'ישר'},{de:'offen', he:'פתוח'},{de:'geschlossen', he:'סגור'},{de:'Wasser', he:'מים'},{de:'Brot', he:'לחם'},{de:'Käse', he:'גבינה'},{de:'Suppe', he:'מרק'},{de:'Kaffee', he:'קפה'},{de:'heiss', he:'חם'},{de:'kalt', he:'קר'},{de:'Schnee', he:'שלג'},{de:'Berg', he:'הר'},{de:'See', he:'אגם'},{de:'Zug', he:'רכבת'},{de:'Bus', he:'אוטובוס'},{de:'Haltestelle', he:'תחנת אוטובוס'},{de:'Gepäck', he:'מטען'},{de:'eins, zwei, drei', he:'אחת, שתיים, שלוש'},{de:'vier, fünf, sechs', he:'ארבע, חמש, שש'},{de:'Viertel nach', he:'ורבע'},{de:'halb fünf', he:'ארבע וחצי'},{de:'Helm', he:'קסדה'},{de:'Skischuhe', he:'נעלי סקי'},{de:'Handschuhe', he:'כפפות'}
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

/* המסלולים הקבועים: כל נסיעה שידועה מראש, צעד אחר צעד.
   sign = מה שכתוב על השלט או על הלוח בתחנה. הזמנים והרציפים מלוח הזמנים הרשמי, נבדקו ב-11.12.2026. רציף יכול להשתנות: מסתכלים בלוח. */
window.TRIP_DEFAULT.legs = [
  {day:'2026-12-11', title:'הלילה: משדה התעופה בציריך למלון בגרינדלוולד', k:'fact',
   why:'ההחלטה: נוסעים דרך ברן, ויורדים ב-Interlaken West ולא ב-Ost. הלילה יש עבודות במסילה, ולכן הרכבת נגמרת ב-West, ומשם אוטובוס חלופי. מי שמחפש את Interlaken Ost על הלוח לא ימצא רכבת.',
   steps:[
    {t:'19:46', sign:'IC 8  Bern  ·  Gleis 4', what:'בשדה יורדים קומה אחת לתחנת הרכבת. עולים על הרכבת לכיוון Bern.'},
    {t:'20:58', sign:'Bern', what:'החלפת רכבת בלבד, לא יוצאים מהתחנה. את ברן עצמה רואים ביום שני, בדרך חזרה. יש תשע דקות. עוברים מרציף 8 לרציף 6, דרך המעבר התת-קרקעי.'},
    {t:'21:07', sign:'IC 61  Interlaken West  ·  Gleis 6', what:'עולים על הרכבת לאינטרלקן. לשבת בצד שמאל: אגם תון, גם בחושך רואים את האורות.'},
    {t:'21:54', sign:'Interlaken West', what:'יורדים בתחנה האחרונה. הולכים שלוש דקות לתחנת האוטובוס שליד התחנה.'},
    {t:'21:58', sign:'EV 3  Wilderswil  ·  Kante M  ·  Interlaken West, Rugenpark', what:'אוטובוס חלופי לרכבת. EV זה Ersatzverkehr, תחבורה חלופית. כרטיס הרכבת תקף.'},
    {t:'22:06', sign:'Wilderswil', what:'יורדים, דקה הליכה לרציף הרכבת.'},
    {t:'22:11', sign:'R 61  Grindelwald  ·  Gleis 2', what:'רכבת ההרים. לשבת בקרון שכתוב עליו Grindelwald: הרכבת מתפצלת בדרך, וחצי ממנה נוסע ל-Lauterbrunnen.'},
    {t:'22:40', sign:'Grindelwald', what:'תחנה אחרונה. יוצאים ימינה לרחוב הראשי Dorfstrasse, חמש דקות עד מספר 49: Jungfrau Lodge.'}],
   alt:'אם נחתתם מוקדם: אותו מסלול בדיוק, שעה קודם. 18:46 מהשדה, 21:40 בגרינדלוולד. אם התעכבתם: 20:46 מהשדה, ואז מ-Wilderswil אוטובוס B 312 במקום רכבת, 23:35 בגרינדלוולד. אחריו יש רק חיבור אחד, דרך לוצרן, שמגיע ב-00:46.'},
  {day:'2026-12-12', title:'שבת בבוקר: מהמלון לרכבל של הסקי', k:'fact',
   why:'ההחלטה: יורדים בתחנה Grindelwald Terminal, תחנה אחת בלבד. זו לא התחנה Grindelwald Grund ולא תחנת הרכבל Firstbahn שבכפר. שני הרכבלים להר יוצאים מהטרמינל.',
   steps:[
    {t:'08:40', sign:'Bahnhof Grindelwald', what:'חמש דקות הליכה מהמלון לתחנת הרכבת של הכפר.'},
    {t:'08:47', sign:'R 61  Interlaken Ost  ·  Gleis 2', what:'כן, הרכבת שנוסעת לאינטרלקן. נוסעים בה שלוש דקות בלבד.'},
    {t:'08:50', sign:'Grindelwald Terminal', what:'יורדים בתחנה הראשונה. התחנה נמצאת בתוך בניין הרכבלים.'},
    {t:'09:00', sign:'Männlichen  ·  Gondelbahn', what:'בתוך הבניין: קופות, השכרת ציוד, ושני רכבלים. למתחילים עולים ב-Männlichen. השני, Eiger Express, מוביל ל-Eigergletscher ולמסלולים קשים יותר.'}],
   alt:'רכבת יוצאת בדקה 17 ובדקה 47. חזרה: מהטרמינל ב-16:04 מרציף 1, לכיוון Grindelwald, מגיעים ב-16:10. הירידה האחרונה ברכבל מ-Männlichen ב-16:30.'},
  {day:'2026-12-13', title:'ראשון בבוקר: עולים לקרחון, Eigergletscher', k:'fact',
   why:'ההחלטה: עולים ל-Eigergletscher ולא עד Jungfraujoch. הקרחון נראה משניהם. ההבדל הוא המחיר: כ-170 עד 250 פרנק לשלושתכם לעומת כ-605. ובבוקר אחד, עם רכבת ב-14:17, ל-Jungfraujoch נשארות רק שעתיים למעלה ומרווח של דקות.',
   steps:[
    {t:'07:47', sign:'R 61  Interlaken Ost  ·  Gleis 2', what:'מתחנת גרינדלוולד, תחנה אחת. הרכבת של 08:17 מגיעה מאוחר מדי לרכבל של 08:16, ולכן יוצאים בזו.'},
    {t:'07:50', sign:'Grindelwald Terminal', what:'יורדים. קופות בתוך הבניין. לשאול בקופה מה זול יותר לשלושה: כרטיס הלוך ושוב ל-Eigergletscher, או כרטיס הליכה ומזחלות ליום.'},
    {t:'08:00', sign:'Eiger Express  ·  Eigergletscher', what:'הרכבל הגדול, 15 דקות, יוצא ברצף מ-08:00. לשבת עם הפנים להר: עוברים ממש מול הקיר הצפוני.'},
    {t:'08:20', sign:'Eigergletscher  ·  2320 m', what:'למעלה: מרפסת פנורמית עם מבט ישיר על הקרחון, ומסעדה שמגישה ארוחת בוקר. קר מאוד ורוח: כובע, כפפות ומשקפי שמש.'},
    {t:'10:30', sign:'Eiger Express  ·  Grindelwald Terminal', what:'יורדים. מי שגולש יכול לרדת מכאן במגלשיים, אבל המסלולים מכאן אדומים ושחורים, לא למתחילים.'},
    {t:'11:00', sign:'R 61  Grindelwald', what:'רכבת או אוטובוס 123 בחזרה לכפר. מחזירים ציוד, אוכלים, אוספים תיקים, ורכבת 14:17 למלון.'}],
   alt:'אם בכל זאת Jungfraujoch: רכבל מהטרמינל ב-08:16, מחליפים ב-Eigergletscher לרכבת בתוך ההר, ומגיעים ב-09:11. יורדים ב-11:15, ובגרינדלוולד ב-12:27. המחיר כ-201.60 פרנק לאדם הלוך ושוב, 100.80 עם Half Fare. המחיר המלא ממקור לא רשמי, האתר הרשמי מציג רק "מ-100.60". בדצמבר אין חובת הזמנת מקום. אם יש ערפל למעלה, לא עולים: מסתכלים קודם במצלמות באתר jungfrau.ch.'},
  {day:'2026-12-13', title:'ראשון: מגרינדלוולד למלון Hirschen במאטן', k:'fact',
   why:'ההחלטה: יורדים ב-Wilderswil, תחנה אחת לפני Matten, ועוברים לאוטובוס. לא יורדים בתחנה Matten b. Interlaken, אף שזה שם הכפר של המלון: היא רחוקה 20 דקות הליכה ממנו. וגם לא ממשיכים עד Interlaken Ost.',
   steps:[
    {t:'14:17', sign:'R 61  Interlaken Ost  ·  Gleis 2', what:'מתחנת גרינדלוולד. מהיום לוח זמנים חדש: הרכבת יוצאת בדקה 17 ובדקה 47.'},
    {t:'14:46', sign:'Wilderswil', what:'יורדים כאן. תחנת האוטובוס צמודה לתחנה, דקה הליכה.'},
    {t:'14:51', sign:'Bus 105  Unterseen, Spital Interlaken  ·  Kante A', what:'אוטובוס 105. ארבע דקות נסיעה. עם כרטיס האורח של המלון האוטובוסים באזור בחינם, אבל אותו מקבלים רק בצ\'ק-אין.'},
    {t:'14:55', sign:'Matten b. I., Jungfraublick', what:'יורדים. המלון נמצא 85 מטר מהתחנה: Hauptstrasse 11, Landgasthof Hirschen.'}],
   alt:'אם פספסתם את Wilderswil: ממשיכים עד Interlaken Ost (14:54). משם אוטובוס 104 לכיוון Unterseen, Stadtfeld מרציף A ב-15:18, ויורדים ב-Matten b. I., Hotel Regina, 80 מטר מהמלון.'},
  {day:'2026-12-14', title:'שני: יום בברן, בדרך לשדה התעופה', k:'fact',
   why:'ההחלטה: ברן, כי היא על הקו הישיר לשדה התעופה. נוסעים אליה ברכבת של הבוקר, משאירים תיקים בלוקר בתחנה, ועולים בערב על אותו קו בדיוק. עולים ב-Interlaken West, 13 דקות הליכה מהמלון, ולא ב-Ost.',
   steps:[
    {t:'09:45', sign:'Bahnhof Interlaken West', what:'מהמלון ברגל, 13 דקות. צ\'ק-אאוט עד 11:00, אז יוצאים עם התיקים.'},
    {t:'10:04', sign:'IC 81  Romanshorn  ·  Gleis 1', what:'רכבת ישירה לברן. היעד על הלוח הוא Romanshorn. לשבת בצד ימין: אגם תון.'},
    {t:'10:56', sign:'Bern', what:'יורדים. לוקרים: עולים לקומה Galerie Obergeschoss. תא גדול 9 עד 10 פרנק לשש שעות, ועוד 4 עד 5 לתוספת. משלמים בכרטיס.'},
    {t:'11:20', sign:'Käfigturm  →  Zytglogge', what:'יוצאים מהתחנה מזרחה ברחוב Spitalgasse, כולו מתחת לקשתות. עשר דקות עד מגדל השעון. כמה דקות לפני 12:00 הבובות של השעון זזות.'},
    {t:'12:05', sign:'Einstein-Haus  ·  Kramgasse 49', what:'הדירה שבה איינשטיין גר כשכתב את תורת היחסות. 5 פרנק למבוגר במחיר משפחה של שלושה ומעלה. פתוח עד 17:00.'},
    {t:'12:45', sign:'Berner Münster', what:'הקתדרלה. בחורף פתוחה רק 12:00 עד 16:00. עלייה למגדל, 344 מדרגות, 6 פרנק, עלייה אחרונה 15:30. בכיכר שלפניה: שוק חג המולד, עד 18:30.'},
    {t:'13:45', sign:'Nydeggbrücke  →  BärenPark', what:'יורדים עד הנהר וחוצים את הגשר. הדובים בשנת חורף עכשיו, אז כנראה לא תראו אותם. הנוף על העיר העתיקה שווה גם בלעדיהם.'},
    {t:'14:00', sign:'Altes Tramdepot', what:'ארוחת צהריים במבשלת הבירה שליד הדובים, עם חלון לנהר. המטבח פתוח ברצף מ-11:00.'},
    {t:'15:15', sign:'Rosengarten', what:'עשר דקות עלייה ברגל. התצפית על כל העיר העתיקה בלולאת הנהר, באור של אחר הצהריים. חינם.'},
    {t:'16:00', sign:'Bus 12  Holligen  ·  Bern, Bärenpark', what:'אוטובוס 12 בחזרה למרכז, 7 דקות, כל חמש דקות. קונים כרטיס לפני העלייה. או חוזרים ברגל דרך הקשתות, 25 דקות.'},
    {t:'16:15', sign:'Weihnachtsmarkt Waisenhausplatz', what:'שוק חג המולד הגדול, עד 20:00. חמש דקות משם, על Kleine Schanze: Berner Sternenmarkt, עם אוכל ואורות, עד 22:00.'},
    {t:'17:40', sign:'Bahnhof Bern', what:'אוספים את התיקים מהלוקר.'},
    {t:'18:02', sign:'IC 8  Romanshorn  ·  Gleis 2', what:'רכבת ישירה לשדה. ב-18:58 עוצרת ב-Zürich HB: לא יורדים.'},
    {t:'19:14', sign:'Zürich Flughafen', what:'יורדים. שלוש שעות וחצי לפני הטיסה של 22:45.'}],
   alt:'רכבת מאוחרת יותר מברן: 18:31 מרציף 8, בשדה ב-19:49. לא לקחת מאוחרת ממנה. אם מוותרים על ברן: רכבת ישירה מ-Interlaken West ב-16:04, בשדה ב-18:14. סגורים בשני: מוזיאון פאול קליי, מוזיאון האמנות ומוזיאון התקשורת. בפרלמנט אין סיורים בזמן מושב החורף.'}
];
/* איזו תחנה: שלוש התחנות של אינטרלקן, ומתי משתמשים בכל אחת */
window.TRIP_DEFAULT.stations = [
  {sign:'Interlaken West', he:'אינטרלקן מערב', use:'התחנה של מרכז העיר ושל המלון Hirschen, 13 דקות הליכה. ממנה: הרכבת לשדה התעופה, ספינת האגם, הטיילת והעיר העתיקה.'},
  {sign:'Interlaken Ost', he:'אינטרלקן מזרח', use:'התחנה של ההרים. ממנה יוצאות הרכבות ל-Grindelwald ול-Lauterbrunnen, והרכבת ללוצרן. יורדים בה רק כשמחליפים לאחת מהן.'},
  {sign:'Wilderswil', he:'וילדרסוויל', use:'תחנה אחת לפני אינטרלקן בדרך מההר. כאן מחליפים לאוטובוס 105 למלון Hirschen.'},
  {sign:'Matten b. Interlaken', he:'מאטן, תחנת הרכבת', use:'תחנה חדשה על קו ההרים. למרות השם, היא רחוקה 20 דקות הליכה מהמלון שבמאטן. לא יורדים בה.'}
];

/* תמונה לכל מקום: שם הערך בוויקיפדיה באנגלית. האפליקציה שולפת ממנו את התמונה הראשית. ערך שלא נמצא: פשוט אין תמונה. */
window.PHOTO = {tlv:'Ben_Gurion_Airport', zrh:'Zurich_Airport', bern:'Old_City_(Bern)', west:'Interlaken_West_railway_station', ost:'Interlaken_Ost_railway_station', hoh:'Interlaken', unt:'Unterseen', gw:'Grindelwald', lodge:'Grindelwald', term:'Grindelwald_Terminal_railway_station', mann:'Männlichen', ks:'Kleine_Scheidegg', eig:'Eiger_Glacier', joch:'Jungfraujoch', first:'First_(Grindelwald)', hir:'Matten_bei_Interlaken', thun:'Thun', luz:'Kapellbrücke'};
/* כתובות תמונה שכבר אומתו, כדי שלא יהיה צורך בשליפה. מקור: Wikimedia Commons, דרך הערך בוויקיפדיה. */
window.PHOTO_URL = {
 "Ben_Gurion_Airport": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Ben-gurion-airport-terminal--september-2012.jpg/330px-Ben-gurion-airport-terminal--september-2012.jpg",
 "Old_City_(Bern)": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Bern_Altstadt_von_Rosengarten_20211007.jpg/1280px-Bern_Altstadt_von_Rosengarten_20211007.jpg",
 "Interlaken_West_railway_station": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Bahnhof_Interlaken_West.jpg/330px-Bahnhof_Interlaken_West.jpg",
 "Interlaken": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/H%C3%B6hematte_Interlaken_2022-10-02_05.jpg/1280px-H%C3%B6hematte_Interlaken_2022-10-02_05.jpg",
 "Unterseen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Unterseen_Altstadt.JPG/1280px-Unterseen_Altstadt.JPG",
 "Grindelwald": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Eiger_seen_from_Grindelwald_village_2022-10-02_01.jpg/1280px-Eiger_seen_from_Grindelwald_village_2022-10-02_01.jpg",
 "Grindelwald_Terminal_railway_station": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Grindelwald_Terminal_%28main_area2%29.jpg/330px-Grindelwald_Terminal_%28main_area2%29.jpg",
 "Kleine_Scheidegg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Eiger%2C_M%C3%B6nch_and_Jungfrau.jpg/330px-Eiger%2C_M%C3%B6nch_and_Jungfrau.jpg",
 "Eiger_Glacier": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Eigergletscher_railway_station_2022-10-02_05.jpg/1280px-Eigergletscher_railway_station_2022-10-02_05.jpg",
 "Jungfraujoch": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/CH.BE.Grindelwald_2021-04-20_Jungfraujoch_Sphinx-Observatory.jpg/1280px-CH.BE.Grindelwald_2021-04-20_Jungfraujoch_Sphinx-Observatory.jpg",
 "First_(Grindelwald)": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Grindelwald_First.jpg/330px-Grindelwald_First.jpg",
 "Matten_bei_Interlaken": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/2011-07-22_Berna_Oberlando_%28Foto_Dietrich_Michael_Weidmann%29_109.JPG/330px-2011-07-22_Berna_Oberlando_%28Foto_Dietrich_Michael_Weidmann%29_109.JPG",
 "Thun": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/1_thun_castle_view_2012.jpg/330px-1_thun_castle_view_2012.jpg",
 "Kapellbrücke": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Kapellbruecke.JPG/330px-Kapellbruecke.JPG",
 "Lake_Brienz": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Aerial_image_of_Lake_Brienz_%28view_from_the_southwest%29.jpg/330px-Aerial_image_of_Lake_Brienz_%28view_from_the_southwest%29.jpg",
 "Bönigen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/5898_-_B%C3%B6nigen_-_Brienzersee.JPG/330px-5898_-_B%C3%B6nigen_-_Brienzersee.JPG",
 "Weissenau_Castle": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Ruine_Weissenau06461.jpg/330px-Ruine_Weissenau06461.jpg",
 "Thun_Castle": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/2011-07-23_Lago_de_Thun_%28Foto_Dietrich_Michael_Weidmann%29_509.JPG/330px-2011-07-23_Lago_de_Thun_%28Foto_Dietrich_Michael_Weidmann%29_509.JPG",
 "Eiger": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/North_face.jpg/330px-North_face.jpg",
 "Bern_Minster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Berner_Muenster_mit_Plattform_und_Aare.jpg/1280px-Berner_Muenster_mit_Plattform_und_Aare.jpg",
 "Bärengraben": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Bern_-_Swimming_Bear_-_B%C3%A4renPark.jpg/1280px-Bern_-_Swimming_Bear_-_B%C3%A4renPark.jpg",
 "Federal_Palace_of_Switzerland": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Bundeshaus_1128.jpg/330px-Bundeshaus_1128.jpg",
 "Wilderswil": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Wilderswil.jpg/330px-Wilderswil.jpg",
 "Männlichen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/LWM1.JPG/330px-LWM1.JPG",
 "Zytglogge": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/The_Zytglogge_clock_tower.jpg/1280px-The_Zytglogge_clock_tower.jpg",
 "Lake_Thun": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/BLS-Schiff_%22Bubenberg%22_auf_dem_Thunersee_%282019%29.jpg/1280px-BLS-Schiff_%22Bubenberg%22_auf_dem_Thunersee_%282019%29.jpg",
 "St._Beatus_Caves": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Saint_Beatus_Caves_-_2023-07-19_16-19-19_2427.jpg/1280px-Saint_Beatus_Caves_-_2023-07-19_16-19-19_2427.jpg"
};

/* מחיר, הנחה וחלופה לכל מסלול קבוע. מחירי SBB לא אומתו מול האתר: מסומנים הערכה. מחירי Jungfrau מהמחירון הרשמי 2026/27. */
(function(L){var X=[
{cost:'הערכה: כ-85 עד 90 פרנק לאדם, כ-260 לשלושה. המחיר המדויק מופיע באפליקציית SBB Mobile לפני הקנייה.',
 save:'עילאי בן 18 משלם ברכבת מחיר מבוגר. כרטיס חצי מחיר, 150 פרנק לאדם, לא משתלם בטיול הזה: הוא מחזיר את עצמו רק מעל 300 פרנק נסיעות לאדם.',
 opt:'לא קונים Supersaver: הוא קשור לרכבת אחת, וזה מסוכן אחרי טיסה שנדחתה. כרטיס רגיל, שקונים אחרי הנחיתה, תקף בכל רכבת באותו יום.'},
{cost:'סקי-פס יומי בשבת: 83 למבוגר, 45 לגיל 16 עד 19. לשלושה גולשים: 211 פרנק.',
 save:'עילאי משלם 45 במקום 83, עם תעודה מזהה בקופה. זו ההנחה הגדולה של היום: 38 פרנק.',
 opt:'מי שלא גולש לא צריך סקי-פס: כרטיס הליכה ומזחלות ליום עולה 64 במקום 83, וכולל את הרכבלים. אם נתן לא גולש: 192 במקום 211.'},
{cost:'כרטיס הליכה ומזחלות ליום: 64, 64 ו-44. לשלושה: 172 פרנק. כולל את Eiger Express ואת הרכבת עד Interlaken Ost.',
 save:'עילאי 44 במקום 64, עם תעודה. אין כרטיס בוקר מוזל בחורף, והזמנת מקום לא חובה בעונה הזאת.',
 opt:'כרטיס הלוך ושוב רגיל: כ-75 לאדם, הערכה, ולכן הכרטיס היומי זול יותר ומכסה גם את הרכבת של אחר הצהריים. Jungfraujoch: כ-605 לשלושה, פי שלושה וחצי.'},
{cost:'בפועל, 13.12: כרטיס הסקי כיסה את הרכבת עד Wilderswil, ושילמנו רק על אוטובוס 105. עובדה, מניסיון שלנו. מחיר האוטובוס לא נרשם.',
 save:'כרטיס האורח של אינטרלקן ניתן בצ\'ק-אין במלון: אוטובוסים ורכבות באזור בחינם, ו-20 אחוז הנחה על כרטיס יומי לשייט באגם.',
 opt:'לכתוב למלון מראש ולבקש את כרטיס האורח בנייד לפני ההגעה. כך גם האוטובוס מהתחנה למלון עשוי להיות בחינם.'},
{cost:'רכבות: הערכה, כ-90 פרנק לאדם לכל היום. לוקר: 10 עד 15 לתא. מגדל הקתדרלה: 6, סטודנט 4. הבית של איינשטיין: 5 לאדם במחיר משפחה. העיר העתיקה, הדובים וגן הוורדים: חינם.',
 save:'Saver Day Pass: החל מ-52 פרנק לאדם לכל הרכבות ביום, וגם לחשמליות ולאוטובוסים בברן. קונים באפליקציית SBB עד יום ראשון בערב, והכמות מוגבלת.',
 opt:'ביום ראשון בערב משווים באפליקציה: Saver Day Pass מול שני כרטיסים רגילים, וקונים את הזול. הדרך לתחנה בבוקר בחינם עם כרטיס האורח.'}
];L.forEach(function(l,i){if(X[i])for(var k in X[i])l[k]=X[i][k]})})(window.TRIP_DEFAULT.legs);
