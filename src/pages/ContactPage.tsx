import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-24 bg-cream-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-neutral-800 mb-6">Get in Touch</h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-neutral-800 mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-maroon-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-maroon-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-800 mb-1">Address</h3>
                    <p className="text-neutral-600">123 Fashion Avenue<br />Style City, SC 12345<br />United States</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-maroon-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-maroon-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-800 mb-1">Phone</h3>
                    <p className="text-neutral-600">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-maroon-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-maroon-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-800 mb-1">Email</h3>
                    <p className="text-neutral-600">hello@luxefashion.com<br />support@luxefashion.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-maroon-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-maroon-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-800 mb-1">Business Hours</h3>
                    <p className="text-neutral-600">Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 4:00 PM<br />Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* FAQ Section */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Quick Questions?</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-neutral-800 mb-1">Shipping & Returns</h4>
                  <p className="text-sm text-neutral-600">Free shipping on orders over $100. 30-day return policy.</p>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-800 mb-1">Size Guide</h4>
                  <p className="text-sm text-neutral-600">Check our detailed size guide for the perfect fit.</p>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-800 mb-1">Order Status</h4>
                  <p className="text-sm text-neutral-600">Track your order using your confirmation email.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-neutral-800 mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:border-maroon-500 focus:outline-none transition-colors duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:border-maroon-500 focus:outline-none transition-colors duration-200"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-neutral-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:border-maroon-500 focus:outline-none transition-colors duration-200"
                    placeholder="What can we help you with?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:border-maroon-500 focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="Tell us more about how we can help you..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="w-full md:w-auto inline-flex items-center justify-center space-x-2 bg-maroon-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-maroon-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                >
                  {isSubmitted ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Message Sent!</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <section className="mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-neutral-800 mb-6 text-center">Visit Our Store</h2>
            <div className="bg-neutral-200 h-64 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-neutral-500 mx-auto mb-4" />
                <p className="text-neutral-600">Interactive map would be integrated here</p>
                <p className="text-sm text-neutral-500">123 Fashion Avenue, Style City, SC 12345</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;