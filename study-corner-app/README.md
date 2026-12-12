# Study Corner

## الطريقة 1: الأسهل (بدون برمجة) - تطبيق PWA
1. افتح https://app.netlify.com/drop (أو أي استضافة ثابتة مجانية).
2. اسحب فولدر `www` كله واتركه على الصفحة. هتاخد رابط.
3. افتح الرابط على التابلت أو الموبايل (Chrome أو Safari) وإنت أونلاين مرة واحدة.
4. أندرويد: القائمة ثم "Install app / تثبيت التطبيق".  آيباد: زرار المشاركة ثم "Add to Home Screen".
5. بعد كده بيفتح كتطبيق بأيقونة وبملء الشاشة، وبيشتغل أوفلاين.

## الطريقة 2: تطبيق حقيقي (APK / iOS) بـ Capacitor
محتاج Node.js (نسخة LTS) على الكمبيوتر.
```
npm install
npm run libs            # بينسخ مكتبة PDF محليًا عشان تشتغل أوفلاين
npx cap add android     # (ولو عندك Mac: npx cap add ios)
npx cap sync
npx cap open android    # بيفتح Android Studio
```
في Android Studio: وصّل التابلت (USB debugging) واضغط Run، أو Build > Build APK.
آيباد: محتاج Mac + Xcode (`npx cap open ios`) وحساب Apple (المجاني بيثبّت لمدة 7 أيام).

كل تعديل في `www` بعده: `npx cap sync`.

## ملاحظات
- كل البيانات بتتحفظ على الجهاز نفسه.
- الدوران (rotation) شغال تلقائي. لو التطبيق مقفول على وضع واحد، فعّل Auto-rotate في الجهاز.
- الذكاء الاصطناعي برا Claude محتاج مفتاح Anthropic API بتاعك (بيتطلب مرة واحدة ويتخزن على جهازك فقط). من غيره باقي التطبيق شغال عادي.
- زرار حفظ PNG/PDF: في المتصفح بينزّل الملف، وفي التطبيق بيفتح قائمة المشاركة عشان تحفظه.
- لو عدّلت ملفات PWA ومشفتش التغيير، غيّر `sc-v1` في `sw.js` لرقم جديد.

## بناء APK بدون ما تنزّل أي برنامج (GitHub Actions)
1. اعمل Repository جديد على github.com (Public).
2. ارفع محتويات الفولدر ده كلها (package.json و capacitor.config.json و www و .github).
   لو فولدر .github مارفعش، اعمله من الموقع: Add file > Create new file واكتب المسار
   `.github/workflows/build-apk.yml` والصق محتوى الملف.
3. روح تبويب **Actions** واضغط **Build APK** ثم **Run workflow**.
4. بعد 5 إلى 10 دقايق افتح العملية الخضرا ونزّل **study-corner-apk** من الأسفل (Artifacts). فك الضغط هتلاقي app-debug.apk.
5. ابعته للتابلت وثبّته (فعّل "Install unknown apps" من الإعدادات لما يطلب).

## نسخة اللابتوب
ابعت ملف index.html (الملف الواحد) لأصحابك، يفتحوه بالدبل كليك في Chrome أو Edge وبيشتغل أوفلاين.
أو افتح الرابط في Chrome ثم القايمة > Cast, save and share > Create shortcut > Open as window.
