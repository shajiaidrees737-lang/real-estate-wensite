import { Search, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 md:pt-32 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920')] bg-cover bg-center opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Find Your Dream Home<br />
            <span className="text-amber-400">In The Perfect Location</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-slate-300 mb-8">
            Discover exceptional properties tailored to your lifestyle. 
            We connect you with the finest real estate opportunities.
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mb-12 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl md:text-4xl font-bold text-amber-400">500+</div>
              <div className="text-sm md:text-base text-slate-300">Properties</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl md:text-4xl font-bold text-amber-400">1200+</div>
              <div className="text-sm md:text-base text-slate-300">Happy Clients</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl md:text-4xl font-bold text-amber-400">15+</div>
              <div className="text-sm md:text-base text-slate-300">Years Experience</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-xl shadow-2xl p-4 md:p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <select className="px-4 py-3 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-amber-500">
                <option>Property Type</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Condo</option>
              </select>
              <select className="px-4 py-3 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-amber-500">
                <option>Price Range</option>
                <option>$100k - $300k</option>
                <option>$300k - $500k</option>
                <option>$500k - $1M</option>
                <option>$1M+</option>
              </select>
            </div>
            <button className="w-full mt-4 bg-amber-500 text-white px-8 py-4 rounded-lg hover:bg-amber-600 transition-colors font-semibold text-lg flex items-center justify-center gap-2">
              <Search size={24} />
              Search Properties
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
