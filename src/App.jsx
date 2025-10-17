import React, { useState } from 'react';
import { Menu, X, LogIn, UserPlus, Users, Network, Calendar, Briefcase, Mail, Smartphone } from 'lucide-react';

export default function AlumniConnect() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userType, setUserType] = useState('');
  const [signupData, setSignupData] = useState({ 
    name: '', email: '', dob: '', gender: '', registerNumber: '', batch: '', password: '' 
  });
  const [loginData, setLoginData] = useState({ email: '', password: '', remember: false });

  const handleSignup = (e) => {
    e.preventDefault();
    alert('Signup submitted: ' + JSON.stringify(signupData));
    setShowSignup(false);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert('Login as ' + userType + ': ' + loginData.email);
    setShowLogin(false);
  };

  const handleGoogleLogin = () => {
    alert('Google login for ' + userType);
  };

  const handleMicrosoftLogin = () => {
    alert('Microsoft login for ' + userType);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Users className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold text-white">AlumniConnect</span>
            </div>
            
            <div className="hidden md:flex gap-6">
              <a href="#features" className="text-white hover:text-indigo-100 transition">Features</a>
              <a href="#about" className="text-white hover:text-indigo-100 transition">About</a>
              <a href="#contact" className="text-white hover:text-indigo-100 transition">Contact</a>
            </div>

            <div className="hidden md:flex gap-3">
              <button onClick={() => setShowLogin(true)} className="flex items-center gap-2 px-4 py-2 text-indigo-600 bg-white rounded-lg hover:bg-indigo-50 transition font-semibold">
                <LogIn className="w-4 h-4" />
                Login
              </button>
              <button onClick={() => {setShowSignup(true); setUserType('');}} className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 rounded-lg hover:bg-indigo-100 transition font-semibold">
                <UserPlus className="w-4 h-4" />
                Sign Up
              </button>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-3">
              <button onClick={() => setShowLogin(true)} className="w-full py-2 text-indigo-600 bg-white rounded-lg hover:bg-indigo-50 font-semibold">Login</button>
              <button onClick={() => {setShowSignup(true); setUserType('');}} className="w-full py-2 bg-white text-indigo-600 rounded-lg hover:bg-indigo-100 font-semibold">Sign Up</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-indigo-900 mb-6">
          Connect with Your Alumni Network
        </h1>
        <p className="text-xl text-indigo-700 mb-10 max-w-2xl mx-auto">
          Stay connected with classmates, share experiences, and grow your professional network. Build lasting relationships with your alma mater community.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => {setShowSignup(true); setUserType('');}} className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg text-lg font-semibold hover:shadow-lg transition">
            Get Started
          </button>
          <button onClick={() => setShowLogin(true)} className="px-8 py-3 bg-white text-indigo-600 border-2 border-indigo-600 rounded-lg text-lg font-semibold hover:bg-indigo-50 transition">
            I'm Already Member
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white bg-opacity-60 backdrop-blur-sm py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-indigo-900 mb-16">Why Join Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-lg hover:shadow-lg transition">
              <Network className="w-12 h-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold text-indigo-900 mb-3">Network & Connect</h3>
              <p className="text-indigo-700">Build meaningful connections with alumni from your batch and other years. Expand your professional and personal network.</p>
            </div>
            <div className="p-8 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg hover:shadow-lg transition">
              <Calendar className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold text-purple-900 mb-3">Alumni Events</h3>
              <p className="text-purple-700">Stay updated with reunion events, meetups, and networking sessions. Never miss out on connecting with your batch mates.</p>
            </div>
            <div className="p-8 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg hover:shadow-lg transition">
              <Briefcase className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-blue-900 mb-3">Career Opportunities</h3>
              <p className="text-blue-700">Discover job opportunities shared by alumni. Help each other grow professionally and advance your careers together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-500 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2 text-white">50K+</div>
              <p className="text-indigo-100">Active Alumni Members</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-white">200+</div>
              <p className="text-indigo-100">Events Hosted Yearly</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-white">1000+</div>
              <p className="text-indigo-100">Job Placements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-indigo-900 to-purple-900 text-indigo-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-6 h-6 text-indigo-300" />
                <span className="font-bold text-white">AlumniConnect</span>
              </div>
              <p className="text-sm">Connecting alumni worldwide</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-indigo-200">About Us</a></li><li><a href="#" className="hover:text-indigo-200">Features</a></li><li><a href="#" className="hover:text-indigo-200">Events</a></li></ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-indigo-200">Help Center</a></li><li><a href="#" className="hover:text-indigo-200">Contact</a></li><li><a href="#" className="hover:text-indigo-200">Privacy</a></li></ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Follow Us</h4>
              <ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-indigo-200">Facebook</a></li><li><a href="#" className="hover:text-indigo-200">LinkedIn</a></li><li><a href="#" className="hover:text-indigo-200">Twitter</a></li></ul>
            </div>
          </div>
          <div className="border-t border-indigo-800 pt-8 text-center text-sm">
            <p>&copy; 2025 AlumniConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Signup Modal */}
      {showSignup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-indigo-50 to-purple-50 rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-indigo-900">Create Account</h2>
                <button onClick={() => {setShowSignup(false); setUserType('');}} className="text-indigo-500 hover:text-indigo-700">
                  <X />
                </button>
              </div>

              {!userType ? (
                <div className="space-y-4">
                  <p className="text-center text-indigo-700 font-semibold mb-6">Select your role:</p>
                  <button 
                    onClick={() => setUserType('student')}
                    className="w-full py-3 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
                  >
                    👨‍🎓 Student
                  </button>
                  <button 
                    onClick={() => setUserType('alumni')}
                    className="w-full py-3 bg-gradient-to-r from-green-400 to-green-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
                  >
                    🎯 Alumni
                  </button>
                  <button 
                    onClick={() => setUserType('staff')}
                    className="w-full py-3 bg-gradient-to-r from-purple-400 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
                  >
                    👔 Staff
                  </button>
                  <button 
                    onClick={() => setUserType('dean')}
                    className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
                  >
                    🎓 University Dean/Head
                  </button>
                  <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-xs text-amber-800 text-center">
                      <strong>Note for University Heads:</strong> Your account will be created by our administrators. Please contact support if you need assistance.
                    </p>
                  </div>
                </div>
              ) : userType === 'dean' ? (
                <div className="space-y-4">
                  <div className="text-center mb-6">
                    <button 
                      onClick={() => setUserType('')}
                      className="text-sm text-indigo-600 hover:underline"
                    >
                      ← Change Role
                    </button>
                    <p className="text-indigo-900 font-semibold">University Dean/Head Registration</p>
                  </div>
                  <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-lg">
                    <h3 className="font-semibold text-amber-900 mb-2">Admin-Only Account Creation</h3>
                    <p className="text-sm text-amber-800 mb-4">
                      University Dean/Head accounts are created exclusively by our administrators with customized permissions and access controls.
                    </p>
                    <div className="space-y-2 text-sm text-amber-900">
                      <p><strong>As a Dean, you will be able to:</strong></p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Manage all staff members in your institution</li>
                        <li>Promote staff to HOD (Head of Department)</li>
                        <li>Demote HOD back to staff position</li>
                        <li>Oversee alumni and student activities</li>
                        <li>Access institutional analytics and reports</li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <h4 className="font-semibold text-indigo-900 mb-2">To Get Started:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-indigo-800">
                      <li>Contact our support team at <a href="mailto:admin@alumniconnect.com" className="text-indigo-600 underline">admin@alumniconnect.com</a></li>
                      <li>Provide your university credentials and documentation</li>
                      <li>Our team will verify and create your customized account</li>
                      <li>You'll receive login credentials within 24-48 hours</li>
                    </ol>
                  </div>
                  <button 
                    onClick={() => alert('Please contact admin@alumniconnect.com to create a University Head account. Our team will assist you with the setup process.')}
                    className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
                  >
                    Contact Admin Support
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <button 
                      onClick={() => setUserType('')}
                      className="text-sm text-indigo-600 hover:underline"
                    >
                      ← Change Role
                    </button>
                    <p className="text-indigo-900 font-semibold capitalize">Signing up as: {userType}</p>
                  </div>
                  <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    value={signupData.name}
                    onChange={(e) => setSignupData({...signupData, name: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com" 
                    value={signupData.email}
                    onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Date of Birth</label>
                  <input 
                    type="date" 
                    value={signupData.dob}
                    onChange={(e) => setSignupData({...signupData, dob: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Gender</label>
                  <select 
                    value={signupData.gender}
                    onChange={(e) => setSignupData({...signupData, gender: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Register Number</label>
                  <input 
                    type="text" 
                    placeholder="REG-2020-001" 
                    value={signupData.registerNumber}
                    onChange={(e) => setSignupData({...signupData, registerNumber: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Batch Year</label>
                  <input 
                    type="number" 
                    placeholder="2020" 
                    value={signupData.batch}
                    onChange={(e) => setSignupData({...signupData, batch: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    value={signupData.password}
                    onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white" 
                  />
                </div>
                <button onClick={handleSignup} className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition">
                  Sign Up
                </button>
              </div>
              </>
              )}

              <p className="text-center text-sm text-indigo-700 mt-4">
                Already have an account? <button onClick={() => {setShowSignup(false); setShowLogin(true); setUserType('');}} className="text-indigo-600 font-semibold hover:underline">Login</button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-indigo-50 to-purple-50 rounded-lg shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-indigo-900">Login</h2>
                <button onClick={() => setShowLogin(false)} className="text-indigo-500 hover:text-indigo-700">
                  <X />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com" 
                    value={loginData.email}
                    onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-1">Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    value={loginData.password}
                    onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                    className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white" 
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      checked={loginData.remember}
                      onChange={(e) => setLoginData({...loginData, remember: e.target.checked})}
                      className="w-4 h-4" 
                    />
                    <span className="text-indigo-700">Remember me</span>
                  </label>
                  <a href="#" className="text-indigo-600 hover:underline">Forgot password?</a>
                </div>
                <button onClick={handleLogin} className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition">
                  Login
                </button>

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-indigo-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gradient-to-b from-indigo-50 to-purple-50 text-indigo-600">Or continue with</span>
                  </div>
                </div>

                <button onClick={handleGoogleLogin} className="w-full py-2 border border-indigo-300 rounded-lg font-semibold text-indigo-900 hover:bg-indigo-100 transition flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Google
                </button>
                <button onClick={handleMicrosoftLogin} className="w-full py-2 border border-indigo-300 rounded-lg font-semibold text-indigo-900 hover:bg-indigo-100 transition flex items-center justify-center gap-2">
                  <Smartphone className="w-5 h-5" />
                  Microsoft
                </button>
              </div>

              <p className="text-center text-sm text-indigo-700 mt-4">
                Don't have an account? <button onClick={() => {setShowLogin(false); setShowSignup(true); setUserType('');}} className="text-indigo-600 font-semibold hover:underline">Sign up</button>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}