# عمرو عبد الله · Cloud & DevOps Portfolio

موقع شخصي ثنائي اللغة (عربي/إنجليزي) لمهندس سحابة و DevOps. واجهة داكنة أولًا، لون إشارة واحد، طباعة ضخمة، ومشهد **WebGL** حقيقي يتفاعل مع التمرير، مع الحفاظ على كل المحتوى والروابط والشهادات والمشاريع.

**الرابط المباشر:** https://amr1188.github.io/mysite/

---

## الاتجاه البصري: Signal Infrastructure

- خلفية داكنة عميقة (`#070b0e`) + لون إشارة Lime واحد (`#c8ff4d`) + طباعة عربية كبيرة.
- مشهد Three.js/React Three Fiber: تضاريس سلكية متحركة، جسيمات، وكاميرا مرتبطة بالتمرير.
- بطاقات بميل ثلاثي الأبعاد عند حركة المؤشر، وأقسام تنفتح من العمق أثناء التمرير.
- شريط تقنيات متحرك، قضيب تنقل جانبي، وشريط تقدم للقراءة.
- وضع فاتح "مخطط معماري" كامل (وليس عكسًا آليًا للداكن).
- كل الحركة تتوقف عند `prefers-reduced-motion`؛ أما على الجوال فتتوقف التحولات الثقيلة (WebGL، 3D، tilt، orbit) بينما يبقى الـ reveal الخفيف.

## التقنيات

- **React 19** + **Vite 8**
- **Framer Motion** لتأثيرات الدخول والتمرير والـ tilt
- **Three.js** + **@react-three/fiber** للمشهد ثلاثي الأبعاد (محمّل بشكل lazy)
- **CSS** مخصص بالكامل، بلا Tailwind أو مكتبات UI
- خطوط Google: Alexandria · IBM Plex Sans Arabic · IBM Plex Mono
- i18n منظم في `src/i18n.js`
- نشر بدون GitHub Actions: PowerShell + فرع `gh-pages`

## التشغيل المحلي

يتطلب **Node.js 20+** وnpm.

```bash
npm install
npm run dev
```

Vite على `http://localhost:5173`.

بناء ومعاينة الإنتاج:

```bash
npm run build
npm run preview
```

أو قدّم `dist/` على المنفذ 8080:

```powershell
npm run build
powershell -ExecutionPolicy Bypass -File scripts\serve.ps1
# http://localhost:8080
```

> على جهاز التطوير الحالي لا يوجد Node على PATH؛ استُخدمت نسخة محمولة في
> `%LOCALAPPDATA%\nodejs-portable\node-v26.14.0-win-x64`. سكربت `deploy.ps1`
> يكتشفها تلقائيًا. يمكن تثبيت Node النظامي واستخدام `npm` مباشرة.

## بنية المشروع

```text
.
├─ index.html                 نقطة دخول Vite
├─ vite.config.js             إعداد Vite (base: './' ليعمل على GitHub Pages)
├─ package.json / lock
├─ src/
│  ├─ main.jsx                تركيب React + استيراد نظام التصميم
│  ├─ App.jsx                 ترتيب الأقسام
│  ├─ i18n.js                 كل النصوص العربية/الإنجليزية + المحتوى
│  ├─ data/site.js            البريد، الهاتف، روابط السوشيال والمستودعات
│  ├─ context/AppContext.jsx  اللغة + الثيم + meta tags
│  ├─ hooks/
│  │  ├─ useMediaQuery.js
│  │  └─ useScrollSpy.js
│  ├─ components/
│  │  ├─ Scene3D.jsx          تضاريس وجسيمات WebGL + كاميرا مرتبطة بالتمرير
│  │  ├─ Navbar.jsx           الشريط العلوي، القائمة، شريط التقدم
│  │  ├─ SectionRail.jsx      قضيب الأقسام الجانبي
│  │  ├─ Hero.jsx             الهيرو + parallax + المشهد
│  │  ├─ Marquee.jsx          شريط التقنيات المتحرك
│  │  ├─ About.jsx            النبذة + بطاقات الشهادات
│  │  ├─ Skills.jsx           شبكة مهارات غير متماثلة ببطاقات 3D
│  │  ├─ Timeline.jsx         خط زمني بخط تقدم متحرك
│  │  ├─ Services.jsx         صفوف الخدمات
│  │  ├─ Projects.jsx         Epi-Signal كبطاقة رئيسية + موقعك
│  │  ├─ QuoteBand.jsx
│  │  ├─ Contact.jsx          نموذج mailto مع تحقق inline
│  │  ├─ Footer.jsx
│  │  ├─ SectionFrame.jsx     غلاف 3D scroll لكل قسم
│  │  ├─ SectionHeader.jsx
│  │  ├─ TiltCard.jsx         ميل 3D بالماوس
│  │  ├─ Reveal.jsx           ظهور عند الدخول
│  │  ├─ SocialLinks.jsx      أيقونات السوشيال
│  │  ├─ ToTop.jsx
│  │  └─ Icons.jsx
│  └─ styles/redesign.css     نظام التصميم الكامل + الوضعان + RTL/LTR + التجاوب
├─ public/                    amr.jpeg · favicon.svg · 404.html · robots.txt · sitemap.xml
├─ scripts/
│  ├─ serve.ps1               تقديم dist على 8080
│  ├─ check.ps1               فحوصات ما قبل الدفع
│  └─ deploy.ps1              بناء Vite + نشر gh-pages
├─ .githooks/pre-push         تشغيل check.ps1 قبل كل دفع
└─ .vscode/                   تشغيل Chrome على localhost:8080
```

