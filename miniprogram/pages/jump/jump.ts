// miniprogram/pages/jump/jump.ts
Page({
    data: {
        appId: "",
        path: "",
        extraDataStr: "{}",
        extraData: {} as Record<string, any>,
    },

    // 页面加载，解析 query 参数
    onLoad(options: Record<string, any>) {
        console.log("原始参数 options:", options);

        const appId = options.appId || "";
        const encodedPath = options.path || "";

        let path = "";
        try {
            path = decodeURIComponent(encodedPath);
        } catch (e) {
            path = encodedPath;
        }

        const extraDataStr = typeof options.extraData === "string" ? options.extraData : "{}";

        let extraData = {};
        try {
            extraData = JSON.parse(extraDataStr || "{}");
        } catch (err) {
            console.warn("extraData 不是合法 JSON:", err);
        }

        console.log("解析参数 options:", appId, path);

        this.setData({
            appId,
            path,
            extraDataStr,
            extraData,
        });
    },

    // 用户点击按钮触发真正跳转行为
    onTapNavigate() {
        const { appId, path, extraData } = this.data;

        if (!appId) {
            wx.showToast({ title: "缺少目标小程序 AppID", icon: "error" });
            return;
        }

        if (!path) {
            wx.showToast({ title: "跳转路径为空", icon: "error" });
            return;
        }

        wx.navigateToMiniProgram({
            appId,
            path,
            extraData,
            success() {
                console.log("跳转到目标小程序成功");
            },
            fail(err) {
                console.error("跳转失败", err);
            },
        });
    },

    // 点击返回按钮，回到上一个页面（index）
    goBackIndex() {
        wx.navigateBack({ delta: 1 });
    },
});
