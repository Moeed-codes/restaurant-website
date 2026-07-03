"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Tag } from "lucide-react";
import { blogPosts } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function BlogPostPage() {
  const params = useParams();
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Post Not Found</h1>
          <Link href="/blog">
            <Button variant="outline"><ArrowLeft size={16} /> Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-foreground/50 hover:text-foreground mb-8 transition-colors">
            <ArrowLeft size={14} /> Back to Blog
          </Link>

          <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-8">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <Badge variant="blue" className="mb-4">{post.category}</Badge>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/50 mb-8 pb-8 border-b border-gray-200 dark:border-navy-700">
            <span className="flex items-center gap-1.5"><User size={14} /> {post.author}</span>
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readingTime} min read</span>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-lg text-foreground/70 leading-relaxed mb-6">{post.excerpt}</p>
            <p className="text-foreground/60 leading-relaxed">
              This is a sample blog post. In a production environment, this would contain the full article content
              with rich formatting, images, and more detailed information. The post system supports categories,
              tags, author information, and reading time estimates.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-gray-200 dark:border-navy-700">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="default">#{tag}</Badge>
            ))}
          </div>

          {/* Author Card */}
          <div className="glass-light dark:glass rounded-2xl p-6 mt-8 border border-gray-200 dark:border-white/5 flex items-center gap-4">
            <img src={post.authorImage} alt={post.author} className="w-14 h-14 rounded-full object-cover" />
            <div>
              <p className="font-semibold text-foreground">{post.author}</p>
              <p className="text-sm text-foreground/50">Author</p>
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
