import { BlogPost } from '../types';

const DB_KEY = 'blog_posts_db_v1';

// Simulate a database connection
const getDb = (): BlogPost[] => {
  const stored = localStorage.getItem(DB_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Database corruption detected", e);
    return [];
  }
};

const saveDb = (posts: BlogPost[]) => {
  localStorage.setItem(DB_KEY, JSON.stringify(posts));
};

export const blogService = {
  getAllPosts: (): BlogPost[] => {
    const posts = getDb();
    // Sort by created_at desc
    return posts.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  },

  getPostBySlug: (slug: string): BlogPost | undefined => {
    const posts = getDb();
    return posts.find(p => p.slug === slug);
  },

  createPost: (post: Omit<BlogPost, 'id' | 'created_at' | 'slug'>): BlogPost => {
    const posts = getDb();
    
    // Auto-generate slug from title
    let slug = post.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    
    // Ensure uniqueness
    let counter = 1;
    const originalSlug = slug;
    while (posts.some(p => p.slug === slug)) {
      slug = `${originalSlug}-${counter}`;
      counter++;
    }

    // Auto-generate meta description if missing (fallback logic)
    let metaDesc = post.meta_description;
    if (!metaDesc) {
        // Strip HTML tags for description
        const plainText = post.content_html.replace(/<[^>]*>?/gm, '');
        metaDesc = plainText.substring(0, 77) + '...';
    }

    const newPost: BlogPost = {
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      slug,
      title: post.title,
      content_html: post.content_html,
      meta_description: metaDesc,
    };

    posts.push(newPost);
    saveDb(posts);
    return newPost;
  },

  deletePost: (id: string) => {
    const posts = getDb();
    const filtered = posts.filter(p => p.id !== id);
    saveDb(filtered);
  },
  
  // Seed database if empty for demo purposes
  seed: () => {
    const posts = getDb();
    if (posts.length === 0) {
      blogService.createPost({
        title: "Welcome to the SEO Blog",
        content_html: "<p>This is a sample post to demonstrate the local persistence layer. You can generate more posts using the Admin Dashboard.</p>",
        meta_description: "A sample introductory post for the SEO Blog Generator application."
      });
    }
  }
};

// Auto-seed on load
blogService.seed();
