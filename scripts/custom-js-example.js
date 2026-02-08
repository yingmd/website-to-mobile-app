// PakePlus 自定义 JavaScript 注入示例

// 示例 1：屏蔽广告
function blockAds() {
  console.log('开始屏蔽广告...');
  
  // 定期检查并移除广告元素
  setInterval(() => {
    const adSelectors = [
      '.ad', '.advertisement', '.adsense', '.ad-container',
      '.banner-ad', '.popup-ad', '.sidebar-ad', '.footer-ad'
    ];
    
    adSelectors.forEach(selector => {
      const ads = document.querySelectorAll(selector);
      ads.forEach(ad => {
        console.log('移除广告元素:', ad);
        ad.remove();
      });
    });
  }, 1000);
}

// 示例 2：自动登录
function autoLogin() {
  console.log('尝试自动登录...');
  
  // 等待页面加载完成
  window.addEventListener('load', () => {
    // 查找登录表单元素
    const usernameInput = document.querySelector('input[name="username"], input[name="email"], input[id="username"], input[id="email"]');
    const passwordInput = document.querySelector('input[name="password"], input[id="password"]');
    const loginButton = document.querySelector('button[type="submit"], input[type="submit"], .login-button');
    
    // 如果找到登录表单元素
    if (usernameInput && passwordInput && loginButton) {
      console.log('找到登录表单，准备自动填充...');
      
      // 填充登录信息（请替换为实际的用户名和密码）
      usernameInput.value = 'your_username';
      passwordInput.value = 'your_password';
      
      // 自动提交登录表单（可选，注释掉以手动提交）
      // console.log('自动提交登录表单...');
      // loginButton.click();
    } else {
      console.log('未找到登录表单元素');
    }
  });
}

// 示例 3：自定义界面
function customizeUI() {
  console.log('开始自定义界面...');
  
  // 等待页面加载完成
  window.addEventListener('load', () => {
    // 示例：修改页面标题
    document.title = '我的自定义应用';
    console.log('已修改页面标题');
    
    // 示例：添加自定义样式
    const style = document.createElement('style');
    style.textContent = `
      /* 自定义样式 */
      body {
        background-color: #f5f5f5 !important;
      }
      
      /* 隐藏不需要的元素 */
      .footer, .header-promotion {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
    console.log('已添加自定义样式');
  });
}

// 示例 4：实现自动化操作
function automateTasks() {
  console.log('开始自动化任务...');
  
  // 等待页面加载完成
  window.addEventListener('load', () => {
    // 示例：自动点击同意按钮（如隐私政策同意）
    const acceptButtons = document.querySelectorAll('button:contains("同意"), button:contains("Accept"), button:contains("接受")');
    acceptButtons.forEach(button => {
      console.log('点击同意按钮:', button);
      button.click();
    });
    
    // 示例：自动关闭弹窗
    const closeButtons = document.querySelectorAll('.close-button, .modal-close, [data-dismiss="modal"]');
    closeButtons.forEach(button => {
      console.log('点击关闭按钮:', button);
      button.click();
    });
  });
}

// 执行所有示例函数
function initCustomScripts() {
  console.log('初始化自定义脚本...');
  
  // 执行各个示例函数
  blockAds();
  autoLogin();
  customizeUI();
  automateTasks();
  
  console.log('自定义脚本初始化完成');
}

// 启动初始化
initCustomScripts();
