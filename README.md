# عمرو عبد الله · بورتفوليو

موقع شخصي ثنائي اللغة (عربي/إنجليزي) لمطوّر ويب ومصمّم واجهات. مبني بـ HTML وCSS وJavaScript فقط، بلا أطر عمل ولا مكتبات أنيميشن.

**الرابط المباشر:** https://amr1188.github.io/mysite/

---

## التشغيل المحلي

لا يحتاج المشروع إلى Node أو Python. يوجد سكربت PowerShell يقدّم الملفات عبر HTTP:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\serve.ps1
```

ثم افتح <http://localhost:8080>.

خيارات إضافية:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\serve.ps1 -Port 3000 -Open
```

> يمكن أيضًا فتح `index.html` مباشرة، لكن خادم HTTP أقرب لبيئة النشر الفعلية.

## بنية المشروع

```text
.
├─ index.html            الصفحة الوحيدة (أقسام: الرئيسية، نبذة، الخدمات، الأعمال، تواصل)
├─ 404.html              صفحة الخطأ التي يخدمها GitHub Pages تلقائيًا
├─ style.css             نظام تصميم واحد: متغيرات، وضع فاتح/داكن، RTL/LTR، تجاوب
├─ script.js             اللغة، الثيم، القائمة، تتبع القسم النشط، النموذج
├─ amr.jpeg              الصورة الشخصية (الصورة الوحيدة في الموقع)
├─ favicon.svg           أيقونة الموقع
├─ robots.txt            قواعد الزحف
├─ sitemap.xml           خريطة الموقع
├─ scripts/
│  ├─ serve.ps1          خادم محلي
│  ├─ check.ps1          فحوصات ثابتة (روابط، مراسي، alt، أقواس CSS، قواعد anti-slop)
│  └─ deploy.ps1         بناء dist ثم نشرها إلى gh-pages
├─ .githooks/pre-push    تشغيل الفحوصات قبل كل دفع
└─ .vscode/              إعداد تشغيل Chrome على localhost:8080
```

## الفحوصات

```powershell
powershell -ExecutionPolicy Bypass -File scripts\check.ps1
```

يفشل السكربت عند:

- غياب ملف أساسي.
- رابط محلي مكسور أو مرساة `#id` غير موجودة.
- تكرار `id` أو صورة بلا `alt`.
- اختلال أقواس CSS.
- وجود أنماط رفضها المشروع: `backdrop-filter` أو أي `linear-gradient`/`radial-gradient` تزييني.

التحذيرات (مثل وجود أصول خارجية) لا توقف الدفع.

## CI/CD بدون GitHub Actions

المشروع لا يستخدم GitHub Actions عن قصد. خط النشر كامل ومحلي:

1. **التحقق (CI):** يتم تشغيل `scripts/check.ps1` تلقائيًا في hook `pre-push`، وأيضًا يدويًا عند الطلب.
2. **البناء (Build):** `scripts/deploy.ps1` ينسخ قائمة ملفات مسموحة إلى `dist/` ويكتب `build-info.txt` يحوي تاريخ البناء وهاش الـ commit.
3. **النشر (CD):** السكربت ينشئ commit على فرع `gh-pages` ويدفعه إلى `origin`، وGitHub Pages يقدّم الفرع مباشرة.

تفعيل الـ hook مرة واحدة لكل نسخة من المستودع:

```powershell
git config core.hooksPath .githooks
```

النشر:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1 -Message "وصف التحديث"
```

### تفعيل GitHub Pages (مرة واحدة)

GitHub → المستودع → **Settings** → **Pages** → **Deploy from a branch** → اختر `gh-pages` والمجلد `/ (root)` → Save.

لا يحتاج النشر إلى أي secrets أو workflow minutes. إذا تغيّر اسم المستخدم أو المستودع، عدّل `remote` والروابط في `index.html` و`sitemap.xml` و`robots.txt`.

## قرارات التصميم

الاتجاه: **دفتر عمل تحريري**. ورق دافئ، حبر داكن، لون طيني واحد للتمييز، خطوط hairline فاصلة، أقسام مرقّمة، والصورة الشخصية هي الصورة الوحيدة.

- **الخطوط:** Alexandria للعناوين، IBM Plex Sans Arabic للنص، IBM Plex Mono للتسميات والأرقام. الحروف العربية لا تتلقى tracking سالبًا لأنه يقطع الاتصال بينها.
- **اللون:** خلفية ورقية `#f6f1e7`، حبر `#1b1815`، لون واحد `#b2451f` للروابط والعلامات. لا gradients ولا ظلال ملوّنة.
- **الإيقاع:** مقياس طباعي بأربع قفزات واضحة، وتباعد يعتمد على حجم القسم لا على قيمة موحّدة.
- **الأقسام:** صفوف تحريرية بدل بطاقات متطابقة. الخدمات والأعمال قوائم مرقّمة، لا شبكات ثلاثية.
- **الصدق:** أُزيلت الإحصاءات المختلقة وآراء العملاء والخطط السعرية والمدونة الفارغة. الأعمال المعروضة أكاديمية وشخصية، ويُذكر ذلك.
- **النموذج:** يفتح تطبيق البريد عبر `mailto` بدل محاكاة إرسال ناجح إلى خادم غير موجود. لا ادعاء إرسال.
- **الحركة:** ظهور خفيف للأقسام عند التمرير فقط، وخيار `prefers-reduced-motion` يلغي كل الحركة.
- **الإتاحة:** skip link، تباين AA، `focus-visible`، تنقّل كامل بلوحة المفاتيح، `aria-current` للقسم النشط، وأخطاء نموذج مرتبطة بالحقول.

## English summary

A hand-built, bilingual portfolio for Amr Abdullah. No frameworks, no animation libraries, no fake metrics or testimonials. Warm-paper editorial design with a single terracotta accent, light/dark themes, and full RTL/LTR support.

- Local: `powershell -ExecutionPolicy Bypass -File scripts\serve.ps1`
- Checks: `powershell -ExecutionPolicy Bypass -File scripts\check.ps1`
- Deploy: `powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1` (pushes `gh-pages`; no GitHub Actions)
- Contact form: opens the visitor's mail client with a prefilled message; nothing is posted to a server.

---

© عمرو عبد الله — 2026
