import { Home, DollarSign, Key, FileText, Building, Lightbulb } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Home className="w-12 h-12" />,
      title: 'Buy a Home',
      description: 'Find your dream property with our extensive portfolio and expert guidance through every step of the purchase process.'
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: 'Sell a Property',
      description: 'Get the best value for your property with our strategic marketing and experienced negotiation team.'
    },
    {
      icon: <Key className="w-12 h-12" />,
      title: 'Rent a Property',
      description: 'Discover the perfect rental that fits your budget and lifestyle from our curated selection of properties.'
    },
    {
      icon: <FileText className="w-12 h-12" />,
      title: 'Property Management',
      description: 'Comprehensive property management services to maximize your investment returns and minimize hassles.'
    },
    {
      icon: <Building className="w-12 h-12" />,
      title: 'Investment Consulting',
      description: 'Expert advice on real estate investments to help you make informed decisions and grow your portfolio.'
    },
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: 'Property Valuation',
      description: 'Accurate market analysis and property valuations to ensure you make the right financial decisions.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-amber-400">Services</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            We offer comprehensive real estate services tailored to meet your unique needs. 
            From buying and selling to property management, we've got you covered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-slate-800 p-8 rounded-xl hover:bg-slate-700 transition-all hover:scale-105 cursor-pointer"
            >
              <div className="text-amber-400 mb-4">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>
              <p className="text-slate-300 mb-6">
                {service.description}
              </p>
              <a 
                href="#contact" 
                className="inline-flex items-center text-amber-400 hover:text-amber-300 font-semibold"
              >
                Learn More →
              </a>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Let us help you find the perfect property or get the best value for your current one. 
            Our team is ready to assist you today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="bg-white text-amber-500 px-8 py-4 rounded-lg hover:bg-slate-100 transition-colors font-semibold text-lg"
            >
              Schedule Consultation
            </a>
            <a 
              href="#properties" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-amber-500 transition-colors font-semibold text-lg"
            >
              Browse Properties
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
