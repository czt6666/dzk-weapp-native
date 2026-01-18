// pages/login/login.ts
Page({
    data: {
        userInfo: {},
        hasUserInfo: false,
        canIUseGetUserProfile: false,
    },
    onLoad() {
    },
    async handleLoginTap() {
        // 假设这是在某个页面的 JS 里
        wx.login({
            success(res) {
                const code = res.code
                console.log(code);

                // wx.request({
                //     url: `https://dzk.czt666.cn:3000/api/wechat/jscode2session?code=${res.code}`,
                //     method: 'GET',
                //     success(res) {
                //         console.log('从服务器返回的数据:', res.data);
                //     },
                //     fail(err) {
                //         console.error('调用后端失败', err);
                //     }
                // });
            }
        });
    },
    getUserProfile(e) {
        // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认
        // 开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
        wx.getUserProfile({
            desc: '用于完善会员资料', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
            success: (res) => {
                this.setData({
                    userInfo: res.userInfo,
                    hasUserInfo: true
                })
            }
        })
    }
});
