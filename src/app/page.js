'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  Calendar, 
  Heart, 
  Lightbulb, 
  Globe, 
  ArrowRight, 
  Instagram, 
  Facebook, 
  Twitter,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Star
} from 'lucide-react';
import { getFeaturedEvents, getFeaturedBlogPosts, getFeaturedProjects } from '../lib/firebaseServices';

export default function Home() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [recentProjects, setRecentProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch featured events and projects
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsData, projectsData] = await Promise.all([
          getFeaturedEvents(3),
          getFeaturedProjects(3)
        ]);
        setUpcomingEvents(eventsData);
        setRecentProjects(projectsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg border-b border-purple-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src="/logo2.png" alt="Paeen Youth Alliance Logo" className="h-10 w-auto" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Paeen Youth Alliance
              </h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/about" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
                About Us
              </Link>
              <Link href="/projects" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
                Our Work
              </Link>
              <Link href="/events" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
                Events
              </Link>
              <Link href="/get-involved" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
                Get Involved
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
                Blog
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
                Contact
              </Link>
              
              {user ? (
                <>
                  <Link 
                    href="/dashboard" 
                    className="flex items-center space-x-2 text-gray-700 hover:text-purple-600 transition-colors"
                  >
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
                  >
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link 
                  href="/login" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-medium"
                >
                  Admin Login
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-purple-600"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-3">
                <Link href="/about" className="text-gray-700 hover:text-purple-600 transition-colors py-2" onClick={() => setIsMenuOpen(false)}>
                  About Us
                </Link>
                <Link href="/projects" className="text-gray-700 hover:text-purple-600 transition-colors py-2" onClick={() => setIsMenuOpen(false)}>
                  Our Work
                </Link>
                <Link href="/events" className="text-gray-700 hover:text-purple-600 transition-colors py-2" onClick={() => setIsMenuOpen(false)}>
                  Events
                </Link>
                <Link href="/get-involved" className="text-gray-700 hover:text-purple-600 transition-colors py-2" onClick={() => setIsMenuOpen(false)}>
                  Get Involved
                </Link>
                <Link href="/blog" className="text-gray-700 hover:text-purple-600 transition-colors py-2" onClick={() => setIsMenuOpen(false)}>
                  Blog
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-purple-600 transition-colors py-2" onClick={() => setIsMenuOpen(false)}>
                  Contact
                </Link>
                
                {user ? (
                  <>
                    <Link 
                      href="/dashboard" 
                      className="text-gray-700 hover:text-purple-600 transition-colors py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="text-gray-700 hover:text-red-600 transition-colors py-2 text-left"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link 
                    href="/login" 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-medium text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin Login
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <img src="/logo2.png" alt="Paeen Youth Alliance Logo" className="h-32 w-auto" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6">
              Empowering <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Youth</span> Leaders
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              Join the Paeen Youth Alliance and be part of a movement that&apos;s transforming our community 
              through leadership, innovation, and meaningful action.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/get-involved"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 hover:from-purple-700 hover:to-pink-700 flex items-center justify-center space-x-2 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span>Join Us Today</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/projects"
                className="border-2 border-purple-600 text-purple-600 font-semibold py-4 px-8 rounded-lg transition-all duration-200 hover:bg-purple-600 hover:text-white flex items-center justify-center space-x-2 text-lg"
              >
                <span>See Our Work</span>
                <ChevronRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To empower young people in the Paeen community through leadership development, 
              community engagement, and innovative projects that create lasting positive change.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Community First</h3>
              <p className="text-gray-600">We believe in the power of community and work to strengthen bonds between young people and their neighborhoods.</p>
            </div>

            <div className="text-center p-8 bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-pink-200">
              <div className="bg-pink-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Lightbulb className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Innovation & Creativity</h3>
              <p className="text-gray-600">We encourage creative thinking and innovative solutions to address community challenges.</p>
            </div>

            <div className="text-center p-8 bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-blue-200">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Globe className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Global Perspective</h3>
              <p className="text-gray-600">We prepare youth to think globally while acting locally, fostering understanding and collaboration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Upcoming Events</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join us for exciting events that bring our community together and create opportunities for growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 p-6 hover:shadow-xl transition-all duration-200">
                <div className="flex items-center space-x-2 mb-4">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  <span className="text-sm text-purple-600 font-medium">{event.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                  <span>⏰ {event.time}</span>
                </div>
                <Link
                  href={`/events/${event.id}`}
                  className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/events"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:from-purple-700 hover:to-pink-700 inline-flex items-center space-x-2"
            >
              <span>View All Events</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how we&apos;re making a difference in the Paeen community through our innovative projects and initiatives.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {recentProjects.map((project) => (
              <div key={project.id} className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 overflow-hidden hover:shadow-xl transition-all duration-200">
                <div className="h-48 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                  <div className="text-center">
                    <Star className="h-12 w-12 text-purple-600 mx-auto mb-2" />
                    <span className="text-purple-600 font-medium">Project Image</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-green-800 font-medium text-sm">Impact: {project.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="border-2 border-purple-600 text-purple-600 font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:bg-purple-600 hover:text-white inline-flex items-center space-x-2"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Stay Connected</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Follow us on social media to stay updated with our latest news, events, and community stories.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-xl shadow-lg">
              <Instagram className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Instagram</h3>
              <p className="mb-4">Follow our daily stories and behind-the-scenes moments</p>
              <a href="#" className="inline-flex items-center space-x-2 hover:underline">
                <span>@paeenyouthalliance</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl shadow-lg">
              <Facebook className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Facebook</h3>
              <p className="mb-4">Join our community discussions and event updates</p>
              <a href="#" className="inline-flex items-center space-x-2 hover:underline">
                <span>Paeen Youth Alliance</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-xl shadow-lg">
              <Twitter className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Twitter</h3>
              <p className="mb-4">Get real-time updates and join the conversation</p>
              <a href="#" className="inline-flex items-center space-x-2 hover:underline">
                <span>@PYA_Community</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src="/logo2.png" alt="Paeen Youth Alliance Logo" className="h-8 w-auto" />
                <h3 className="text-xl font-bold">Paeen Youth Alliance</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Empowering young leaders to create positive change in our community.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/projects" className="text-gray-300 hover:text-white transition-colors">Our Work</Link></li>
                <li><Link href="/events" className="text-gray-300 hover:text-white transition-colors">Events</Link></li>
                <li><Link href="/get-involved" className="text-gray-300 hover:text-white transition-colors">Get Involved</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><Link href="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/news" className="text-gray-300 hover:text-white transition-colors">News</Link></li>
                <li><Link href="/resources" className="text-gray-300 hover:text-white transition-colors">Resources</Link></li>
                <li><Link href="/donate" className="text-gray-300 hover:text-white transition-colors">Donate</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@paeenyouthalliance.org</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Paeen Community Center</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Paeen Youth Alliance. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
