const express = require('express');
const cors = require('cors');
const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 네이버 통합 검색어 트렌드 API 프록시
app.post('/api/trend', async (req, res) => {
  const { startDate, endDate, timeUnit, keywordGroups, device, ages, gender } = req.body;
  
  // 프론트엔드 헤더 또는 서버 환경 변수에서 가져오기
  const clientId = req.headers['x-naver-client-id'] || process.env.NAVER_CLIENT_ID;
  const clientSecret = req.headers['x-naver-client-secret'] || process.env.NAVER_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return res.status(401).json({ error: '네이버 API 인증 정보(Client ID/Secret)가 누락되었습니다.' });
  }

  try {
    const naverApiUrl = 'https://openapi.naver.com/v1/datalab/search';
    
    // 네이버 API 요청 포맷에 맞게 데이터 구성
    const requestData = {
      startDate,
      endDate,
      timeUnit,
      keywordGroups,
    };
    
    // 선택적 파라미터가 있을 경우만 추가
    if (device && device !== 'all') requestData.device = device;
    if (ages && ages.length > 0) requestData.ages = ages;
    if (gender && gender !== 'all') requestData.gender = gender;

    const response = await axios.post(naverApiUrl, requestData, {
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret,
        'Content-Type': 'application/json',
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Naver API Proxy Error:', error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: '네이버 API 호출 중 오류가 발생했습니다.',
      details: error.response?.data || error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`네이버 데이터랩 프록시 서버가 포트 ${PORT}에서 실행 중입니다.`);
});
