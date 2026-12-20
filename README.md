# Surge-UniFi

Surge UniFi Smart Local & Remote Access · v1.0.0

在家庭 Wi-Fi 中打开 https://unifi.ui.com/ 时，自动通过 HTTP 302 跳转至 UniFi 控制台的内网 HTTPS 地址；在其他 Wi-Fi 或蜂窝网络中，继续访问原来的 UniFi 云平台，不改变其代理策略。

## 安装

在 Surge 的模块管理中选择从 URL 安装，输入：

```
https://raw.githubusercontent.com/JimmyParker0117/Surge-UniFi/main/UniFi.sgmodule
```

启用模块并填写参数：

| 参数 | 含义 | 示例 |
|---|---|---|
| home_ssid | 家庭 Wi-Fi 名称，区分大小写 | MyHome |
| local_ip | 控制台的 RFC 1918 内网 IPv4 地址 | 192.168.1.1 |

不要填写协议、端口或路径；SSID 请勿包含竖线、逗号、引号、括号、通配符或换行等配置分隔符。实际参数仅在个人 Surge 中配置，无需提交到本公开仓库。

- 使用支持模块参数的新版 Surge（iOS、iPadOS、macOS）。
- 在本机安装并信任自己的 Surge CA 证书，开启 MITM 和脚本功能；按规则分流模式下，家庭 Wi-Fi 的控制台地址使用 DIRECT。
- 先确认浏览器可以正常访问控制台的本地 HTTPS 地址。

## 行为

- 仅匹配 `https://unifi.ui.com/` 首页（含可选查询参数）的 GET/HEAD 请求；不重写其他路径或 API。
- SSID 精确匹配且 IP 为有效私有 IPv4 时执行临时跳转，不缓存 302。
- 其他网络、未知 SSID 或无效参数时放行原请求。
- 不改变 DNS，不将家庭地址发布到云端，不记录请求或凭证。
- 已打开的内网地址不会在离家后自动变回云平台；请重新访问原网址或使用原网址书签。

## 注意事项

MITM 仅为 `unifi.ui.com` 增加匹配项，但在外网也会对该域名进行 HTTPS 解密；脚本不会修改外网请求，原代理规则仍生效。如果 UniFi App 采用证书固定，可能无法使用该模块；建议以浏览器测试为主。模块不修改证书验证设置；本地 UniFi 控制台如果使用自签名证书，请先核对地址与证书，不要忽略异常证书提示。SSID 不是安全认证机制，请仅在已知可信的家庭 Wi-Fi 中使用。若遇到兼容问题，停用模块即可恢复原访问行为。

脚本已模拟测试家庭、外网、蜂窝、未知网络、非首页、POST、无效 IP、首页查询参数及中文 SSID；尚未在实际 Surge 设备/UniFi 控制台联调。

## 参考

- [Surge Module](https://manual.nssurge.com/profile/module.html)
- [JavaScript API](https://manual.nssurge.com/scripting/api.html)
- [HTTP Request Script](https://manual.nssurge.com/scripting/http-request.html)
- [Logical Rules](https://manual.nssurge.com/rules/logical.html)
