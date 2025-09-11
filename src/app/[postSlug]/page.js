import React from 'react';

import BlogHero from '@/components/BlogHero';
import {loadBlogPost} from '@/helpers/file-helpers'
import styles from './postSlug.module.css';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { BLOG_TITLE } from '@/constants';


const getBlogPost = React.cache(async (slug) => {
  const {frontmatter, content} = await loadBlogPost(slug)
  return {frontmatter, content}
})

export async function generateMetadata({params}){
  const {postSlug} = await params
  const {frontmatter} = await getBlogPost(postSlug)
  return {
    title: `${frontmatter.title} • ${BLOG_TITLE}`,
    description: frontmatter.abstract,
  };
}

async function BlogPost({params}) {
  const {postSlug} = await params
  const {frontmatter, content} = await getBlogPost(postSlug)
  return (
    <article className={styles.wrapper}>
      <BlogHero
        title={frontmatter.title}
        publishedOn={frontmatter.publishedOn}
      />
      <div className={styles.page}>
        <MDXRemote source={content} />
      </div>
    </article>
  );
}

export default BlogPost;
