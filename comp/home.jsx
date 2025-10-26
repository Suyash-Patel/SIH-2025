import React, { useState } from 'react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('signup'); // 'signup', 'login', 'home'
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Render the appropriate page
  if (!isAuthenticated) {
    if (currentPage === 'signup') {
      return <SignupPage setCurrentPage={setCurrentPage} />;
    } else if (currentPage === 'login') {
      return <LoginPage setCurrentPage={setCurrentPage} setIsAuthenticated={setIsAuthenticated} setCurrentUser={setCurrentUser} />;
    }
  }

  return <HomePage currentUser={currentUser} />;
};

// Signup Page Component
const SignupPage = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    otp: ''
  });
  const [step, setStep] = useState(1); // 1: mobile, 2: otp, 3: name
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = (e) => {
    e.preventDefault();
    if (!formData.mobile || formData.mobile.length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
      alert(`OTP sent to ${formData.mobile}`);
    }, 2000);
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (!formData.otp || formData.otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP');
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      if (formData.otp === '123456') {
        setStep(3);
      } else {
        alert('Invalid OTP. Please try again.');
      }
    }, 1500);
  };

  const handleCompleteSignup = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Please enter your name');
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Store user data
      const userData = {
        name: formData.name,
        mobile: formData.mobile,
        id: Date.now()
      };
      localStorage.setItem('cityzen_users', JSON.stringify([userData]));
      alert('Account created successfully! Please login to continue.');
      setCurrentPage('login');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
            🏙️
          </div>
          <h1 className="text-2xl font-bold mb-2">Welcome to CityZen</h1>
          <p className="text-blue-100">Create your account to get started</p>
        </div>

        <div className="p-8">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                  step >= stepNum ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    step > stepNum ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Mobile Number */}
          {step === 1 && (
            <form onSubmit={handleSendOTP} className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Enter Mobile Number</h2>
                <p className="text-gray-600 text-sm mb-4">We'll send you an OTP to verify your number</p>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">+91</span>
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 text-lg"
                    maxLength="10"
                    pattern="[0-9]{10}"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg transition-all disabled:opacity-50"
              >
                {isLoading ? '📱 Sending OTP...' : '📱 Send OTP'}
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {step === 2 && (
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Verify OTP</h2>
                <p className="text-gray-600 text-sm mb-4">Enter the 6-digit code sent to +91 {formData.mobile}</p>
                <input
                  type="text"
                  value={formData.otp}
                  onChange={(e) => setFormData({...formData, otp: e.target.value})}
                  placeholder="Enter OTP"
                  className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 text-lg text-center tracking-wider"
                  maxLength="6"
                  pattern="[0-9]{6}"
                />
                <p className="text-xs text-gray-500 mt-2 text-center">
                  💡 Demo OTP: <span className="font-mono font-bold">123456</span>
                </p>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg transition-all disabled:opacity-50"
              >
                {isLoading ? '🔍 Verifying...' : '🔍 Verify OTP'}
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-blue-600 hover:text-blue-800 py-2 text-sm font-medium"
              >
                ← Change Mobile Number
              </button>
            </form>
          )}

          {/* Step 3: Enter Name */}
          {step === 3 && (
            <form onSubmit={handleCompleteSignup} className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">What's your name?</h2>
                <p className="text-gray-600 text-sm mb-4">This will be displayed on your reports</p>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 text-lg"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg transition-all disabled:opacity-50"
              >
                {isLoading ? '✨ Creating Account...' : '✨ Create Account'}
              </button>
            </form>
          )}

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <button
                onClick={() => setCurrentPage('login')}
                className="text-blue-600 hover:text-blue-800 font-semibold"
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Login Page Component
const LoginPage = ({ setCurrentPage, setIsAuthenticated, setCurrentUser }) => {
  const [formData, setFormData] = useState({
    mobile: '',
    captcha: '',
    userCaptcha: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // Generate random captcha
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData(prev => ({ ...prev, captcha: result, userCaptcha: '' }));
  };

  React.useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!formData.mobile || formData.mobile.length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }

    if (formData.userCaptcha !== formData.captcha) {
      alert('Invalid captcha. Please try again.');
      generateCaptcha();
      return;
    }

    setIsLoading(true);
    
    // Simulate API call and check user existence
    setTimeout(() => {
      setIsLoading(false);
      const users = JSON.parse(localStorage.getItem('cityzen_users') || '[]');
      const user = users.find(u => u.mobile === formData.mobile);
      
      if (user) {
        setCurrentUser(user);
        setIsAuthenticated(true);
        alert(`Welcome back, ${user.name}!`);
      } else {
        alert('Account not found. Please sign up first.');
        setCurrentPage('signup');
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
            🏙️
          </div>
          <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
          <p className="text-blue-100">Login to your CityZen account</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Mobile Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">+91</span>
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 text-lg"
                  maxLength="10"
                  pattern="[0-9]{10}"
                />
              </div>
            </div>

            {/* Captcha */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Security Code</label>
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-gray-100 px-4 py-3 rounded-lg font-mono text-lg font-bold text-gray-800 tracking-wider border-2 border-dashed border-gray-300">
                  {formData.captcha}
                </div>
                <button
                  type="button"
                  onClick={generateCaptcha}
                  className="bg-blue-100 hover:bg-blue-200 text-blue-600 p-3 rounded-lg transition-all"
                >
                  🔄
                </button>
              </div>
              <input
                type="text"
                value={formData.userCaptcha}
                onChange={(e) => setFormData({...formData, userCaptcha: e.target.value})}
                placeholder="Enter the code above"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 text-lg"
                maxLength="6"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg transition-all disabled:opacity-50"
            >
              {isLoading ? '🔐 Logging in...' : '🔐 Login'}
            </button>
          </form>

          {/* Signup Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Don't have an account?{' '}
              <button
                onClick={() => setCurrentPage('signup')}
                className="text-blue-600 hover:text-blue-800 font-semibold"
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Home Page Component (Your existing main page)
const HomePage = ({ currentUser }) => {
  const [selectedTab, setSelectedTab] = useState('Weekly');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showCreateReport, setShowCreateReport] = useState(false);
  const [showReportDetails, setShowReportDetails] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [newReport, setNewReport] = useState({
    title: '',
    description: '',
    category: 'Road & Transport Management',
    location: '',
    photos: []
  });

  // Convert reportedIssues to state
  const [reportedIssues, setReportedIssues] = useState([
    { 
      id: 1, 
      title: "Large Pothole on Main St", 
      category: "Road & Transport Management", 
      status: "Resolved", 
      reportedOn: "2025-09-10",
      icon: "🕳️",
      description: "Major road damage affecting traffic flow. The pothole has been causing significant issues for both vehicles and pedestrians. Several cars have reported tire damage due to this issue.",
      location: "Main Street, Downtown Area",
      photos: []
    },
    { 
      id: 2, 
      title: "Broken Streetlight near Park", 
      category: "Electrical & Lighting", 
      status: "In Progress", 
      reportedOn: "2025-09-08",
      icon: "💡",
      description: "Street lighting issue in residential area. The streetlight has been flickering for weeks and completely went out last night. This creates safety concerns for residents walking in the evening.",
      location: "Oak Avenue near Central Park",
      photos: []
    },
    { 
      id: 3, 
      title: "Overflowing Garbage Bin", 
      category: "Waste & Sanitation Management", 
      status: "Pending", 
      reportedOn: "2025-09-11",
      icon: "🗑️",
      description: "Waste management issue near shopping center. The garbage bin has been overflowing for several days, attracting pests and creating unsanitary conditions. Urgent attention needed.",
      location: "Shopping Center, Mall Road",
      photos: []
    },
    { 
      id: 4, 
      title: "Traffic Signal Malfunction", 
      category: "Road & Transport Management", 
      status: "In Progress", 
      reportedOn: "2025-09-12",
      icon: "🚦",
      description: "Traffic control system needs repair. The traffic signal at this intersection has been stuck on red for one direction, causing significant traffic backups during peak hours.",
      location: "Intersection of 5th Avenue and Broadway",
      photos: []
    },
    { 
      id: 5, 
      title: "Water Leak on Oak Avenue", 
      category: "Water Supply & Drainage", 
      status: "New", 
      reportedOn: "2025-09-13",
      icon: "💧",
      description: "Underground water pipe issue. There's a significant water leak that's been wasting water and creating a small flood on the sidewalk. The water pressure in nearby houses has also decreased.",
      location: "Oak Avenue, Block 15",
      photos: []
    },
    { 
      id: 6, 
      title: "Damaged Park Bench", 
      category: "Environment & Green Spaces", 
      status: "Pending", 
      reportedOn: "2025-09-09",
      icon: "🪑",
      description: "Public furniture needs replacement. The park bench has several broken slats and metal parts are rusting. It's become unsafe for public use and needs immediate attention.",
      location: "Central Park, Section B",
      photos: []
    }
  ]);

  const categories = [
    "All",
    "Road & Transport Management",
    "Waste & Sanitation Management",
    "Electrical & Lighting",
    "Water Supply & Drainage",
    "Public Health & Hygiene",
    "Environment & Green Spaces",
    "Infrastructure & Buildings",
    "Safety & Security",
    "Digital / IT Services",
    "Other / Miscellaneous"
  ];

  const seasons = ['All', 'Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025'];
  const statuses = ['All', 'Resolved', 'In Progress', 'Pending', 'New'];

  const topReports = [
    { rank: 1, title: "City Infrastructure Assessment", views: "1.2M", category: "Infrastructure & Buildings" },
    { rank: 2, title: "Public Safety Annual Review", views: "980K", category: "Safety & Security" },
    { rank: 3, title: "Environmental Impact Study", views: "750K", category: "Environment & Green Spaces" },
    { rank: 4, title: "Transportation Network Analysis", views: "650K", category: "Road & Transport Management" },
    { rank: 5, title: "Digital Services Upgrade Plan", views: "580K", category: "Digital / IT Services" }
  ];

  // Helper function to get category icon
  const getCategoryIcon = (category) => {
    const iconMap = {
      "Road & Transport Management": "🚧",
      "Waste & Sanitation Management": "🗑️",
      "Electrical & Lighting": "💡",
      "Water Supply & Drainage": "💧",
      "Public Health & Hygiene": "🏥",
      "Environment & Green Spaces": "🌳",
      "Infrastructure & Buildings": "🏗️",
      "Safety & Security": "🛡️",
      "Digital / IT Services": "💻",
      "Other / Miscellaneous": "📋"
    };
    return iconMap[category] || "📋";
  };

  const handleCreateReport = () => {
    setShowCreateReport(true);
  };

  const handleViewDetails = (report) => {
    setSelectedReport(report);
    setShowReportDetails(true);
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    const filePromises = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          resolve({
            file: file,
            preview: e.target.result,
            name: file.name,
            size: file.size
          });
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(filePromises).then(newPhotos => {
      setNewReport(prev => ({
        ...prev,
        photos: [...prev.photos, ...newPhotos]
      }));
    });
  };

  const handleCameraClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.multiple = true;
    input.onchange = handleFileUpload;
    input.click();
  };

  const handleGalleryClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = handleFileUpload;
    input.click();
  };

  const removePhoto = (index) => {
    setNewReport(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const handleSubmitReport = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!newReport.title || !newReport.description || !newReport.location) {
      alert('Please fill in all required fields');
      return;
    }
    
    // Create new report object
    const newReportData = {
      id: Date.now(),
      title: newReport.title,
      category: newReport.category,
      status: "New",
      reportedOn: new Date().toISOString().split('T')[0],
      icon: getCategoryIcon(newReport.category),
      description: newReport.description,
      location: newReport.location,
      photos: newReport.photos,
      reportedBy: currentUser?.name || 'Anonymous'
    };

    // Add new report to the beginning of the list
    setReportedIssues(prevReports => [newReportData, ...prevReports]);
    
    alert('Report submitted successfully! Check Recent Reports section.');
    
    // Reset form and close modal
    setShowCreateReport(false);
    setNewReport({
      title: '',
      description: '',
      category: 'Road & Transport Management',
      location: '',
      photos: []
    });
  };

  const handleCloseModal = () => {
    setShowCreateReport(false);
    setNewReport({
      title: '',
      description: '',
      category: 'Road & Transport Management',
      location: '',
      photos: []
    });
  };

  const handleCloseDetailsModal = () => {
    setShowReportDetails(false);
    setSelectedReport(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return 'bg-green-500 text-white';
      case 'In Progress': return 'bg-orange-500 text-white';
      case 'Pending': return 'bg-red-500 text-white';
      case 'New': return 'bg-blue-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-800 border border-green-200';
      case 'In Progress': return 'bg-orange-100 text-orange-800 border border-orange-200';
      case 'Pending': return 'bg-red-100 text-red-800 border border-red-200';
      case 'New': return 'bg-blue-100 text-blue-800 border border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  // Filter reports based on category filter
  const filteredReports = categoryFilter === 'All' 
    ? reportedIssues 
    : reportedIssues.filter(report => report.category === categoryFilter);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                🏙️
              </div>
              <span className="text-2xl font-bold">CityZen</span>
            </div>

            <div className="flex-1 max-w-md mx-8 relative">
              <input
                type="text"
                placeholder="Search reports..."
                className="w-full px-4 py-3 pl-12 bg-white/20 border-none rounded-full text-white placeholder-white/80 focus:outline-none focus:bg-white/30 backdrop-blur-sm"
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/80 text-lg">🔍</span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-blue-100">Welcome back,</p>
                <p className="font-semibold">{currentUser?.name || 'User'}</p>
              </div>
              <button className="lg:hidden p-2">
                <span className="text-white text-2xl">☰</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm mb-8 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">My Reported Issues</h1>
                    <p className="text-blue-100">Track and manage your city reports</p>
                  </div>
                  <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-4xl">
                    📊
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex space-x-4 text-center">
                  <div className="flex-1 bg-green-50 rounded-xl p-4">
                    <div className="text-2xl font-bold text-green-600">
                      {reportedIssues.filter(issue => issue.status === 'Resolved').length}
                    </div>
                    <div className="text-sm text-green-700">Resolved</div>
                  </div>
                  <div className="flex-1 bg-orange-50 rounded-xl p-4">
                    <div className="text-2xl font-bold text-orange-600">
                      {reportedIssues.filter(issue => issue.status === 'In Progress').length}
                    </div>
                    <div className="text-sm text-orange-700">In Progress</div>
                  </div>
                  <div className="flex-1 bg-red-50 rounded-xl p-4">
                    <div className="text-2xl font-bold text-red-600">
                      {reportedIssues.filter(issue => issue.status === 'Pending').length}
                    </div>
                    <div className="text-sm text-red-700">Pending</div>
                  </div>
                  <div className="flex-1 bg-blue-50 rounded-xl p-4">
                    <div className="text-2xl font-bold text-blue-600">
                      {reportedIssues.filter(issue => issue.status === 'New').length}
                    </div>
                    <div className="text-sm text-blue-700">New</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                Recent Reports ({filteredReports.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredReports.map((issue) => (
                  <div key={issue.id} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-all duration-200">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
                          {issue.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 text-lg">{issue.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">Reported on: {issue.reportedOn}</p>
                          {issue.location && (
                            <p className="text-sm text-gray-500 mt-1">📍 {issue.location}</p>
                          )}
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(issue.status)}`}>
                        {issue.status}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{issue.description}</p>
                    {issue.photos && issue.photos.length > 0 && (
                      <div className="mt-3 flex space-x-2">
                        {issue.photos.slice(0, 3).map((photo, index) => (
                          <img
                            key={index}
                            src={photo.preview}
                            alt={`Report photo ${index + 1}`}
                            className="w-12 h-12 object-cover rounded-lg border"
                          />
                        ))}
                        {issue.photos.length > 3 && (
                          <div className="w-12 h-12 bg-gray-100 rounded-lg border flex items-center justify-center text-xs text-gray-500">
                            +{issue.photos.length - 3}
                          </div>
                        )}
                      </div>
                    )}
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                        {issue.category}
                      </span>
                      <button 
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        onClick={() => handleViewDetails(issue)}
                      >
                        View Details →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-600 text-white rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Report a New Issue</h3>
                  <p className="text-blue-100">Help improve your community by reporting problems</p>
                </div>
                <button 
                  className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center space-x-2"
                  onClick={handleCreateReport}
                >
                  <span className="text-lg">📝</span>
                  <span>Create Report</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:w-80">
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <span className="text-lg">🔧</span>
                <span>Quick Filters</span>
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:border-blue-500 bg-white"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:border-blue-500 bg-white">
                    {statuses.map(status => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-all flex items-center justify-center space-x-2">
                  <span className="text-lg">🔍</span>
                  <span>Apply Filters</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <span className="text-lg">📈</span>
                <span>Top Reports</span>
              </h3>

              <div className="flex space-x-2 mb-4">
                {['Weekly', 'Monthly', 'All'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedTab === tab 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {topReports.map((report, index) => (
                  <div key={report.rank} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                      index === 0 ? 'bg-yellow-500' :
                      index === 1 ? 'bg-gray-400' :
                      index === 2 ? 'bg-orange-500' :
                      'bg-blue-500'
                    }`}>
                      {report.rank}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-gray-800 text-sm font-medium line-clamp-2">{report.title}</h4>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-gray-500">{report.views} views</span>
                        <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                          {report.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Details Modal */}
      {showReportDetails && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="bg-blue-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button onClick={handleCloseDetailsModal} className="text-white hover:bg-white/20 p-1 rounded">
                    <span className="text-xl">←</span>
                  </button>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-lg">
                      {selectedReport.icon}
                    </div>
                    <h2 className="text-xl font-bold">Report Details</h2>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedReport.status)}`}>
                  {selectedReport.status}
                </span>
              </div>
            </div>

            <div className="p-6">
              {/* Title */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedReport.title}</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeColor(selectedReport.status)}`}>
                    {selectedReport.status}
                  </span>
                  <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full font-medium">
                    {selectedReport.category}
                  </span>
                  <span className="text-sm text-gray-500">
                    📅 Reported on {selectedReport.reportedOn}
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-2 flex items-center space-x-2">
                  <span>📍</span>
                  <span>Location</span>
                </h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{selectedReport.location}</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-2 flex items-center space-x-2">
                  <span>📄</span>
                  <span>Description</span>
                </h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700 leading-relaxed">{selectedReport.description}</p>
                </div>
              </div>

              {/* Photos */}
              {selectedReport.photos && selectedReport.photos.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                    <span>📷</span>
                    <span>Photos ({selectedReport.photos.length})</span>
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {selectedReport.photos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={photo.preview}
                          alt={`Report photo ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border shadow-sm group-hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => {
                            // Open image in new tab for full view
                            const newTab = window.open();
                            newTab.document.body.innerHTML = `<img src="${photo.preview}" style="max-width: 100%; height: auto;">`;
                            newTab.document.title = `${selectedReport.title} - Photo ${index + 1}`;
                          }}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all flex items-center justify-center">
                          <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">🔍</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Click on any image to view full size</p>
                </div>
              )}

              {/* Report ID */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-800">Report ID</p>
                    <p className="text-lg font-mono text-blue-600">#{selectedReport.id.toString().padStart(6, '0')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-800">Priority</p>
                    <p className="text-sm text-blue-600">
                      {selectedReport.status === 'New' ? 'High' : 
                       selectedReport.status === 'Pending' ? 'Medium' : 
                       selectedReport.status === 'In Progress' ? 'High' : 'Completed'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2">
                  <span>📞</span>
                  <span>Contact Support</span>
                </button>
                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2">
                  <span>📤</span>
                  <span>Share Report</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Report Modal */}
      {showCreateReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="bg-blue-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button onClick={handleCloseModal} className="text-white hover:bg-white/20 p-1 rounded">
                    <span className="text-xl">←</span>
                  </button>
                  <h2 className="text-xl font-bold">Report a New Issue</h2>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title / Headline
                </label>
                <input
                  type="text"
                  value={newReport.title}
                  onChange={(e) => setNewReport({...newReport, title: e.target.value})}
                  placeholder="Brief description of the issue"
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={newReport.category}
                  onChange={(e) => setNewReport({...newReport, category: e.target.value})}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  {categories.filter(cat => cat !== 'All').map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newReport.description}
                  onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                  placeholder="Detailed description of the issue"
                  rows={4}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Photo (Optional)
                </label>
                
                {newReport.photos.length > 0 && (
                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-2">
                      {newReport.photos.map((photo, index) => (
                        <div key={index} className="relative">
                          <img
                            src={photo.preview}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg border"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="text-4xl mb-2">📷</div>
                  <p className="text-gray-500 text-sm mb-4">Add photos to help explain the issue</p>
                  <div className="flex justify-center space-x-4">
                    <button 
                      type="button" 
                      onClick={handleCameraClick}
                      className="flex items-center space-x-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition-all"
                    >
                      <span>📷</span>
                      <span>Camera</span>
                    </button>
                    <button 
                      type="button" 
                      onClick={handleGalleryClick}
                      className="flex items-center space-x-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition-all"
                    >
                      <span>🖼️</span>
                      <span>Gallery</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={newReport.location}
                    onChange={(e) => setNewReport({...newReport, location: e.target.value})}
                    placeholder="Enter location or address"
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                  <button type="button" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-600">
                    <span className="text-xl">📍</span>
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">📍 Use current location</p>
              </div>

              <button
                type="button"
                onClick={handleSubmitReport}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition-all"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center space-x-8">
            <button className="flex flex-col items-center space-y-1 text-gray-400">
              <span className="text-2xl">🗺️</span>
              <span className="text-xs">Map View</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-blue-600">
              <span className="text-2xl">📋</span>
              <span className="text-xs font-medium">My Reports</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;