import { useParams, Link, Navigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShareButtons } from "@/components/ShareButtons";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { ArrowLeft, Eye, Calendar } from "lucide-react";
import { mockBlogPosts } from "@/lib/mockData";
import { SITE_URL, generateBlogPostingSchema } from "@/lib/seo";

const BlogPost = () => {
  const { slug } = useParams();
  const post = mockBlogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = mockBlogPosts
    .filter((p) => p.id !== post.id && p.published)
    .slice(0, 3);

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const schema = generateBlogPostingSchema({
    headline: post.title,
    image: post.image_url,
    datePublished: post.created_at,
    dateModified: post.updated_at || post.created_at,
  });

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={post.title}
        description={post.excerpt}
        keywords={`blog, ${post.title}, grupos whatsapp, grupos telegram`}
        ogImage={post.image_url}
        ogType="article"
        canonical={postUrl}
        publishedTime={post.created_at}
        modifiedTime={post.updated_at}
        schemaData={schema}
      />

      <Header />

      <article className="container mx-auto px-4 py-8 max-w-4xl">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link to="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar ao Blog
          </Link>
        </Button>

        {/* Featured Image */}
        <div className="rounded-xl overflow-hidden mb-8 shadow-lg">
          <img
            src={post.image_url}
            alt={post.title}
            className="w-full h-[400px] object-cover"
            loading="eager"
          />
        </div>

        {/* Post Header */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {new Date(post.created_at).toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </div>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {post.views} visualizações
            </Badge>
          </div>

          <p className="text-xl text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        {/* Share Buttons */}
        <div className="mb-8 p-4 bg-muted rounded-lg">
          <ShareButtons
            url={postUrl}
            title={post.title}
            description={post.excerpt}
          />
        </div>

        {/* Post Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Share Buttons Bottom */}
        <div className="mb-12 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Gostou do artigo? Compartilhe!</h3>
          <ShareButtons
            url={postUrl}
            title={post.title}
            description={post.excerpt}
          />
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-8 border-t">
            <h2 className="text-3xl font-bold mb-6">Artigos Relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`}>
                  <Card className="overflow-hidden card-hover h-full">
                    <div className="h-40 overflow-hidden">
                      <img
                        src={relatedPost.image_url}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Footer */}
      <footer className="border-t py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Só Grupos TOP. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default BlogPost;
