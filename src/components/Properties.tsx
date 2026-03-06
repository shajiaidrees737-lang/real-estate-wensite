import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react';

export default function Properties() {
  const properties = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      title: 'Modern Villa with Pool',
      location: 'Beverly Hills, CA',
      price: '$2,850,000',
      beds: 5,
      baths: 4,
      sqft: '4,200',
      type: 'For Sale'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      title: 'Luxury Penthouse',
      location: 'Manhattan, NY',
      price: '$3,500,000',
      beds: 3,
      baths: 3,
      sqft: '3,100',
      type: 'For Sale'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      title: 'Contemporary Family Home',
      location: 'Austin, TX',
      price: '$895,000',
      beds: 4,
      baths: 3,
      sqft: '3,500',
      type: 'For Sale'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      title: 'Beach Front Property',
      location: 'Malibu, CA',
      price: '$4,200,000',
      beds: 6,
      baths: 5,
      sqft: '5,800',
      type: 'For Sale'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
      title: 'Urban Loft Apartment',
      location: 'Chicago, IL',
      price: '$650,000',
      beds: 2,
      baths: 2,
      sqft: '1,800',
      type: 'For Sale'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800',
      title: 'Mountain View Estate',
      location: 'Denver, CO',
      price: '$1,750,000',
      beds: 5,
      baths: 4,
      sqft: '4,500',
      type: 'For Sale'
    }
  ];

  return (
    <section id="properties" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Featured <span className="text-amber-500">Properties</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Browse our handpicked selection of premium properties. 
            Each listing is carefully curated to meet the highest standards of quality and luxury.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div 
              key={property.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-amber-500 text-white px-4 py-2 rounded-full font-semibold">
                  {property.type}
                </div>
                <button className="absolute top-4 right-4 bg-white p-2 rounded-full hover:bg-amber-500 hover:text-white transition-colors">
                  <Heart size={20} />
                </button>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-slate-600 mb-2">
                  <MapPin size={18} className="text-amber-500 mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {property.title}
                </h3>
                
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-4 text-slate-600">
                    <div className="flex items-center gap-1">
                      <Bed size={18} />
                      <span className="text-sm">{property.beds}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath size={18} />
                      <span className="text-sm">{property.baths}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Square size={18} />
                      <span className="text-sm">{property.sqft} sqft</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-amber-500">
                    {property.price}
                  </div>
                  <button className="bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="#contact" 
            className="inline-block bg-amber-500 text-white px-8 py-4 rounded-lg hover:bg-amber-600 transition-colors font-semibold text-lg"
          >
            View All Properties
          </a>
        </div>
      </div>
    </section>
  );
}
