Page({
    data: {
        shopAppId: "",
        productId: ""
    },

    onLoad(options) {
        console.log("store 页面接收参数:", options);

        // 从 H5 或其他跳转传来的 query 里获取参数
        const shopAppId = options.shopAppId || "";
        const productId = options.productId || "";

        this.setData({
            shopAppId,
            productId
        });
    },

    // 用户点击商品卡片成功进入小店
    onEnterSuccess() {
        console.log("用户打开小店商品成功");
    },

    // 用户打开商品失败
    onEnterError(e: any) {
        console.error("打开小店商品失败", e);
    }
});
