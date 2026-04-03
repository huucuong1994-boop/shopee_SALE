const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const DOMAIN = "https://YOUR-APP.onrender.com";
const AFF_ID = "17300990486";

app.post('/convert', (req, res) => {
  const { url } = req.body;

  if (!url || !url.includes('shopee.vn')) {
    return res.json({ error: 'Link không hợp lệ' });
  }

  const affLink = `https://go.isclix.com/deep_link?url=${encodeURIComponent(url)}&aff_id=${AFF_ID}`;
  const finalLink = `${DOMAIN}/go?url=${encodeURIComponent(affLink)}`;

  res.json({ affLink: finalLink });
});

app.get('/go', (req, res) => {
  res.redirect(req.query.url);
});

app.listen(3000, () => console.log("Server running"));
