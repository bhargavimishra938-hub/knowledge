import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import aimLogo from "@/assets/aim-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img src={aimLogo} alt="AIM Computer Academy" className="h-8 w-8" />
              <span className="font-bold text-lg">AIM Computer Academy</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Empowering students with cutting-edge computer education and practical skills for the digital future.
            </p>
            <div className="flex space-x-3">
              <Facebook className="h-5 w-5 hover:text-secondary cursor-pointer transition-smooth" />
              <Twitter className="h-5 w-5 hover:text-secondary cursor-pointer transition-smooth" />
              <Instagram className="h-5 w-5 hover:text-secondary cursor-pointer transition-smooth" />
              <Linkedin className="h-5 w-5 hover:text-secondary cursor-pointer transition-smooth" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/explore" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Explore Courses
                </Link>
              </li>
              <li>
                <Link to="/knowledge" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Knowledge Hub
                </Link>
              </li>
              <li>
                <Link to="/assignments" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Assignments
                </Link>
              </li>
              <li>
                <Link to="/certificates" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Certificates
                </Link>
              </li>
            </ul>
          </div>

          {/* Academic Programs */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Academic Programs</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/80">Web Development</li>
              <li className="text-primary-foreground/80">Mobile App Development</li>
              <li className="text-primary-foreground/80">Data Science</li>
              <li className="text-primary-foreground/80">Digital Marketing</li>
              <li className="text-primary-foreground/80">Graphic Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-primary-foreground/80">+91 93350 26106</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-primary-foreground/80">aim.cica56@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-primary-foreground/80">53 A , main road Karrahi, Barra, Kanpur-208027

</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center">
          <p className="text-primary-foreground/80 text-sm">
            © 2024 AIM Computer Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;