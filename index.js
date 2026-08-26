const express = require('express');
const axios = require('axios');

const app = express();

// بيانات OAuth من Zoho
const CLIENT_ID = "1000.EAMX5QJCU2I33H914IRPY3VF1DAN4M";
const CLIENT_SECRET = "5e56ef9a9988f217e750dc8ceb8cd7374ea8d5e2d4";
const REDIRECT_URI = "https://connectors.base44.com/api/oauth/callback";

// Route يستقبل الكود من Zoho
app.get('/api/oauth/callback', async (req, res) => {
  const code = req.query.code;

  if (!code) {
    return res.status(400).send("❌ No authorization code received");
  }

  console.log("✅ Received Zoho authorization code:", code);

  try {
    // تبادل الكود بـ Refresh Token
    const response = await axios.post("https://accounts.zoho.com/oauth/v2/token", null, {
      params: {
        grant_type: "authorization_code",
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: REDIRECT_URI,
        code: code
      }
    });

    console.log("🔑 Zoho token response:", response.data);

    // عرض النتيجة للمستخدم
    res.send("OAuth flow complete. Check server logs for tokens.");
  } catch (err) {
    console.error("❌ Error exchanging code:", err.message);
    res.status(500).send("Failed to exchange code for token");
  }
});

// شغل السيرفر على أي بورت محلي (مثلاً 3000)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
