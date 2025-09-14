import React, { useEffect, useState } from 'react';
import {
  User,
  Users,
  Ruler,
  Scale,
  Target,
  Activity,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Heart,
  AlertTriangle,
  Coffee,
  Cigarette,
  Moon,
  ArrowRight,
  ArrowLeft,
  Check,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const FitnessOnboardingForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Info
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',

    // Physical Stats
    height: '',
    heightUnit: 'cm',
    weight: '',
    weightUnit: 'kg',

    // Fitness Goals
    primaryGoal: '',
    targetWeight: '',
    timeframe: '',

    // Activity & Lifestyle
    activityLevel: '',
    workoutFrequency: '',
    workoutDuration: '',
    sleepHours: '',

    // Health Info
    healthConditions: [],
    medications: '',
    injuries: '',

    // Lifestyle
    smokingStatus: '',
    alcoholConsumption: '',
    waterIntake: '',
    stressLevel: '',

    // Preferences
    workoutTypes: [],
    availableTime: '',
    location: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 6;

  const healthConditionOptions = [
    'None',
    'Heart Disease',
    'High Blood Pressure',
    'Diabetes',
    'Asthma',
    'Arthritis',
    'Back Problems',
    'Knee Problems',
    'Other'
  ];

  const workoutTypeOptions = [
    'Cardio',
    'Weight Training',
    'Yoga',
    'Pilates',
    'Swimming',
    'Running',
    'Cycling',
    'Dancing',
    'Martial Arts',
    'Team Sports'
  ];

  // Load saved draft from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('infito_onboarding_v1');
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      // ignore
    }
  }, []);

  // Persist on change
  useEffect(() => {
    try {
      localStorage.setItem('infito_onboarding_v1', JSON.stringify(formData));
    } catch (e) {
      // ignore
    }
  }, [formData]);

  const validateStep = (step) => {
    const newErrors = {};

    const isEmailValid = (email) => /\S+@\S+\.\S+/.test(email);
    const isPhoneValid = (phone) => /^[0-9+\-\s()]{7,20}$/.test(phone); // simple tolerant check

    switch (step) {
      case 1:
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!isEmailValid(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.age && formData.age !== 0) newErrors.age = 'Age is required';
        else {
          const ageNum = Number(formData.age);
          if (!Number.isFinite(ageNum) || ageNum < 13 || ageNum > 120) newErrors.age = 'Age must be between 13 and 120';
        }
        if (!formData.gender) newErrors.gender = 'Gender is required';
        if (formData.phone && !isPhoneValid(formData.phone)) newErrors.phone = 'Phone number is invalid';
        break;

      case 2:
        if (!formData.height) newErrors.height = 'Height is required';
        else if (Number(formData.height) <= 0) newErrors.height = 'Height must be positive';
        if (!formData.weight) newErrors.weight = 'Weight is required';
        else if (Number(formData.weight) <= 0) newErrors.weight = 'Weight must be positive';
        break;

      case 3:
        if (!formData.primaryGoal) newErrors.primaryGoal = 'Primary goal is required';
        if (!formData.timeframe) newErrors.timeframe = 'Timeframe is required';
        if (formData.targetWeight && Number(formData.targetWeight) <= 0) newErrors.targetWeight = 'Target weight must be positive';
        break;

      case 4:
        if (!formData.activityLevel) newErrors.activityLevel = 'Activity level is required';
        if (!formData.workoutFrequency) newErrors.workoutFrequency = 'Workout frequency is required';
        if (!formData.sleepHours) newErrors.sleepHours = 'Sleep hours is required';
        break;

      case 5:
        // healthConditions can be empty if user has none; handle 'None' specially
        if (formData.healthConditions.length === 0) newErrors.healthConditions = 'Please select at least one option (choose None if no conditions)';
        break;

      case 6:
        if (!formData.availableTime) newErrors.availableTime = 'Please select available time';
        if (!formData.location) newErrors.location = 'Please choose preferred workout location';
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleArrayToggle = (field, value) => {
    setFormData(prev => {
      const arr = prev[field] || [];
      const next = arr.includes(value) ? arr.filter(item => item !== value) : [...arr, value];

      // If user selects 'None' we clear other options, and vice-versa.
      if (field === 'healthConditions') {
        if (value === 'None' && !arr.includes('None')) {
          return {
            ...prev,
            [field]: ['None']
          };
        } else {
          const filtered = next.filter(x => x !== 'None');
          return {
            ...prev,
            [field]: filtered.length ? filtered : ['None']
          };
        }
      }

      if (field === 'workoutTypes') {
        return {
          ...prev,
          [field]: next
        };
      }

      return {
        ...prev,
        [field]: next
      };
    });

    // Clear related error
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async () => {
    // Validate all steps in sequence -- quick approach: validate current step and then other required steps
    let allValid = true;
    for (let s = 1; s <= totalSteps; s++) {
      if (!validateStep(s)) {
        allValid = false;
        setCurrentStep(s);
        break;
      }
    }
    if (!allValid) return;

    setIsSubmitting(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      // Example: POST to backend (commented)
      // await fetch('/api/profile', { method: 'POST', body: JSON.stringify(formData) });

      // Save final profile to localStorage as 'profile' and clear draft
      localStorage.setItem('infito_profile_v1', JSON.stringify({
        ...formData,
        createdAt: new Date().toISOString()
      }));
      localStorage.removeItem('infito_onboarding_v1');

      console.log('Form Data:', formData);
      alert('🎉 Profile Created Successfully!\n\nRedirecting to your personalized dashboard (simulated)...');

      // Simulate redirect by clearing form or moving to a 'done' state
      setCurrentStep(totalSteps);
    } catch (err) {
      console.error(err);
      alert('Something went wrong while creating profile. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex justify-between items-center mb-12">
      {[...Array(totalSteps)].map((_, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;

        return (
          <div key={stepNumber} className="flex items-center">
            <div className={`
              w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm
              transition-all duration-300
              ${isCompleted
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                : isActive
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25'
                  : 'bg-gray-700 text-gray-400 border-2 border-gray-600'
              }
            `}>
              {isCompleted ? <Check className="w-6 h-6" /> : stepNumber}
            </div>
            {stepNumber < totalSteps && (
              <div className={`
                w-16 h-1 mx-2 rounded transition-all duration-300
                ${stepNumber < currentStep ? 'bg-gradient-to-r from-cyan-500 to-purple-600' : 'bg-gray-700'}
              `} />
            )}
          </div>
        );
      })}
    </div>
  );

  // Step renderers
  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3 gradient-text-cyan-purple">Personal Information</h2>
        <p className="text-gray-300">Let's start with the basics to personalize your experience</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
          <div className="relative">
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Your name"
              className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.name ? 'border-red-500' : 'border-gray-600'}`}
            />
          </div>
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
          <div className="relative flex items-center">
            <Mail className="absolute left-3 text-gray-400" />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="you@example.com"
              className={`w-full pl-10 px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.email ? 'border-red-500' : 'border-gray-600'}`}
            />
          </div>
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Phone</label>
          <div className="relative flex items-center">
            <Phone className="absolute left-3 text-gray-400" />
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+91 98765 43210"
              className={`w-full pl-10 px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.phone ? 'border-red-500' : 'border-gray-600'}`}
            />
          </div>
          {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Age</label>
          <input
            type="number"
            min="13"
            max="120"
            value={formData.age}
            onChange={(e) => handleInputChange('age', e.target.value)}
            placeholder="e.g. 28"
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.age ? 'border-red-500' : 'border-gray-600'}`}
          />
          {errors.age && <p className="text-red-400 text-sm mt-1">{errors.age}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Gender</label>
          <select
            value={formData.gender}
            onChange={(e) => handleInputChange('gender', e.target.value)}
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.gender ? 'border-red-500' : 'border-gray-600'}`}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Non-binary">Non-binary</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
          {errors.gender && <p className="text-red-400 text-sm mt-1">{errors.gender}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Alcohol Consumption</label>
          <select
            value={formData.alcoholConsumption}
            onChange={(e) => handleInputChange('alcoholConsumption', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          >
            <option value="">Select frequency</option>
            <option value="Never">Never</option>
            <option value="Rarely">Rarely (1-2 times/month)</option>
            <option value="Occasionally">Occasionally (1-2 times/week)</option>
            <option value="Regularly">Regularly (3+ times/week)</option>
            <option value="Daily">Daily</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Daily Water Intake</label>
          <select
            value={formData.waterIntake}
            onChange={(e) => handleInputChange('waterIntake', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          >
            <option value="">Select amount</option>
            <option value="Less than 1L">Less than 1L</option>
            <option value="1-2L">1-2L</option>
            <option value="2-3L">2-3L</option>
            <option value="3L+">3L+</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Stress Level</label>
          <select
            value={formData.stressLevel}
            onChange={(e) => handleInputChange('stressLevel', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          >
            <option value="">Select level</option>
            <option value="Very Low">Very Low</option>
            <option value="Low">Low</option>
            <option value="Moderate">Moderate</option>
            <option value="High">High</option>
            <option value="Very High">Very High</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3 gradient-text-cyan-purple">Physical Stats</h2>
        <p className="text-gray-300">Accurate height & weight helps compute BMI and personalized plans</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Height</label>
          <div className="flex space-x-3">
            <input
              type="number"
              min="0"
              value={formData.height}
              onChange={(e) => handleInputChange('height', e.target.value)}
              placeholder="e.g. 175"
              className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.height ? 'border-red-500' : 'border-gray-600'}`}
            />
            <select
              value={formData.heightUnit}
              onChange={(e) => handleInputChange('heightUnit', e.target.value)}
              className="px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none"
            >
              <option value="cm">cm</option>
              <option value="m">m</option>
              <option value="ft">ft</option>
            </select>
          </div>
          {errors.height && <p className="text-red-400 text-sm mt-1">{errors.height}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Weight</label>
          <div className="flex space-x-3">
            <input
              type="number"
              min="0"
              value={formData.weight}
              onChange={(e) => handleInputChange('weight', e.target.value)}
              placeholder="e.g. 72"
              className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.weight ? 'border-red-500' : 'border-gray-600'}`}
            />
            <select
              value={formData.weightUnit}
              onChange={(e) => handleInputChange('weightUnit', e.target.value)}
              className="px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none"
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          {errors.weight && <p className="text-red-400 text-sm mt-1">{errors.weight}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-2">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Body Frame (optional)</label>
          <select
            value={formData.bodyFrame || ''}
            onChange={(e) => handleInputChange('bodyFrame', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none"
          >
            <option value="">Select frame</option>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Preferred Units</label>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => { handleInputChange('heightUnit', 'cm'); handleInputChange('weightUnit', 'kg'); }}
              className={`px-3 py-2 rounded-xl ${formData.heightUnit === 'cm' && formData.weightUnit === 'kg' ? 'bg-cyan-600/30 border border-cyan-500' : 'bg-gray-800/40 border border-gray-600'}`}
            >
              Metric
            </button>
            <button
              type="button"
              onClick={() => { handleInputChange('heightUnit', 'ft'); handleInputChange('weightUnit', 'lb'); }}
              className={`px-3 py-2 rounded-xl ${formData.heightUnit === 'ft' && formData.weightUnit === 'lb' ? 'bg-cyan-600/30 border border-cyan-500' : 'bg-gray-800/40 border border-gray-600'}`}
            >
              Imperial
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-end">
          <div className="text-sm text-gray-400">
            Calculated BMI:
          </div>
          <div className="mt-2 font-semibold">
            {(() => {
              const h = Number(formData.height);
              const w = Number(formData.weight);
              if (!h || !w) return '—';
              // convert to m & kg
              let heightMeters = h;
              if (formData.heightUnit === 'cm') heightMeters = h / 100;
              if (formData.heightUnit === 'ft') heightMeters = h * 0.3048;
              let weightKg = w;
              if (formData.weightUnit === 'lb') weightKg = w * 0.453592;
              const bmi = weightKg / (heightMeters * heightMeters);
              if (!isFinite(bmi) || bmi <= 0) return '—';
              return `${bmi.toFixed(1)} (${bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese'})`;
            })()}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3 gradient-text-cyan-purple">Fitness Goals</h2>
        <p className="text-gray-300">What are you aiming for? We'll tailor plans accordingly</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Primary Goal</label>
          <select
            value={formData.primaryGoal}
            onChange={(e) => handleInputChange('primaryGoal', e.target.value)}
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.primaryGoal ? 'border-red-500' : 'border-gray-600'}`}
          >
            <option value="">Select a goal</option>
            <option value="Lose Weight">Lose Weight</option>
            <option value="Gain Muscle">Gain Muscle</option>
            <option value="Improve Stamina">Improve Stamina</option>
            <option value="Improve Flexibility">Improve Flexibility</option>
            <option value="General Health">General Health</option>
          </select>
          {errors.primaryGoal && <p className="text-red-400 text-sm mt-1">{errors.primaryGoal}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Target Weight (optional)</label>
          <div className="flex space-x-3">
            <input
              type="number"
              min="0"
              value={formData.targetWeight}
              onChange={(e) => handleInputChange('targetWeight', e.target.value)}
              placeholder="e.g. 68"
              className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.targetWeight ? 'border-red-500' : 'border-gray-600'}`}
            />
            <div className="px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl flex items-center">
              {formData.weightUnit}
            </div>
          </div>
          {errors.targetWeight && <p className="text-red-400 text-sm mt-1">{errors.targetWeight}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Timeframe</label>
          <select
            value={formData.timeframe}
            onChange={(e) => handleInputChange('timeframe', e.target.value)}
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.timeframe ? 'border-red-500' : 'border-gray-600'}`}
          >
            <option value="">Select timeframe</option>
            <option value="1 month">1 month</option>
            <option value="3 months">3 months</option>
            <option value="6 months">6 months</option>
            <option value="12 months">12 months</option>
          </select>
          {errors.timeframe && <p className="text-red-400 text-sm mt-1">{errors.timeframe}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Preferred Workout Types</label>
          <div className="grid grid-cols-2 gap-2">
            {workoutTypeOptions.map(type => {
              const active = formData.workoutTypes.includes(type);
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleArrayToggle('workoutTypes', type)}
                  className={`text-left px-3 py-2 rounded-xl border ${active ? 'bg-cyan-600/20 border-cyan-500' : 'bg-gray-800/40 border-gray-600'}`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3 gradient-text-cyan-purple">Activity & Lifestyle</h2>
        <p className="text-gray-300">Tell us about your current habits</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Activity Level</label>
          <select
            value={formData.activityLevel}
            onChange={(e) => handleInputChange('activityLevel', e.target.value)}
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.activityLevel ? 'border-red-500' : 'border-gray-600'}`}
          >
            <option value="">Select level</option>
            <option value="Sedentary">Sedentary (little/no exercise)</option>
            <option value="Light">Light (1-3 days/week)</option>
            <option value="Moderate">Moderate (3-5 days/week)</option>
            <option value="Active">Active (6-7 days/week)</option>
            <option value="Very Active">Very active (physical job)</option>
          </select>
          {errors.activityLevel && <p className="text-red-400 text-sm mt-1">{errors.activityLevel}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Workout Frequency</label>
          <select
            value={formData.workoutFrequency}
            onChange={(e) => handleInputChange('workoutFrequency', e.target.value)}
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.workoutFrequency ? 'border-red-500' : 'border-gray-600'}`}
          >
            <option value="">Select frequency</option>
            <option value="0">None</option>
            <option value="1-2">1-2 times/week</option>
            <option value="3-4">3-4 times/week</option>
            <option value="5+">5+ times/week</option>
          </select>
          {errors.workoutFrequency && <p className="text-red-400 text-sm mt-1">{errors.workoutFrequency}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Workout Duration (avg)</label>
          <select
            value={formData.workoutDuration}
            onChange={(e) => handleInputChange('workoutDuration', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none"
          >
            <option value="">Select duration</option>
            <option value="15-30">15-30 min</option>
            <option value="30-45">30-45 min</option>
            <option value="45-60">45-60 min</option>
            <option value="60+">60+ min</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Sleep Hours</label>
          <input
            type="number"
            min="0"
            max="24"
            value={formData.sleepHours}
            onChange={(e) => handleInputChange('sleepHours', e.target.value)}
            placeholder="e.g. 7"
            className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none transition-all ${errors.sleepHours ? 'border-red-500' : 'border-gray-600'}`}
          />
          {errors.sleepHours && <p className="text-red-400 text-sm mt-1">{errors.sleepHours}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Smoking Status</label>
          <select
            value={formData.smokingStatus}
            onChange={(e) => handleInputChange('smokingStatus', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none"
          >
            <option value="">Select</option>
            <option value="Never">Never</option>
            <option value="Former">Former</option>
            <option value="Occasional">Occasional</option>
            <option value="Regular">Regular</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3 gradient-text-cyan-purple">Health & Safety</h2>
        <p className="text-gray-300">Tell us about health conditions, meds, and injuries</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Known Conditions</label>
          <div className="grid grid-cols-2 gap-2">
            {healthConditionOptions.map(opt => {
              const active = formData.healthConditions.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleArrayToggle('healthConditions', opt)}
                  className={`text-left px-3 py-2 rounded-xl border ${active ? 'bg-cyan-600/20 border-cyan-500' : 'bg-gray-800/40 border-gray-600'}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {errors.healthConditions && <p className="text-red-400 text-sm mt-1">{errors.healthConditions}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Medications / Injuries (optional)</label>
          <textarea
            value={formData.medications}
            onChange={(e) => handleInputChange('medications', e.target.value)}
            placeholder="List any current medications"
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none h-24"
          />
          <input
            value={formData.injuries}
            onChange={(e) => handleInputChange('injuries', e.target.value)}
            placeholder="Recent injuries (if any)"
            className="w-full mt-3 px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Caffeine</label>
          <select
            value={formData.caffeine || ''}
            onChange={(e) => handleInputChange('caffeine', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none"
          >
            <option value="">Select</option>
            <option value="None">None</option>
            <option value="1-2 cups/day">1-2 cups/day</option>
            <option value="3+ cups/day">3+ cups/day</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Alcohol (repeat)</label>
          <div className="text-sm text-gray-400">Selected earlier for quick review: <span className="font-semibold">{formData.alcoholConsumption || '—'}</span></div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Emergency Contact (optional)</label>
          <input
            value={formData.emergencyContact || ''}
            onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
            placeholder="Name & phone"
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none"
          />
        </div>
      </div>
    </div>
  );

  const renderStep6 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3 gradient-text-cyan-purple">Final Preferences</h2>
        <p className="text-gray-300">Almost done! Let's customize your experience</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Available Time for Workouts</label>
          <select
            value={formData.availableTime}
            onChange={(e) => handleInputChange('availableTime', e.target.value)}
            className={`w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${errors.availableTime ? 'border-red-500' : ''}`}
          >
            <option value="">Select time</option>
            <option value="Early Morning (5-7 AM)">Early Morning (5-7 AM)</option>
            <option value="Morning (7-10 AM)">Morning (7-10 AM)</option>
            <option value="Midday (10 AM-2 PM)">Midday (10 AM-2 PM)</option>
            <option value="Afternoon (2-6 PM)">Afternoon (2-6 PM)</option>
            <option value="Evening (6-9 PM)">Evening (6-9 PM)</option>
            <option value="Night (9 PM+)">Night (9 PM+)</option>
          </select>
          {errors.availableTime && <p className="text-red-400 text-sm mt-1">{errors.availableTime}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            <MapPin className="w-4 h-4 inline mr-2" />
            Preferred Workout Location
          </label>
          <select
            value={formData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            className={`w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${errors.location ? 'border-red-500' : ''}`}
          >
            <option value="">Select location</option>
            <option value="Home">Home</option>
            <option value="Gym">Gym</option>
            <option value="Outdoors">Outdoors</option>
            <option value="Mixed">Mixed</option>
          </select>
          {errors.location && <p className="text-red-400 text-sm mt-1">{errors.location}</p>}
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 p-6 rounded-xl border border-cyan-500/20">
        <h3 className="font-bold text-xl text-cyan-300 mb-4 flex items-center">
          <Star className="w-5 h-5 mr-2" />
          Your Profile Summary
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-400">Name: </span>
            <span className="font-semibold">{formData.name || 'Not specified'}</span>
          </div>
          <div>
            <span className="text-gray-400">Age: </span>
            <span className="font-semibold">{formData.age || 'Not specified'}</span>
          </div>
          <div>
            <span className="text-gray-400">Primary Goal: </span>
            <span className="font-semibold text-cyan-300">{formData.primaryGoal || 'Not specified'}</span>
          </div>
          <div>
            <span className="text-gray-400">Activity Level: </span>
            <span className="font-semibold text-purple-300">{formData.activityLevel || 'Not specified'}</span>
          </div>
          <div>
            <span className="text-gray-400">Height: </span>
            <span className="font-semibold">{formData.height ? `${formData.height} ${formData.heightUnit}` : 'Not specified'}</span>
          </div>
          <div>
            <span className="text-gray-400">Weight: </span>
            <span className="font-semibold">{formData.weight ? `${formData.weight} ${formData.weightUnit}` : 'Not specified'}</span>
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-gray-300 mb-6">
          By creating your profile, you agree to our Terms of Service and Privacy Policy.
          We'll use this information to provide personalized health insights and recommendations.
        </p>
      </div>
    </div>
  );
const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="cosmic-background" />
      <div className="stars-background" />

      <div className="relative z-10 min-h-screen flex items-center py-12">
        <div className="max-w-4xl mx-auto px-6 w-full">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="nav-logo text-4xl mb-4">INFITO</div>
            <h1 className="text-2xl font-semibold text-gray-300">
              Create Your Personalized Health Profile
            </h1>
          </div>

          {/* Form Container */}
          <div className="glass-card p-8 md:p-12">
            {renderStepIndicator()}

            {/* Form Steps */}
            <div className="min-h-[500px]">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              {currentStep === 4 && renderStep4()}
              {currentStep === 5 && renderStep5()}
              {currentStep === 6 && renderStep6()}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-700">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  currentStep === 1
                    ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                    : 'btn-secondary hover:scale-105'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Previous</span>
              </button>

              <div className="text-sm text-gray-400">
                Step {currentStep} of {totalSteps}
              </div>

              {currentStep < totalSteps ? (
                <button
                  onClick={handleNext}
                  className="btn-primary group hover:scale-105"
                >
                  <span className="flex items-center space-x-2">
                    <span>Next</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => navigate("/dashboard")}
                  disabled={isSubmitting}
                  className="btn-primary group hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Creating Profile...</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-2">
                      <span>Create My Profile</span>
                      <Check className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-8">
            <div className="bg-gray-700 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 transition-all duration-500 ease-out"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
            <p className="text-center text-sm text-gray-400 mt-2">
              {Math.round((currentStep / totalSteps) * 100)}% Complete
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .gradient-text-cyan-purple {
          background: linear-gradient(45deg, #00f5ff, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
        }

        .btn-primary {
          background: linear-gradient(45deg, #00f5ff, #8b5cf6);
          border: none;
          border-radius: 12px;
          padding: 0.75rem 2rem;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }

        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 25px rgba(0, 245, 255, 0.18);
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 0.75rem 2rem;
          color: white;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .cosmic-background {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -2;
          background:
            radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.12) 0%, transparent 60%),
            radial-gradient(circle at 75% 75%, rgba(0, 245, 255, 0.08) 0%, transparent 60%),
            radial-gradient(circle at 50% 100%, rgba(244, 114, 182, 0.06) 0%, transparent 70%);
        }

        .stars-background {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          background-image:
            radial-gradient(2px 2px at 20px 30px, rgba(255,255,255,0.2), transparent),
            radial-gradient(2px 2px at 40px 70px, rgba(0,245,255,0.25), transparent),
            radial-gradient(1px 1px at 90px 40px, rgba(139,92,246,0.2), transparent);
          background-repeat: repeat;
          background-size: 200px 100px;
          animation: float 20s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .nav-logo {
          font-weight: 800;
          background: linear-gradient(45deg, #00f5ff, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </div>
  );
};

export default FitnessOnboardingForm;
