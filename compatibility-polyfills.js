/**
 * 浏览器兼容性Polyfills
 * 需在项目入口文件最先引入
 */

// ES6+ Polyfills
if (!window.Promise) {
  window.Promise = require('es6-promise').Promise;
}

// Object.assign Polyfill
if (typeof Object.assign != 'function') {
  Object.assign = function(target) {
    if (target == null) {
      throw new TypeError('Cannot convert undefined or null to object');
    }

    var to = Object(target);
    for (var index = 1; index < arguments.length; index++) {
      var nextSource = arguments[index];
      if (nextSource != null) {
        for (var nextKey in nextSource) {
          if (Object.prototype.hasOwnProperty.call(nextSource, nextKey)) {
            to[nextKey] = nextSource[nextKey];
          }
        }
      }
    }
    return to;
  };
}

// Fetch API Polyfill
if (!window.fetch) {
  window.fetch = function(url, options) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(options?.method || 'GET', url);
      
      // 设置请求头
      if (options?.headers) {
        Object.keys(options.headers).forEach(key => {
          xhr.setRequestHeader(key, options.headers[key]);
        });
      }
      
      xhr.onload = () => {
        resolve(new Response(xhr.responseText, {
          status: xhr.status,
          statusText: xhr.statusText
        }));
      };
      
      xhr.onerror = () => reject(new Error('Network request failed'));
      xhr.ontimeout = () => reject(new Error('Request timeout'));
      
      xhr.send(options?.body);
    });
  };
}

// classList Polyfill for IE9
if (!("classList" in document.documentElement) && Object.defineProperty) {
  Object.defineProperty(HTMLElement.prototype, 'classList', {
    get: function() {
      var self = this;
      
      function update(fn) {
        return function(value) {
          var classes = self.className.split(/\s+/g),
              index = classes.indexOf(value);
              
          fn(classes, index, value);
          self.className = classes.join(" ");
        };
      }
      
      return {
        add: update(function(classes, index, value) {
          if (index === -1) classes.push(value);
        }),
        
        remove: update(function(classes, index) {
          if (index !== -1) classes.splice(index, 1);
        }),
        
        toggle: update(function(classes, index, value) {
          if (index === -1) classes.push(value);
          else classes.splice(index, 1);
        }),
        
        contains: function(value) {
          return self.className.split(/\s+/g).indexOf(value) !== -1;
        },
        
        item: function(i) {
          return self.className.split(/\s+/g)[i] || null;
        }
      };
    }
  });
}

// 模板字符串Polyfill (简单实现)
if (!String.prototype.replaceAll) {
  String.prototype.replaceAll = function(str, newStr) {
    return this.split(str).join(newStr);
  };
}

// 现代事件监听兼容
if (!window.addEventListener) {
  window.addEventListener = function(type, listener) {
    window.attachEvent('on' + type, listener);
  };
}

// 控制台兼容
if (!window.console) window.console = {};
if (!console.log) console.log = function() {};
if (!console.warn) console.warn = function() {};
if (!console.error) console.error = function() {};