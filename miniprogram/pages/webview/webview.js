Page({
    data: {
        // 替换成你部署的 web-view 页面地址
        h5Url: "https://dzk.czt666.cn/dzk-weapp-vue/",
        hasMessage: false,
        messageData: "",
    },

    onLoad: function () {},

    // 接收来自 Web-view 的消息
    handleMessage(e) {
        console.log("收到 Web-view 消息:", e.detail.data);

        // e.detail.data 是一个数组，包含所有 postMessage 的数据
        const messages = e.detail.data;

        if (messages && messages.length > 0) {
            // 显示最后一条消息
            const lastMessage = messages[messages.length - 1];

            this.setData({
                hasMessage: true,
                messageData: JSON.stringify(lastMessage, null, 2),
            });
        }
    },

    // 页面分享（会触发 postMessage）
    onShareAppMessage(options) {
        console.log("分享事件，当前 webViewUrl:", options.webViewUrl);
        return {
            title: "Web-view API 测试",
            path: "/pages/index/index",
            imageUrl: "",
        };
    },
});
