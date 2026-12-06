# عمرو عبد الله · بورتفوليو Cloud & DevOps

موقع شخصي ثنائي اللغة (عربي/إنجليزي) مبني بـ **React 19 + Vite 8**، مع تأثيرات **3D Scrolling** عبر Framer Motion، ووضعين فاتح وداكن، ونظام تصميم تحريري واحد.

**الرابط المباشر:** https://amr1188.github.io/mysite/

---

## التقنيات

- **React 19** + **Vite 8**
- **Framer Motion** لتأثيرات العمق والمنظور والـ parallax
- **CSS** مخصص بالكامل (بلا Tailwind أو مكتبات UI)
- خطوط Google: Alexandria · IBM Plex Sans Arabic · IBM Plex Mono
- i18n منظم في ملف واحد: `src/i18n.js`
- نشر بدون GitHub Actions: سكربتات PowerShell + فرع `gh-pages`

## التشغيل المحلي

يتطلب **Node.js 20+** وnpm.

```bash
npm install
npm run dev
```

يعمل Vite افتراضيًا على `http://localhost:5173`.

لبناء النسخة الإنتاجية ومعاينتها:

```bash
npm run build
npm run preview
```

أو استخدم سكربت المعاينة المحلي الذي يقدّم `dist/` على المنفذ 8080:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\serve.ps1
# http://localhost:8080
```

> على جهاز التطوير الحالي لا يوجد Node على PATH؛ استُخدمت نسخة محمولة في
> `%LOCALAPPDATA%\nodejs-portable\node-v26.14.0-win-x64`. سكربت `deploy.ps1`
> يكتشفها تلقائيًا. يمكنك دائمًا تثبيت Node النظامي واستخدام `npm` مباشرة.

## بنية المشروع

```text
.
├─ index.html                 نقطة دخول Vite
├─ vite.config.js             إعداد Vite (base: './' ليعمل على GitHub Pages)
├─ package.json / lock
├─ src/
│  ├─ main.jsx                تركيب React
│  ├─ App.jsx                 ترتيب الأقسام
│  ├─ i18n.js                 كل النصوص العربية/الإنجليزية + المهارات/الخط الزمني/المشاريع
│  ├─ data/site.js            البريد، الهاتف، روابط السوشيال والمستودعات
│  ├─ context/AppContext.jsx  اللغة + الثيم + meta tags
│  ├─ hooks/
│  │  ├─ useMediaQuery.js
│  │  └─ useScrollSpy.js
│  ├─ components/
│  │  ├─ Navbar.jsx           الشريط العلوي، القائمة، تتبع القسم، شريط التقدم
│  │  ├─ Hero.jsx             الهيرو + parallax + شبكة العمق
│  │  ├─ About.jsx
│  │  ├─ Skills.jsx
│  │  ├─ Timeline.jsx
│  │  ├─ Services.jsx
│  │  ├─ Projects.jsx
│  │  ├─ QuoteBand.jsx
│  │  ├─ Contact.jsx          نموذج mailto مع تحقق inline
│  │  ├─ Footer.jsx
│  │  ├─ ScrollSection.jsx    غلاف 3D scroll لكل قسم
│  │  ├─ SectionHead.jsx
│  │  ├─ ToTop.jsx
│  │  └─ Icons.jsx
│  └─ styles/global.css       نظام التصميم + الوضعان + RTL/LTR + التجاوب
├─ public/                    amr.jpeg · favicon.svg · 404.html · robots.txt · sitemap.xml
├─ scripts/
│  ├─ serve.ps1               تقديم dist على 8080
│  ├─ check.ps1               فحوصات ما قبل الدفع
│  └─ deploy.ps1              بناء Vite + نشر gh-pages
├─ .githooks/pre-push         تشغيل check.ps1 قبل كل دفع
└─ .vscode/                   تشغيل Chrome على localhost:8080
```

## تأثير 3D Scrolling

- كل قسم يلتف داخل `ScrollSection`: `rotateX` لطيف (4.5° → 0)، وارتفاع `translateY`، وتلاشٍ خفيف أثناء الدخول، باستخدام `useScroll` و`useTransform` من Framer Motion.
- الهيرو فيه **parallax** للصورة الشخصية وشبكة عمق SVG بمنظور `perspective` تتحرك ببطء.
- شريط تقدم القراءة أعلى الصفحة يعتمد `useScroll` + `useSpring`.
- التأثيرات **تتوقف تلقائيًا** على الشاشات الصغيرة (≤860px) وعند `prefers-reduced-motion`، حفاظًا على الأداء وقابلية القراءة.

## المحتوى والترجمة

كل نص مرئي موجود في `src/i18n.js` تحت `ar` و`en`، بما في ذلك:

- الهيرو والنبذة والمهارات
- الخط الزمني والخدمات والمشاريع
- بيانات التواصل والتذييل
- تسميات الواجهة وحالات النموذج

`AppContext` يحدّث `lang` و`dir` و`document.title` وmeta description وOG عند تبديل اللغة، ويحفظ التفضيل في `localStorage`.

## CI/CD بدون GitHub Actions

المشروع لا يستخدم GitHub Actions. الخط كامل ومحلي:

1. **فحص (CI):** `.githooks/pre-push` يشغّل `scripts/check.ps1` (ملفات Vite، الاستيرادات المحلية، alt، بنية i18n، أقواس CSS، ومنع أنماط التصميم المرفوضة).
2. **بناء (Build):** `scripts/deploy.ps1` يشغّل `npm run build` وينتج `dist/`.
3. **نشر (CD):** ينشئ worktree مؤقتًا على فرع `gh-pages`، ينسخ `dist/`، ويدفع إلى `origin`. GitHub Pages يقدّم الفرع مباشرة.

مرة واحدة لكل نسخة من المستودع:

```powershell
git config core.hooksPath .githooks
```

النشر:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1 -Message "وصف التحديث"
```

الناتج المنشور: `https://amr1188.github.io/mysite/`

## النموذج

الموقع ثابت (Static) بلا خادم. نموذج التواصل يتحقق من الحقول محليًا ثم يفتح رسالة بريد جاهزة عبر `mailto` إلى `malnjar128@gmail.com`. لا يُرسل أي شيء إلى خادم ولا يدّعي إرسالًا ناجحًا.

## الإتاحة والأداء

- HTML دلالي، `skip link`، تسميات نموذج حقيقية، وأخطاء مرتبطة بالحقول (`aria-describedby` / `aria-live`).
- تباين AA في الوضعين الفاتح والداكن.
- `:focus-visible` واضح لكل عناصر التفاعل.
- احترام `prefers-reduced-motion`.
- صور بأبعاد محددة، والصورة الشخصية غير مؤجلة التحميل.
- تعطيل تأثيرات 3D على الجوال لتقليل تكلفة التحويلات.

## English summary

A bilingual personal portfolio built with React 19, Vite 8 and Framer Motion. It uses a warm-paper editorial design system, a single terracotta accent, light/dark themes, and full RTL/LTR support. Section content unwinds in 3D as it enters the viewport, the portrait parallaxes, and a subtle perspective grid sits behind the hero; all motion is disabled on mobile and for reduced-motion users.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

Deploy without GitHub Actions:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1
```

The contact form opens the visitor's mail client; nothing is posted to a server.

---

© عمرو عبد الله — 2026
