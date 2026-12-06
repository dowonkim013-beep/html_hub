// Cloudflare Pages가 배포할 때마다 자동 실행됩니다.
// apps/ 폴더의 .html 파일을 훑어서 apps.json(목록)을 만듭니다.
// 각 파일의 <title>을 이름으로, <meta name="description">을 설명으로 씁니다.
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "apps");
const pick = (html, re) => {
  const m = html.match(re);
  return m ? m[1].replace(/\s+/g, " ").trim() : "";
};

const apps = fs
  .readdirSync(dir)
  .filter((f) => f.toLowerCase().endsWith(".html"))
  .map((file) => {
    const html = fs.readFileSync(path.join(dir, file), "utf8");
    return {
      file,
      title: pick(html, /<title[^>]*>([\s\S]*?)<\/title>/i) || file.replace(/\.html$/i, ""),
      description: pick(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i),
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title, "ko"));

fs.writeFileSync(
  path.join(__dirname, "apps.json"),
  JSON.stringify({ builtAt: new Date().toISOString(), apps }, null, 2)
);
console.log(`apps.json: ${apps.length}개 프로그램`);
