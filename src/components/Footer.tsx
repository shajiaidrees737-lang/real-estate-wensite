import { Facebook, Twitter, Instagram, Linkedin, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Elite<span className="text-amber-400">Properties</span>
            </h3>
            <p className="text-slate-300 mb-6">
              Your trusted partner in finding the perfect property. 
              We're committed to making your real estate dreams come true.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-amber-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-amber-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-amber-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-amber-500 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-amber-500 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-slate-300 hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#about" className="text-slate-300 hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#properties" className="text-slate-300 hover:text-amber-400 transition-colors">Properties</a></li>
              <li><a href="#services" className="text-slate-300 hover:text-amber-400 transition-colors">Services</a></li>
              <li><a href="#blog" className="text-slate-300 hover:text-amber-400 transition-colors">Blog</a></li>
              <li><a href="#contact" className="text-slate-300 hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-4">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-300 hover:text-amber-400 transition-colors">Buy Property</a></li>
              <li><a href="#" className="text-slate-300 hover:text-amber-400 transition-colors">Sell Property</a></li>
              <li><a href="#" className="text-slate-300 hover:text-amber-400 transition-colors">Rent Property</a></li>
              <li><a href="#" className="text-slate-300 hover:text-amber-400 transition-colors">Property Management</a></li>
              <li><a href="#" className="text-slate-300 hover:text-amber-400 transition-colors">Investment Consulting</a></li>
              <li><a href="#" className="text-slate-300 hover:text-amber-400 transition-colors">Property Valuation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-amber-400 mt-1 flex-shrink-0" size={20} />
                <span className="text-slate-300">
                  123 Real Estate Blvd, Suite 100<br />
                  Los Angeles, CA 90012
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-amber-400 flex-shrink-0" size={20} />
                <span className="text-slate-300">+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-amber-400 flex-shrink-0" size={20} />
                <span className="text-slate-300">info@eliteproperties.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © {currentYear} Elite Properties. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
