# Supabase自定义邮件模板设置指南

## 本地开发环境设置
在本地开发环境中，我们已经通过以下步骤设置了自定义邮件模板：

1. 在`supabase/templates/`目录下创建了自定义模板文件`magic_link.html`
2. 在`supabase/config.toml`中添加了模板配置：
```toml
[auth.email.template.magic_link]
subject = "您的登录魔法链接"
content_path = "./supabase/templates/magic_link.html"
```

## 生产环境Supabase设置

在生产环境中，您需要通过Supabase控制台进行配置：

1. 登录Supabase管理控制台：https://app.supabase.com/
2. 选择您的项目
3. 在左侧导航栏中，点击"Authentication"
4. 点击"Email Templates"标签
5. 在"Magic Link"部分，点击"Custom"
6. 在"Subject"字段输入"您的登录魔法链接"
7. 在HTML编辑器中，粘贴以下代码：

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>登录链接</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.5;
      color: #333;
      background-color: #f9f9f9;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .email-box {
      background-color: #ffffff;
      border-radius: 10px;
      padding: 30px;
      margin-top: 20px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
    }
    .logo {
      max-width: 150px;
      margin-bottom: 15px;
    }
    h1 {
      color: #111;
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 15px;
    }
    p {
      margin: 0 0 20px;
      font-size: 16px;
    }
    .button {
      display: block;
      width: 100%;
      max-width: 300px;
      margin: 30px auto;
      padding: 12px 24px;
      background-color: #000000;
      color: #ffffff;
      text-align: center;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      border-radius: 5px;
      transition: background-color 0.2s;
    }
    .button:hover {
      background-color: #333333;
    }
    .footer {
      margin-top: 30px;
      text-align: center;
      font-size: 14px;
      color: #777;
    }
    .expire-text {
      font-size: 14px;
      color: #666;
      text-align: center;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="email-box">
      <div class="header">
        <img src="{{ .SiteURL }}/favicon-32x32.png" alt="Logo" class="logo">
        <h1>登录魔法链接</h1>
      </div>
      
      <p>您好！</p>
      <p>请点击下面的按钮登录到您的账户。此链接仅在60分钟内有效。</p>
      
      <a href="{{ .ConfirmationURL }}" class="button">登录到您的账户</a>
      
      <p class="expire-text">如果您没有请求此电子邮件，请忽略此消息。</p>
    </div>
    
    <div class="footer">
      <p>&copy; {{ .CurrentYear }} Headshots. 保留所有权利。</p>
    </div>
  </div>
</body>
</html>
```

8. 点击"Save"保存模板

## 注意事项

- 确保您的网站域名已正确设置在Supabase的Site URL中，这会影响邮件中的链接和图片URL
- 您可以根据网站主题颜色调整按钮和其他元素的颜色
- 如果有自定义的logo，请确保在公共可访问的URL上托管它，并更新模板中的logo路径

## 测试邮件模板

设置完成后，您可以通过以下步骤测试邮件模板：

1. 在您的应用程序中使用魔法链接登录功能
2. 检查收到的邮件是否符合您的设计要求
3. 验证所有链接是否正常工作

如需进一步自定义或遇到问题，请参考[Supabase邮件模板文档](https://supabase.com/docs/guides/auth/auth-email-templates) 