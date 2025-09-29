import React, { useState, useEffect, useRef, useMemo } from 'react';

import {
  Heart, Calendar, TrendingUp, Award, Users, Settings,
  Bell, Menu, X, Home, BarChart3, Target, MessageCircle,
  DollarSign, Cigarette, Clock, Zap, Shield, Smile,
  ChevronRight, Plus, Check, AlertCircle, MapPin, Navigation,
  Star, Trophy, Timer, Activity, Wind, Droplet, Battery,
  PhoneCall, MessageSquare, LogIn, UserPlus, Bot, CheckCircle
} from 'lucide-react';
// This is the logo uploaded by the user
const LOGO_URL = './logo.png';

// The main application component
function App() {
  const [displayScreen, setDisplayScreen] = useState('login');
  const [userPlan, setUserPlan] = useState('');

  const handleAuth = () => {
    // Simulate a successful authentication and move to the quiz
    setDisplayScreen('quiz');
  };

  const handleQuizComplete = (selectedPlan) => {
    setUserPlan(selectedPlan);
    setDisplayScreen('dashboard');
  };

  const renderContent = useMemo(() => {
    switch (displayScreen) {
      case 'login':
        return <LoginSignup onAuth={handleAuth} />;
      case 'quiz':
        return <QuitQuiz onQuizComplete={handleQuizComplete} />;
      case 'dashboard':
        return <Dashboard initialPlan={userPlan} />;
      default:
        return <LoginSignup onAuth={handleAuth} />;
    }
  }, [displayScreen, userPlan]);

  return renderContent;
}

