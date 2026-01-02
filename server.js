const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const port = 3000;

// 使用 JSON 中间件
app.use(bodyParser.json());

// 提供静态文件（HTML 前端）
app.use(express.static('public'));

// 提交留言的路由
app.post('/submit-message', (req, res) => {
    const { name, email, message } = req.body;

    // 简单的检查
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: "所有字段均为必填" });
    }

    // 将留言保存到一个文件（模拟数据库）
    const newMessage = `姓名: ${name}\n邮箱: ${email}\n留言: ${message}\n\n`;
    fs.appendFile('messages.txt', newMessage, (err) => {
        if (err) {
            return res.status(500).json({ success: false, message: "服务器错误" });
        }
        res.json({ success: true, message: "留言提交成功！" });
    });
});

// 查看留言的路由
app.get('/view-messages', (req, res) => {
    fs.readFile('messages.txt', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ success: false, message: "无法读取留言文件" });
        }

        if (!data) {
            return res.json({ success: true, message: "目前没有留言。" });
        }

        // 将留言返回给前端
        res.json({ success: true, messages: data });
    });
});

// 启动服务器
app.listen(port, () => {
    console.log(`服务器正在监听 http://localhost:${port}`);
});
