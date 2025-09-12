import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, User, Plus, Star } from "lucide-react";
import type { BlogPost } from "@shared/schema";

export default function FeaturedPosts() {
  const { data: posts, isLoading, error } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  if (isLoading) {
    return (
      <section id="blog" className="py-20 bg-card/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-12 bg-muted rounded-lg animate-pulse mb-6 max-w-md mx-auto"></div>
            <div className="h-6 bg-muted rounded animate-pulse max-w-2xl mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glassmorphism rounded-2xl overflow-hidden">
                <div className="h-48 bg-muted animate-pulse"></div>
                <div className="p-6">
                  <div className="h-4 bg-muted rounded animate-pulse mb-3"></div>
                  <div className="h-6 bg-muted rounded animate-pulse mb-3"></div>
                  <div className="h-4 bg-muted rounded animate-pulse mb-4"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-muted rounded animate-pulse w-20"></div>
                    <div className="h-4 bg-muted rounded animate-pulse w-16"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="blog" className="py-20 bg-card/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-destructive">Failed to load blog posts. Please try again later.</p>
        </div>
      </section>
    );
  }

  const pillarPost = posts?.find(post => post.isPillar);
  const clusterPosts = posts?.filter(post => !post.isPillar) || [];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "Trends": "bg-chart-1",
      "AI Tools": "bg-chart-2", 
      "Social Media": "bg-chart-3",
      "Trust Building": "bg-chart-4",
      "SaaS": "bg-chart-5",
      "Web3": "bg-purple-500",
    };
    return colors[category] || "bg-primary";
  };

  return (
    <section id="blog" className="py-20 bg-card/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Latest Insights</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay ahead of the curve with our comprehensive guides, trend analysis, and proven strategies for affiliate marketing success.
          </p>
        </div>

        {/* Pillar Article */}
        {pillarPost && (
          <div className="mb-16">
            <article className="glassmorphism rounded-2xl overflow-hidden hover:bg-white/5 transition-all duration-300 group" data-testid="pillar-article">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <img 
                    src={pillarPost.imageUrl}
                    alt={pillarPost.title}
                    className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-primary-foreground">
                      <Star className="mr-1" size={14} />
                      Pillar Article
                    </Badge>
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors duration-200" data-testid="text-pillar-title">
                    {pillarPost.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="text-pillar-excerpt">
                    {pillarPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <User className="text-primary-foreground" size={16} />
                      </div>
                      <div>
                        <div className="font-medium" data-testid="text-pillar-author">{pillarPost.author}</div>
                        <div className="text-sm text-muted-foreground" data-testid="text-pillar-date">
                          {new Date(pillarPost.publishedAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="mr-2" size={16} />
                      <span data-testid="text-pillar-readtime">{pillarPost.readTime} min read</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Cluster Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clusterPosts.map((post) => (
            <article 
              key={post.id} 
              className="glassmorphism rounded-2xl overflow-hidden hover:bg-white/5 transition-all duration-300 group neon-glow"
              data-testid={`card-post-${post.id}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={`${getCategoryColor(post.category)} text-white`}>
                    {post.category}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-200" data-testid={`text-title-${post.id}`}>
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed" data-testid={`text-excerpt-${post.id}`}>
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span data-testid={`text-date-${post.id}`}>
                    {new Date(post.publishedAt).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                  <span data-testid={`text-readtime-${post.id}`}>{post.readTime} min read</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Section */}
        <div className="text-center mt-16">
          <Button 
            variant="outline"
            className="glassmorphism text-foreground px-8 py-4 font-semibold hover:bg-white/10 border-border/30"
            data-testid="button-load-more"
          >
            <Plus className="mr-2" size={20} />
            Load More Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
