const assert = require('assert');
const fs = require('fs');
const path = require('path');

// 测试配置
const testConfig = {
  distDir: './dist',
  requiredFiles: [
    'compatibility-polyfills.js',
    'browser-check.js',
    'index.html'
  ],
  polyfillChecks: [
    'Promise' in window,
    'fetch' in window,
    'classList' in document.createElement('div'),
    'assign' in Object
  ]
};

// 测试文件是否存在
function testFileExistence() {
  console.log('测试必需文件是否存在...');
  testConfig.requiredFiles.forEach(file => {
    const filePath = path.join(testConfig.distDir, file);
    assert.ok(fs.existsSync(filePath), `文件不存在: ${filePath}`);
  });
  console.log('✓ 所有必需文件存在');
}

// 测试Polyfill是否有效
function testPolyfills() {
  console.log('测试Polyfill功能...');
  testConfig.polyfillChecks.forEach((check, index) => {
    assert.ok(check, `Polyfill功能测试失败 #${index + 1}`);
  });
  console.log('✓ 所有Polyfill功能正常');
}

// 测试HTML注入
function testHTMLInjection() {
  console.log('测试HTML注入...');
  const htmlContent = fs.readFileSync(path.join(testConfig.distDir, 'index.html'), 'utf8');
  assert.ok(
    htmlContent.includes('compatibility-polyfills.js'),
    'Polyfill脚本未注入HTML'
  );
  assert.ok(
    htmlContent.includes('browser-check.js'),
    '浏览器检测脚本未注入HTML'
  );
  console.log('✓ HTML注入正常');
}

// 主测试流程
function runTests() {
  try {
    console.log('开始兼容性测试...');
    testFileExistence();
    testPolyfills();
    testHTMLInjection();
    console.log('🎉 所有兼容性测试通过!');
  } catch (error) {
    console.error('兼容性测试失败:', error.message);
    process.exit(1);
  }
}

// 执行测试
runTests();