## نظام 3D والحركة

- **المشهد (WebGL):** تضاريس `planeGeometry` سلكية تتغير رؤوسها كل إطار، جسيمات في الفضاء، وكاميرا تتحرك في العمق مع `window.scrollY`. محمّل بـ `React.lazy` ولا يُحمّل على الجوال أو مع reduced motion.
- **الأقسام:** `SectionFrame` يطبّق `rotateX` (8° → 0)، `translateY` (80 → 0)، و`scale` خفيفًا، مع `useSpring`، على محتوى القسم لا على خلفيته.
- **البطاقات:** `TiltCard` يتبع المؤشر ويطبّق `rotateX/rotateY` مع `perspective`، ويتوقف على الجوال/reduced motion.
- **الظهور:** `Reveal` يحرّك العناصر عند دخولها (`whileInView`).
- **التفاصيل:** قضيب تقدم القراءة، قضيب أقسام جانبي، شريط تقنيات marquee، خط زمني يمتلئ مع التمرير، ورادار Epi-Signal متحرك.

## المحتوى والترجمة

كل نص مرئي في `src/i18n.js` تحت `ar` و`en`:

- الهيرو والنبذة والمهارات
- الخط الزمني والخدمات والمشاريع
- الشهادات (بطاقات مخصصة)
- بيانات التواصل والتذييل
- حالات النموذج وتسميات الواجهة

`AppContext` يحدّث `lang` و`dir` و`document.title` وmeta description وOG عند تبديل اللغة، ويحفظ التفضيل في `localStorage`.

## CI/CD بدون GitHub Actions

1. **فحص:** `.githooks/pre-push` يشغّل `scripts/check.ps1` (ملفات Vite، الاستيرادات، alt، بنية i18n، أقواس CSS، ومنع أنماط التصميم المرفوضة).
2. **بناء:** `scripts/deploy.ps1` يشغّل `npm run build`.
3. **نشر:** ينشئ worktree مؤقتًا على `gh-pages`، ينسخ `dist/`، ويدفع إلى origin.

```powershell
git config core.hooksPath .githooks
powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1 -Message "وصف التحديث"
```

## النموذج

الموقع ثابت بلا خادم. نموذج التواصل يتحقق محليًا ثم يفتح رسالة بريد جاهزة عبر `mailto` إلى `malnjar128@gmail.com`؛ لا يُرسل شيئًا إلى خادم.

## الإتاحة والأداء

- HTML دلالي، `skip link`، تسميات حقيقية، وأخطاء مرتبطة بالحقول (`aria-describedby` / `aria-live`).
- تباين AA في الوضعين الفاتح والداكن.
- `:focus-visible` واضح لكل عناصر التفاعل.
- احترام `prefers-reduced-motion` في المشهد والتحويلات والـ marquee والرادار.
- المشهد WebGL على سطح المكتب فقط؛ الجوال يحصل على شبكة عمق CSS خفيفة.
- الصورة الشخصية بأبعاد محددة وغير مؤجلة التحميل؛ مشهد Three.js في chunk منفصل lazy.

## English summary

A bilingual Cloud & DevOps portfolio built with React 19, Vite 8, Framer Motion, and React Three Fiber. The visual direction is "Signal Infrastructure": a deep dark canvas, a single lime signal colour, oversized Arabic/Latin type, and a real WebGL wireframe terrain whose camera follows scroll. Content sections unwind from depth, cards tilt in 3D, and a side rail plus marquee carry the infrastructure theme. Light mode is a designed blueprint variant. Heavy 3D/WebGL motion is disabled on mobile and all motion is disabled for reduced-motion users. A WebGL chunk is lazy-loaded on desktop only.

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
