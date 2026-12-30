export default function handler(req, res) {
  const country = (req.headers['x-vercel-ip-country'] || '').toUpperCase();
  const suggestedLang = country === 'TR' ? 'tr' : 'en';

  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.status(200).json({
    country: country || null,
    suggestedLang,
  });
}
