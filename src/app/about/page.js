'use client';

import Link from 'next/link';
import { 
  Users, 
  Heart, 
  Lightbulb, 
  Globe, 
  Target, 
  Eye, 
  Award, 
  ArrowLeft,
  Mail,
  Linkedin,
  Twitter
} from 'lucide-react';

export default function AboutPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Executive Director",
      bio: "Passionate youth advocate with 8+ years of experience in community development and youth leadership programs.",
      image: "/api/placeholder/200/200",
      email: "sarah@paeenyouthalliance.org",
      linkedin: "#",
      twitter: "#"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Program Coordinator",
      bio: "Former youth participant turned leader, dedicated to creating opportunities for young people in our community.",
      image: "/api/placeholder/200/200",
      email: "michael@paeenyouthalliance.org",
      linkedin: "#",
      twitter: "#"
    },
    {
      id: 3,
      name: "Aisha Patel",
      role: "Community Outreach Manager",
      bio: "Expert in building partnerships and connecting youth with meaningful opportunities in the community.",
      image: "/api/placeholder/200/200",
      email: "aisha@paeenyouthalliance.org",
      linkedin: "#",
      twitter: "#"
    },
    {
      id: 4,
      name: "David Rodriguez",
      role: "Youth Programs Director",
      bio: "Former teacher who believes in the power of education and mentorship to transform young lives.",
      image: "/api/placeholder/200/200",
      email: "david@paeenyouthalliance.org",
      linkedin: "#",
      twitter: "#"
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Community First",
      description: "We believe in the power of community and work to strengthen bonds between young people and their neighborhoods."
    },
    {
      icon: Lightbulb,
      title: "Innovation & Creativity",
      description: "We encourage creative thinking and innovative solutions to address community challenges."
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "We prepare youth to think globally while acting locally, fostering understanding and collaboration."
    },
    {
      icon: Users,
      title: "Inclusive Leadership",
      description: "We believe everyone has the potential to lead and create positive change in their community."
    },
    {
      icon: Target,
      title: "Impact-Driven",
      description: "We focus on measurable outcomes and lasting positive change in everything we do."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in all our programs and maintain high standards for youth development."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg border-b border-purple-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src="/logo2.png" alt="Paeen Youth Alliance Logo" className="h-10 w-auto" />
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Paeen Youth Alliance
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/about" className="text-purple-600 font-medium">About Us</Link>
              <Link href="/projects" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">Our Work</Link>
              <Link href="/events" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">Events</Link>
              <Link href="/get-involved" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">Get Involved</Link>
              <Link href="/blog" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">Blog</Link>
              <Link href="/contact" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">Contact</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Link href="/" className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 mb-8">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-5xl font-bold text-gray-800 mb-6">About Paeen Youth Alliance</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are a youth-led alliance dedicated to empowering young people in the Paeen community 
              through leadership development, community engagement, and innovative projects.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 p-8">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower young people in the Paeen community through leadership development, 
                community engagement, and innovative projects that create lasting positive change.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-pink-200 p-8">
              <div className="bg-pink-100 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Eye className="h-8 w-8 text-pink-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                A thriving community where every young person has the opportunity to develop their 
                leadership potential and contribute meaningfully to society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Story</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to a thriving youth movement
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-purple-600">2018</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Founded</h3>
                <p className="text-gray-600">Started as a small group of passionate youth leaders with a vision for community change.</p>
              </div>

              <div className="text-center">
                <div className="bg-pink-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-pink-600">2020</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Growth</h3>
                <p className="text-gray-600">Expanded to serve 100+ youth annually with multiple programs and initiatives.</p>
              </div>

              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">2024</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Today</h3>
                <p className="text-gray-600">A recognized leader in youth development with partnerships across the community.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 p-6 text-center">
                <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dedicated professionals committed to empowering youth and building stronger communities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 p-6 text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                  <Users className="h-12 w-12 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-purple-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                <div className="flex justify-center space-x-3">
                  <a href={`mailto:${member.email}`} className="text-gray-400 hover:text-purple-600 transition-colors">
                    <Mail className="h-5 w-5" />
                  </a>
                  <a href={member.linkedin} className="text-gray-400 hover:text-purple-600 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href={member.twitter} className="text-gray-400 hover:text-purple-600 transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Join Our Mission</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
            Ready to make a difference? Join the Paeen Youth Alliance and be part of something bigger than yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-involved"
              className="bg-white text-purple-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Involved
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-purple-600 transition-colors"
            >
              Contact Us
            </Link>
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
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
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
