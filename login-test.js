// 学生登录测试脚本
document.addEventListener('DOMContentLoaded', function() {
    const testResults = [];
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginBtn = document.getElementById('login-btn');
    const resultsDiv = document.getElementById('results');

    // 显示测试结果
    function displayTestResults() {
        resultsDiv.innerHTML = '<h2>自动化测试结果</h2>';
        
        testResults.forEach(result => {
            const resultItem = document.createElement('p');
            resultItem.textContent = `${result.testName}: ${result.passed ? '✓ 通过' : '✗ 失败'}`;
            resultItem.style.color = result.passed ? 'green' : 'red';
            
            if (!result.passed && result.message) {
                const detail = document.createElement('div');
                detail.textContent = `原因: ${result.message}`;
                detail.style.marginLeft = '20px';
                detail.style.color = '#666';
                resultItem.appendChild(detail);
            }
            
            resultsDiv.appendChild(resultItem);
        });

        const passedCount = testResults.filter(r => r.passed).length;
        const summary = document.createElement('p');
        summary.innerHTML = `<strong>测试总结: ${passedCount}/${testResults.length} 通过</strong>`;
        resultsDiv.appendChild(summary);
    }

    // 运行单个测试用例
    async function runTest(testName, username, password, expectedResult) {
        return new Promise(resolve => {
            // 重置表单
            usernameInput.value = username;
            passwordInput.value = password;
            
            // 监听结果变化
            const observer = new MutationObserver(() => {
                const resultElements = resultsDiv.getElementsByTagName('p');
                if (resultElements.length > 0) {
                    const lastResult = resultElements[resultElements.length - 1].textContent;
                    if (lastResult.includes('登录成功') || lastResult.includes('登录失败')) {
                        observer.disconnect();
                        
                        const actualResult = lastResult.includes('登录成功');
                        const passed = actualResult === expectedResult;
                        
                        testResults.push({
                            testName,
                            passed,
                            message: passed ? '' : `预期 ${expectedResult ? '成功' : '失败'} 但得到 ${actualResult ? '成功' : '失败'}`
                        });
                        
                        resolve();
                    }
                }
            });

            observer.observe(resultsDiv, { childList: true, subtree: true });
            
            // 触发登录
            loginBtn.click();
        });
    }

    // 运行所有测试
    async function runAllTests() {
        // 测试1: 正确凭据
        await runTest('测试1: 正确学号和密码', '20230001', 'pass123', true);
        
        // 测试2: 错误密码
        await runTest('测试2: 正确学号但错误密码', '20230002', 'wrongpass', false);
        
        // 测试3: 错误学号
        await runTest('测试3: 不存在的学号', '20239999', 'pass123', false);
        
        // 测试4: 空学号
        await runTest('测试4: 空学号', '', 'pass123', false);
        
        // 测试5: 空密码
        await runTest('测试5: 空密码', '20230003', '', false);
        
        // 测试6: 学号格式错误
        await runTest('测试6: 学号不是8位数字', '1234567', 'pass789', false);

        // 显示最终结果
        displayTestResults();
    }

    // 延迟执行测试以确保DOM完全加载
    setTimeout(runAllTests, 500);
});