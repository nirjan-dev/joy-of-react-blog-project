import RSS from "rss";
import { getBlogPostList, writeFile } from "./helpers/file-helpers.js";
import { BLOG_DESCRIPTION, BLOG_TITLE, BLOG_URL } from "./constants.js";

async function generateRSS() {
  const posts = await getBlogPostList();
  const feed = new RSS({
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    feed_url: `${BLOG_URL}/rss.xml`,
    site_url: BLOG_URL,
    language: "en",
    pubDate: new Date().toUTCString(),
  });

  posts.forEach((post) => {
    feed.item({
      title: post.title,
      description: post.abstract,
      date: post.publishedOn,
      url: `${BLOG_URL}/${post.slug}`,
    });
  });

  const xml = feed.xml();

  try {
    await writeFile("/public/rss.xml", xml);
    console.log("RSS feed generated successfully at /public/rss.xml");
  } catch (e) {
    console.error(e);
  }
}

await generateRSS();
