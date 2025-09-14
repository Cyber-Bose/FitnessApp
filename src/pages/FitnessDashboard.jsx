import React, { useState, useEffect } from 'react';
import { 
  Heart, Droplets, Activity, Moon, Flame, Watch, User, Calendar, TrendingUp, Battery,
  Home, Target, Apple, BarChart3, Settings, Bell, Menu, X, Plus, ChevronRight,
  MapPin, Clock, Zap, Wind, Thermometer, Eye, Brain, Shield, Award, ChefHat,
  Coffee, Utensils, CheckCircle2, AlertTriangle
} from 'lucide-react';

const FitnessDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Enhanced fitness data
  const [fitnessData, setFitnessData] = useState({
    heartRate: 72,
    spo2: 98,
    hydration: 65,
    steps: 8432,
    calories: 324,
    sleep: 7.5,
    batteryLevel: 78,
    lastSync: new Date().toLocaleTimeString(),
    activeMinutes: 45,
    distance: 4.2,
    bodyTemp: 98.6,
    stressLevel: 32,
    bloodPressure: { systolic: 120, diastolic: 80 },
    workoutStreak: 12,
    caloriesGoal: 500,
    waterIntake: 6,
    weeklyProgress: [65, 78, 82, 75, 90, 85, 92]
  });

  // Diet plan data
  const [dietPlan, setDietPlan] = useState({
    todaysMeals: [
      { type: 'Breakfast', name: 'Oatmeal with berries', calories: 320, time: '8:00 AM', completed: true },
      { type: 'Lunch', name: 'Grilled chicken salad', calories: 450, time: '1:00 PM', completed: true },
      { type: 'Snack', name: 'Greek yogurt', calories: 150, time: '4:00 PM', completed: false },
      { type: 'Dinner', name: 'Salmon with vegetables', calories: 520, time: '7:00 PM', completed: false }
    ],
    weeklyCalories: { consumed: 1840, target: 2200 },
    macros: { protein: 45, carbs: 35, fat: 20 },
    waterGoal: 8,
    supplements: ['Vitamin D', 'Omega-3', 'Multivitamin']
  });

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setFitnessData(prev => ({
        ...prev,
        heartRate: Math.max(60, Math.min(100, prev.heartRate + Math.floor(Math.random() * 6) - 3)),
        spo2: Math.max(95, Math.min(100, prev.spo2 + Math.floor(Math.random() * 3) - 1)),
        stressLevel: Math.max(0, Math.min(100, prev.stressLevel + Math.floor(Math.random() * 10) - 5)),
        lastSync: new Date().toLocaleTimeString()
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'workouts', label: 'Workouts', icon: Activity },
    { id: 'diet', label: 'Diet Plan', icon: Apple },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const MetricCard = ({ icon: Icon, title, value, unit, color, trend, subtitle, size = "normal" }) => (
    <div className={`bg-gray-800 rounded-xl border border-gray-700 p-6 hover:bg-gray-750 transition-all duration-300 ${size === 'large' ? 'col-span-2' : ''}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <div className="flex items-center text-green-400 text-sm">
            <TrendingUp className="w-4 h-4 mr-1" />
            {trend}
          </div>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold text-white">
          {value} <span className="text-lg font-normal text-gray-400">{unit}</span>
        </p>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>
    </div>
  );

  const ProgressBar = ({ label, value, max, color, showPercentage = true }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span className="text-white font-medium">
          {showPercentage ? `${Math.round((value / max) * 100)}%` : `${value}/${max}`}
        </span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div 
          className={`h-2 rounded-full ${color} transition-all duration-500`}
          style={{ width: `${Math.min((value / max) * 100, 100)}%` }}
        ></div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Main Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={Heart}
          title="Heart Rate"
          value={fitnessData.heartRate}
          unit="BPM"
          color="bg-red-500"
          trend="+2%"
          subtitle="Resting: 68 BPM"
        />
        <MetricCard
          icon={Droplets}
          title="SpO2 Level"
          value={fitnessData.spo2}
          unit="%"
          color="bg-blue-500"
          trend="Normal"
          subtitle="Excellent range"
        />
        <MetricCard
          icon={Thermometer}
          title="Body Temp"
          value={fitnessData.bodyTemp}
          unit="°F"
          color="bg-orange-500"
          subtitle="Normal range"
        />
        <MetricCard
          icon={Brain}
          title="Stress Level"
          value={fitnessData.stressLevel}
          unit="%"
          color="bg-purple-500"
          trend="Low"
          subtitle="Relaxed state"
        />
      </div>

      {/* Activity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={Activity}
          title="Steps Today"
          value={fitnessData.steps.toLocaleString()}
          unit=""
          color="bg-green-500"
          trend="+15%"
          subtitle="Goal: 10,000"
        />
        <MetricCard
          icon={Flame}
          title="Calories Burned"
          value={fitnessData.calories}
          unit="kcal"
          color="bg-orange-500"
          subtitle={`Goal: ${fitnessData.caloriesGoal}`}
        />
        <MetricCard
          icon={Droplets}
          title="Hydration"
          value={fitnessData.hydration}
          unit="%"
          color="bg-cyan-500"
          subtitle={`${fitnessData.waterIntake}/8 glasses`}
        />
        <MetricCard
          icon={Moon}
          title="Sleep Quality"
          value={fitnessData.sleep}
          unit="hours"
          color="bg-indigo-500"
          subtitle="Deep sleep: 2.3h"
        />
      </div>

      {/* Advanced Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Blood Pressure</h3>
          <div className="flex items-center justify-between">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-400">{fitnessData.bloodPressure.systolic}</p>
              <p className="text-sm text-gray-400">Systolic</p>
            </div>
            <div className="text-2xl text-gray-500">/</div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-400">{fitnessData.bloodPressure.diastolic}</p>
              <p className="text-sm text-gray-400">Diastolic</p>
            </div>
          </div>
          <p className="text-sm text-green-400 mt-2">Normal Range</p>
        </div>

        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Weekly Progress</h3>
          <div className="flex items-end justify-between h-20">
            {fitnessData.weeklyProgress.map((value, index) => (
              <div key={index} className="flex flex-col items-center">
                <div 
                  className="w-6 bg-blue-500 rounded-t"
                  style={{ height: `${(value / 100) * 60}px` }}
                ></div>
                <span className="text-xs text-gray-400 mt-1">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Award className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-gray-300">10K Steps Streak</span>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-300">Heart Health Champion</span>
            </div>
            <div className="flex items-center space-x-3">
              <Zap className="w-5 h-5 text-purple-500" />
              <span className="text-sm text-gray-300">Workout Warrior</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h2 className="text-xl font-bold text-white mb-6">Daily Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <ProgressBar label="Steps Goal" value={fitnessData.steps} max={10000} color="bg-green-500" showPercentage={false} />
            <ProgressBar label="Calories Goal" value={fitnessData.calories} max={fitnessData.caloriesGoal} color="bg-orange-500" />
            <ProgressBar label="Active Minutes" value={fitnessData.activeMinutes} max={60} color="bg-indigo-500" showPercentage={false} />
          </div>
          <div className="space-y-6">
            <ProgressBar label="Hydration Goal" value={fitnessData.waterIntake} max={8} color="bg-cyan-500" showPercentage={false} />
            <ProgressBar label="Sleep Quality" value={fitnessData.sleep} max={8} color="bg-purple-500" showPercentage={false} />
            <ProgressBar label="Weekly Streak" value={fitnessData.workoutStreak} max={14} color="bg-yellow-500" showPercentage={false} />
          </div>
        </div>
      </div>
    </div>
  );

  const renderDietPlan = () => (
    <div className="space-y-8">
      {/* Today's Meals */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Today's Meal Plan</h2>
          <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Meal</span>
          </button>
        </div>
        <div className="space-y-4">
          {dietPlan.todaysMeals.map((meal, index) => (
            <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${meal.completed ? 'bg-green-900/20 border-green-700' : 'bg-gray-700 border-gray-600'}`}>
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-full ${meal.completed ? 'bg-green-600' : 'bg-gray-600'}`}>
                  {meal.type === 'Breakfast' && <Coffee className="w-4 h-4 text-white" />}
                  {meal.type === 'Lunch' && <Utensils className="w-4 h-4 text-white" />}
                  {meal.type === 'Dinner' && <ChefHat className="w-4 h-4 text-white" />}
                  {meal.type === 'Snack' && <Apple className="w-4 h-4 text-white" />}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{meal.type}</h3>
                  <p className="text-gray-400">{meal.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-white">{meal.calories} cal</p>
                <p className="text-sm text-gray-400">{meal.time}</p>
              </div>
              <div className="ml-4">
                {meal.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : (
                  <button className="w-6 h-6 border-2 border-gray-500 rounded-full hover:border-green-500 transition-colors"></button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nutrition Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Daily Calories</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-400">Consumed</span>
              <span className="text-white font-semibold">{dietPlan.weeklyCalories.consumed} cal</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Remaining</span>
              <span className="text-green-400 font-semibold">
                {dietPlan.weeklyCalories.target - dietPlan.weeklyCalories.consumed} cal
              </span>
            </div>
            <ProgressBar 
              label="Calorie Goal" 
              value={dietPlan.weeklyCalories.consumed} 
              max={dietPlan.weeklyCalories.target} 
              color="bg-orange-500" 
            />
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Macronutrients</h3>
          <div className="space-y-4">
            <ProgressBar label="Protein" value={dietPlan.macros.protein} max={50} color="bg-red-500" />
            <ProgressBar label="Carbohydrates" value={dietPlan.macros.carbs} max={50} color="bg-yellow-500" />
            <ProgressBar label="Fats" value={dietPlan.macros.fat} max={30} color="bg-blue-500" />
          </div>
        </div>
      </div>

      {/* Supplements & Water */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Supplements</h3>
          <div className="space-y-3">
            {dietPlan.supplements.map((supplement, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                <span className="text-white">{supplement}</span>
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Water Intake</h3>
          <div className="flex items-center justify-center mb-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-cyan-400">{fitnessData.waterIntake}</p>
              <p className="text-gray-400">glasses today</p>
            </div>
          </div>
          <ProgressBar 
            label="Daily Water Goal" 
            value={fitnessData.waterIntake} 
            max={dietPlan.waterGoal} 
            color="bg-cyan-500" 
            showPercentage={false}
          />
          <button className="w-full mt-4 bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-lg transition-colors">
            Add Glass
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 bg-gray-800 border-r border-gray-700`}>
        <div className="p-4">
          <div className="flex items-center space-x-3">
            {sidebarOpen && (
              <div className="bg-blue-600 p-2 rounded-lg">
                <Watch className="w-6 h-6 text-white" />
              </div>
            )}
            {sidebarOpen && (
              <div>
                <h1 className="text-lg font-bold text-white">Infito</h1>
                <p className="text-xs text-gray-400">Smart Health Monitor</p>
              </div>
            )}
          </div>
        </div>
        
        <nav className="mt-8">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-700 transition-colors ${
                  activeTab === item.id ? 'bg-gray-700 border-r-2 border-blue-500' : ''
                }`}
              >
                <Icon className={`w-5 h-5 ${activeTab === item.id ? 'text-blue-400' : 'text-gray-400'}`} />
                {sidebarOpen && (
                  <span className={`${activeTab === item.id ? 'text-white' : 'text-gray-300'}`}>
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gray-800 border-b border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-gray-700 text-gray-400"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-semibold text-white capitalize">{activeTab}</h2>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Last sync: {fitnessData.lastSync}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Battery className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-white">{fitnessData.batteryLevel}%</span>
              </div>
              <button className="p-2 rounded-lg hover:bg-gray-700 text-gray-400">
                <Bell className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'diet' && renderDietPlan()}
          {activeTab !== 'dashboard' && activeTab !== 'diet' && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Coming Soon</h3>
                <p className="text-gray-400">This feature is under development</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FitnessDashboard;