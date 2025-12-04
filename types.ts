export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content_html: string;
  meta_description: string;
  created_at: string;
}

export interface GeneratePostParams {
  topic: string;
  tone?: string;
}
