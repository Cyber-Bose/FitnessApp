import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Droplets, Activity, Zap, Smartphone, Brain, Shield, Award, Users, Star, Play, ArrowRight, CheckCircle, Wifi, Battery } from 'lucide-react';
import FitnessOnboardingForm from "./pages/FitnessOnboardingForm";

const InfitoLanding = () => {
  const [isVisible, setIsVisible] = useState({});
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "Cardiologist, Johns Hopkins",
      content: "INFITO's precision in heart rate monitoring rivals medical-grade equipment. A game-changer for preventive healthcare.",
      rating: 5,
      image: "👩‍⚕️"
    },
    {
      name: "Marcus Rodriguez",
      role: "Professional Athlete",
      content: "This device helped me optimize my training and prevent overexertion. The SPO2 tracking is incredibly accurate.",
      rating: 5,
      image: "🏃‍♂️"
    },
    {
      name: "Jennifer Walsh",
      role: "Fitness Enthusiast",
      content: "Finally, a health tracker that understands my body. The AI insights have transformed my wellness journey.",
      rating: 5,
      image: "💪"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const redirectToDashboard = () => {
    // Replace with your actual form page navigation
    alert('🚀 Redirecting to personalized setup...\n\nNext: Create your health profile and unlock your personalized dashboard!');
  };

  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-gray-900 to-cyan-900/20"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.15) 0%, transparent 60%), 
                             radial-gradient(circle at 75% 75%, rgba(0, 245, 255, 0.1) 0%, transparent 60%),
                             radial-gradient(circle at 50% 100%, rgba(244, 114, 182, 0.08) 0%, transparent 70%)`,
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        ></div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-gray-900/80 border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              INFITO
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-300 hover:text-cyan-400 transition-colors">Features</a>
              <a href="#technology" className="text-gray-300 hover:text-cyan-400 transition-colors">Technology</a>
              <a href="#testimonials" className="text-gray-300 hover:text-cyan-400 transition-colors">Reviews</a>
              <a href="#pricing" className="text-gray-300 hover:text-cyan-400 transition-colors">Pricing</a>
            </div>
            <button 
  onClick={() => navigate("/form")}
  className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
>
  Get Started
</button>

          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2 rounded-full border border-cyan-500/30">
                <Star className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-cyan-300">World's Most Advanced Health Band</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
                  Your Health,
                </span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Redefined
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl">
                Experience the future of health monitoring with INFITO's revolutionary smart band. 
                Track your <span className="text-red-400 font-semibold">heart rate</span>, 
                <span className="text-blue-400 font-semibold"> SPO2 levels</span>, 
                <span className="text-cyan-400 font-semibold"> hydration</span>, and unlock 
                personalized insights powered by cutting-edge AI technology.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate("/form")}
                className="group relative bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Start Your Health Journey</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/50 to-purple-500/50 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
              </button>
              
              <button className="group flex items-center space-x-3 px-8 py-4 rounded-2xl border border-gray-700 hover:border-cyan-500/50 bg-gray-800/50 hover:bg-gray-800/80 transition-all duration-300">
                <Play className="w-5 h-5 text-cyan-400" />
                <span className="font-semibold">Watch Demo</span>
              </button>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-800/50">
              <div className="text-center">
                <div className="text-3xl font-black text-cyan-400">99.9%</div>
                <div className="text-sm text-gray-400">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-purple-400">50K+</div>
                <div className="text-sm text-gray-400">Happy Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-pink-400">24/7</div>
                <div className="text-sm text-gray-400">Monitoring</div>
              </div>
            </div>
          </div>
          
          {/* Device Showcase */}
          <div className="relative flex justify-center items-center">
            <div className="relative">
              {/* Outer Ring */}
              <div className="w-96 h-96 border-2 border-cyan-500/30 rounded-full animate-spin-slow absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-4 h-4 bg-cyan-400 rounded-full absolute -top-2 left-1/2 transform -translate-x-1/2 shadow-lg shadow-cyan-400/50"></div>
              </div>
              
              {/* Middle Ring */}
              <div className="w-80 h-80 border border-purple-500/40 rounded-full animate-pulse absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
              
              {/* Device */}
              <div className="relative z-10 transform hover:scale-110 transition-transform duration-500">
                <div className="w-64 h-20 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full shadow-2xl border border-gray-700 relative overflow-hidden">
                  {/* Screen */}
                  <div className="absolute inset-2 bg-gradient-to-r from-cyan-500/80 to-purple-600/80 rounded-full animate-pulse">
                    <div className="w-full h-full flex items-center justify-center">
                      <Heart className="w-8 h-8 text-white animate-bounce" />
                    </div>
                  </div>
                  
                  {/* Sensors */}
                  <div className="absolute bottom-1 left-4 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1 right-4 w-3 h-3 bg-red-400 rounded-full animate-ping animation-delay-500"></div>
                </div>
                
                {/* Floating Icons */}
                <div className="absolute -top-12 -left-12 bg-red-500/20 p-3 rounded-full border border-red-500/30 animate-float">
                  <Heart className="w-6 h-6 text-red-400" />
                </div>
                <div className="absolute -top-8 -right-16 bg-blue-500/20 p-3 rounded-full border border-blue-500/30 animate-float animation-delay-1000">
                  <Activity className="w-6 h-6 text-blue-400" />
                </div>
                <div className="absolute -bottom-12 -left-8 bg-cyan-500/20 p-3 rounded-full border border-cyan-500/30 animate-float animation-delay-2000">
                  <Droplets className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 bg-gradient-to-b from-transparent to-gray-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Revolutionary Features
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              INFITO combines medical-grade sensors with AI-powered analytics to deliver 
              unprecedented insights into your health and wellness journey.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Advanced Heart Rate Monitoring",
                description: "Military-grade PPG sensors track your heart rate with 99.9% accuracy. Real-time alerts for irregular rhythms, resting HR trends, and workout optimization.",
                color: "red",
                metrics: "±1 BPM accuracy"
              },
              {
                icon: Activity,
                title: "Medical-Grade SPO2 Tracking",
                description: "Monitor blood oxygen saturation levels continuously. Perfect for altitude training, sleep apnea detection, and overall respiratory health assessment.",
                color: "blue",
                metrics: "±2% accuracy"
              },
              {
                icon: Droplets,
                title: "Smart Hydration Coach",
                description: "AI-powered hydration tracking learns your patterns and sends personalized reminders. Track water intake, sweat loss, and optimal hydration timing.",
                color: "cyan",
                metrics: "8 glasses/day avg"
              },
              {
                icon: Brain,
                title: "AI Health Insights",
                description: "Machine learning algorithms analyze your data patterns to predict health trends, suggest lifestyle improvements, and prevent potential issues.",
                color: "purple",
                metrics: "95% prediction accuracy"
              },
              {
                icon: Zap,
                title: "10-Day Battery Life",
                description: "Ultra-efficient power management with wireless charging. Fast charging gives you 24 hours of use in just 15 minutes of charging time.",
                color: "yellow",
                metrics: "15min = 24hr use"
              },
              {
                icon: Smartphone,
                title: "Seamless Connectivity",
                description: "Instant sync with iOS and Android. Real-time notifications, emergency alerts, and seamless integration with popular health apps.",
                color: "green",
                metrics: "< 2s sync time"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className={`w-16 h-16 bg-gradient-to-r from-${feature.color}-500/20 to-${feature.color}-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-8 h-8 text-${feature.color}-400`} />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-300 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed mb-4">
                  {feature.description}
                </p>
                
                <div className={`inline-flex items-center space-x-2 text-${feature.color}-400 font-semibold text-sm`}>
                  <CheckCircle className="w-4 h-4" />
                  <span>{feature.metrics}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="relative z-10 py-24 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black mb-8">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Cutting-Edge Technology
                </span>
              </h2>
              
              <div className="space-y-8">
                {[
                  {
                    icon: Shield,
                    title: "Medical-Grade Sensors",
                    description: "FDA-approved sensors with clinical-level accuracy. Triple redundancy ensures consistent, reliable readings even during intense activities."
                  },
                  {
                    icon: Wifi,
                    title: "Advanced Connectivity",
                    description: "Dual-band Wi-Fi, Bluetooth 5.3, and NFC connectivity. Instant data sync and emergency communication capabilities built-in."
                  },
                  {
                    icon: Battery,
                    title: "Smart Power Management",
                    description: "Proprietary ultra-low power chipset with adaptive sampling. Maintains full functionality while extending battery life up to 10 days."
                  }
                ].map((tech, index) => (
                  <div key={index} className="flex space-x-4 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <tech.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-300 transition-colors">
                        {tech.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">
                        {tech.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">Live Health Data</h3>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-gradient-to-br from-red-500/10 to-red-600/10 rounded-2xl border border-red-500/20">
                    <Heart className="w-8 h-8 text-red-400 mx-auto mb-2 animate-pulse" />
                    <div className="text-3xl font-black text-red-400">72</div>
                    <div className="text-sm text-gray-400">BPM</div>
                  </div>
                  
                  <div className="text-center p-4 bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-2xl border border-blue-500/20">
                    <Activity className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-3xl font-black text-blue-400">98%</div>
                    <div className="text-sm text-gray-400">SPO2</div>
                  </div>
                  
                  <div className="text-center p-4 bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 rounded-2xl border border-cyan-500/20">
                    <Droplets className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                    <div className="text-3xl font-black text-cyan-400">2.1L</div>
                    <div className="text-sm text-gray-400">Hydration</div>
                  </div>
                  
                  <div className="text-center p-4 bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-2xl border border-green-500/20">
                    <Battery className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-3xl font-black text-green-400">85%</div>
                    <div className="text-sm text-gray-400">Battery</div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-2xl border border-purple-500/20">
                  <div className="flex items-center space-x-2 mb-2">
                    <Brain className="w-5 h-5 text-purple-400" />
                    <span className="font-semibold text-purple-400">AI Insight</span>
                  </div>
                  <p className="text-sm text-gray-300">
                    Your hydration is 15% below optimal. Consider drinking 300ml water in the next hour for peak performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative z-10 py-24 bg-gradient-to-b from-transparent to-gray-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Trusted by Thousands
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Join the community of health enthusiasts who've transformed their lives with INFITO
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-3xl p-12 text-center">
              <div className="text-6xl mb-6">{testimonials[currentTestimonial].image}</div>
              
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <blockquote className="text-2xl text-gray-200 leading-relaxed mb-8 italic">
                "{testimonials[currentTestimonial].content}"
              </blockquote>
              
              <div>
                <div className="text-xl font-bold text-white">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-cyan-400 font-medium">
                  {testimonials[currentTestimonial].role}
                </div>
              </div>
            </div>
            
            {/* Testimonial Indicators */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-cyan-400 scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-lg border border-cyan-500/20 rounded-3xl p-12">
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                Ready to Transform
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Your Health Journey?
              </span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Join thousands of users who've revolutionized their health with INFITO. 
              Start your personalized health journey today and unlock insights you never knew existed.
            </p>
            
            <div className="space-y-4">
              <button 
                onClick={() => navigate("/form")}
                className="group relative bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 px-12 py-6 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25"
              >
                <span className="flex items-center justify-center space-x-3">
                  <span>Create Your Health Profile</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/50 to-purple-500/50 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
              </button>
              
              <p className="text-sm text-gray-400">
                30-day money-back guarantee • Free shipping worldwide • 2-year warranty
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-800/50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-4">
                INFITO
              </div>
              <p className="text-gray-400">
                Revolutionizing health monitoring with cutting-edge technology and AI-powered insights.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Product</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Features</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Technology</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Specifications</a>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Help Center</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Contact Us</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Warranty</a>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">About</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Privacy</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Terms</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800/50 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 INFITO. All rights reserved. Revolutionizing health, one heartbeat at a time.</p>
          </div>
        </div>
      </footer>
</div>
  );
};
export default InfitoLanding;