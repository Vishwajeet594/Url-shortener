const { nanoid } = require('nanoid');

const Url = require('../models/Url');
const validateUrl = require('../utils/validateUrl');

const buildShortUrl = (shortCode) => {
  const baseUrl = process.env.BASE_URL || 'http://localhost:5000';
  return `${baseUrl.replace(/\/$/, '')}/${shortCode}`;
};

const generateUniqueShortCode = async () => {
  let shortCode = '';
  let exists = true;
  let attempts = 0;

  while (exists && attempts < 5) {
    shortCode = nanoid(7);
    exists = await Url.exists({ shortCode });
    attempts += 1;
  }

  if (exists) {
    const error = new Error('Could not generate a unique short code');
    error.statusCode = 500;
    throw error;
  }

  return shortCode;
};

const createShortUrl = async (req, res, next) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({ message: 'longUrl is required' });
    }

    if (!validateUrl(longUrl)) {
      return res.status(400).json({ message: 'Please provide a valid URL' });
    }

    const shortCode = await generateUniqueShortCode();

    const savedUrl = await Url.create({
      longUrl,
      shortCode
    });

    res.status(201).json({
      message: 'Short URL created successfully',
      data: {
        longUrl: savedUrl.longUrl,
        shortCode: savedUrl.shortCode,
        shortUrl: buildShortUrl(savedUrl.shortCode)
      }
    });
  } catch (error) {
    next(error);
  }
};

const redirectToLongUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    const urlDoc = await Url.findOneAndUpdate(
      { shortCode },
      {
        $inc: { clicks: 1 },
        $set: { lastVisitedAt: new Date() }
      },
      { new: true }
    );

    if (!urlDoc) {
      return res.status(404).json({ message: 'Short URL not found' });
    }

    return res.redirect(urlDoc.longUrl);
  } catch (error) {
    next(error);
  }
};

const getUrlStats = async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    const urlDoc = await Url.findOne({ shortCode });

    if (!urlDoc) {
      return res.status(404).json({ message: 'Short URL not found' });
    }

    res.status(200).json({
      data: {
        longUrl: urlDoc.longUrl,
        shortCode: urlDoc.shortCode,
        shortUrl: buildShortUrl(urlDoc.shortCode),
        clicks: urlDoc.clicks,
        createdAt: urlDoc.createdAt,
        lastVisitedAt: urlDoc.lastVisitedAt
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createShortUrl,
  redirectToLongUrl,
  getUrlStats
};
