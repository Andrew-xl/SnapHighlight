# API 接口文档

## 通用说明

### 认证方式
除登录/注册接口外，其他接口需要在 Header 中携带 Token:
```
Authorization: Bearer <access_token>
```

### 响应格式
```json
{
  "code": 0,
  "msg": "success",
  "data": {}
}
```

### 错误码
| 错误码 | 说明 |
|--------|------|
| 0 | 成功 |
| 10001 | 参数错误 |
| 10002 | 未登录 |
| 10004 | 资源不存在 |
| 20001 | 邮箱已注册 |
| 20002 | 账号或密码错误 |
| 20003 | Token 无效 |
| 20004 | Refresh Token 无效 |
| 30001 | Session 不存在 |
| 30002 | Capture 不存在 |
| 40001 | 同步失败 |
| 40002 | 上传签名生成失败 |

## 上传流程

### 1.0 前端直传 OSS

```
1. 前端请求 POST /assets/upload-policy
2. 后端返回 policy / signature / objectKey / host
3. 前端直传文件到 OSS
4. 前端请求 POST /assets/complete 确认上传
5. 后端保存 Asset 记录，返回 assetId
6. 前端使用 assetId 更新 Capture 绑定
```

### OSS CORS 配置
```xml
<?xml version="1.0" encoding="UTF-8"?>
<CORSConfiguration>
  <CORSRule>
    <AllowedOrigin>*</AllowedOrigin>
    <AllowedMethod>PUT</AllowedMethod>
    <AllowedMethod>POST</AllowedMethod>
    <AllowedHeader>*</AllowedHeader>
    <ExposeHeader>ETag</ExposeHeader>
    <MaxAgeSeconds>3600</MaxAgeSeconds>
  </CORSRule>
</CORSConfiguration>
```
