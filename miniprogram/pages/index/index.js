Page({
    data: {
        url: "https://dzk.czt666.cn/dzk-weapp-vue/",
    },
    onMessage(event) {
      console.log('收到来自 H5 的消息：', event.detail.data);
    }
});
