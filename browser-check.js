/**
 * 浏览器兼容性检测
 * 需在所有页面最先加载
 */

// 检测浏览器是否满足最低要求
function checkBrowserCompatibility() {
  const unsupportedBrowsers = [
    { name: 'IE', version: 11 },
    { name: 'Edge', version: 16 },
    { name: 'Firefox', version: 60 },
    { name: 'Chrome', version: 61 },
    { name: 'Safari', version: 10 }
  ];

  const userAgent = navigator.userAgent;
  let browserName = '';
  let browserVersion = 0;

  // 检测浏览器类型和版本
  if (userAgent.indexOf('MSIE') !== -1 || userAgent.indexOf('Trident') !== -1) {
    browserName = 'IE';
    browserVersion = parseInt(userAgent.match(/(MSIE |rv:)(\d+)/)[2], 10);
  } else if (userAgent.indexOf('Edge') !== -1) {
    browserName = 'Edge';
    browserVersion = parseInt(userAgent.match(/Edge\/(\d+)/)[1], 10);
  } else if (userAgent.indexOf('Firefox') !== -1) {
    browserName = 'Firefox';
    browserVersion = parseInt(userAgent.match(/Firefox\/(\d+)/)[1], 10);
  } else if (userAgent.indexOf('Chrome') !== -1) {
    browserName = 'Chrome';
    browserVersion = parseInt(userAgent.match(/Chrome\/(\d+)/)[1], 10);
  } else if (userAgent.indexOf('Safari') !== -1) {
    browserName = 'Safari';
    browserVersion = parseInt(userAgent.match(/Version\/(\d+)/)[1], 10);
  }

  // 检查是否在不支持的浏览器列表中
  const isUnsupported = unsupportedBrowsers.some(browser => {
    return browserName === browser.name && browserVersion <= browser.version;
  });

  if (isUnsupported) {
    // 显示浏览器升级提示
    document.write(`
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        background: #ff5252;
        color: white;
        padding: 15px;
        text-align: center;
        z-index: 9999;
      ">
        您的浏览器(${browserName} ${browserVersion})已过时，请升级到现代浏览器以获得最佳体验。
        <a href="https://browsehappy.com/" style="color: white; text-decoration: underline;">
          点击这里下载新版浏览器
        </a>
      </div>
    `);
  }

  return !isUnsupported;
}

// 初始化检测
if (checkBrowserCompatibility()) {
  // 加载Polyfill
  const polyfillScript = document.createElement('script');
  polyfillScript.src = 'compatibility-polyfills.js';
  document.head.appendChild(polyfillScript);
}