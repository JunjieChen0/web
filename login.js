// 学生登录功能
document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('login-btn');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const resultsDiv = document.getElementById('results');

    // 模拟用户数据库
    const studentDatabase = {
        '20230001': { password: 'pass123', name: '张三' },
        '20230002': { password: 'pass456', name: '李四' },
        '20230003': { password: 'pass789', name: '王五' }
    };

    // 显示测试结果
    function showResult(message, isSuccess = true) {
        const resultItem = document.createElement('p');
        resultItem.textContent = message;
        resultItem.style.color = isSuccess ? 'green' : 'red';
        resultsDiv.appendChild(resultItem);
    }

    // 登录函数
    function handleLogin() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // 清除之前的结果
        resultsDiv.innerHTML = '';

        // 输入验证
        if (!username || !password) {
            showResult('错误：学号和密码不能为空', false);
            return;
        }

        if (!/^\d{8}$/.test(username)) {
            showResult('错误：学号必须是8位数字', false);
            return;
        }

        // 模拟登录请求
        setTimeout(() => {
            if (studentDatabase[username] && studentDatabase[username].password === password) {
                showResult(`登录成功！欢迎 ${studentDatabase[username].name}`);
                try {
                    // 保存登录状态
                    localStorage.setItem('loggedIn', 'true');
                    localStorage.setItem('currentUser', studentDatabase[username].name);
                    
                    // 验证存储是否成功
                    if (localStorage.getItem('loggedIn') !== 'true' || 
                        localStorage.getItem('currentUser') !== studentDatabase[username].name) {
                        throw new Error('本地存储失败');
                    }
                    
                    console.log('登录状态已保存:', {
                        loggedIn: localStorage.getItem('loggedIn'),
                        currentUser: localStorage.getItem('currentUser')
                    });
                    
                    // 跳转到个人中心
                    setTimeout(() => {
                        window.location.href = 'profile.html';
                    }, 1000);
                } catch (error) {
                    console.error('保存登录状态失败:', error);
                    // 尝试使用sessionStorage作为后备方案
                    sessionStorage.setItem('loggedIn', 'true');
                    sessionStorage.setItem('currentUser', studentDatabase[username].name);
                    setTimeout(() => {
                        window.location.href = 'profile.html';
                    }, 1000);
                }
            } else {
                showResult('登录失败：学号或密码错误', false);
            }
        }, 500);
    }

    // 绑定登录事件
    loginBtn.addEventListener('click', handleLogin);
});