<div align="center">

# VALENCOURT GENÈVE — Calibre V-01

**3D Interactive Haute Horlogerie Showcase · تجربة عرض ثلاثية الأبعاد تفاعلية لساعة فاخرة**

[English](#english) · [العربية](#العربية)

</div>

---

<a id="english"></a>

## English

### Overview

An interactive 3D timepiece web experience for the fictional Swiss watchmaking house **VALENCOURT GENÈVE** (`Calibre V-01`), combining a single persistent WebGL canvas with a continuous 4-chapter vertical scroll narrative and dynamic theme transitions.

### Key Features & Interactions

- **Continuous 4-Chapter Scroll Choreography**: Smooth navigation across **01 Showcase** → **02 Calibre** → **03 Materials** → **04 Atelier** powered by **Lenis** and **GSAP ScrollTrigger**, transitioning smoothly between **Obsidian Dark** and **Alabaster Ivory** themes.
- **Persistent 3D Stage & Studio Lighting**: Uses a single fixed `<Canvas>` calibrated with a real **Poly Haven** studio `.hdr` environment (`HDRLoader` + `PMREMGenerator`), grazing rim lights, and `ACESFilmicToneMapping`.
- **Satin Black DLC Calibration**: Renders a Draco-compressed `.glb` timepiece calibrated in deep **Obsidian Black DLC** with brushed dark surfaces, raised normal-mapped calfskin strap detail, crisp rhodium hands, and subtle **18K 5N rose-gold** accents on the crown, pushers, buckle tongue, and chronograph hands.
- **6-Layer Axial Exploded View (`#calibre`)**: Scroll-scrubbed and interactive separation across six horological layers (`Strap & Clasp`, `Caseback`, `Case & Crown`, `Date Disc`, `Dial & Hands`, `Sapphire Crystal`).
- **360° Atelier Configurator (`#atelier`)**: Damped `OrbitControls`, **180° Caseback** flip toggle, **Explode Layers** toggle, 3 metallic edition finishes (`Obsidian Black DLC`, `18K Rose Gold`, `Sapphire Midnight`), and a keyboard-accessible **Private Allocation Drawer**.
- **Preloader & Accessibility**: Hairline `VALENCOURT GENÈVE` loading veil synchronized to `.glb`, `.hdr`, and GPU shader compilation (`gl.compile`), full `prefers-reduced-motion` support, and responsive portrait framing.

### Tech Stack

| Layer | Technologies |
| --- | --- |
| UI & State | React 19, TypeScript 6, Tailwind CSS v4 |
| 3D & Shaders | Three.js 0.187, `@react-three/fiber`, `@react-three/drei`, local Draco WASM decoders |
| Scroll & Motion | Lenis, GSAP ScrollTrigger |
| Tooling | Vite 8, ESLint 10, Fontsource (`Cormorant Garamond`, `Instrument Sans`, `JetBrains Mono`) |

### Local Setup

Requires **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (by default `http://localhost:5173/`).

Other useful commands:

```bash
npm run typecheck   # Strict TypeScript check
npm run lint        # ESLint check
npm run build       # Production build into dist/
npm run preview     # Preview production bundle
```

### Project Structure

```text
├── public/
│   ├── draco/                  # Bundled Three.js Draco WASM decoders
│   ├── hdr/                    # Poly Haven studio HDRI environment
│   └── models/                 # Draco-compressed luxury watch GLB
├── src/
│   ├── components/             # Header, Footer, Preloader, Hotspots, Allocation Drawer, Grid
│   ├── core/                   # Catalog definitions, state provider, scroll choreography
│   ├── pages/                  # 4 scroll chapters: Showcase, Calibre, Materials, Atelier
│   ├── scene/
│   │   ├── environment/        # HDRI studio lighting rig
│   │   └── watch/              # Normalized GLB loader, edition materials & animation
│   └── styles/                 # Theme tokens, typography, hairline grid, global base CSS
├── index.html
├── package.json
└── vite.config.ts
```

### Assets & Attribution

- **Brand Concept**: *VALENCOURT GENÈVE* and *Calibre V-01* copy represent a fictional original UI design showcase, unaffiliated with any real horology manufacture.
- **3D Watch Model**: Sample luxury watch GLB sourced from `samples.threepipe.org` (`classic-watch.glb`), decoded locally via Three.js Draco libraries.
- **Studio Lighting**: `poly_haven_studio_1k.hdr` CC0 HDRI from Poly Haven.

---

<a id="العربية"></a>

## العربية

### نظرة عامة

تجربة ويب تفاعلية ثلاثية الأبعاد لعرض ساعة ميكانيكية فاخرة لدار الساعات الافتراضية **VALENCOURT GENÈVE** (`Calibre V-01`)، تعتمد على مشهد WebGL واحد مستمر يتجاوب بانسيابية مع التمرير العمودي عبر أربعة فصول مترابطة مع تحول ديناميكي بين المظهر الداكن والفاتح.

### أبرز المزايا والتفاعلات

- **تجربة تمرير متصلة من أربعة فصول**: تنقل سلس بين **01 Showcase** ← **02 Calibre** ← **03 Materials** ← **04 Atelier** باستخدام **Lenis** و **GSAP ScrollTrigger**، مع انتقال لوني ناعم من **Obsidian Dark** إلى **Alabaster Ivory** ثم العودة للوضع الداكن.
- **منصة عرض ثلاثية الأبعاد وإضاءة استوديو حقيقية**: لوحة `<Canvas>` ثابتة تعتمد على ملف `.hdr` حقيقي من **Poly Haven** (`HDRLoader` + `PMREMGenerator`) مع إضاءة حواف دقيقة وتصحيح ألوان `ACESFilmicToneMapping`.
- **لمسة Satin Black DLC الفاخرة**: نموذج `.glb` مضغوط بـ Draco ومُعايَر باللون الأسود الداكن المصقول مع إبراز نقشة السوار الجلدي، وعقارب روديوم لامعة، ولمسات من الذهب الوردي 18K على التاج وأزرار الكرونوغراف وعقارب التوقيت الدقيق.
- **تفكيك تفاعلي لست طبقات (`#calibre`)**: فصل محوري متزامن مع التمرير لست مكونات حقيقية في الساعة (`Strap & Clasp`، `Caseback`، `Case & Crown`، `Date Disc`، `Dial & Hands`، `Sapphire Crystal`).
- **مُخصّص 360° تفاعلي (`#atelier`)**: تحكم حر بالماوس واللمس (`OrbitControls`)، وزر قلب الساعة **180° Caseback**، وزر **Explode Layers** لتفكيك الطبقات أثناء المعاينة، و3 إصدارات للخامات (`Obsidian Black DLC`، `18K Rose Gold`، `Sapphire Midnight`)، مع نافذة جانبية لطلب حجز خاص (`Allocation Drawer`).
- **شاشة تحميل متزامنة وإتاحة الوصول**: شاشة تحميل مبدئية تنتظر فك ضغط النموذج والـ HDRI وتجهيز المظللات (`gl.compile`) قبل الظهور، مع دعم كامل لإعداد `prefers-reduced-motion`.

### التقنيات المستخدمة

| القسم | التقنيات |
| --- | --- |
| الواجهة وإدارة الحالة | React 19 و TypeScript 6 و Tailwind CSS v4 |
| العرض ثلاثي الأبعاد | Three.js 0.187 و `@react-three/fiber` و `@react-three/drei` وفك ضغط Draco محلياً |
| التمرير والحركة | Lenis و GSAP ScrollTrigger |
| أدوات التطوير | Vite 8 و ESLint 10 و Fontsource |

### التشغيل المحلي

يتطلب وجود **Node.js 20+** و **npm**.

```bash
npm install
npm run dev
```

بعد ذلك افتح الرابط المحلي الظاهر في الطرفية (افتراضياً `http://localhost:5173/`).

أوامر إضافية للتحقق والبناء:

```bash
npm run typecheck   # فحص أنواع TypeScript
npm run lint        # فحص قواعد ESLint
npm run build       # بناء نسخة الإنتاج داخل dist/
npm run preview     # معاينة نسخة الإنتاج
```

### هيكل المشروع

```text
├── public/
│   ├── draco/                  # ملفات فك ضغط Draco WASM محلياً
│   ├── hdr/                    # خريطة إضاءة استوديو Poly Haven HDRI
│   └── models/                 # نموذج الساعة الفعلي بصيغة GLB
├── src/
│   ├── components/             # الشريط العلوي والسفلي وشاشة التحميل ونافذة الحجز والشبكة
│   ├── core/                   # بيانات الإصدارات وإدارة الحالة والتنقل بالتمرير
│   ├── pages/                  # فصول العرض الأربعة (Showcase / Calibre / Materials / Atelier)
│   ├── scene/
│   │   ├── environment/        # إعداد إضاءة HDRI والحواف
│   │   └── watch/              # تحميل الساعة وتنسيق الخامات والأنيميشن
│   └── styles/                 # متغيرات الألوان والخطوط والتنسيق العام
├── index.html
├── package.json
└── vite.config.ts
```

### الأصول والإسناد

- **العلامة التجارية**: اسما *VALENCOURT GENÈVE* و *Calibre V-01* هما لعرض تصميمي افتراضي مستقل ولا يرتبطان بأي شركة ساعات حقيقية.
- **النموذج ثلاثي الأبعاد**: نموذج ساعة من `samples.threepipe.org` (`classic-watch.glb`) مع فك ضغط Draco محلياً.
- **إضاءة الاستوديو**: ملف `poly_haven_studio_1k.hdr` برخصة CC0 من Poly Haven.
