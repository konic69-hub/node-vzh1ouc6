const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// POST 데이터를 읽기 위한 설정 (Body-parser)
app.use(express.urlencoded({ extended: true }));

// 1. 메인 화면에 HTML 파일 보여주기
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. POST 요청 처리하기
app.post('/submit', (req, res) => {
  const name = req.body.userName; // 사용자가 입력한 값
  res.send(
    `<h1>확인 완료!</h1><p>${name}님, 서버가 데이터를 잘 받았습니다.</p><a href="/">돌아가기</a>`
  );
});

app.listen(port, () => {
  console.log(`서버 실행 중: http://localhost:${port}/ServerTest001`);
});
