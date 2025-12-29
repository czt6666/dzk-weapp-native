// index.ts
// 登录页面
Page({
    data: {
        loading: false,
        loginCode: "", // 微信登录 code
        userInfo: null as WechatMiniprogram.UserInfo | null,
    },

    onLoad() {
        // 检查是否已经登录，如果已登录则直接跳转 
        this.checkLoginStatus();
    },

    // 检查登录状态
    checkLoginStatus() {
        const loginCode = wx.getStorageSync("loginCode");
        const userInfo = wx.getStorageSync("userInfo");

        if (loginCode && userInfo) {
            // 已登录，直接跳转
            this.navigateToWebview(loginCode, userInfo);
        }
    },

    // 微信登录 - 处理用户信息授权回调
    handleGetUserInfo(e: any) {
        if (e.detail.userInfo) {
            // 用户同意授权，继续登录流程
            this.doLogin(e.detail.userInfo);
        } else {
            // 用户拒绝授权，使用默认信息继续登录
            this.doLogin();
        }
    },

    // 执行登录流程
    async doLogin(userInfo?: WechatMiniprogram.UserInfo) {
        if (this.data.loading) return;

        this.setData({ loading: true });

        try {
            // 1. 获取微信登录 code
            const loginRes = await this.wxLogin();
            const code = loginRes.code;

            // 2. 获取用户信息（如果没有传入，则使用默认信息）
            let finalUserInfo: WechatMiniprogram.UserInfo;
            if (userInfo) {
                finalUserInfo = userInfo;
            } else {
                finalUserInfo = await this.getUserInfo();
            }

            // 3. 保存登录信息到本地存储
            wx.setStorageSync("loginCode", code);
            wx.setStorageSync("userInfo", finalUserInfo);

            // 4. 跳转到 webview 页面
            this.navigateToWebview(code, finalUserInfo);
        } catch (error: any) {
            console.error("登录失败:", error);
            wx.showToast({
                title: error.message || "登录失败，请重试",
                icon: "none",
                duration: 2000,
            });
            this.setData({ loading: false });
        }
    },

    // 微信登录 - 获取 code
    wxLogin(): Promise<WechatMiniprogram.LoginSuccessCallbackResult> {
        return new Promise((resolve, reject) => {
            wx.login({
                success: (res) => {
                    if (res.code) {
                        resolve(res);
                    } else {
                        reject(new Error("获取登录凭证失败"));
                    }
                },
                fail: (err) => {
                    reject(new Error("登录失败：" + err.errMsg));
                },
            });
        });
    },

    // 获取用户信息
    getUserInfo(): Promise<WechatMiniprogram.UserInfo> {
        return new Promise((resolve) => {
            // 优先使用 getUserProfile（需要用户主动触发）
            if (wx.canIUse("getUserProfile")) {
                wx.getUserProfile({
                    desc: "用于完善用户资料",
                    success: (res) => {
                        resolve(res.userInfo);
                    },
                    fail: () => {
                        // 如果用户拒绝授权，使用基础信息
                        console.warn("用户拒绝授权，使用默认信息");
                        resolve({
                            nickName: "微信用户",
                            avatarUrl:
                                "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0",
                            city: "",
                            country: "",
                            gender: 0,
                            language: "zh_CN",
                            province: "",
                        } as WechatMiniprogram.UserInfo);
                    },
                });
            } else {
                // 兼容旧版本，使用 getUserInfo
                wx.getUserInfo({
                    success: (res) => {
                        resolve(res.userInfo);
                    },
                    fail: () => {
                        // 使用默认信息
                        resolve({
                            nickName: "微信用户",
                            avatarUrl:
                                "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0",
                            city: "",
                            country: "",
                            gender: 0,
                            language: "zh_CN",
                            province: "",
                        } as WechatMiniprogram.UserInfo);
                    },
                });
            }
        });
    },

    // 跳转到 webview 页面，并传递登录参数
    navigateToWebview(code: string, userInfo: WechatMiniprogram.UserInfo) {
        // 构建 URL 参数
        const params = {
            code: code,
            nickName: encodeURIComponent(userInfo.nickName || ""),
            avatarUrl: encodeURIComponent(userInfo.avatarUrl || ""),
        };

        // 跳转到 webview 页面，通过 URL 参数传递登录信息
        wx.redirectTo({
            url: `/pages/webview/webview?code=${params.code}&nickName=${params.nickName}&avatarUrl=${params.avatarUrl}`,
        });
    },
});
