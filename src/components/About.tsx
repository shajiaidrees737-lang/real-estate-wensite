import { Award, Users, Target, TrendingUp } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Award className="w-12 h-12 text-amber-500" />,
      title: 'Trusted Expertise',
      description: 'Over 15 years of experience in the real estate market with certified professionals.'
    },
    {
      icon: <Users className="w-12 h-12 text-amber-500" />,
      title: 'Client-Focused',
      description: 'We prioritize your needs and work tirelessly to exceed your expectations.'
    },
    {
      icon: <Target className="w-12 h-12 text-amber-500" />,
      title: 'Perfect Matches',
      description: 'Using advanced technology to match you with properties that fit your lifestyle.'
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-amber-500" />,
      title: 'Market Leaders',
      description: 'Consistently ranked among the top real estate companies in the region.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              About <span className="text-amber-500">Elite Properties</span>
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              Elite Properties is a premier real estate agency dedicated to helping individuals and families 
              find their perfect home. With a passion for excellence and a commitment to personalized service, 
              we've become a trusted name in the industry.
            </p>
            <p className="text-lg text-slate-600 mb-6">
              Our team of experienced real estate professionals brings extensive market knowledge, 
              negotiation expertise, and a genuine desire to help you achieve your real estate goals. 
              Whether you're buying, selling, or investing, we're here to guide you every step of the way.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-amber-500 text-white px-8 py-3 rounded-lg hover:bg-amber-600 transition-colors font-semibold">
                Contact Us
              </a>
              <a href="#properties" className="border-2 border-amber-500 text-amber-500 px-8 py-3 rounded-lg hover:bg-amber-50 transition-colors font-semibold">
                View Properties
              </a>
            </div>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800" 
              alt="Modern house" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
