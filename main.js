// این فایل جایگزین باندل React نهایی شماست.
// وقتی پروژهٔ React را build کردید، فایل خروجی (مثلاً assets/*.js) را به جای main.js استفاده کنید.
document.getElementById('root').innerHTML = [
  '<div style="padding:16px; line-height:1.8">',
  '<h2>آرشیو هوشمند دانش‌آموزان</h2>',
  '<p>این بسته‌ی آمادهٔ انتشار (PWA) است. برای نسخه‌ی کامل، فایل‌های build پروژهٔ React خودتان را اینجا کپی کنید.</p>',
  '<ol>',
  '<li>در پوشهٔ build خودتان: index.html را باز کنید و نام فایل‌های JS/CSS خروجی را ببینید.</li>',
  '<li>آن‌ها را در همین پوشه کپی کنید و تگ <code>&lt;script src="main.js"&gt;</code> را با آدرس صحیح جایگزین کنید.</li>',
  '<li>سپس کل پوشه را روی Netlify بارگذاری کنید.</li>',
  '</ol>',
  '</div>'
].join('');
