import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      rating: 5,
      text: 'Elite Properties made our home buying experience seamless and stress-free. Their team was professional, knowledgeable, and truly cared about finding us the perfect home.'
    },
    {
      name: 'Michael Chen',
      role: 'Property Investor',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      rating: 5,
      text: 'As an investor, I appreciate their market expertise and strategic guidance. They helped me build a profitable portfolio and provided excellent property management services.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'First-time Buyer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      rating: 5,
      text: 'Being a first-time buyer, I had many questions and concerns. The team patiently guided me through every step and helped me find a home within my budget. Highly recommended!'
    },
    {
      name: 'David Thompson',
      role: 'Seller',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      rating: 5,
      text: 'They sold my property in record time and at an excellent price. Their marketing strategy and negotiation skills are top-notch. Would definitely work with them again.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Client <span className="text-amber-500">Testimonials</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience with Elite Properties.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-slate-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-amber-200" />
              
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="text-xl font-bold text-slate-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-slate-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-slate-700 italic leading-relaxed">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-amber-500 mb-2">98%</div>
            <div className="text-slate-600">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-500 mb-2">500+</div>
            <div className="text-slate-600">Properties Sold</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-500 mb-2">15+</div>
            <div className="text-slate-600">Years Experience</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-500 mb-2">24/7</div>
            <div className="text-slate-600">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
}
