import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-montserrat font-bold mb-4">Career Compass</h3>
            <p className="text-gray-300 mb-4">
              Guiding students towards their dream careers through expert counseling and exam preparation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-accent transition-colors">
                <FaFacebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors">
                <FaInstagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors">
                <FaLinkedin className="h-6 w-6" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors">
                <FaYoutube className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-montserrat font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/exams" className="text-gray-300 hover:text-accent transition-colors">
                  Entrance Exams
                </Link>
              </li>
              <li>
                <Link to="/career-quiz" className="text-gray-300 hover:text-accent transition-colors">
                  Career Quiz
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-gray-300 hover:text-accent transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Exams */}
          <div>
            <h3 className="text-lg font-montserrat font-bold mb-4">Popular Exams</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/exams/clat" className="text-gray-300 hover:text-accent transition-colors">
                  CLAT
                </Link>
              </li>
              <li>
                <Link to="/exams/cuet" className="text-gray-300 hover:text-accent transition-colors">
                  CUET
                </Link>
              </li>
              <li>
                <Link to="/exams/ipmat" className="text-gray-300 hover:text-accent transition-colors">
                  IPMAT
                </Link>
              </li>
              <li>
                <Link to="/exams/nift" className="text-gray-300 hover:text-accent transition-colors">
                  NIFT
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-montserrat font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-300">
              <li>123 Education Street</li>
              <li>Chennai, Tamil Nadu 600001</li>
              <li>Phone: +91 98765 43210</li>
              <li>Email: info@careercompass.in</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} Career Compass. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;