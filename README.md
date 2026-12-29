# Orange Lab – موقع فرع لاسيتيه مول

الموقع المنشور: https://husseinali77121-cell.github.io/orange-lab/

مكتوب بـ Next.js في `src/`، وبيتبني ويتنشر لوحده على GitHub Pages مع كل دمج في `main` (`.github/workflows/pages.yml`).

## أماكن التعديل
| عايز تغيّر | الملف |
|---|---|
| الرقم والعنوان واللينكات | `src/lib/site.ts` |
| المواعيد | `src/lib/hours.ts` (والنص المكتوب في `src/`) |
| إجازة زيادة (عيد أو مناسبة) | `CLOSED_DATES` في `src/lib/hours.ts` |
| التحاليل والأسئلة والتحضير | `src/lib/content.ts` |
| صفحات التحاليل المنفصلة `/tests/cbc/` وغيرها | `src/lib/test-pages.ts` |
| تقييم جوجل وعدد التقييمات وتاريخ قراءتهم | `GOOGLE_PROFILE_RATING` في `src/lib/data.ts` |
| الصور والفيديو | `img/` |

أي صفحة جديدة تتضاف في `public/sitemap.xml`. ما تغيّرش لينك صفحة منشورة من غير ما تسيب القديم شغال.

## التجربة
```
npm ci
npm test
npm run build
```
