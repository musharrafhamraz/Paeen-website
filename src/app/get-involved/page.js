'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Users, 
  ArrowLeft,
  Heart,
  HandHeart,
  Gift,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle,
  Star,
  Calendar,
  Clock,
  MapPin as LocationIcon
} from 'lucide-react';
import { addMember } from '../../lib/firebaseServices';

export default function GetInvolvedPage() {
  const [activeTab, setActiveTab] = useState('member');
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phoneNumber: '',
    gender: '',
    bloodGroup: '',
    areaOfInterest: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const membershipBenefits = [
    {
      icon: Calendar,
      title: "Exclusive Events",
      description: "Access to members-only workshops, networking events, and leadership development programs."
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Connect with other passionate individuals and build meaningful relationships."
    },
    {
      icon: Star,
      title: "Leadership Opportunities",
      description: "Take on leadership roles in projects and initiatives that interest you."
    },
    {
      icon: Heart,
      title: "Direct Impact",
      description: "See the direct impact of your contributions on the community and young people."
    },
    {
      icon: Gift,
      title: "Recognition",
      description: "Receive recognition for your contributions and achievements."
    },
    {
      icon: Mail,
      title: "Newsletter Access",
      description: "Stay updated with exclusive content, opportunities, and community news."
    }
  ];

  const donationTiers = [
    {
      name: "Friend",
      amount: "$25",
      description: "Support our basic programs and operations",
      benefits: [
        "Thank you letter",
        "Quarterly newsletter",
        "Invitation to annual appreciation event"
      ]
    },
    {
      name: "Supporter",
      amount: "$50",
      description: "Help us expand our youth programs",
      benefits: [
        "All Friend benefits",
        "PYA supporter badge",
        "Early access to event registration",
        "Annual impact report"
      ]
    },
    {
      name: "Champion",
      amount: "$100",
      description: "Make a significant impact on youth development",
      benefits: [
        "All Supporter benefits",
        "Personalized thank you video",
        "Invitation to exclusive donor events",
        "Recognition on our website"
      ]
    },
    {
      name: "Leader",
      amount: "$250",
      description: "Lead the way in youth empowerment",
      benefits: [
        "All Champion benefits",
        "Private tour of our programs",
        "Opportunity to name a program or initiative",
        "Quarterly check-ins with our team"
      ]
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await addMember(formData);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        age: '',
        phoneNumber: '',
        gender: '',
        bloodGroup: '',
        areaOfInterest: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('There was an error submitting your application. Please try again.');
    } finally {
      setIsSubmitting(false);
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
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Paeen Youth Alliance
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/about" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">About Us</Link>
              <Link href="/projects" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">Our Work</Link>
              <Link href="/events" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">Events</Link>
              <Link href="/get-involved" className="text-purple-600 font-medium">Get Involved</Link>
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
            <h1 className="text-5xl font-bold text-gray-800 mb-6">Get Involved</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join the Paeen Youth Alliance and be part of a movement that&apos;s transforming our community. 
              There are many ways to contribute and make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveTab('member')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'member'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-purple-50'
              }`}
            >
              Become a Member
            </button>
            <button
              onClick={() => setActiveTab('donate')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'donate'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-purple-50'
              }`}
            >
              Donate
            </button>
          </div>
        </div>
      </section>

      {/* Membership Section */}
      {activeTab === 'member' && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Become a Member</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join our community of changemakers and enjoy exclusive benefits while making a difference 
                in the lives of young people.
              </p>
            </div>

            {submitSuccess ? (
              <div className="max-w-2xl mx-auto text-center">
                <div className="bg-green-50 border border-green-200 rounded-xl p-8">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Application Submitted!</h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for your interest in joining the Paeen Youth Alliance. We&apos;ve received your application 
                    and will review it shortly. You&apos;ll hear from us within 3-5 business days.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="bg-purple-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Why Become a Member?</h3>
                  <div className="space-y-4">
                    {membershipBenefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="bg-purple-100 p-2 rounded-lg">
                          <benefit.icon className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">{benefit.title}</h4>
                          <p className="text-gray-600 text-sm">{benefit.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Join Today</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-900"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Age *</label>
                        <input
                          type="number"
                          name="age"
                          value={formData.age}
                          onChange={handleInputChange}
                          required
                          min="16"
                          max="100"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-900"
                          placeholder="Age"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-900"
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                          <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-900"
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                      <select
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-900"
                      >
                        <option value="">Select Blood Group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="Don&apos;t know">Don&apos;t know</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Area of Interest *</label>
                      <select
                        name="areaOfInterest"
                        value={formData.areaOfInterest}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-900"
                      >
                        <option value="">Select an area of interest</option>
                        <option value="Youth Mentorship">Youth Mentorship</option>
                        <option value="Event Planning">Event Planning</option>
                        <option value="Community Outreach">Community Outreach</option>
                        <option value="Administrative Support">Administrative Support</option>
                        <option value="Fundraising">Fundraising</option>
                        <option value="Social Media & Marketing">Social Media & Marketing</option>
                        <option value="Education & Training">Education & Training</option>
                        <option value="Health & Wellness">Health & Wellness</option>
                        <option value="Environmental Initiatives">Environmental Initiatives</option>
                        <option value="Technology & Innovation">Technology & Innovation</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-900"
                        placeholder="Tell us about your interests and how you&apos;d like to contribute"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Donation Section */}
      {activeTab === 'donate' && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Support Our Mission</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Your donation helps us create opportunities for young people and build a stronger community. 
                Every contribution makes a difference.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {donationTiers.map((tier, index) => (
                <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 p-6 text-center hover:shadow-xl transition-all duration-200">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{tier.name}</h3>
                  <div className="text-3xl font-bold text-purple-600 mb-2">{tier.amount}</div>
                  <p className="text-gray-600 text-sm mb-4">{tier.description}</p>
                  <ul className="text-left space-y-2 mb-6">
                    {tier.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                    Donate {tier.amount}
                  </button>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-gray-600 mb-4">Want to make a custom donation amount?</p>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-8 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 inline-flex items-center space-x-2">
                <span>Custom Donation</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Have Questions?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;d love to hear from you! Get in touch with us to learn more about how you can get involved.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Mail className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-4">info@paeenyouthalliance.org</p>
              <p className="text-sm text-gray-500">We typically respond within 24 hours</p>
            </div>

            <div className="text-center">
              <div className="bg-pink-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Phone className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">+1 (555) 123-4567</p>
              <p className="text-sm text-gray-500">Monday-Friday, 9 AM - 5 PM</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-4">Paeen Community Center</p>
              <p className="text-sm text-gray-500">123 Community Street, Paeen</p>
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
