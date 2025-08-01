# 浏览器兼容性解决方案

## 支持的浏览器
- Chrome 最新2个版本
- Firefox 最新2个版本
- Edge 最新2个版本
- Safari 最新2个版本
- iOS Safari 最新2个版本
- Android Chrome 最新2个版本

## 已实现的兼容性处理

### JavaScript 兼容性
1. **Polyfills**:
   - ES6+ 语法 (通过Babel转译)
   - Promise/Fetch/Object.assign等API
   - classList等DOM API

2. **构建配置**:
   ```javascript
   // .babelrc
   {
     "presets": [
       [
         "@babel/preset-env",
         {
           "useBuiltIns": "usage",
           "corejs": 3,
           "targets": "> 1%, last 2 versions, not ie <= 11"
         }
       ]
     ]
   }
   ```

### CSS 兼容性
1. **自动前缀**:
   - 通过PostCSS自动添加浏览器前缀
   - 修复Flexbox相关bug

2. **配置**:
   ```javascript
   // postcss.config.js
   module.exports = {
     plugins: [
       require('autoprefixer'),
       require('postcss-flexbugs-fixes'),
       require('postcss-preset-env')
     ]
   }
   ```

## 构建流程

### 开发环境
```bash
npm install
npm run dev
```

### 生产构建
```bash
npm run build
```

## 测试方法
1. 使用BrowserStack测试多浏览器
2. 本地测试命令:
   ```bash
   npm run test:compatibility
   ```

## 已知问题
1. IE11及以下版本不支持
2. 旧版Edge(EdgeHTML)部分功能受限
3. 移动端旧版WebView可能存在兼容性问题

## 升级建议
如需支持更旧浏览器，请修改:
1. `.babelrc`中的targets
2. `postcss.config.js`中的browserslist
3. 添加更多polyfill