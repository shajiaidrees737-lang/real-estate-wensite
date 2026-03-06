import { Calendar, User, ArrowRight } from 'lucide-react';

export default function Blog() {
  const posts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
      category: 'Market Insights',
      title: '2024 Real Estate Market Trends You Need to Know',
      excerpt: 'Discover the latest trends shaping the real estate market and how they can impact your buying or selling decisions.',
      author: 'John Smith',
      date: 'Mar 15, 2024'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
      category: 'Home Buying Tips',
      title: 'First-Time Home Buyer Guide: Everything You Need',
      excerpt: 'A comprehensive guide for first-time buyers covering financing, property selection, and the entire purchase process.',
      author: 'Sarah Williams',
      date: 'Mar 12, 2024'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      category: 'Investment',
      title: 'How to Build Wealth Through Real Estate Investment',
      excerpt: 'Learn proven strategies for building a profitable real estate portfolio and generating passive income.',
      author: 'Michael Chen',
      date: 'Mar 08, 2024'
    }
  ];

  return (
    <section id="blog" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Latest <span className="text-amber-500">News & Insights</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stay informed with the latest real estate news, market trends, and expert advice from our team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article 
              key={post.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-500 transition-colors">
                  {post.title}
                </h3>

                <p className="text-slate-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <a 
                  href="#" 
                  className="inline-flex items-center gap-2 text-amber-500 font-semibold hover:gap-3 transition-all"
                >
                  Read More <ArrowRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="#" 
            className="inline-block bg-amber-500 text-white px-8 py-4 rounded-lg hover:bg-amber-600 transition-colors font-semibold text-lg"
          >
            View All Articles
          </a>
        </div>
      </div>
    </section>
  );
}
