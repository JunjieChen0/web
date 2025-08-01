const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

// 配置参数
const config = {
  inputDir: './src',
  outputDir: './dist',
  babelConfig: './.babelrc',
  postcssConfig: './postcss.config.js',
  polyfillFile: './compatibility-polyfills.js',
  browserCheckFile: './browser-check.js'
};

// 清理构建目录
function cleanBuildDir() {
  console.log('清理构建目录...');
  if (fs.existsSync(config.outputDir)) {
    fs.rmSync(config.outputDir, { recursive: true });
  }
  fs.mkdirSync(config.outputDir);
}

// 处理JavaScript文件
function processJavaScript() {
  console.log('处理JavaScript文件...');
  const babelCommand = `npx babel ${config.inputDir} --out-dir ${config.outputDir} --config-file ${config.babelConfig}`;
  execSync(babelCommand, { stdio: 'inherit' });
}

// 处理CSS文件
function processCSS() {
  console.log('处理CSS文件...');
  const postcssCommand = `npx postcss ${config.inputDir}/**/*.css --dir ${config.outputDir}/css --config ${config.postcssConfig}`;
  execSync(postcssCommand, { stdio: 'inherit' });
}

// 复制HTML文件并注入Polyfill
function processHTML() {
  console.log('处理HTML文件...');
  const htmlFiles = fs.readdirSync(config.inputDir).filter(file => file.endsWith('.html'));
  
  htmlFiles.forEach(file => {
    const filePath = path.join(config.inputDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // 在<head>标签后注入Polyfill
    content = content.replace(
      /<head>/i,
      `<head>
        <script src="${path.basename(config.browserCheckFile)}"></script>
        <script src="${path.basename(config.polyfillFile)}"></script>`
    );
    
    fs.writeFileSync(path.join(config.outputDir, file), content);
  });
  
  // 复制Polyfill文件
  fs.copyFileSync(config.polyfillFile, path.join(config.outputDir, path.basename(config.polyfillFile)));
  fs.copyFileSync(config.browserCheckFile, path.join(config.outputDir, path.basename(config.browserCheckFile)));
}

// 主构建流程
function build() {
  try {
    console.log('开始构建...');
    cleanBuildDir();
    processJavaScript();
    processCSS();
    processHTML();
    console.log('构建完成!');
  } catch (error) {
    console.error('构建失败:', error);
    process.exit(1);
  }
}

// 执行构建
build();