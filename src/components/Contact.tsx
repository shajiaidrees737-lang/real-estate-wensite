import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Get In <span className="text-amber-500">Touch</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have questions or ready to start your real estate journey? 
            Our team is here to help. Contact us today!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    First Name
                  </label>
                  <input 
                    type="text"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-amber-500"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    Last Name
                  </label>
                  <input 
                    type="text"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-amber-500"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">
                  Email Address
                </label>
                <input 
                  type="email"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-amber-500"
                  placeholder="john.doe@example.com"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">
                  Phone Number
                </label>
                <input 
                  type="tel"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-amber-500"
                  placeholder="+1 (234) 567-890"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">
                  I'm interested in
                </label>
                <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-amber-500">
                  <option>Buying a Property</option>
                  <option>Selling a Property</option>
                  <option>Renting a Property</option>
                  <option>Property Investment</option>
                  <option>Property Management</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">
                  Message
                </label>
                <textarea 
                  rows={5}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-amber-500"
                  placeholder="Tell us about your needs..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-amber-500 text-white px-8 py-4 rounded-lg hover:bg-amber-600 transition-colors font-semibold text-lg flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <div className="bg-slate-900 text-white p-8 rounded-xl mb-6">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-500 p-3 rounded-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-slate-300">
                      123 Real Estate Blvd, Suite 100<br />
                      Los Angeles, CA 90012
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-500 p-3 rounded-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <p className="text-slate-300">+1 (234) 567-890</p>
                    <p className="text-slate-300">+1 (234) 567-891</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-500 p-3 rounded-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-slate-300">info@eliteproperties.com</p>
                    <p className="text-slate-300">support@eliteproperties.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-500 p-3 rounded-lg">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Office Hours</h4>
                    <p className="text-slate-300">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-slate-300">Saturday: 10:00 AM - 4:00 PM</p>
                    <p className="text-slate-300">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-slate-200 rounded-xl overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800" 
                alt="Map location"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
