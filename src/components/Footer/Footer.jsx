import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw, Mail, Phone, MapPin, Store } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="bg-zinc-950 text-zinc-400 mt-auto border-t border-zinc-900">
      
      {/* Upper Marketing bar */}
      <div id="footer-marketing-bar" className="border-b border-zinc-850 bg-zinc-905-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="p-2 bg-orange-600/10 text-orange-450 rounded-none">
                <Truck size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-zinc-200">Express Dispatch</h4>
                <p className="text-[11px] text-zinc-500 uppercase tracking-wider">Free delivery on orders over $100</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="p-2 bg-orange-600/10 text-orange-450 rounded-none">
                <RefreshCw size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-zinc-200">30-Day Refunds</h4>
                <p className="text-[11px] text-zinc-500 uppercase tracking-wider">Hassle-free, no questions asked</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="p-2 bg-orange-600/10 text-orange-450 rounded-none">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-zinc-200">Secure Vault Checkout</h4>
                <p className="text-[11px] text-zinc-500 uppercase tracking-wider">100% encrypted, tokenized billing</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Grid */}
      <div id="footer-links-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div id="footer-cols" className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1 - Brand description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-white font-sans tracking-tighter uppercase">
                Urban<span className="text-orange-500">Cart</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400 font-medium">
              UrbanCart is a mock highly optimized, client-side React e-commerce application demonstrating modern state orchestration and responsive utility architecture.
            </p>
          </div>

          {/* Col 2 - Shopping links */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-zinc-200 uppercase tracking-widest font-mono">Shop Categories</h4>
            <ul className="space-y-2 text-xs uppercase tracking-wider font-bold">
              <li><Link to="/products" className="hover:text-orange-550 transition duration-150">All Products</Link></li>
              <li><Link to="/products" className="hover:text-orange-550 transition duration-150">Apparel & Fashion</Link></li>
              <li><Link to="/products" className="hover:text-orange-550 transition duration-150 font-sans">Electronics</Link></li>
              <li><Link to="/products" className="hover:text-orange-555 transition duration-150">Home & Living</Link></li>
            </ul>
          </div>

          {/* Col 3 - Corporate support links */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-zinc-200 uppercase tracking-widest font-mono">Support</h4>
            <ul className="space-y-2 text-xs uppercase tracking-wider font-bold">
              <li><a href="#" className="hover:text-orange-550 transition duration-150">Help Desk</a></li>
              <li><a href="#" className="hover:text-orange-550 transition duration-150">Order Tracking</a></li>
              <li><a href="#" className="hover:text-orange-550 transition duration-150 font-sans">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-550 transition duration-150">Terms of Service</a></li>
            </ul>
          </div>

          {/* Col 4 - Contact channel */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-zinc-200 uppercase tracking-widest font-mono">Contact Details</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li className="flex items-center gap-2">
                <Mail size={12} className="text-orange-500" /> support@urbancart.io
              </li>
              <li className="flex items-center gap-2 font-sans">
                <Phone size={12} className="text-orange-500" /> +1 (999) 555-5201
              </li>
              <li className="flex items-center gap-2 leading-relaxed">
                <MapPin size={12} className="text-orange-500 flex-shrink-0" /> One Infinite Loop, Cupertino, CA
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div id="footer-bottom" className="border-t border-zinc-900 bg-zinc-950 py-6 text-center text-xs text-zinc-500 font-sans">
        <p>&copy; {currentYear} UrbanCart Inc. Developed as a full-stack preview solution.</p>
      </div>
    </footer>
  );
}