// The Login/Signup Component with full form functionality
function LoginSignup({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would handle form submission to an API.
    onAuth();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-100 to-white font-sans text-zinc-800">
      <div className="bg-white p-6 sm:p-12 rounded-3xl shadow-xl w-full max-w-sm sm:max-w-md border border-zinc-200">
        <div className="text-center mb-8 sm:mb-10">
          <img
            src={LOGO_URL}
            alt="Last Puff Logo"
            className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 object-contain animate-fade-in"
          />
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
            {isLogin ? 'Welcome Back' : 'Join Last Puff'}
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            {isLogin ? 'Sign in to continue your journey' : 'Create an account and start your new life'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-700">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-2 block w-full px-4 py-3 border border-zinc-300 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-2 block w-full px-4 py-3 border border-zinc-300 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors"
            />
          </div>
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-zinc-700">Confirm Password</label>
              <input
                id="confirm-password"
                name="confirm-password"
                type="password"
                required
                className="mt-2 block w-full px-4 py-3 border border-zinc-300 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors"
              />
            </div>
          )}
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg text-lg font-semibold text-white bg-gradient-to-r from-fuchsia-500 to-indigo-600 hover:from-fuchsia-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-fuchsia-500 transition-all"
            >
              {isLogin ? 'Sign in' : 'Sign up'}
            </button>
          </div>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-zinc-600">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-semibold text-fuchsia-600 hover:text-fuchsia-500 ml-1 focus:outline-none"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// The Questionnaire Component
function QuitQuiz({ onQuizComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      question: "How many cigarettes do you smoke per day on average?",
      options: ["Less than 5", "5-10", "11-20", "More than 20"]
    },
    {
      question: "When are you most likely to crave a cigarette?",
      options: ["First thing in the morning", "After meals", "When stressed or anxious", "Socially, with friends"]
    },
    {
      question: "On a scale of 1-10, how motivated are you to quit smoking?",
      options: ["1-3 (Low motivation)", "4-6 (Moderate motivation)", "7-9 (High motivation)", "10 (Fully committed)"]
    },
    {
      question: "Have you tried to quit before? If so, what was your experience?",
      options: ["No, this is my first time", "Yes, but I relapsed quickly", "Yes, but it was too difficult", "Yes, and I was successful for a while"]
    },
    {
      question: "What is your main reason for wanting to quit?",
      options: ["Health concerns", "Financial reasons", "Family/social pressure", "Personal challenge/well-being"]
    }
  ];

  const handleAnswer = (option) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateRecommendation = () => {
    // Simple logic to provide recommendations based on answers
    const motivationAnswer = answers[2];
    if (motivationAnswer.includes("10") || motivationAnswer.includes("7-9")) {
      return {
        main: { name: "Cold Turkey", recommendation: "70%" },
        secondary: { name: "Nicotine Replacement", recommendation: "30%" }
      };
    } else {
      return {
        main: { name: "Gradual Reduction", recommendation: "70%" },
        secondary: { name: "Cold Turkey", recommendation: "30%" }
      };
    }
  };

  const recommendation = showResults ? calculateRecommendation() : null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-100 to-white font-sans text-zinc-800 p-4">
      <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl w-full max-w-lg border border-zinc-200">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Your Quit Journey</h2>
          <p className="mt-2 text-sm text-zinc-500">
            {showResults ? "Based on your responses, here are some recommended plans." : `Question ${currentQuestion + 1} of ${questions.length}`}
          </p>
          <div className="w-full bg-zinc-200 rounded-full h-2.5 mt-4">
            <div
              className="bg-fuchsia-600 h-2.5 rounded-full transition-all duration-500 ease-in-out"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {!showResults ? (
          <div className="space-y-6">
            <p className="text-lg sm:text-xl font-semibold text-zinc-800 text-center mb-6">
              {questions[currentQuestion].question}
            </p>
            <div className="grid grid-cols-1 gap-4">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="w-full text-left px-6 py-4 border border-zinc-300 rounded-2xl bg-white text-base font-medium text-zinc-700 hover:bg-zinc-50 transition-colors shadow-sm"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="p-6 bg-teal-50 border border-teal-200 rounded-2xl shadow-inner text-center">
              <div className="flex items-center justify-center mb-3 text-teal-600">
                <CheckCircle className="w-8 h-8 mr-2" />
                <h3 className="text-xl font-bold">Recommended for you</h3>
              </div>
              <p className="text-sm text-zinc-600 mb-4">
                This plan aligns best with your habits and motivation level.
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <div className="flex-1 w-full bg-white p-5 rounded-2xl border border-teal-300 shadow-md">
                  <h4 className="text-lg font-bold text-teal-800">{recommendation.main.name}</h4>
                  <p className="text-sm text-zinc-500 mt-1">Recommended {recommendation.main.recommendation}</p>
                  <button
                    onClick={() => onQuizComplete(recommendation.main.name)}
                    className="mt-4 w-full bg-teal-600 text-white px-6 py-3 rounded-xl hover:bg-teal-700 transition-colors font-semibold"
                  >
                    Choose Plan
                  </button>
                </div>
                <div className="flex-1 w-full bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm">
                  <h4 className="text-lg font-bold text-zinc-800">{recommendation.secondary.name}</h4>
                  <p className="text-sm text-zinc-500 mt-1">Recommended {recommendation.secondary.recommendation}</p>
                  <button
                    onClick={() => onQuizComplete(recommendation.secondary.name)}
                    className="mt-4 w-full bg-zinc-300 text-zinc-700 px-6 py-3 rounded-xl hover:bg-zinc-400 transition-colors font-semibold"
                  >
                    Choose Plan
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// The main dashboard component
function Dashboard({ initialPlan }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Hardcoded static data
  // NOTE: In a real application, this data would be fetched from a database like Firebase/Firestore.
  const [user, setUser] = useState({
    name: 'Navjivan',
    plan: initialPlan || 'Gradual Reduction',
    avatar: '👩‍💼'
  });

  const [smokeFreeTime, setSmokeFreeTime] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  const [todayGoals, setTodayGoals] = useState([
    { id: 1, text: 'Take 3 deep breathing exercises', completed: true, points: 10 },
    { id: 2, text: 'Drink 8 glasses of water', completed: false, points: 5 },
    { id: 3, text: 'Go for a 15-minute walk', completed: false, points: 15 },
    { id: 4, text: 'Practice mindfulness for 5 minutes', completed: false, points: 10 },
    { id: 5, text: 'Read motivational content', completed: false, points: 5 }
  ]);

  const [posts, setPosts] = useState([
    { id: 1, author: 'Mike R.', time: '2 hours ago', content: 'Day 30 smoke-free! Feeling amazing!', likes: 12, comments: 3 },
    { id: 2, author: 'Sarah K.', time: '4 hours ago', content: 'Had a craving today but used the breathing exercise. It really works!', likes: 8, comments: 5 },
    { id: 3, author: 'John D.', time: '1 day ago', content: 'One week down! Thanks for all the support everyone.', likes: 15, comments: 7 }
  ]);

  const [achievements, setAchievements] = useState([
    { id: 1, title: 'First 24 Hours', description: 'Smoke-free for 1 day', earned: true, icon: '🎯' },
    { id: 2, title: 'One Week Warrior', description: 'Completed 7 days smoke-free', earned: true, icon: '⚡' },
    { id: 3, title: 'Two Week Champion', description: 'Smoke-free for 2 weeks', earned: false, progress: 85, icon: '🏆' },
    { id: 4, title: 'Money Saver', description: 'Saved ₹10,000', earned: true, icon: '💰' },
    { id: 5, title: 'Health Hero', description: 'Completed 50 health goals', earned: false, progress: 60, icon: '❤' },
    { id: 6, title: 'Social Butterfly', description: 'Connected with 10 community members', earned: false, progress: 30, icon: '👥' }
  ]);

  const [safeZones, setSafeZones] = useState([
    { id: 1, name: 'Home', address: '123 Main Street, New Delhi', radius: 100, active: true, type: 'safe', notifications: true },
    { id: 2, name: 'Office', address: 'Tech Park, Gurgaon', radius: 200, active: true, type: 'safe', notifications: false },
    { id: 3, name: 'Gym', address: 'Fitness Center, Connaught Place', radius: 50, active: false, type: 'safe', notifications: true }
  ]);

  const [dangerZones, setDangerZones] = useState([
    { id: 4, name: 'Local Tobacco Shop', address: 'Market Street, New Delhi', radius: 50, active: true, type: 'danger', notifications: true, warningMessage: 'High-risk area! Stay strong!' },
    { id: 5, name: 'Bar & Restaurant', address: 'Entertainment District, Delhi', radius: 100, active: true, type: 'danger', notifications: true, warningMessage: 'Social smoking triggers detected' }
  ]);

  // Update timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setSmokeFreeTime(prev => {
        let newSeconds = prev.seconds + 1;
        let newMinutes = prev.minutes;
        let newHours = prev.hours;
        let newDays = prev.days;

        if (newSeconds >= 60) {
          newSeconds = 0;
          newMinutes += 1;
          if (newMinutes >= 60) {
            newMinutes = 0;
            newHours += 1;
            if (newHours >= 24) {
              newHours = 0;
              newDays += 1;
            }
          }
        }

        return {
          days: newDays,
          hours: newHours,
          minutes: newMinutes,
          seconds: newSeconds
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const sidebarItems = [
    { id: 'overview', icon: Home, label: 'Overview' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'goals', icon: Target, label: 'Goals' },
    { id: 'geofencing', icon: MapPin, label: 'Safe Zones' },
    { id: 'achievements', icon: Award, label: 'Achievements' },
    { id: 'community', icon: Users, label: 'Community' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  const renderContent = useMemo(() => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab user={user} smokeFreeTime={smokeFreeTime} goals={todayGoals} setGoals={setTodayGoals} />;
      case 'analytics':
        return <AnalyticsTab smokeFreeTime={smokeFreeTime} achievements={achievements} />;
      case 'goals':
        return <GoalsTab goals={todayGoals} setGoals={setTodayGoals} />;
      case 'geofencing':
        return <GeofencingTab safeZones={safeZones} setSafeZones={setSafeZones} dangerZones={dangerZones} setDangerZones={setDangerZones} />;
      case 'achievements':
        return <AchievementsTab achievements={achievements} />;
      case 'community':
        return <CommunityTab posts={posts} setPosts={setPosts} user={user} />;
      case 'settings':
        return <SettingsTab user={user} setUser={setUser} />;
      default:
        return <OverviewTab user={user} smokeFreeTime={smokeFreeTime} goals={todayGoals} setGoals={setTodayGoals} />;
    }
  }, [activeTab, user, smokeFreeTime, todayGoals, achievements, safeZones, dangerZones, posts, setTodayGoals, setSafeZones, setDangerZones, setPosts, setUser]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 to-white flex font-sans text-zinc-800">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 md:w-72 bg-white shadow-xl transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 border-r border-zinc-200`}>

        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-4 md:h-20 md:px-6 border-b border-zinc-200 bg-white">
          <div className="flex items-center">
            <img
              src={LOGO_URL}
              alt="Last Puff Logo"
              className="w-10 h-10 md:w-12 md:h-12 object-contain mr-2 md:mr-3"
            />
            <span className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight">Last Puff</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-zinc-500 hover:text-zinc-700 p-2 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* User Profile */}
        <div className="p-4 md:p-8 border-b border-zinc-200">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-zinc-200 rounded-full flex items-center justify-center text-xl md:text-2xl shadow-inner">
              {user.avatar}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-zinc-900 truncate">{user.name}</p>
              <p className="text-sm text-zinc-500">{user.plan} Plan</p>
            </div>
          </div>
          <div className="mt-4 md:mt-8 p-4 md:p-5 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl shadow-lg flex items-center justify-between text-white">
            <div className="flex-1">
              <p className="text-sm font-medium opacity-80">Smoke-free streak</p>
              <p className="text-2xl md:text-3xl font-bold mt-1">{smokeFreeTime.days} days</p>
            </div>
            <Droplet className="w-8 h-8 md:w-10 md:h-10 opacity-70" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-4 px-2 md:px-4">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center px-3 py-3 md:px-4 md:py-4 rounded-xl text-left transition-all mb-2
                  ${activeTab === item.id
                    ? 'bg-gradient-to-r from-fuchsia-50 to-indigo-50 text-fuchsia-700 font-semibold shadow-sm'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                  }`}
              >
                <Icon className="w-5 h-5 mr-3 md:mr-4" />
                <span className="text-sm md:text-base">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm h-16 md:h-20 flex items-center justify-between px-4 md:px-8 border-b border-zinc-200 lg:hidden">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(true)}
              className="mr-2 p-2 text-zinc-500 hover:text-zinc-700 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-zinc-900 capitalize tracking-tight">{activeTab}</h1>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <button className="relative p-2 text-zinc-500 hover:text-zinc-700 hover:bg-zinc-100 rounded-full transition-colors">
              <Bell className="w-5 h-5 md:w-6 md:h-6" />
              <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
              <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </button>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-zinc-200 rounded-full flex items-center justify-center text-sm shadow-inner">
              {user.avatar}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {renderContent}
        </main>
      </div>

      {/* Chatbot Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 p-3 md:p-4 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
        title="Open AI Chatbot"
      >
        <Bot className="w-6 h-6 md:w-8 md:h-8" />
      </button>

      {/* Chatbot Modal */}
      {isChatOpen && <AIChatbot setIsChatOpen={setIsChatOpen} />}

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}

// AI Chatbot Component
function AIChatbot({ setIsChatOpen }) {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi there! I am your AI Quit Coach. How can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatHistoryRef = useRef(null);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage = { sender: 'user', text: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        sender: 'bot',
        text: 'That is a great question! Stay strong and remember why you started this journey. Every day is a victory. How are you feeling right now?',
      };
      setMessages(prevMessages => [...prevMessages, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  useEffect(() => {
    if (chatHistoryRef.current) {
      chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div className="fixed inset-x-4 bottom-4 md:bottom-8 md:right-8 z-50 w-auto md:w-full md:max-w-sm">
      <div className="bg-white rounded-2xl shadow-2xl flex flex-col h-[50vh] md:h-[60vh] border border-zinc-200">
        {/* Chatbot Header */}
        <div className="p-4 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white rounded-t-2xl flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Bot className="w-5 h-5 md:w-6 md:h-6" />
            <h3 className="font-semibold text-sm md:text-base">Quit Coach</h3>
          </div>
          <button onClick={() => setIsChatOpen(false)} className="p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors">
            <X className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>

        {/* Chat History */}
        <div ref={chatHistoryRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] md:max-w-[75%] rounded-2xl p-3 shadow-sm text-sm ${
                  message.sender === 'user'
                    ? 'bg-fuchsia-500 text-white rounded-br-none'
                    : 'bg-white text-zinc-800 rounded-bl-none border border-zinc-200'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white rounded-2xl p-3 shadow-sm border border-zinc-200 rounded-bl-none">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce delay-200"></div>
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce delay-300"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-zinc-200 flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-3 rounded-full border border-zinc-300 bg-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-colors text-sm"
            placeholder="Type a message..."
          />
          <button
            type="submit"
            className="p-3 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white rounded-full shadow-md hover:from-fuchsia-700 hover:to-indigo-700 transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </form>
      </div>
    </div>
  );
}

// Modal Component
function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-md w-full border border-zinc-200">
        <div className="flex justify-between items-start mb-4 md:mb-6">
          <h3 className="text-xl font-bold text-zinc-900">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-full text-zinc-500 hover:bg-zinc-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// Breathing Exercise Game Component
function BreathingExerciseGame({ onClose }) {
  const [phase, setPhase] = useState('ready'); // ready, inhale, hold, exhale
  const [timer, setTimer] = useState(0);
  const [cycle, setCycle] = useState(0);

  const inhaleDuration = 4;
  const holdDuration = 4;
  const exhaleDuration = 6;
  const totalCycles = 3;

  useEffect(() => {
    if (phase === 'ready' || phase === 'finished') return;

    const timerInterval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [phase]);

  useEffect(() => {
    if (phase === 'ready') return;

    if (timer <= 0) {
      if (phase === 'inhale') {
        setPhase('hold');
        setTimer(holdDuration);
      } else if (phase === 'hold') {
        setPhase('exhale');
        setTimer(exhaleDuration);
      } else if (phase === 'exhale') {
        if (cycle < totalCycles) {
          setPhase('inhale');
          setTimer(inhaleDuration);
          setCycle(prev => prev + 1);
        } else {
          setPhase('finished');
        }
      }
    }
  }, [timer, phase, cycle]);

  const startExercise = () => {
    setPhase('inhale');
    setTimer(inhaleDuration);
    setCycle(1);
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'ready':
        return 'Ready to begin?';
      case 'inhale':
        return 'Inhale...';
      case 'hold':
        return 'Hold...';
      case 'exhale':
        return 'Exhale...';
      case 'finished':
        return 'Exercise Complete!';
      default:
        return '';
    }
  };

  const getAnimationClass = () => {
    switch (phase) {
      case 'inhale':
        return 'animate-breathe-in';
      case 'exhale':
        return 'animate-breathe-out';
      default:
        return '';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 md:p-8 bg-zinc-50 rounded-2xl border border-zinc-200 shadow-inner text-center">
      <style>{`
        @keyframes breathe-in {
          0% { transform: scale(1); }
          100% { transform: scale(1.25); }
        }
        @keyframes breathe-out {
          0% { transform: scale(1.25); }
          100% { transform: scale(1); }
        }
        .animate-breathe-in {
          animation: breathe-in ${inhaleDuration}s ease-in-out forwards;
        }
        .animate-breathe-out {
          animation: breathe-out ${exhaleDuration}s ease-in-out forwards;
        }
      `}</style>
      <div className="relative w-40 h-40 md:w-48 md:h-48 mb-6 md:mb-8">
        <div
          className={`w-full h-full bg-indigo-200 rounded-full transition-all duration-1000 ${getAnimationClass()}`}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl md:text-2xl font-bold text-indigo-800">
          {timer > 0 ? timer : ''}
        </div>
      </div>
      <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-2">{getPhaseText()}</h3>
      {phase !== 'finished' && <p className="text-sm text-zinc-500 mb-4 md:mb-6">Cycle {cycle}/{totalCycles}</p>}

      {phase === 'ready' && (
        <button
          onClick={startExercise}
          className="bg-indigo-600 text-white px-5 py-3 rounded-full hover:bg-indigo-700 transition-colors font-semibold shadow-lg"
        >
          Start Breathing
        </button>
      )}

      {phase === 'finished' && (
        <div className="flex flex-col items-center">
          <p className="text-base md:text-lg font-medium text-teal-600 mb-4">You did it! Feeling calmer?</p>
          <button
            onClick={onClose}
            className="bg-teal-600 text-white px-5 py-3 rounded-full hover:bg-teal-700 transition-colors font-semibold shadow-lg"
          >
            Finish Exercise
          </button>
        </div>
      )}
    </div>
  );
}

// Overview Tab Component
function OverviewTab({ user, smokeFreeTime, goals, setGoals }) {
  const [showEmergencyHelp, setShowEmergencyHelp] = useState(false);
  const [isBreathingGameActive, setIsBreathingGameActive] = useState(false);

  const stats = {
    moneySaved: 0,
    cigarettesAvoided: 0,
    healthScore: 0,
    streakDays: smokeFreeTime.days,
    totalPoints: 1250
  };

  const toggleGoal = (goalId) => {
    setGoals(prevGoals =>
      prevGoals.map(goal =>
        goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  const completedGoals = goals.filter(goal => goal.completed).length;
  const goalProgress = goals.length > 0 ? (completedGoals / goals.length) * 100 : 0;
  
  if (isBreathingGameActive) {
    return (
      <Modal title="Breathing Exercise" onClose={() => setIsBreathingGameActive(false)}>
        <BreathingExerciseGame onClose={() => setIsBreathingGameActive(false)} />
      </Modal>
    );
  }

  return (
    <div className="space-y-6 md:space-y-10">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-zinc-200 hover:shadow-md transition-all duration-200 cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="bg-teal-100 p-2 md:p-3 rounded-xl text-teal-600 shadow-md">
              <DollarSign className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <p className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 md:px-3 py-1 rounded-full">+₹1,250 today</p>
          </div>
          <p className="text-zinc-500 mt-2 md:mt-4 text-sm font-medium">Money Saved</p>
          <p className="text-2xl md:text-3xl font-bold text-zinc-900 mt-1 md:mt-2 tracking-tight">₹{stats.moneySaved.toLocaleString('en-IN')}</p>
        </div>

        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-zinc-200 hover:shadow-md transition-all duration-200 cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="bg-indigo-100 p-2 md:p-3 rounded-xl text-indigo-600 shadow-md">
              <Cigarette className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <p className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 md:px-3 py-1 rounded-full">+20 today</p>
          </div>
          <p className="text-zinc-500 mt-2 md:mt-4 text-sm font-medium">Cigarettes Avoided</p>
          <p className="text-2xl md:text-3xl font-bold text-zinc-900 mt-1 md:mt-2 tracking-tight">{stats.cigarettesAvoided}</p>
        </div>

        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-zinc-200 hover:shadow-md transition-all duration-200 cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="bg-fuchsia-100 p-2 md:p-3 rounded-xl text-fuchsia-600 shadow-md">
              <Heart className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <p className="text-xs font-semibold text-fuchsia-600 bg-fuchsia-50 px-2 md:px-3 py-1 rounded-full">+2% this week</p>
          </div>
          <p className="text-zinc-500 mt-2 md:mt-4 text-sm font-medium">Health Score</p>
          <p className="text-2xl md:text-3xl font-bold text-zinc-900 mt-1 md:mt-2 tracking-tight">{stats.healthScore}%</p>
        </div>

        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-zinc-200 hover:shadow-md transition-all duration-200 cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="bg-yellow-100 p-2 md:p-3 rounded-xl text-yellow-600 shadow-md">
              <Zap className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <p className="text-xs font-semibold text-yellow-600 bg-yellow-50 px-2 md:px-3 py-1 rounded-full">days strong!</p>
          </div>
          <p className="text-zinc-500 mt-2 md:mt-4 text-sm font-medium">Current Streak</p>
          <p className="text-2xl md:text-3xl font-bold text-zinc-900 mt-1 md:mt-2 tracking-tight">{stats.streakDays}</p>
        </div>
      </div>

      {/* Time Counter */}
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6 flex items-center">
          <Clock className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-indigo-600" />
          Smoke-Free Timer
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
          <div className="p-3 md:p-4 rounded-lg bg-zinc-50 border border-zinc-200 shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-indigo-600">{smokeFreeTime.days}</div>
            <div className="text-xs md:text-sm text-zinc-500 mt-1">Days</div>
          </div>
          <div className="p-3 md:p-4 rounded-lg bg-zinc-50 border border-zinc-200 shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-indigo-600">{smokeFreeTime.hours}</div>
            <div className="text-xs md:text-sm text-zinc-500 mt-1">Hours</div>
          </div>
          <div className="p-3 md:p-4 rounded-lg bg-zinc-50 border border-zinc-200 shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-indigo-600">{smokeFreeTime.minutes}</div>
            <div className="text-xs md:text-sm text-zinc-500 mt-1">Minutes</div>
          </div>
          <div className="p-3 md:p-4 rounded-lg bg-zinc-50 border border-zinc-200 shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-indigo-600">{smokeFreeTime.seconds}</div>
            <div className="text-xs md:text-sm text-zinc-500 mt-1">Seconds</div>
          </div>
        </div>
      </div>

      {/* Emergency Help Modal */}
      {showEmergencyHelp && (
        <Modal title="Need Help Right Now?" onClose={() => setShowEmergencyHelp(false)}>
          <div className="text-center mb-4 md:mb-6">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
              <AlertCircle className="w-7 h-7 md:w-8 md:h-8 text-red-600" />
            </div>
            <p className="text-zinc-600 mt-2 text-sm">You're not alone. Here are immediate support options:</p>
          </div>

          <div className="space-y-3 md:space-y-4">
            <a href="tel:0800-QUIT-NOW" className="w-full bg-red-600 text-white py-3 md:py-4 rounded-xl hover:bg-red-700 transition-colors font-semibold flex items-center justify-center shadow-md text-sm md:text-base">
              <PhoneCall className="w-5 h-5 mr-3" />
              Call Support Hotline
            </a>
            <a href="sms:0800-CHAT-NOW" className="w-full bg-indigo-600 text-white py-3 md:py-4 rounded-xl hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center shadow-md text-sm md:text-base">
              <MessageSquare className="w-5 h-5 mr-3" />
              Chat with Counselor
            </a>
            <button
              onClick={() => {
                setShowEmergencyHelp(false);
                setIsBreathingGameActive(true);
              }}
              className="w-full bg-teal-600 text-white py-3 md:py-4 rounded-xl hover:bg-teal-700 transition-colors font-semibold shadow-md text-sm md:text-base"
            >
              🧘 5-Minute Breathing Exercise
            </button>
          </div>
        </Modal>
      )}

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8 mt-4 md:mt-8">
        {/* Today's Goals */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-lg md:text-xl font-bold text-zinc-900 flex items-center">
              <Target className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-indigo-600" />
              Today's Goals
            </h3>
            <div className="text-xs md:text-sm text-zinc-500">{completedGoals}/{goals.length} completed</div>
          </div>

          <div className="mb-4 md:mb-6">
            <div className="w-full bg-zinc-200 rounded-full h-2">
              <div
                className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${goalProgress}%` }}
              ></div>
            </div>
            <p className="text-sm text-zinc-500 mt-2">{Math.round(goalProgress)}% complete</p>
          </div>

          <div className="space-y-4">
            {goals.map((goal) => (
              <div
                key={goal.id}
                className={`flex items-center justify-between p-3 md:p-4 rounded-xl border-2 transition-all hover:shadow-sm cursor-pointer
                  ${goal.completed ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-zinc-200 hover:bg-zinc-50'}`}
                onClick={() => toggleGoal(goal.id)}
              >
                <div className="flex items-center">
                  <div className={`w-6 h-6 rounded-full border-2 mr-3 md:mr-4 flex items-center justify-center transition-colors
                    ${goal.completed
                      ? 'bg-teal-500 border-teal-500'
                      : 'border-zinc-300'}`}
                  >
                    {goal.completed && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <span className={`text-base md:text-lg font-medium
                    ${goal.completed ? 'text-zinc-500 line-through' : 'text-zinc-800'}`}>
                    {goal.text}
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="text-xs md:text-sm text-zinc-500 mr-2">+{goal.points} pts</span>
                  {goal.completed && <Star className="w-4 h-4 text-yellow-500" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="space-y-6 md:space-y-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
            <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6">Quick Actions</h3>
            <div className="space-y-3 md:space-y-4">
              <button
                onClick={() => setShowEmergencyHelp(true)}
                className="w-full bg-red-500 text-white py-3 md:py-4 rounded-xl hover:bg-red-600 transition-colors font-semibold flex items-center justify-center shadow-md text-sm md:text-base"
              >
                <AlertCircle className="w-5 h-5 mr-3" />
                Need Help Now
              </button>
              <button
                onClick={() => setIsBreathingGameActive(true)}
                className="w-full bg-indigo-600 text-white py-3 md:py-4 rounded-xl hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center shadow-md text-sm md:text-base">
                <Wind className="w-5 h-5 mr-3" />
                Breathing Exercise
              </button>
              <button className="w-full bg-fuchsia-600 text-white py-3 md:py-4 rounded-xl hover:bg-fuchsia-700 transition-colors font-semibold flex items-center justify-center shadow-md text-sm md:text-base">
                <MessageCircle className="w-5 h-5 mr-3" />
                Text a Friend
              </button>
            </div>
          </div>

          {/* Health Progress */}
          <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
            <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6 flex items-center">
              <Activity className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-teal-600" />
              Health Progress
            </h3>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center">
                <div className="w-3 h-3 md:w-4 md:h-4 bg-teal-500 rounded-full mr-3 md:mr-4"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-800">Carbon monoxide levels</p>
                  <p className="text-xs text-zinc-500 mt-1">Normalized <span className="text-teal-500">✓</span></p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 md:w-4 md:h-4 bg-indigo-500 rounded-full mr-3 md:mr-4"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-800">Circulation improving</p>
                  <div className="w-full bg-zinc-200 rounded-full h-1 mt-2">
                    <div className="bg-indigo-500 h-1 rounded-full w-4/5"></div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">85% complete</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 md:w-4 md:h-4 bg-zinc-300 rounded-full mr-3 md:mr-4"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-800">Lung capacity</p>
                  <p className="text-xs text-zinc-500 mt-1">Improvement starts in 2 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Analytics Tab Component
function AnalyticsTab({ smokeFreeTime, achievements }) {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const healthMetrics = [
    { name: 'Oxygen Level', value: 98, unit: '%', trend: '+2%', color: 'bg-indigo-500' },
    { name: 'Heart Rate', value: 72, unit: 'bpm', trend: '-5 bpm', color: 'bg-red-500' },
    { name: 'Blood Pressure', value: '120/80', unit: 'mmHg', trend: 'Normal', color: 'bg-teal-500' },
    { name: 'Lung Capacity', value: 85, unit: '%', trend: '+3%', color: 'bg-fuchsia-500' }
  ];

  const weeklyData = [
    { day: 'Mon', cravings: 8, goals: 5 },
    { day: 'Tue', cravings: 6, goals: 4 },
    { day: 'Wed', cravings: 4, goals: 5 },
    { day: 'Thu', cravings: 3, goals: 5 },
    { day: 'Fri', cravings: 2, goals: 4 },
    { day: 'Sat', cravings: 1, goals: 5 },
    { day: 'Sun', cravings: 1, goals: 5 }
  ];

  const earnedAchievements = achievements.filter(a => a.earned);
  const totalAchievements = 6;

  return (
    <div className="space-y-6 md:space-y-10">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 md:mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight">Analytics Dashboard</h2>
            <p className="text-zinc-600 mt-1 text-sm">You've earned {earnedAchievements.length} out of {totalAchievements} achievements</p>
          </div>
          <div className="flex bg-zinc-100 rounded-xl p-1 shadow-inner">
            {['week', 'month', 'year'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-3 py-2 md:px-4 md:py-2 rounded-lg capitalize transition-colors text-sm
                  ${selectedPeriod === period
                    ? 'bg-fuchsia-600 text-white shadow-md'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200'
                  }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {healthMetrics.map((metric) => (
            <div key={metric.name} className="bg-zinc-50 rounded-xl p-4 md:p-6 border border-zinc-200 shadow-sm">
              <div className="flex items-center justify-between mb-2 md:mb-4">
                <h3 className="text-xs md:text-sm font-semibold text-zinc-600">{metric.name}</h3>
                <div className={`w-2 h-2 md:w-3 md:h-3 rounded-full ${metric.color}`}></div>
              </div>
              <div className="flex items-baseline">
                <span className="text-2xl md:text-3xl font-bold text-zinc-900">{metric.value}</span>
                <span className="text-xs md:text-sm text-zinc-500 ml-1">{metric.unit}</span>
              </div>
              <p className="text-[10px] md:text-xs text-green-600 mt-2 font-medium">{metric.trend}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
          <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6">Weekly Progress</h3>
          <div className="space-y-4 md:space-y-6">
            {weeklyData.map((day) => (
              <div key={day.day} className="flex items-center justify-between">
                <span className="text-sm font-semibold text-zinc-600 w-10 md:w-12">{day.day}</span>
                <div className="flex-1 mx-4 md:mx-6">
                  <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
                    <div className="flex-1 w-full">
                      <p className="text-xs text-red-600 mb-1 font-medium">Cravings: {day.cravings}</p>
                      <div className="bg-red-100 rounded-full h-2">
                        <div
                          className="bg-red-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(day.cravings / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex-1 w-full">
                      <p className="text-xs text-teal-600 mb-1 font-medium">Goals: {day.goals}</p>
                      <div className="bg-teal-100 rounded-full h-2">
                        <div
                          className="bg-teal-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(day.goals / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
          <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6">Upcoming Milestones</h3>
          <div className="space-y-4">
            {earnedAchievements.length > 0 ? (
              earnedAchievements.slice(0, 3).map((achievement) => (
                <div key={achievement.id} className="flex items-center p-3 md:p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                  <Trophy className="w-6 h-6 md:w-8 md:h-8 text-yellow-600 mr-3 md:mr-4" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 text-sm md:text-base">{achievement.title}</h4>
                    <p className="text-xs text-yellow-600 mt-1">Earned {achievement.date}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                <p className="text-sm text-zinc-500 italic">No milestones earned yet. Keep going!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Goals Tab Component
function GoalsTab({ goals, setGoals }) {
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', type: 'streak' });

  const handleAddGoal = () => {
    if (newGoal.title.trim() === '') return;
    const newId = goals.length > 0 ? Math.max(...goals.map(g => g.id)) + 1 : 1;
    setGoals(prevGoals => [...prevGoals, { id: newId, text: newGoal.title, type: newGoal.type, completed: false, points: 10 }]);
    setNewGoal({ title: '', type: 'streak' });
    setShowAddGoal(false);
  };

  const handleDeleteGoal = (goalId) => {
    setGoals(prevGoals => prevGoals.filter(g => g.id !== goalId));
  };

  return (
    <div className="space-y-6 md:space-y-10">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight">Goal Management</h2>
          <button
            onClick={() => setShowAddGoal(!showAddGoal)}
            className="bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white px-4 md:px-5 py-2 md:py-3 rounded-xl hover:from-fuchsia-600 hover:to-indigo-700 transition-all flex items-center shadow-lg text-sm md:text-base"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" />
            Add Goal
          </button>
        </div>

        {showAddGoal && (
          <div className="mb-6 md:mb-8 p-4 md:p-6 bg-fuchsia-50 rounded-2xl border border-fuchsia-200 shadow-inner">
            <h3 className="text-base md:text-lg font-bold text-fuchsia-900 mb-4">Create New Goal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-xs md:text-sm font-medium text-zinc-700 mb-2">Goal Name</label>
                <input
                  type="text"
                  placeholder="Goal title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  className="w-full px-4 py-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-xs md:text-sm font-medium text-zinc-700 mb-2">Goal Type</label>
                <select
                  value={newGoal.type}
                  onChange={(e) => setNewGoal({ ...newGoal, type: e.target.value })}
                  className="w-full px-4 py-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
                >
                  <option value="streak">Streak Goal</option>
                  <option value="money">Money Goal</option>
                  <option value="health">Health Goal</option>
                  <option value="tasks">Task Goal</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-4 md:mt-6">
              <button
                onClick={() => setShowAddGoal(false)}
                className="px-4 py-2 md:px-5 md:py-3 text-zinc-600 border border-zinc-300 rounded-xl hover:bg-zinc-100 transition-colors text-sm"
              >
                Cancel
              </button>
              <button onClick={handleAddGoal} className="px-4 py-2 md:px-5 md:py-3 bg-fuchsia-600 text-white rounded-xl hover:bg-fuchsia-700 transition-colors text-sm">
                Create Goal
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {goals.map((goal) => (
            <div key={goal.id} className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-zinc-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <h3 className="font-bold text-zinc-900 text-base md:text-lg">{goal.text}</h3>
                <div className={`p-2 rounded-xl
                  ${goal.type === 'streak' ? 'bg-yellow-100 text-yellow-600' :
                    goal.type === 'money' ? 'bg-teal-100 text-teal-600' :
                    goal.type === 'health' ? 'bg-fuchsia-100 text-fuchsia-600' : 'bg-indigo-100 text-indigo-600'
                  }`}>
                  {goal.type === 'streak' && <Zap className="w-4 h-4 md:w-5 md:h-5" />}
                  {goal.type === 'money' && <DollarSign className="w-4 h-4 md:w-5 md:h-5" />}
                  {goal.type === 'health' && <Heart className="w-4 h-4 md:w-5 md:h-5" />}
                  {goal.type === 'tasks' && <Target className="w-4 h-4 md:w-5 md:h-5" />}
                </div>
              </div>
              <p className="text-xs md:text-sm text-zinc-500">Progress: {goal.completed ? 'Completed' : 'Not started'}</p>

              <div className="flex justify-end mt-3 md:mt-4">
                <button
                  onClick={() => handleDeleteGoal(goal.id)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Achievements Tab Component
function AchievementsTab({ achievements }) {
  const allAchievements = [
    { id: 1, title: 'First 24 Hours', description: 'Smoke-free for 1 day', earned: false, progress: 100, date: null, icon: '🎯' },
    { id: 2, title: 'One Week Warrior', description: 'Completed 7 days smoke-free', earned: false, progress: 100, date: null, icon: '⚡' },
    { id: 3, title: 'Two Week Champion', description: 'Smoke-free for 2 weeks', earned: false, progress: 85, icon: '🏆' },
    { id: 4, title: 'Money Saver', description: 'Saved ₹10,000', earned: false, progress: 100, date: null, icon: '💰' },
    { id: 5, title: 'Health Hero', description: 'Completed 50 health goals', earned: false, progress: 60, icon: '❤' },
    { id: 6, title: 'Social Butterfly', description: 'Connected with 10 community members', earned: false, progress: 30, icon: '👥' }
  ];

  const mergedAchievements = allAchievements.map(mockAchiev => {
    const earned = achievements.find(a => a.id === mockAchiev.id);
    return earned ? { ...mockAchiev, earned: true, date: earned.date, progress: 100 } : mockAchiev;
  });

  const earnedCount = mergedAchievements.filter(a => a.earned).length;

  return (
    <div className="space-y-6 md:space-y-10">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 md:mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight">Your Achievements</h2>
            <p className="text-zinc-600 mt-1 text-sm">You've earned {earnedCount} out of {mergedAchievements.length} achievements</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-fuchsia-600">{Math.round((earnedCount / mergedAchievements.length) * 100)}%</div>
            <div className="text-sm text-zinc-500 mt-1">Complete</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {mergedAchievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 md:p-6 rounded-xl border-2 transition-all hover:shadow-lg
                ${achievement.earned
                  ? 'border-yellow-300 bg-yellow-50 shadow-md'
                  : 'border-zinc-200 bg-zinc-50'
                }`}
            >
              <div className="text-center">
                <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 text-2xl md:text-3xl
                  ${achievement.earned ? 'bg-yellow-400' : 'bg-zinc-300'}`}>
                  {achievement.icon}
                </div>
                <h3 className={`font-bold text-base md:text-lg mb-2
                  ${achievement.earned ? 'text-yellow-800' : 'text-zinc-600'}`}>
                  {achievement.title}
                </h3>
                <p className={`text-sm mb-3 md:mb-4
                  ${achievement.earned ? 'text-yellow-700' : 'text-zinc-500'}`}>
                  {achievement.description}
                </p>
                {achievement.earned ? (
                  <div className="bg-yellow-200 rounded-lg py-2 px-3">
                    <p className="text-xs text-yellow-800 font-medium">Earned {achievement.date}</p>
                  </div>
                ) : (
                  <div>
                    <div className="w-full bg-zinc-200 rounded-full h-2 mb-2">
                      <div
                        className="bg-fuchsia-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-zinc-500">{achievement.progress}% complete</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Community Tab Component
function CommunityTab({ posts, setPosts, user }) {
  const [newPost, setNewPost] = useState('');

  const handlePost = () => {
    if (newPost.trim() === '') return;
    const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    const newPostObject = {
      id: newId,
      author: user.name,
      time: 'Just now',
      content: newPost,
      likes: 0,
      comments: 0,
    };
    setPosts(prevPosts => [newPostObject, ...prevPosts]);
    setNewPost('');
  };

  return (
    <div className="space-y-6 md:space-y-10">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight mb-4 md:mb-6">Community Support</h2>

        {/* Post something */}
        <div className="bg-fuchsia-50 rounded-xl p-4 md:p-6 mb-4 md:mb-8 border border-fuchsia-200 shadow-inner">
          <textarea
            className="w-full p-3 md:p-4 border border-zinc-300 rounded-lg resize-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
            rows="3"
            placeholder="Share your progress, ask for support, or encourage others..."
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
          ></textarea>
          <div className="flex justify-end mt-3 md:mt-4">
            <button onClick={handlePost} className="bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white px-4 md:px-5 py-2 md:py-3 rounded-xl hover:from-fuchsia-600 hover:to-indigo-700 transition-all font-semibold shadow-md text-sm">
              Share Post
            </button>
          </div>
        </div>

        {/* Community Posts */}
        <div className="space-y-4 md:space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-zinc-200 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3 md:mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-zinc-200 rounded-full flex items-center justify-center text-zinc-800 font-bold text-sm mr-3 md:mr-4">
                  {post.author ? post.author.charAt(0) : '?'}
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 text-sm md:text-base">{post.author}</h4>
                  <p className="text-xs md:text-sm text-zinc-500 mt-1">{post.time}</p>
                </div>
              </div>
              <p className="text-sm text-zinc-700 mb-3 md:mb-4">{post.content}</p>
              <div className="flex items-center space-x-4 md:space-x-6 text-sm text-zinc-500">
                <button className="flex items-center hover:text-indigo-600 transition-colors">
                  <Heart className="w-4 h-4 mr-2" />
                  {post.likes} likes
                </button>
                <button className="flex items-center hover:text-indigo-600 transition-colors">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {post.comments} comments
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Geofencing Tab Component
function GeofencingTab({ safeZones, setSafeZones, dangerZones, setDangerZones }) {
  const [showAddZone, setShowAddZone] = useState(false);
  const [newZone, setNewZone] = useState({ name: '', type: 'safe', address: '', radius: 100 });
  const [locationEnabled, setLocationEnabled] = useState(true);

  const toggleZone = (zoneId, isActive, type) => {
    if (type === 'safe') {
      setSafeZones(zones => zones.map(zone => zone.id === zoneId ? { ...zone, active: !isActive } : zone));
    } else {
      setDangerZones(zones => zones.map(zone => zone.id === zoneId ? { ...zone, active: !isActive } : zone));
    }
  };

  const toggleNotifications = (zoneId, areNotificationsEnabled, type) => {
    if (type === 'safe') {
      setSafeZones(zones => zones.map(zone => zone.id === zoneId ? { ...zone, notifications: !areNotificationsEnabled } : zone));
    } else {
      setDangerZones(zones => zones.map(zone => zone.id === zoneId ? { ...zone, notifications: !areNotificationsEnabled } : zone));
    }
  };

  const handleAddZone = () => {
    if (newZone.name.trim() === '' || newZone.address.trim() === '') return;
    const newId = newZone.type === 'safe'
      ? (safeZones.length > 0 ? Math.max(...safeZones.map(z => z.id)) + 1 : 1)
      : (dangerZones.length > 0 ? Math.max(...dangerZones.map(z => z.id)) + 1 : 1);
    const zoneToAdd = { ...newZone, id: newId, active: true, notifications: true };
    if (newZone.type === 'safe') {
      setSafeZones(prevZones => [...prevZones, zoneToAdd]);
    } else {
      setDangerZones(prevZones => [...prevZones, zoneToAdd]);
    }
    setNewZone({ name: '', type: 'safe', address: '', radius: 100 });
    setShowAddZone(false);
  };

  const handleDeleteZone = (zoneId, type) => {
    if (type === 'safe') {
      setSafeZones(zones => zones.filter(z => z.id !== zoneId));
    } else {
      setDangerZones(zones => zones.filter(z => z.id !== zoneId));
    }
  };

  return (
    <div className="space-y-6 md:space-y-10">
      {/* Header & Controls */}
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 md:mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight">Safe Zones & Geofencing</h2>
            <p className="text-sm text-zinc-600 mt-1">Manage location-based triggers and support zones</p>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="flex items-center">
              <span className="text-sm text-zinc-700 mr-2 font-medium">Location Services</span>
              <button
                onClick={() => setLocationEnabled(!locationEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                  ${locationEnabled ? 'bg-teal-500' : 'bg-zinc-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                  ${locationEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <button
              onClick={() => setShowAddZone(!showAddZone)}
              className="bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white px-4 md:px-5 py-2 md:py-3 rounded-xl hover:from-fuchsia-600 hover:to-indigo-700 transition-all flex items-center shadow-lg text-sm"
            >
              <Plus className="w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" />
              Add Zone
            </button>
          </div>
        </div>

        {/* Location Status */}
        <div className={`p-4 md:p-5 rounded-xl shadow-inner
          ${locationEnabled ? 'bg-teal-50 border border-teal-200' : 'bg-red-50 border border-red-200'}`}>
          <div className="flex items-start md:items-center">
            <Navigation className={`w-5 h-5 md:w-6 md:h-6 mr-3 md:mr-4
              ${locationEnabled ? 'text-teal-600' : 'text-red-600'}`} />
            <div>
              <p className={`font-semibold text-sm md:text-base
                ${locationEnabled ? 'text-teal-800' : 'text-red-800'}`}>
                {locationEnabled ? 'Location tracking is active' : 'Location tracking is disabled'}
              </p>
              <p className={`text-xs md:text-sm
                ${locationEnabled ? 'text-teal-600' : 'text-red-600'}`}>
                {locationEnabled
                  ? 'You\'ll receive notifications when entering trigger zones'
                  : 'Enable location services to use geofencing features'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Zone Form */}
      {showAddZone && (
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
          <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6">Add New Zone</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-xs md:text-sm font-medium text-zinc-700 mb-2">Zone Name</label>
              <input
                type="text"
                placeholder="e.g., Work, Home, Gym"
                value={newZone.name}
                onChange={(e) => setNewZone({ ...newZone, name: e.target.value })}
                className="w-full px-4 py-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium text-zinc-700 mb-2">Zone Type</label>
              <select
                value={newZone.type}
                onChange={(e) => setNewZone({ ...newZone, type: e.target.value })}
                className="w-full px-4 py-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
              >
                <option value="safe">Safe Zone</option>
                <option value="danger">Danger Zone</option>
              </select>
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium text-zinc-700 mb-2">Address</label>
              <input
                type="text"
                placeholder="Enter address or use current location"
                value={newZone.address}
                onChange={(e) => setNewZone({ ...newZone, address: e.target.value })}
                className="w-full px-4 py-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium text-zinc-700 mb-2">Radius (meters)</label>
              <input
                type="number"
                placeholder="100"
                value={newZone.radius}
                onChange={(e) => setNewZone({ ...newZone, radius: parseInt(e.target.value) })}
                className="w-full px-4 py-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-3 mt-4 md:mt-6">
            <button
              onClick={() => setShowAddZone(false)}
              className="px-4 py-2 md:px-5 md:py-3 text-zinc-600 border border-zinc-300 rounded-xl hover:bg-zinc-100 transition-colors text-sm"
            >
              Cancel
            </button>
            <button onClick={handleAddZone} className="px-4 py-2 md:px-5 md:py-3 bg-fuchsia-600 text-white rounded-xl hover:bg-fuchsia-700 transition-colors text-sm">
              Save Zone
            </button>
          </div>
        </div>
      )}

      {/* Safe Zones */}
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <div className="flex items-start mb-4 md:mb-6">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-teal-100 rounded-full flex items-center justify-center mr-3 md:mr-4">
            <Shield className="w-5 h-5 text-teal-600" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-zinc-900">Safe Zones</h3>
            <p className="text-sm text-zinc-600 mt-1">Places where you feel supported and smoke-free</p>
          </div>
        </div>

        <div className="space-y-4">
          {safeZones.map((zone) => (
            <div key={zone.id} className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-zinc-200 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <MapPin className="w-4 h-4 text-teal-600 mr-2" />
                    <h4 className="font-semibold text-zinc-900 text-base">{zone.name}</h4>
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full
                      ${zone.active ? 'bg-teal-100 text-teal-800' : 'bg-zinc-100 text-zinc-600'}`}>
                      {zone.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600">{zone.address}</p>
                  <p className="text-xs text-zinc-500 mt-1">Radius: {zone.radius}m</p>
                </div>
                <div className="flex items-center space-x-3 mt-4 sm:mt-0 ml-0 sm:ml-4">
                  <button
                    onClick={() => toggleNotifications(zone.id, zone.notifications, 'safe')}
                    className={`p-2 rounded-full transition-colors
                      ${zone.notifications ? 'bg-fuchsia-100 text-fuchsia-600' : 'bg-zinc-100 text-zinc-400'}`}
                    title="Toggle notifications"
                  >
                    <Bell className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => toggleZone(zone.id, zone.active, 'safe')}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors
                      ${zone.active
                        ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-md'
                        : 'bg-zinc-300 text-zinc-600 hover:bg-zinc-400'
                      }`}
                  >
                    {zone.active ? 'Active' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleDeleteZone(zone.id, 'safe')}
                    className="p-2 text-red-500 hover:text-red-700 transition-colors"
                    title="Delete zone"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Danger Zones */}
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <div className="flex items-start mb-4 md:mb-6">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 md:mr-4">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-zinc-900">Danger Zones</h3>
            <p className="text-sm text-zinc-600 mt-1">High-risk areas that may trigger smoking urges</p>
          </div>
        </div>

        <div className="space-y-4">
          {dangerZones.map((zone) => (
            <div key={zone.id} className="bg-red-50 rounded-xl p-4 md:p-6 shadow-sm border border-red-200 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
                    <h4 className="font-semibold text-zinc-900 text-base">{zone.name}</h4>
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full
                      ${zone.active ? 'bg-red-200 text-red-800' : 'bg-zinc-100 text-zinc-600'}`}>
                      {zone.active ? 'Monitoring' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600">{zone.address}</p>
                  <p className="text-xs text-zinc-500 mt-1">Radius: {zone.radius}m</p>
                  {zone.warningMessage && (
                    <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-3 mt-4">
                      <p className="text-xs text-yellow-800 font-medium">⚠ {zone.warningMessage}</p>
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-3 mt-4 sm:mt-0 ml-0 sm:ml-4">
                  <button
                    onClick={() => toggleNotifications(zone.id, zone.notifications, 'danger')}
                    className={`p-2 rounded-full transition-colors
                      ${zone.notifications ? 'bg-red-100 text-red-600' : 'bg-zinc-100 text-zinc-400'}`}
                    title="Toggle notifications"
                  >
                    <Bell className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => toggleZone(zone.id, zone.active, 'danger')}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors
                      ${zone.active
                        ? 'bg-red-600 text-white hover:bg-red-700 shadow-md'
                        : 'bg-zinc-300 text-zinc-600 hover:bg-zinc-400'
                      }`}
                  >
                    {zone.active ? 'Active' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleDeleteZone(zone.id, 'danger')}
                    className="p-2 text-red-500 hover:text-red-700 transition-colors"
                    title="Delete zone"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 text-center border border-zinc-200">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
            <Shield className="w-5 h-5 md:w-6 md:h-6 text-teal-600" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight">{safeZones.filter(z => z.active).length}</h3>
          <p className="text-sm text-zinc-600 mt-1">Active Safe Zones</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 text-center border border-zinc-200">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
            <AlertCircle className="w-5 h-5 md:w-6 md:h-6 text-red-600" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight">{dangerZones.filter(z => z.active).length}</h3>
          <p className="text-sm text-zinc-600 mt-1">Monitored Danger Zones</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 text-center border border-zinc-200">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-fuchsia-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
            <Navigation className="w-5 h-5 md:w-6 md:h-6 text-fuchsia-600" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight">18</h3>
          <p className="text-sm text-zinc-600 mt-1">Triggers Avoided This Week</p>
        </div>
      </div>
    </div>
  );
}

// Settings Tab Component
function SettingsTab({ user, setUser }) {
  const [settings, setSettings] = useState({
    notifications: {
      dailyReminders: true,
      milestones: true,
      socialUpdates: false,
      emergencySupport: true
    },
    privacy: {
      shareProgress: true,
      showInLeaderboard: false,
      allowFriendRequests: true
    },
    goals: {
      dailyGoalCount: 5,
      reminderTime: '09:00',
      weeklyTargets: true
    }
  });

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setUser({
      ...user,
      name: e.target.name.value,
      plan: e.target.plan.value,
    });
  };

  return (
    <div className="space-y-6 md:space-y-10">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 border border-zinc-200">
        <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight mb-6 md:mb-8">Settings</h2>

        {/* Profile Section */}
        <form onSubmit={handleProfileUpdate}>
          <div className="mb-6 md:mb-8 border-b border-zinc-200 pb-6 md:pb-8">
            <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6 flex items-center">
              <Users className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-fuchsia-600" />
              Profile Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Display Name</label>
                <input
                  id="name"
                  type="text"
                  defaultValue={user.name}
                  className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Plan Type</label>
                <select
                  id="plan"
                  defaultValue={user.plan}
                  className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
                >
                  <option>Gradual Reduction</option>
                  <option>Cold Turkey</option>
                  <option>Nicotine Replacement</option>
                  <option>Custom Plan</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end mt-4 md:mt-6">
              <button type="submit" className="px-5 py-3 bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white rounded-xl hover:from-fuchsia-600 hover:to-indigo-700 transition-all font-semibold shadow-md text-sm">
                Save Profile
              </button>
            </div>
          </div>
        </form>

        {/* Notification Settings */}
        <div className="mb-6 md:mb-8 border-b border-zinc-200 pb-6 md:pb-8">
          <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6 flex items-center">
            <Bell className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-fuchsia-600" />
            Notification Settings
          </h3>
          <div className="space-y-3 md:space-y-4">
            {Object.entries(settings.notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between py-3 md:py-4 border-b last:border-b-0 border-zinc-100">
                <div>
                  <h4 className="font-medium text-zinc-900 capitalize text-sm md:text-base">
                    {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                  </h4>
                  <p className="text-xs text-zinc-600 mt-1">
                    {key === 'dailyReminders' && 'Receive daily motivation and goal reminders'}
                    {key === 'milestones' && 'Get notified when you reach important milestones'}
                    {key === 'socialUpdates' && 'Updates from community members you follow'}
                    {key === 'emergencySupport' && 'Immediate alerts for emergency support access'}
                  </p>
                </div>
                <button
                  onClick={() => updateSetting('notifications', key, !value)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                    ${value ? 'bg-fuchsia-600' : 'bg-zinc-300'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                    ${value ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="mb-6 md:mb-8 border-b border-zinc-200 pb-6 md:pb-8">
          <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6 flex items-center">
            <Shield className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-fuchsia-600" />
            Privacy Settings
          </h3>
          <div className="space-y-3 md:space-y-4">
            {Object.entries(settings.privacy).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between py-3 md:py-4 border-b last:border-b-0 border-zinc-100">
                <div>
                  <h4 className="font-medium text-zinc-900 capitalize text-sm md:text-base">
                    {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                  </h4>
                  <p className="text-xs text-zinc-600 mt-1">
                    {key === 'shareProgress' && 'Allow others to see your quit smoking progress'}
                    {key === 'showInLeaderboard' && 'Display your achievements on community leaderboard'}
                    {key === 'allowFriendRequests' && 'Let other users send you friend requests'}
                  </p>
                </div>
                <button
                  onClick={() => updateSetting('privacy', key, !value)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                    ${value ? 'bg-teal-600' : 'bg-zinc-300'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                    ${value ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Goal Settings */}
        <div className="mb-6 md:mb-8 border-b border-zinc-200 pb-6 md:pb-8">
          <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6 flex items-center">
            <Target className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-fuchsia-600" />
            Goal Settings
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">Daily Goal Count</label>
              <select
                value={settings.goals.dailyGoalCount}
                onChange={(e) => updateSetting('goals', 'dailyGoalCount', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
              >
                <option value={3}>3 goals per day</option>
                <option value={5}>5 goals per day</option>
                <option value={7}>7 goals per day</option>
                <option value={10}>10 goals per day</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">Daily Reminder Time</label>
              <input
                type="time"
                value={settings.goals.reminderTime}
                onChange={(e) => updateSetting('goals', 'reminderTime', e.target.value)}
                className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors text-sm"
              />
            </div>
          </div>
          <div className="mt-4 md:mt-6">
            <div className="flex items-center justify-between py-3 md:py-4">
              <div>
                <h4 className="font-medium text-zinc-900 text-sm md:text-base">Weekly Targets</h4>
                <p className="text-xs text-zinc-600 mt-1">Set and track weekly smoking cessation targets</p>
              </div>
              <button
                onClick={() => updateSetting('goals', 'weeklyTargets', !settings.goals.weeklyTargets)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                  ${settings.goals.weeklyTargets ? 'bg-fuchsia-600' : 'bg-zinc-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                  ${settings.goals.weeklyTargets ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
          
          {/* Support Section */}
          <div className="mb-6 md:mb-8 border-b border-zinc-200 pb-6 md:pb-8">
            <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6 flex items-center">
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-fuchsia-600" />
              Support & Help
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <button className="p-4 md:p-6 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-colors text-left">
                <h4 className="font-medium text-zinc-900 mb-1 md:mb-2 text-sm md:text-base">Help Center</h4>
                <p className="text-xs text-zinc-600">Browse frequently asked questions and guides</p>
              </button>
              <button className="p-4 md:p-6 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-colors text-left">
                <h4 className="font-medium text-zinc-900 mb-1 md:mb-2 text-sm md:text-base">Contact Support</h4>
                <p className="text-xs text-zinc-600">Get in touch with our support team</p>
              </button>
              <button className="p-4 md:p-6 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-colors text-left">
                <h4 className="font-medium text-zinc-900 mb-1 md:mb-2 text-sm md:text-base">Emergency Hotline</h4>
                <p className="text-xs text-zinc-600">24/7 crisis support and counseling</p>
              </button>
              <button className="p-4 md:p-6 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-colors text-left">
                <h4 className="font-medium text-zinc-900 mb-1 md:mb-2 text-sm md:text-base">Report Issue</h4>
                <p className="text-xs text-zinc-600">Report bugs or technical problems</p>
              </button>
            </div>
          </div>
      
          {/* Account Actions */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-4 md:mb-6">Account Actions</h3>
            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              <button className="px-4 md:px-6 py-2 md:py-3 bg-fuchsia-600 text-white rounded-xl hover:bg-fuchsia-700 transition-colors font-semibold shadow-md text-sm">
                Save Changes
              </button>
              <button className="px-4 md:px-6 py-2 md:py-3 border border-zinc-300 text-zinc-700 rounded-xl hover:bg-zinc-100 transition-colors text-sm">
                Reset to Default
              </button>
              <button className="px-4 md:px-6 py-2 md:py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-semibold ml-auto text-sm">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
