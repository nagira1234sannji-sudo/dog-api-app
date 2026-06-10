const express = require('express');
const axios = require('axios');
const app = express();

app.get('/', async (req, res) => {
    try {
        const response = await axios.get('https://dog.ceo/api/breeds/image/random');
        const dogImageUrl = response.data.message;

        const html = `
            <!DOCTYPE html>
            <html lang="ja">
            <head>
                <meta charset="UTF-8">
                <title>ランダム犬画像表示</title>
                <style>
                    body { font-family: sans-serif; text-align: center; background: #f0f0f0; padding: 20px; }
                    .container { background: white; padding: 20px; border-radius: 10px; display: inline-block; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
                    img { max-width: 400px; max-height: 400px; border-radius: 5px; margin-top: 15px; }
                    button { padding: 10px 20px; font-size: 16px; cursor: pointer; background: #007bff; color: white; border: none; border-radius: 5px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>今日のワンコ 🐶</h1>
                    <p>Dog APIから取得したランダムな画像です。</p>
                    <button onclick="window.location.reload()">もう一度引く</button>
                    <br>
                    <img src="${dogImageUrl}" alt="犬の画像">
                </div>
            </body>
            </html>
        `;
        res.send(html);
    } catch (error) {
        console.error(error);
        res.status(500).send('APIエラー');
    }
});

module.exports = app;
