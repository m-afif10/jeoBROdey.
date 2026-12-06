# jeoBROdey 4.1 — Signature Broadcast

Clean upgrade from 4.0. Replace the synchronized 14 runtime files; `questions.json` is unchanged (86 categories, 1,044 bilingual questions). The full release includes the question bank and this README. No test or debugging files are required.

## 4.1 changes
- Question abilities move to the central header, with counts, hover/focus information and dedicated tap-to-view detail controls. Small screens wrap abilities under the score/category row. Existing game rules are retained.
- Adaptive question stage uses the available viewport, maintains a measured 16–24 px gap below the upper trim, and centers media. Compact/tight modes reduce dimensions before using natural scrolling. The version footer is hidden only during questions to recover screen space.
- Green/yellow/red bottom-to-top column waves share the timer phase, with a gradual palette transition and gentle edge lighting. Reduced motion uses steady lighting. Expiration halos, fracture and scoring state are retained.
- Team score cards have complete borders and green active-turn borders/bottom strips. Signature Broadcast adds neutral frames and thin category accents. Other board styles remain selectable. An existing pre-4.1 `colored` preference migrates once to the new default; choose Colored columns again to restore it. Other style choices are unchanged.
- Category spacing and auto-fit dimensions adapt to available width and height, retaining centered wrapping and rarity rows.

## Prior release — 4.0 The Live Experience

## Installation
Extract the full release into the repository. For a direct 3.9 update, the upgrade ZIP contains all 14 runtime files, including the two new files `live.js` and `live.css`. Leave the existing `questions.json` unchanged. Commit and refresh. The service worker uses the 4.0 cache; the prior version-3 save and preferences keys are retained.

## What changed
- Premium broadcast-style home, first-open stage entrance, featured categories, live bank counts, music toggle and What's New.
- Category library with ten subject collections, independent question-style filters, bilingual search, sorting, favorites, recently played, unexplored, new arrivals, saved board combinations and a fixed selection tray. Random Mix uses a configurable target and prioritizes distinct subject collections while respecting filters. Manual selection is not capped by the random target.
- Unified styling for teams, players, powers, board, question studio, settings, editor and guide. The original point values, responsive wrapping, media mechanics, timer effects and team identity are retained.
- Skippable team introductions, short question transitions, animated score changes, ability-specific indicators and synthesized cues, and a results podium with actual team and board counts.
- Arabic and English; theme-derived colors; reduced-motion support.

## Verification
The question bank is byte-identical to 3.9 (1,044 questions across 86 categories). All JavaScript syntax checks passed. Local Chromium tests used injected local storage and question-bank fetch rather than a live server. The targeted 45-check pass covered home, library, favorites, presets, filters, game flow, score, results, editor and guide opening, Arabic mobile layout, and application of all eight preset themes. The test scripts are not in either package. Existing game rules and data formats remain, but exhaustive legacy-save, custom-theme, live GitHub, offline service worker, physical-device, Safari, and audible audio quality tests were not completed. The editor and guide retain the existing workflow; older screenshots in the guide remain labeled as examples. The score animation is a count-up with an award delta, and question transition is a short entrance rather than a physical tile morph.

## Prior question bank references
The following notes are retained from Version 3.9 for provenance; the questions themselves were not changed in 4.0.

## Selected factual references
- NASA JPL NEO missions: https://cneos.jpl.nasa.gov/missions/
- NASA OSIRIS-REx: https://science.nasa.gov/mission/osiris-rex/
- FIDE chess rules: https://handbook.fide.com/chapter/e012023
- Smithsonian wandering albatross: https://ocean.si.edu/ocean-life/seabirds/wandering-albatross
- USGS highest North American mountain context: https://www.usgs.gov/publications/anomalously-high-relief-denali-alaska-caused-tectonic-lithologic-and-climatic-drivers

## New categories
- Physics Lab / مختبر الفيزياء
- Chemical World / عالم الكيمياء
- Inside the Cell / داخل الخلية
- Weather Watch / أحوال الطقس
- Rocks & Minerals / الصخور والمعادن
- Under the Sea / تحت البحر
- Bird World / عالم الطيور
- Plant Lab / مختبر النباتات
- Computer Fundamentals / أساسيات الحاسب
- Digital Safety / السلامة الرقمية
- Engineering Ideas / أفكار هندسية
- Circuit Club / نادي الدوائر الكهربائية
- Kitchen Science / علوم المطبخ
- Chess Club / نادي الشطرنج
- Board Game Rules / قواعد ألعاب الطاولة
- Classic Books / كتب كلاسيكية
- Art Studio / استوديو الفن
- Musical Instruments / الآلات الموسيقية
- Music Theory / نظرية الموسيقى
- Architecture / العمارة
- Space Missions / المهمات الفضائية
- Rivers & Lakes / الأنهار والبحيرات
- Mountains & Deserts / الجبال والصحارى
- Island World / عالم الجزر
- Ancient Civilizations / الحضارات القديمة
- Transport & Travel / وسائل النقل
- Time & Calendar / الوقت والتقويم
- Capital Challenge / تحدي العواصم
- World Currencies / عملات العالم
- Insect World / عالم الحشرات
- French Corner / الركن الفرنسي
- Spanish Corner / الركن الإسباني
- Arabic Vocabulary / كنوز اللغة العربية
- English Wordcraft / مهارات الكلمات الإنجليزية
- Sports Rules / قواعد الرياضة
- International Organizations / المنظمات الدولية
- Logic Detective / المحقق المنطقي
- Mental Math Arena / ساحة الحساب الذهني
- Code Trace / تتبع الشفرة
- Number Sequences / المتتاليات العددية
- Shape Inventory / جرد الأشكال
- Rotation Lab / مختبر الدوران
- Symbol Math / حساب الرموز
- Grid Explorer / مستكشف الشبكة
- Odd Tile Out / الشكل المختلف
- Pitch Detective / محقق طبقات الصوت
- Rhythm Counter / عداد الإيقاع
- Morse Listening / استماع شيفرة مورس
- Melody Match / مطابقة اللحن
- Sound Signal Detective / محقق الإشارات الصوتية
