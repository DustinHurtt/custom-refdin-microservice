const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');
const axios = require('axios');

// Helper function to fetch Redfin metadata
async function fetchRedfinMetadata(url) {
  try {
    // Try multiple proxies to bypass Redfin's bot protection
    const proxies = [
      `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
      `https://thingproxy.freeboard.io/fetch/${url}`
    ];

    for (const proxyUrl of proxies) {
      try {
        const response = await axios.get(proxyUrl, { timeout: 15000 });
        const html = response.data;

        if (html.includes('og:image') || html.includes('property')) {
          // Extract metadata
          const titleMatch = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
          const imageMatch = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
          const descMatch = html.match(/<meta[^>]+(property=["']og:description["']|name=["']description["'])[^>]+content=["']([^"']+)["']/i);

          return {
            title: titleMatch ? titleMatch[1] : '',
            image: imageMatch ? imageMatch[1] : '',
            description: descMatch ? descMatch[2] : ''
          };
        }
      } catch (err) {
        continue;
      }
    }

    return { title: '', image: '', description: '' };
  } catch (error) {
    console.error('Error fetching metadata:', error.message);
    return { title: '', image: '', description: '' };
  }
}

// GET all listings
router.get('/', async (req, res) => {
  try {
    const listings = await Listing.find().sort({ addedAt: -1 });
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new listing
router.post('/', async (req, res) => {
  try {
    const { url, addedBy } = req.body;

    if (!url || !addedBy) {
      return res.status(400).json({ error: 'URL and addedBy are required' });
    }

    // Check if listing already exists
    const existing = await Listing.findOne({ url });
    if (existing) {
      return res.status(409).json({ 
        error: 'This listing has already been added',
        listing: existing 
      });
    }

    // Fetch metadata from Redfin
    const metadata = await fetchRedfinMetadata(url);

    // Create new listing
    const listing = new Listing({
      url,
      addedBy,
      title: metadata.title,
      image: metadata.image,
      description: metadata.description
    });

    await listing.save();
    res.status(201).json({ success: true, listing });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE listing
router.delete('/:id', async (req, res) => {
  try {
    const listing = await Listing.findByIdAndDelete(req.params.id);
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }
    res.json({ success: true, message: 'Listing deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST vote on listing (optional feature)
router.post('/:id/vote', async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(
      req.params.id,
      { $inc: { votes: 1 } },
      { new: true }
    );
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }
    res.json({ success: true, listing });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST fetch metadata (for testing)
router.post('/fetch-metadata', async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }
    const metadata = await fetchRedfinMetadata(url);
    res.json(metadata);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

