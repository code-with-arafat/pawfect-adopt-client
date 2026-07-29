import Link from "next/link";
import { Dog, Mail, Phone, MapPin } from "lucide-react";
// React Icons থেকে সোশাল আইকন ইমপোর্ট
import { FaGithub, FaLinkedin, FaXTwitter, FaFacebook } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
              <Dog className="w-7 h-7 text-emerald-400" />
              <span>Pawfect<span className="text-emerald-400">Adopt</span></span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Connecting loving families with pets in need of a forever home. Adopt, don't shop!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-base font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
              <li><Link href="/all-pets" className="hover:text-emerald-400 transition-colors">All Available Pets</Link></li>
              <li><Link href="/dashboard/add-pet" className="hover:text-emerald-400 transition-colors">List a Pet for Adoption</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-white text-base font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Rajshahi, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>support@pawfectadopt.com</span>
              </li>
            </ul>
          </div>

          {/* Social Links (react-icons দিয়ে তৈরি) */}
          <div>
            <h3 className="text-white text-base font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a href="#" className="p-2.5 bg-gray-800 rounded-full hover:bg-emerald-600 hover:text-white transition-all">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="#" className="p-2.5 bg-gray-800 rounded-full hover:bg-emerald-600 hover:text-white transition-all">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2.5 bg-gray-800 rounded-full hover:bg-emerald-600 hover:text-white transition-all">
                <FaXTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2.5 bg-gray-800 rounded-full hover:bg-emerald-600 hover:text-white transition-all">
                <FaFacebook className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} PawfectAdopt. Built with care by Arafat Codes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}