const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'images');
const mediaIndex = {};

// 递归扫描所有子文件夹
function scanFolder(folderPath, relativeFolder) {
  const files = fs.readdirSync(folderPath);
  files.forEach(file => {
    const fullPath = path.join(folderPath, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      // 递归扫描子文件夹
      scanFolder(fullPath, path.join(relativeFolder, file));
    } else if (/\.(jpe?g|png|gif|webp|mp4)$/i.test(file)) {
      if (!mediaIndex[relativeFolder]) mediaIndex[relativeFolder] = [];
      mediaIndex[relativeFolder].push({
        name: file,
        type: /\.(mp4)$/i.test(file) ? 'video' : 'image'
      });
    }
  });
}

// 从 images 根目录开始递归扫描
scanFolder(baseDir, '');

fs.writeFileSync(
  path.join(__dirname, 'media-index.json'),
  JSON.stringify(mediaIndex, null, 2),
  'utf8'
);

console.log('✅ media-index.json 生成完成');
