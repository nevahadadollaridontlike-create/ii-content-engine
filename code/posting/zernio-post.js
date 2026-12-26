// Publish one image post now via Zernio API v2: node code/posting/zernio-post.js <accountId> <platform> <imageUrl> <captionFile>
import 'dotenv/config';
import { readFileSync } from 'node:fs';
import Zernio from '@zernio/node';

const [accountId, platform, url, captionFile] = process.argv.slice(2);
if (!captionFile || !url.startsWith('https://')) {
  console.error('Usage: zernio-post.js <accountId> <platform> <https imageUrl> <captionFile>');
  process.exit(1);
}

const zernio = new Zernio(); // reads ZERNIO_API_KEY
const post = await zernio.v2.posts.createPost({
  body: {
    content: readFileSync(captionFile, 'utf8').trim(),
    mediaItems: [{ type: 'image', url }],
    platforms: [{ platform, accountId }],
    publishNow: true
  }
});
const fetched = await zernio.v2.posts.getPost({ path: { postId: post.id } });
console.log(post.id, fetched.status); // 'publishing' is normal right after publishNow
