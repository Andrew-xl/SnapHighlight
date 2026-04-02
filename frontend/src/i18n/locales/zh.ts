export default {
  common: {
    back: "返回",
    cancel: "取消",
    save: "保存",
    done: "完成",
    edit: "编辑",
    delete: "删除",
    loading: "加载中...",
  },
  auth: {
    welcome: {
      title: "SnapHighlight",
      subtitle: "轻松捕捉、标记并整理你的读书笔记。",
      emailLogin: "通过邮箱登录",
      appleLogin: "通过 Apple 继续",
      googleLogin: "通过 Google 继续",
      skip: "暂不登录",
    },
    login: {
      title: "欢迎回来",
      subtitle: "登录以访问你的高亮笔记",
      emailPlaceholder: "邮箱地址",
      passwordPlaceholder: "密码",
      button: "登录",
      noAccount: "还没有账号？",
      signUp: "立即注册",
      errors: {
        invalidEmail: "请输入有效的邮箱地址",
        emptyPassword: "密码不能为空",
      }
    },
    register: {
      title: "创建账号",
      subtitle: "加入我们，在多设备间同步你的笔记",
      namePlaceholder: "姓名 (选填)",
      emailPlaceholder: "邮箱地址",
      passwordPlaceholder: "密码 (至少 6 位)",
      button: "创建账号",
      hasAccount: "已有账号？",
      signIn: "去登录",
      errors: {
        shortPassword: "密码至少需要 6 个字符",
      }
    }
  },
  capture: {
    title: "捕捉",
    camera: "拍照",
    album: "相册",
    instruction: "拍摄书本页面或从相册导入",
    permissionDenied: "未获得相机权限",
    requestPermission: "请求权限",
  },
  mark: {
    title: "标记",
    instruction: "在文本上滑动以高亮",
    undo: "撤销",
    clear: "清空",
    tools: {
      highlighter: "高亮笔",
      pen: "画笔",
      eraser: "橡皮擦"
    }
  },
  timeline: {
    title: "时间线",
    emptyTitle: "还没有高亮笔记",
    emptySubtitle: "点击 + 按钮捕捉你的第一条笔记",
  },
  session: {
    title: "会话",
    emptyTitle: "当前会话没有照片",
    summaryPlaceholder: "为本次阅读添加总结或笔记...",
    tags: "标签",
  },
  gallery: {
    title: "画廊",
    of: "/",
  }
};
