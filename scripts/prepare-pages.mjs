import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = "dist/client";
const indexPath = join(outputDir, "index.html");

if (!existsSync(indexPath)) {
  throw new Error(`لم يتم العثور على ${indexPath}. تحققي من نجاح البناء الثابت قبل النشر.`);
}

const repositoryName = process.env.VITE_REPO_NAME || "html-world-new";
const html = readFileSync(indexPath, "utf8");
if (!html.includes(`/${repositoryName}/`)) {
  throw new Error(`مسارات البناء لا تتضمن base المتوقع /${repositoryName}/.`);
}

// GitHub Pages يعرض هذا الملف عند الرابط غير المعروف، فيتولى Router عرض صفحة 404 العربية.
copyFileSync(indexPath, join(outputDir, "404.html"));
writeFileSync(join(outputDir, ".nojekyll"), "");
console.log(`GitHub Pages ready: ${outputDir} (base /${repositoryName}/)`);
