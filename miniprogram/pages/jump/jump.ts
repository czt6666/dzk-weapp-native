// miniprogram/pages/jump/jump.ts
Page({
    data: {
        appId: "",
        path: "",
        extraData: {} as Record<string, any>,
    },

    onLoad(options: Record<string, any>) {
        const appId = options.appId || "";
        const encodedPath = options.path || "";

        let path = "";
        try {
            path = decodeURIComponent(encodedPath);
        } catch {
            path = encodedPath;
        }

        let extraData = {};
        try {
            if (typeof options.extraData === "string") {
                extraData = JSON.parse(options.extraData);
            }
        } catch {
            extraData = {};
        }

        this.setData({
            appId,
            path,
            extraData,
        });
    },

    onTapNavigate() {
        const { appId, path, extraData } = this.data;

        if (!appId || !path) {
            wx.showToast({
                title: "暂时无法跳转，请稍后再试",
                icon: "none",
            });
            return;
        }

        wx.navigateToMiniProgram({
            appId,
            path,
            extraData,
        });
    },

    goBackIndex() {
        wx.navigateTo({ url: "/pages/index/index" });
    },
});
