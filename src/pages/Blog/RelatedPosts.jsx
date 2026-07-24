import React from 'react';
import { Container } from '../../components/ui/Container';
import { BlogCard } from './BlogCard';
import { mockPosts } from './BlogGrid';

export const RelatedPosts = () => {
  // Take first 3 posts for related
  const related = mockPosts.slice(0, 3);

  return (
    <section className="py-16 bg-secondary/5 border-t border-border">
      <Container>
        <h3 className="text-2xl font-bold font-heading text-text-primary mb-8 text-center">You might also like</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {related.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};
