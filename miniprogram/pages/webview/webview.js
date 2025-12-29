Page({
  data: {
    // 替换成你部署的 web-view 页面地址
    baseUrl: 'https://dzk.czt666.cn/dzk-weapp-vue/',
    h5Url: '',
    hasMessage: false,
    messageData: ''
  },

  onLoad: function(options) {
    // 接收从登录页传递过来的参数
    const { code, nickName, avatarUrl } = options;
    
    // 构建完整的 URL，将登录参数拼接到 URL 中
    let url = this.data.baseUrl;
    const params = [];
    
    if (code) {
      params.push(`code=${encodeURIComponent(code)}`);
    }
    if (nickName) {
      params.push(`nickName=${nickName}`); // nickName 已经在登录页编码过了
    }
    if (avatarUrl) {
      params.push(`avatarUrl=${avatarUrl}`); // avatarUrl 已经在登录页编码过了
    }
    
    // 拼接参数到 URL
    if (params.length > 0) {
      const separator = url.includes('?') ? '&' : '?';
      url = url + separator + params.join('&');
    }
    
    console.log('Webview URL:', url);
    console.log('登录参数:', { code, nickName, avatarUrl });
    
    // 设置完整的 URL
    this.setData({
      h5Url: url
    });
  },

  // 接收来自 Web-view 的消息
  handleMessage(e) {
    console.log('收到 Web-view 消息:', e.detail.data)
    
    // e.detail.data 是一个数组，包含所有 postMessage 的数据
    const messages = e.detail.data
    
    if (messages && messages.length > 0) {
      // 显示最后一条消息
      const lastMessage = messages[messages.length - 1]
      
      this.setData({
        hasMessage: true,
        messageData: JSON.stringify(lastMessage, null, 2)
      })
    }
  },

  // 页面分享（会触发 postMessage）
  onShareAppMessage(options) {
    console.log('分享事件，当前 webViewUrl:', options.webViewUrl)
    return {
      title: '大庄科微信小程序',
      path: '/pages/index/index', 
      imageUrl: ''
    }
  },
})
