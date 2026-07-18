import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const POST_IDS = [
  '7467073135188549632',
  '7452793907874279424',
  '7452793372034899968',
  '7452792500144197632',
  '7451719461184872448',
  '7451717547961286656',
  '7451712456365727744',
  '7421615705151729665',
  '7356363974474391552',
  '7327358063269556224'
];

const OUTPUT_FILE = path.join(__dirname, '../src/data/linkedin-posts.json');

async function scrapePost(postId) {
  const url = `https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${postId}`;
  console.log(`Scraping ${url}...`);

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Extract basic meta tags
    const authorName = $('a[data-tracking-control-name="public_post_embed_feed-actor-name"]').text().trim();
    const authorTitle = $('p.text-color-text-low-emphasis').first().text().trim();
    const avatarUrl = $('img.hue-web-entity__image').attr('data-delayed-url');
    
    // Extract text content
    const textContentHTML = $('.attributed-text-segment-list__content').html();
    const textContentText = $('.attributed-text-segment-list__content').text().trim();

    // Extract images
    const images = [];
    $('.feed-images-content img.lazy-load').each((_, img) => {
      const src = $(img).attr('data-delayed-url');
      if (src) images.push(src);
    });

    // If it's a single image post, it might not be in the grid
    if (images.length === 0) {
      const singleImage = $('article img.lazy-load').not('.hue-web-entity__image').attr('data-delayed-url');
      if (singleImage) images.push(singleImage);
    }
    
    // Fallback if no images found but OG image exists (might be a video thumbnail or article cover)
    if (images.length === 0) {
      const ogImage = $('meta[property="og:image"]').attr('content');
      if (ogImage) images.push(ogImage);
    }

    // Engagement stats
    let likes = 0;
    let comments = 0;
    
    const likesText = $('span[data-test-id="social-actions__reaction-count"]').text().trim();
    if (likesText) likes = parseInt(likesText.replace(/\D/g, ''), 10) || 0;

    const commentsText = $('a[data-test-id="social-actions__comments"]').text().trim();
    if (commentsText) comments = parseInt(commentsText.replace(/\D/g, ''), 10) || 0;

    // Time ago
    const timeAgo = $('time').text().trim();

    return {
      id: postId,
      url: `https://www.linkedin.com/posts/activity-${postId}`, // approx direct link
      author: {
        name: authorName || 'Mohit Sharma',
        title: authorTitle || 'Computer Science Student',
        avatar: avatarUrl || ''
      },
      content: {
        text: textContentText,
        html: textContentHTML,
        images: images
      },
      stats: {
        likes,
        comments
      },
      timeAgo: timeAgo || ''
    };
  } catch (error) {
    console.error(`Error scraping ${postId}:`, error.message);
    return null;
  }
}

async function main() {
  const results = [];
  
  for (const id of POST_IDS) {
    const data = await scrapePost(id);
    if (data) {
      results.push(data);
    }
    // Respect rate limits, wait a bit
    await new Promise(r => setTimeout(r, 1000));
  }

  // Ensure directory exists
  const dir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(results, null, 2), 'utf8');
  console.log(`\nSuccessfully saved ${results.length} posts to ${OUTPUT_FILE}`);
}

main();
