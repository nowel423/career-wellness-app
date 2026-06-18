import React, { useState, useEffect } from 'react';
import { Crown, Lock, Zap, Award, TrendingUp, Calendar, Brain, FileText, MessageSquare, MapPin, Star, Check, ArrowRight, X, Download, Play } from 'lucide-react';

export default function CareerWellnessPremium() {
  // ===== STATE =====
  const [currentView, setCurrentView] = useState('home');
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [matchedCareers, setMatchedCareers] = useState([]);
  const [premiumStatus, setPremiumStatus] = useState('free');
  const [showPaywall, setShowPaywall] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [userLocation, setUserLocation] = useState('San Francisco, CA');
  const [yearsExperience, setYearsExperience] = useState(2);
  const [interviewResponses, setInterviewResponses] = useState({});
  const [resumeData, setResumeData] = useState({ name: '', email: '', phone: '', summary: '' });
  const [comparisonCareer, setComparisonCareer] = useState(null);
  const [resumeGenerated, setResumeGenerated] = useState(false);
  const [selectedCareerForResume, setSelectedCareerForResume] = useState(null);

  // ===== CAREERS DATABASE (12 careers) =====
  const CAREERS = [
    {
      id: 1, name: 'Software Engineer', icon: '💻', category: 'Tech',
      salary: { min: 100000, max: 200000, by_years: { 0: 80000, 2: 120000, 5: 160000, 10: 200000 } },
      demand: 'Critical', growth: '⬆️ Excellent',
      description: 'Build scalable applications and systems',
      credentials: ['BS Computer Science', 'Coding Bootcamp (3-6 mo)', 'GitHub Portfolio'],
      jobs: [
        { title: 'Senior SWE', company: 'Google', link: 'https://indeed.com/q-Software-Engineer-jobs.html' },
        { title: 'Full Stack Dev', company: 'Stripe', link: 'https://indeed.com/q-Full-Stack-jobs.html' },
        { title: 'Backend Engineer', company: 'Amazon', link: 'https://indeed.com/q-Backend-Engineer-jobs.html' }
      ],
      skills: ['Python', 'JavaScript', 'System Design', 'Git', 'PostgreSQL'],
      missingSkills: { 'System Design': 'Advanced', 'Kubernetes': 'Intermediate', 'AWS': 'Intermediate' },
      lifestyle: 'Flexible. 70% remote options. High intensity.',
      interviewQuestions: [
        'Walk us through your most complex system design project.',
        'How do you approach debugging a production issue?',
        'Describe your experience with microservices architecture.',
        'Tell us about a time you optimized code performance.',
        'How do you stay current with new technologies?'
      ]
    },
    {
      id: 2, name: 'UX/UI Designer', icon: '🎨', category: 'Design',
      salary: { min: 75000, max: 150000, by_years: { 0: 65000, 2: 95000, 5: 130000, 10: 150000 } },
      demand: 'High', growth: '⬆️ Good',
      description: 'Create beautiful and usable digital experiences',
      credentials: ['Design Bootcamp', 'Portfolio', 'Figma Certification'],
      jobs: [
        { title: 'Product Designer', company: 'Figma', link: 'https://indeed.com/q-UX-Designer-jobs.html' },
        { title: 'UI Designer', company: 'Adobe', link: 'https://indeed.com/q-UI-Designer-jobs.html' },
        { title: 'Design Lead', company: 'Apple', link: 'https://indeed.com/q-Product-Designer-jobs.html' }
      ],
      skills: ['Figma', 'User Research', 'Prototyping', 'CSS', 'Design Systems'],
      missingSkills: { 'Interaction Design': 'Advanced', 'Accessibility (A11y)': 'Intermediate', 'Vue.js': 'Beginner' },
      lifestyle: 'Collaborative. 60% hybrid. Creative focus.',
      interviewQuestions: [
        'Walk through your design process for a mobile app.',
        'How do you handle design feedback and iteration?',
        'Describe a time you balanced user needs with business goals.',
        'Tell us about your favorite design project.',
        'How do you approach accessibility in design?'
      ]
    },
    {
      id: 3, name: 'Data Analyst', icon: '📊', category: 'Data',
      salary: { min: 65000, max: 130000, by_years: { 0: 55000, 2: 80000, 5: 110000, 10: 130000 } },
      demand: 'Very High', growth: '⬆️ Excellent',
      description: 'Extract insights from data to drive decisions',
      credentials: ['SQL Bootcamp', 'Statistics Basics', 'Tableau/Power BI Cert'],
      jobs: [
        { title: 'Data Analyst', company: 'Meta', link: 'https://indeed.com/q-Data-Analyst-jobs.html' },
        { title: 'Analytics Engineer', company: 'Airbnb', link: 'https://indeed.com/q-Data-Engineer-jobs.html' },
        { title: 'BI Developer', company: 'Microsoft', link: 'https://indeed.com/q-Business-Analyst-jobs.html' }
      ],
      skills: ['SQL', 'Python', 'Tableau', 'Statistics', 'Excel'],
      missingSkills: { 'Advanced SQL': 'Advanced', 'Machine Learning': 'Intermediate', 'dbt': 'Intermediate' },
      lifestyle: 'Flexible. 80% remote. Focused work.',
      interviewQuestions: [
        'Tell us about a data project that drove business impact.',
        'How do you approach a new analytics request?',
        'Describe your experience with dashboarding tools.',
        'How do you validate data quality?',
        'Tell us about a complex SQL query you built.'
      ]
    },
    {
      id: 4, name: 'Product Manager', icon: '🚀', category: 'Business',
      salary: { min: 120000, max: 220000, by_years: { 2: 100000, 5: 160000, 8: 200000, 10: 220000 } },
      demand: 'High', growth: '⬆️ Excellent',
      description: 'Shape product strategy and drive user adoption',
      credentials: ['MBA (optional)', 'Product Bootcamp', 'Case Studies'],
      jobs: [
        { title: 'APM', company: 'Google', link: 'https://indeed.com/q-Product-Manager-jobs.html' },
        { title: 'Senior PM', company: 'Airbnb', link: 'https://indeed.com/q-Product-Manager-jobs.html' },
        { title: 'PM', company: 'Spotify', link: 'https://indeed.com/q-Product-Manager-jobs.html' }
      ],
      skills: ['Strategy', 'Analytics', 'Communication', 'Leadership', 'SQL'],
      missingSkills: { 'Stakeholder Management': 'Advanced', 'Go-to-Market': 'Advanced', 'Technical Fundamentals': 'Intermediate' },
      lifestyle: 'Cross-functional. Meetings heavy. Strategic.',
      interviewQuestions: [
        'Tell us about a product you shipped from 0-1.',
        'How do you prioritize features?',
        'Describe how you handled a product failure.',
        'Walk through your metrics framework.',
        'Tell us about competitive analysis you\'ve done.'
      ]
    },
    {
      id: 5, name: 'Marketing Manager', icon: '📢', category: 'Marketing',
      salary: { min: 60000, max: 140000, by_years: { 0: 50000, 2: 75000, 5: 110000, 10: 140000 } },
      demand: 'High', growth: '⬆️ Good',
      description: 'Build brands and drive customer acquisition',
      credentials: ['Marketing Degree', 'Google Analytics Cert', 'HubSpot Cert'],
      jobs: [
        { title: 'Growth Manager', company: 'Notion', link: 'https://indeed.com/q-Marketing-Manager-jobs.html' },
        { title: 'Demand Gen', company: 'Stripe', link: 'https://indeed.com/q-Marketing-jobs.html' },
        { title: 'Brand Manager', company: 'Nike', link: 'https://indeed.com/q-Marketing-Manager-jobs.html' }
      ],
      skills: ['Digital Marketing', 'Content Strategy', 'Analytics', 'Copywriting', 'SEO'],
      missingSkills: { 'Marketing Automation': 'Intermediate', 'Data Analytics': 'Intermediate', 'Paid Advertising': 'Beginner' },
      lifestyle: 'Fast-paced. Campaign-driven. 50% remote.',
      interviewQuestions: [
        'Describe a campaign you drove from strategy to launch.',
        'How do you measure marketing impact?',
        'Tell us about a time you optimized conversion rates.',
        'How do you approach market segmentation?',
        'Describe your experience with paid advertising.'
      ]
    },
    {
      id: 6, name: 'Sales Executive', icon: '💰', category: 'Sales',
      salary: { min: 50000, max: 180000, by_years: { 0: 40000, 2: 80000, 5: 150000, 10: 180000 } },
      demand: 'High', growth: '⬆️ Excellent',
      description: 'Close deals and build lasting client relationships',
      credentials: ['Business Degree', 'Sales Certification', 'CRM Training'],
      jobs: [
        { title: 'AE', company: 'Salesforce', link: 'https://indeed.com/q-Sales-Executive-jobs.html' },
        { title: 'Enterprise AE', company: 'HubSpot', link: 'https://indeed.com/q-Sales-jobs.html' },
        { title: 'Account Executive', company: 'Microsoft', link: 'https://indeed.com/q-Account-Executive-jobs.html' }
      ],
      skills: ['Negotiation', 'CRM', 'Closing', 'Relationship Building', 'Prospecting'],
      missingSkills: { 'Enterprise Sales': 'Advanced', 'Technical Understanding': 'Intermediate', 'Deal Structuring': 'Intermediate' },
      lifestyle: 'High energy. Travel. Commission-based.',
      interviewQuestions: [
        'Walk us through your sales process.',
        'How do you handle objections?',
        'Tell us about your biggest win.',
        'Describe your prospecting strategy.',
        'How do you build rapport with prospects?'
      ]
    },
    {
      id: 7, name: 'DevOps Engineer', icon: '⚙️', category: 'Tech',
      salary: { min: 95000, max: 180000, by_years: { 0: 80000, 2: 120000, 5: 160000, 10: 180000 } },
      demand: 'Critical', growth: '⬆️ Excellent',
      description: 'Build and maintain cloud infrastructure',
      credentials: ['Cloud Certifications (AWS/GCP)', 'Linux Admin', 'Docker/Kubernetes'],
      jobs: [
        { title: 'DevOps Engineer', company: 'Google Cloud', link: 'https://indeed.com/q-DevOps-Engineer-jobs.html' },
        { title: 'Infrastructure Eng', company: 'AWS', link: 'https://indeed.com/q-Infrastructure-Engineer-jobs.html' },
        { title: 'SRE', company: 'Meta', link: 'https://indeed.com/q-Site-Reliability-Engineer-jobs.html' }
      ],
      skills: ['Kubernetes', 'AWS/GCP', 'Terraform', 'Linux', 'CI/CD'],
      missingSkills: { 'Advanced Kubernetes': 'Advanced', 'Multi-cloud': 'Advanced', 'Security (DevSecOps)': 'Intermediate' },
      lifestyle: 'On-call rotation. High responsibility. Mostly remote.',
      interviewQuestions: [
        'Describe your most complex infrastructure migration.',
        'How do you approach CI/CD pipeline design?',
        'Tell us about a production incident you handled.',
        'Describe your infrastructure as code experience.',
        'How do you ensure system reliability?'
      ]
    },
    {
      id: 8, name: 'Nurse Practitioner', icon: '🏥', category: 'Healthcare',
      salary: { min: 110000, max: 160000, by_years: { 0: 100000, 3: 130000, 7: 160000, 10: 160000 } },
      demand: 'Very High', growth: '⬆️ Good',
      description: 'Provide patient care and clinical decision-making',
      credentials: ['BSN', 'RN License', 'NP Certification', 'Master\'s Degree'],
      jobs: [
        { title: 'Adult NP', company: 'Mayo Clinic', link: 'https://indeed.com/q-Nurse-Practitioner-jobs.html' },
        { title: 'Family NP', company: 'Cleveland Clinic', link: 'https://indeed.com/q-Nurse-Practitioner-jobs.html' },
        { title: 'Acute Care NP', company: 'Stanford Health', link: 'https://indeed.com/q-Nurse-Practitioner-jobs.html' }
      ],
      skills: ['Patient Assessment', 'Diagnostics', 'Prescribing', 'Communication', 'Clinical Knowledge'],
      missingSkills: { 'Advanced Pharmacology': 'Advanced', 'Evidence-Based Practice': 'Intermediate', 'Leadership': 'Beginner' },
      lifestyle: 'Shift-based. High impact. 20% travel.',
      interviewQuestions: [
        'Tell us about a complex patient case.',
        'How do you stay current with evidence-based practice?',
        'Describe your approach to patient education.',
        'How do you handle difficult patient interactions?',
        'Tell us about your patient outcomes.'
      ]
    },
    {
      id: 9, name: 'Accountant (CPA)', icon: '💼', category: 'Finance',
      salary: { min: 60000, max: 140000, by_years: { 0: 50000, 3: 80000, 7: 120000, 10: 140000 } },
      demand: 'Stable', growth: '⬆️ Good',
      description: 'Manage finances and ensure regulatory compliance',
      credentials: ['Accounting Degree', 'CPA License', 'Continuing Education'],
      jobs: [
        { title: 'Senior Accountant', company: 'Deloitte', link: 'https://indeed.com/q-Accountant-jobs.html' },
        { title: 'Tax Manager', company: 'PwC', link: 'https://indeed.com/q-Tax-Accountant-jobs.html' },
        { title: 'Controller', company: 'Microsoft', link: 'https://indeed.com/q-Controller-jobs.html' }
      ],
      skills: ['GAAP', 'Tax Law', 'Audit', 'Excel', 'SAP/QuickBooks'],
      missingSkills: { 'Advanced Tax Strategy': 'Advanced', 'Forensic Accounting': 'Intermediate', 'Leadership': 'Beginner' },
      lifestyle: 'Deadline-driven. 50% remote. Predictable.',
      interviewQuestions: [
        'Walk us through your audit experience.',
        'How do you stay current with tax law changes?',
        'Describe your experience with complex reconciliations.',
        'Tell us about a tax strategy you developed.',
        'How do you handle audit management?'
      ]
    },
    {
      id: 10, name: 'Graphic Designer', icon: '🖼️', category: 'Design',
      salary: { min: 50000, max: 120000, by_years: { 0: 40000, 2: 65000, 5: 100000, 10: 120000 } },
      demand: 'Medium', growth: '⬆️ Medium',
      description: 'Create visual content for brands and marketing',
      credentials: ['Design Degree', 'Adobe Certification', 'Portfolio'],
      jobs: [
        { title: 'Senior Designer', company: 'Adobe', link: 'https://indeed.com/q-Graphic-Designer-jobs.html' },
        { title: 'Brand Designer', company: 'Nike', link: 'https://indeed.com/q-Graphic-Designer-jobs.html' },
        { title: 'Design Specialist', company: 'Airbnb', link: 'https://indeed.com/q-Graphic-Designer-jobs.html' }
      ],
      skills: ['Adobe CC', 'Typography', 'Color Theory', 'Branding', 'Layout'],
      missingSkills: { 'Motion Design': 'Intermediate', 'Web Design': 'Intermediate', 'User Research': 'Beginner' },
      lifestyle: 'Creative. Project-based. 40% remote.',
      interviewQuestions: [
        'Walk us through your design process for a brand.',
        'Tell us about your favorite project and why.',
        'How do you approach feedback on your work?',
        'Describe your experience with brand guidelines.',
        'How do you stay inspired creatively?'
      ]
    },
    {
      id: 11, name: 'HR Manager', icon: '👥', category: 'Business',
      salary: { min: 55000, max: 130000, by_years: { 0: 45000, 3: 75000, 7: 110000, 10: 130000 } },
      demand: 'Medium', growth: '⬆️ Good',
      description: 'Build great teams and manage organizational growth',
      credentials: ['HR Degree', 'SHRM Certification', 'Training Programs'],
      jobs: [
        { title: 'HR Manager', company: 'Google', link: 'https://indeed.com/q-HR-Manager-jobs.html' },
        { title: 'Talent Manager', company: 'Meta', link: 'https://indeed.com/q-Human-Resources-jobs.html' },
        { title: 'People Operations', company: 'Stripe', link: 'https://indeed.com/q-HR-Manager-jobs.html' }
      ],
      skills: ['Recruitment', 'Employee Relations', 'Compliance', 'Payroll', 'Leadership'],
      missingSkills: { 'Organizational Development': 'Advanced', 'Employment Law': 'Intermediate', 'Data Analytics': 'Intermediate' },
      lifestyle: 'People-focused. Collaborative. Office-based.',
      interviewQuestions: [
        'Describe your approach to building company culture.',
        'Tell us about your biggest hiring success.',
        'How do you handle sensitive employee relations issues?',
        'Describe your experience with talent development.',
        'How do you measure HR impact?'
      ]
    },
    {
      id: 12, name: 'Data Scientist', icon: '🧠', category: 'Data',
      salary: { min: 110000, max: 200000, by_years: { 1: 100000, 3: 140000, 6: 180000, 10: 200000 } },
      demand: 'Critical', growth: '⬆️ Excellent',
      description: 'Build ML models to solve complex problems',
      credentials: ['Master\'s in CS/Statistics', 'ML Portfolio', 'Kaggle Competitions'],
      jobs: [
        { title: 'Senior Data Scientist', company: 'Google', link: 'https://indeed.com/q-Data-Scientist-jobs.html' },
        { title: 'ML Engineer', company: 'Tesla', link: 'https://indeed.com/q-Machine-Learning-Engineer-jobs.html' },
        { title: 'Applied Scientist', company: 'Amazon', link: 'https://indeed.com/q-Data-Scientist-jobs.html' }
      ],
      skills: ['Python', 'Statistics', 'Machine Learning', 'SQL', 'TensorFlow'],
      missingSkills: { 'Deep Learning': 'Advanced', 'MLOps': 'Advanced', 'Feature Engineering': 'Intermediate' },
      lifestyle: 'Research-focused. Flexible. Often remote.',
      interviewQuestions: [
        'Walk us through an ML project from problem to deployment.',
        'How do you validate your models?',
        'Tell us about a model that didn\'t work and what you learned.',
        'Describe your experience with feature engineering.',
        'How do you handle imbalanced datasets?'
      ]
    }
  ];

  const QUIZ_QUESTIONS = [
    {
      id: 1,
      question: 'What energizes you most?',
      options: [
        { text: 'Building things/Problem solving', careers: [1, 3, 7, 12] },
        { text: 'Creative expression/Design', careers: [2, 10] },
        { text: 'Leading/Managing people', careers: [4, 6, 11] },
        { text: 'Helping others/Healthcare', careers: [8] },
        { text: 'Data/Numbers/Analysis', careers: [3, 9, 12] },
        { text: 'Marketing/Communication', careers: [5, 4] }
      ]
    },
    {
      id: 2,
      question: 'Preferred work environment?',
      options: [
        { text: 'Remote/Flexible', careers: [1, 3, 7, 12, 5] },
        { text: 'Collaborative office', careers: [2, 4, 6, 11] },
        { text: 'Hybrid preferred', careers: [1, 2, 3, 5] },
        { text: 'In-person (client facing)', careers: [6, 8] },
        { text: 'On-site/Healthcare', careers: [8, 9] }
      ]
    },
    {
      id: 3,
      question: 'Salary expectations in 5 years?',
      options: [
        { text: '$50-80k', careers: [5, 10, 11] },
        { text: '$80-120k', careers: [2, 3, 9] },
        { text: '$120-160k', careers: [1, 4, 7, 8] },
        { text: '$160k+', careers: [1, 4, 6, 12] },
        { text: 'Flexible/Not primary driver', careers: [8, 10] }
      ]
    },
    {
      id: 4,
      question: 'Comfort with continuous learning?',
      options: [
        { text: 'Love it - eager to upskill', careers: [1, 3, 7, 12] },
        { text: 'Happy to learn what\'s needed', careers: [2, 4, 5, 6] },
        { text: 'Prefer stable knowledge', careers: [9, 11] },
        { text: 'Learning is essential to role', careers: [8, 12] }
      ]
    },
    {
      id: 5,
      question: 'Work-life balance priority?',
      options: [
        { text: 'High priority - predictable hours', careers: [9, 11, 8, 10] },
        { text: 'Important but flexible', careers: [2, 5, 3] },
        { text: 'Less important - career focused', careers: [1, 4, 6, 7, 12] }
      ]
    },
    {
      id: 6,
      question: 'Career path preference?',
      options: [
        { text: 'Individual contributor/specialist', careers: [1, 2, 3, 9, 10, 12] },
        { text: 'Management/Leadership track', careers: [4, 5, 6, 11] },
        { text: 'Mixed - flexible path', careers: [7, 8] }
      ]
    }
  ];

  // ===== AFFILIATE LINKS =====
  const AFFILIATE_LINKS = {
    coursera: 'https://coursera.pxf.io/ref-cwf',
    udemy: 'https://udemy.com/course/ref-cwf',
    indeed: 'https://indeed.com/publisher/cwf',
    linkedin: 'https://linkedin.com/learning/ref-cwf',
    ziprecruiter: 'https://ziprecruiter.com/affiliate/cwf',
    googleCareers: 'https://grow.google/careers/ref-cwf'
  };

  // ===== HELPER FUNCTIONS =====
  const calculateMatches = () => {
    const scores = {};
    CAREERS.forEach(c => scores[c.id] = 0);

    Object.values(selectedAnswers).forEach(answerId => {
      const question = QUIZ_QUESTIONS.find(q => q.options.some(o => o.text === answerId));
      if (question) {
        const option = question.options.find(o => o.text === answerId);
        if (option) {
          option.careers.forEach(cid => scores[cid]++);
        }
      }
    });

    return CAREERS.sort((a, b) => scores[b.id] - scores[a.id]);
  };

  const getSalaryForExperience = (career) => {
    const baseYears = yearsExperience;
    const salaryMap = career.salary.by_years || {};
    const years = Object.keys(salaryMap).map(Number).sort((a, b) => a - b);
    
    let salary = career.salary.min;
    for (let year of years) {
      if (baseYears >= year) salary = salaryMap[year];
      else break;
    }
    return salary;
  };

  const generateResume = (career) => {
    if (!resumeData.name) return null;
    return `
${resumeData.name}
${resumeData.email} | ${resumeData.phone}

PROFESSIONAL SUMMARY
${resumeData.summary || `Aspiring ${career.name} with strong foundation in ${career.skills.slice(0, 3).join(', ')}. Eager to leverage skills in a dynamic role at a forward-thinking company.`}

CORE SKILLS
${career.skills.join(' • ')}

TARGET CREDENTIALS
${career.credentials.map(c => `• ${c}`).join('\n')}

LEARNING PATH
${Object.entries(career.missingSkills).map(([skill, level]) => `• ${skill} (${level})`).join('\n')}

NEXT STEPS
1. Complete ${career.credentials[1]} within 3-6 months
2. Build projects using: ${career.skills.slice(0, 3).join(', ')}
3. Target roles at: ${career.jobs.map(j => j.company).join(', ')}
4. Expected salary range: $${Math.floor(getSalaryForExperience(career) / 1000)}k - $${Math.floor(career.salary.max / 1000)}k
    `;
  };

  // ===== VIEWS =====
  const renderHome = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-blue-900/30">
        <div className="flex items-center gap-2">
          <Brain className="w-8 h-8 text-blue-400" />
          <h1 className="text-2xl font-bold">Career Wellness Finder</h1>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setPremiumStatus(premiumStatus === 'free' ? 'premium' : 'free')} 
            className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 text-sm">
            {premiumStatus === 'free' ? 'Demo Premium' : 'View Free'}
          </button>
          {premiumStatus === 'premium' && <Crown className="w-6 h-6 text-yellow-400" />}
        </div>
      </div>

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
          Find Your Perfect Career in 6 Questions
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Discover which of our 12 carefully researched careers matches your skills, values, and lifestyle. Get personalized salary data, interview prep, and a roadmap to success.
        </p>
        <button onClick={() => setCurrentView('quiz')} 
          className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg text-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition flex items-center gap-2 mx-auto">
          Start Free Quiz
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Features */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h3 className="text-3xl font-bold mb-8 text-center">Free vs Premium</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Free */}
          <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700">
            <h4 className="text-2xl font-bold mb-6">Free Tier</h4>
            <ul className="space-y-3">
              {['Take the Quiz', 'See Top 3 Matched Careers', 'Basic Salary Ranges', '3 Job Listings per Career'].map((f, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-400" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Premium */}
          <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-xl p-8 border border-blue-500/50">
            <div className="flex items-center gap-2 mb-6">
              <Crown className="w-6 h-6 text-yellow-400" />
              <h4 className="text-2xl font-bold">Premium ($4.99/mo or $19.99/lifetime)</h4>
            </div>
            <ul className="space-y-3">
              {[
                '📄 Resume Builder',
                '🎤 Interview Prep with AI Feedback',
                '💼 Salary Negotiation Guide',
                '🗺️ Career Roadmap (6mo/1yr milestones)',
                '🔔 Daily Job Alerts',
                '🎯 Skills Gap Analysis',
                '⚖️ Career Comparison Tools'
              ].map((f, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-cyan-400" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderQuiz = () => {
    const currentQuestion = QUIZ_QUESTIONS.find(q => q.id === Object.keys(selectedAnswers).length + 1);
    
    if (!currentQuestion) {
      const matches = calculateMatches().slice(0, premiumStatus === 'premium' ? 12 : 3);
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
          <div className="max-w-4xl mx-auto">
            <button onClick={() => { setSelectedAnswers({}); setCurrentView('home'); }} 
              className="mb-6 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700">
              ← Back Home
            </button>

            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
              Your Top Career Matches
            </h2>

            {/* Results Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {matches.map((career) => (
                <div key={career.id} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition cursor-pointer"
                  onClick={() => { setCurrentView('details'); setSelectedCareerForResume(career); }}>
                  <div className="text-5xl mb-3">{career.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{career.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{career.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span>Salary:</span>
                      <span className="text-green-400 font-semibold">${Math.floor(career.salary.min / 1000)}k - ${Math.floor(career.salary.max / 1000)}k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Demand:</span>
                      <span className={`font-semibold ${career.demand === 'Critical' ? 'text-red-400' : career.demand === 'Very High' ? 'text-orange-400' : 'text-yellow-400'}`}>
                        {career.demand}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Growth:</span>
                      <span className="text-blue-400">{career.growth}</span>
                    </div>
                  </div>

                  {premiumStatus === 'free' && matches.indexOf(career) > 2 && (
                    <div className="flex items-center gap-2 text-sm text-yellow-400 bg-yellow-900/20 p-3 rounded">
                      <Lock className="w-4 h-4" />
                      <span>Premium only</span>
                    </div>
                  )}

                  <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 rounded-lg py-2 text-sm font-semibold transition">
                    View Details
                  </button>
                </div>
              ))}
            </div>

            {premiumStatus === 'free' && (
              <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-8 border border-blue-500/50 text-center">
                <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Unlock All 12 Careers + Premium Features</h3>
                <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                  See all 12 careers, get detailed career roadmaps, practice interview questions with AI feedback, build tailored resumes, and receive daily job alerts.
                </p>
                <button onClick={() => setShowPaywall(true)} className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition">
                  Upgrade to Premium - $4.99/month
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-400">Question {Object.keys(selectedAnswers).length + 1} of {QUIZ_QUESTIONS.length}</span>
              <div className="w-32 bg-slate-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full transition-all" 
                  style={{width: `${((Object.keys(selectedAnswers).length + 1) / QUIZ_QUESTIONS.length) * 100}%`}}></div>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-8">{currentQuestion.question}</h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => (
                <button key={idx}
                  onClick={() => setSelectedAnswers({...selectedAnswers, [currentQuestion.id]: option.text})}
                  className="w-full p-4 text-left bg-slate-800/50 border border-slate-700 rounded-lg hover:border-blue-500 hover:bg-slate-800 transition">
                  {option.text}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => setCurrentView('results')} disabled={Object.keys(selectedAnswers).length !== QUIZ_QUESTIONS.length}
            className="w-full py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition">
            See Results
          </button>
        </div>
      </div>
    );
  };

  const renderDetails = () => {
    if (!selectedCareerForResume) return null;
    const career = selectedCareerForResume;
    const salary = getSalaryForExperience(career);

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
        <div className="max-w-5xl mx-auto">
          <button onClick={() => setCurrentView('results')} className="mb-6 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700">
            ← Back to Results
          </button>

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-8 mb-8 border border-blue-500/30">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="text-6xl mb-4">{career.icon}</div>
                <h1 className="text-4xl font-bold mb-2">{career.name}</h1>
                <p className="text-gray-300 text-lg">{career.description}</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-green-400 mb-2">${Math.floor(salary / 1000)}k</div>
                <div className="text-sm text-gray-400">Your salary range</div>
                <div className="mt-4 text-lg">
                  <span className={`font-semibold ${career.demand === 'Critical' ? 'text-red-400' : 'text-orange-400'}`}>
                    {career.demand} Demand
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Salary by Experience */}
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-4">💰 Salary by Experience</h3>
                <div className="space-y-3">
                  {Object.entries(career.salary.by_years || {}).map(([yrs, sal]) => (
                    <div key={yrs} className="flex justify-between items-center p-3 bg-slate-900/50 rounded">
                      <span>{yrs} years: <span className="text-green-400 font-semibold">${Math.floor(sal / 1000)}k</span></span>
                      <div className="h-2 w-48 bg-slate-700 rounded">
                        <div className="h-2 bg-green-500 rounded" style={{width: `${(sal / career.salary.max) * 100}%`}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Credentials Required */}
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-4">📚 Credentials Required</h3>
                <ul className="space-y-3">
                  {career.credentials.map((cred, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Skills */}
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-4">🛠️ Core Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {career.skills.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-blue-900/50 border border-blue-500/50 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Job Opportunities */}
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-4">💼 Job Opportunities</h3>
                <div className="space-y-3">
                  {career.jobs.map((job, i) => (
                    <a key={i} href={job.link} target="_blank" rel="noopener noreferrer"
                      className="block p-4 bg-slate-900/50 rounded border border-slate-600 hover:border-blue-500 transition">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-semibold">{job.title}</div>
                          <div className="text-sm text-gray-400">{job.company}</div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-blue-400" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Lifestyle & Growth */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                  <h4 className="font-bold mb-3">🏢 Work Lifestyle</h4>
                  <p className="text-gray-300 text-sm">{career.lifestyle}</p>
                </div>
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                  <h4 className="font-bold mb-3">📈 Growth Potential</h4>
                  <p className="text-gray-300 text-sm">{career.growth === '⬆️ Excellent' ? 'Strong advancement opportunities. Path to senior/leadership roles.' : career.growth === '⬆️ Good' ? 'Good growth potential with continuous learning.' : 'Stable career with moderate growth.'}</p>
                </div>
              </div>
            </div>

            {/* Right Column - Premium CTAs */}
            <div className="space-y-6">
              {premiumStatus === 'premium' && (
                <>
                  {/* Interview Prep */}
                  <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-xl p-6 border border-purple-500/50 cursor-pointer hover:border-purple-400 transition"
                    onClick={() => { setCurrentView('interview'); setPremiumFeature(career); }}>
                    <MessageSquare className="w-8 h-8 text-purple-400 mb-3" />
                    <h4 className="font-bold mb-2">Interview Prep</h4>
                    <p className="text-sm text-gray-300 mb-4">Practice {career.name}-specific questions with AI feedback.</p>
                    <button className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded text-sm font-semibold transition">
                      Start Practice
                    </button>
                  </div>

                  {/* Resume Builder */}
                  <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 rounded-xl p-6 border border-green-500/50 cursor-pointer hover:border-green-400 transition"
                    onClick={() => setCurrentView('resume')}>
                    <FileText className="w-8 h-8 text-green-400 mb-3" />
                    <h4 className="font-bold mb-2">Resume Builder</h4>
                    <p className="text-sm text-gray-300 mb-4">Generate a {career.name}-tailored resume instantly.</p>
                    <button className="w-full bg-green-600 hover:bg-green-700 py-2 rounded text-sm font-semibold transition">
                      Build Resume
                    </button>
                  </div>

                  {/* Skills Gap */}
                  <div className="bg-gradient-to-br from-orange-900/50 to-red-900/50 rounded-xl p-6 border border-orange-500/50 cursor-pointer hover:border-orange-400 transition"
                    onClick={() => setCurrentView('skills')}>
                    <Zap className="w-8 h-8 text-orange-400 mb-3" />
                    <h4 className="font-bold mb-2">Skills Gap Analysis</h4>
                    <p className="text-sm text-gray-300 mb-4">See exactly what skills you're missing.</p>
                    <button className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded text-sm font-semibold transition">
                      View Gap
                    </button>
                  </div>

                  {/* Salary Negotiation */}
                  <div className="bg-gradient-to-br from-cyan-900/50 to-blue-900/50 rounded-xl p-6 border border-cyan-500/50 cursor-pointer hover:border-cyan-400 transition"
                    onClick={() => setCurrentView('salary')}>
                    <TrendingUp className="w-8 h-8 text-cyan-400 mb-3" />
                    <h4 className="font-bold mb-2">Salary Negotiation</h4>
                    <p className="text-sm text-gray-300 mb-4">Personalized tips based on your location & experience.</p>
                    <button className="w-full bg-cyan-600 hover:bg-cyan-700 py-2 rounded text-sm font-semibold transition">
                      Get Tips
                    </button>
                  </div>

                  {/* Roadmap */}
                  <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-xl p-6 border border-indigo-500/50 cursor-pointer hover:border-indigo-400 transition"
                    onClick={() => setCurrentView('roadmap')}>
                    <Calendar className="w-8 h-8 text-indigo-400 mb-3" />
                    <h4 className="font-bold mb-2">Career Roadmap</h4>
                    <p className="text-sm text-gray-300 mb-4">Your personalized 6-month & 1-year plan.</p>
                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded text-sm font-semibold transition">
                      View Roadmap
                    </button>
                  </div>
                </>
              )}

              {premiumStatus === 'free' && (
                <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-xl p-6 border border-blue-500/50 text-center sticky top-6">
                  <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                  <h4 className="font-bold mb-2 text-lg">Go Premium</h4>
                  <p className="text-sm text-gray-300 mb-6">Unlock all features for this career</p>
                  <button onClick={() => setShowPaywall(true)} className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 py-3 rounded font-semibold transition">
                    Start Free Trial
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderInterview = () => {
    if (!premiumFeature) return null;
    const career = premiumFeature;
    const currentQ = Object.keys(interviewResponses).length;
    const question = career.interviewQuestions[currentQ];

    if (!question) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
          <div className="max-w-3xl mx-auto">
            <button onClick={() => setCurrentView('details')} className="mb-6 px-4 py-2 bg-slate-800 rounded-lg">
              ← Back
            </button>

            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-8 border border-purple-500/50 text-center">
              <Star className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Practice Complete!</h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Great job! You've completed all {career.interviewQuestions.length} {career.name} interview questions. Review your responses below and keep practicing for the best results.
              </p>
              <button onClick={() => { setInterviewResponses({}); setCurrentView('details'); }}
                className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition">
                Back to Career Details
              </button>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6">Your Responses</h3>
              <div className="space-y-6">
                {career.interviewQuestions.map((q, i) => (
                  <div key={i} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h4 className="font-bold mb-3 text-purple-400">{i + 1}. {q}</h4>
                    <p className="text-gray-300">{interviewResponses[i] || 'No response'}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => setCurrentView('details')} className="mb-6 px-4 py-2 bg-slate-800 rounded-lg">
            ← Back
          </button>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-400">Question {currentQ + 1} of {premiumFeature.interviewQuestions.length}</span>
              <div className="w-32 bg-slate-700 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full transition-all" 
                  style={{width: `${((currentQ + 1) / premiumFeature.interviewQuestions.length) * 100}%`}}></div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-8 border border-purple-500/30 mb-8">
              <Play className="w-6 h-6 text-purple-400 mb-4" />
              <h2 className="text-2xl font-bold mb-6">{question}</h2>
              <textarea value={interviewResponses[currentQ] || ''}
                onChange={(e) => setInterviewResponses({...interviewResponses, [currentQ]: e.target.value})}
                placeholder="Type your answer here. Think about real examples and specific projects..."
                className="w-full bg-slate-800 text-white rounded-lg p-4 border border-slate-600 focus:border-purple-500 outline-none h-40 resize-none"
              />
            </div>

            <button onClick={() => {
              if (currentQ < premiumFeature.interviewQuestions.length - 1) {
                // Move to next
              }
            }} disabled={!interviewResponses[currentQ]}
              className="w-full py-3 bg-purple-600 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 transition">
              {currentQ === premiumFeature.interviewQuestions.length - 1 ? 'Complete Practice' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderResume = () => {
    if (!selectedCareerForResume) return null;
    const career = selectedCareerForResume;
    const resumeContent = generateResume(career);

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
        <div className="max-w-4xl mx-auto">
          <button onClick={() => setCurrentView('details')} className="mb-6 px-4 py-2 bg-slate-800 rounded-lg">
            ← Back
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Resume Editor */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 mb-8">
                <h3 className="text-xl font-bold mb-4">Your Info</h3>
                <div className="space-y-4">
                  <input type="text" placeholder="Full Name" value={resumeData.name}
                    onChange={(e) => setResumeData({...resumeData, name: e.target.value})}
                    className="w-full bg-slate-900 text-white rounded-lg p-3 border border-slate-600 focus:border-blue-500 outline-none" />
                  <input type="email" placeholder="Email" value={resumeData.email}
                    onChange={(e) => setResumeData({...resumeData, email: e.target.value})}
                    className="w-full bg-slate-900 text-white rounded-lg p-3 border border-slate-600 focus:border-blue-500 outline-none" />
                  <input type="tel" placeholder="Phone" value={resumeData.phone}
                    onChange={(e) => setResumeData({...resumeData, phone: e.target.value})}
                    className="w-full bg-slate-900 text-white rounded-lg p-3 border border-slate-600 focus:border-blue-500 outline-none" />
                  <textarea placeholder="Professional Summary (optional)" value={resumeData.summary}
                    onChange={(e) => setResumeData({...resumeData, summary: e.target.value})}
                    className="w-full bg-slate-900 text-white rounded-lg p-3 border border-slate-600 focus:border-blue-500 outline-none h-24 resize-none"
                  />
                </div>
              </div>

              <button onClick={() => setResumeGenerated(true)}
                className="w-full mb-8 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition flex items-center justify-center gap-2">
                <FileText className="w-5 h-5" />
                Generate Resume
              </button>
            </div>

            {/* Preview */}
            {resumeGenerated && resumeContent && (
              <div className="lg:col-span-3">
                <div className="bg-white text-slate-900 rounded-xl p-8 border border-slate-300 whitespace-pre-wrap font-mono text-sm">
                  {resumeContent}
                </div>
                <button onClick={() => {
                  const element = document.createElement('a');
                  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeContent));
                  element.setAttribute('download', `${career.name.replaceAll(' ', '_')}_Resume.txt`);
                  element.style.display = 'none';
                  document.body.appendChild(element);
                  element.click();
                  document.body.removeChild(element);
                }}
                  className="w-full mt-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Download Resume
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderSkillsGap = () => {
    if (!selectedCareerForResume) return null;
    const career = selectedCareerForResume;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
        <div className="max-w-4xl mx-auto">
          <button onClick={() => setCurrentView('details')} className="mb-6 px-4 py-2 bg-slate-800 rounded-lg">
            ← Back
          </button>

          <h2 className="text-4xl font-bold mb-8">Skills Gap Analysis</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* You Have */}
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold mb-4 text-green-400">✓ You Have</h3>
              <div className="space-y-3">
                <p className="text-gray-400 text-sm">Based on typical entry-level knowledge:</p>
                {['Communication', 'Problem Solving', 'Teamwork'].map((skill, i) => (
                  <div key={i} className="p-3 bg-green-900/30 border border-green-500/50 rounded-lg">
                    <div className="font-semibold text-green-400">{skill}</div>
                    <div className="text-sm text-gray-400 mt-1">Essential foundation</div>
                  </div>
                ))}
              </div>
            </div>

            {/* You Need */}
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold mb-4 text-orange-400">! Missing Skills</h3>
              <div className="space-y-3">
                {Object.entries(career.missingSkills).map(([skill, level], i) => (
                  <div key={i} className="p-3 bg-orange-900/30 border border-orange-500/50 rounded-lg">
                    <div className="font-semibold text-orange-400">{skill}</div>
                    <div className="text-sm text-gray-400 mt-1">{level} level required</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Learning Paths */}
          <div className="mt-8 bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-8 border border-blue-500/50">
            <h3 className="text-2xl font-bold mb-6">📚 How to Fill the Gap</h3>
            <div className="space-y-4">
              {Object.entries(career.missingSkills).map(([skill, level], i) => (
                <div key={i} className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                  <h4 className="font-semibold mb-3">{skill} ({level})</h4>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-300">
                      <strong>Coursera:</strong> Search for "{skill} courses" on{' '}
                      <a href={AFFILIATE_LINKS.coursera} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                        coursera.org (15-45% commission)
                      </a>
                    </p>
                    <p className="text-sm text-gray-300">
                      <strong>Udemy:</strong>{' '}
                      <a href={AFFILIATE_LINKS.udemy} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                        udemy.com (15% commission per sale)
                      </a>
                    </p>
                    <p className="text-sm text-gray-300">
                      <strong>Estimated Time:</strong> {level === 'Beginner' ? '2-4 weeks' : level === 'Intermediate' ? '2-3 months' : '3-6 months'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSalaryNegotiation = () => {
    if (!selectedCareerForResume) return null;
    const career = selectedCareerForResume;
    const salary = getSalaryForExperience(career);
    const salaryRange = [Math.floor(salary * 0.95), Math.ceil(salary * 1.15)];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
        <div className="max-w-4xl mx-auto">
          <button onClick={() => setCurrentView('details')} className="mb-6 px-4 py-2 bg-slate-800 rounded-lg">
            ← Back
          </button>

          <h2 className="text-4xl font-bold mb-8">💼 Salary Negotiation Guide</h2>

          {/* Your Profile */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <div className="text-sm text-gray-400">Your Profile</div>
              <div className="mt-2">
                <div className="font-semibold">{career.name}</div>
                <div className="text-sm text-gray-400 mt-1">{yearsExperience} years experience</div>
                <div className="text-sm text-gray-400">{userLocation}</div>
              </div>
            </div>
            <div className="bg-green-900/30 rounded-xl p-6 border border-green-500/50">
              <div className="text-sm text-green-400">Fair Salary Range</div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-green-400">${salaryRange[0] / 1000}k - ${salaryRange[1] / 1000}k</div>
                <div className="text-sm text-gray-400 mt-1">Market rate for your level</div>
              </div>
            </div>
            <div className="bg-blue-900/30 rounded-xl p-6 border border-blue-500/50">
              <div className="text-sm text-blue-400">Negotiation Target</div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-blue-400">${Math.floor(salaryRange[1] * 1.1) / 1000}k+</div>
                <div className="text-sm text-gray-400 mt-1">Aim for 10% above range</div>
              </div>
            </div>
          </div>

          {/* Negotiation Tips */}
          <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-xl p-8 border border-purple-500/50 mb-8">
            <h3 className="text-2xl font-bold mb-6">🎯 Your Negotiation Strategy</h3>
            <div className="space-y-4">
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h4 className="font-semibold mb-2">1. Research & Positioning</h4>
                <p className="text-gray-300 text-sm">Market rate in {userLocation} for {career.name} with {yearsExperience}+ years is ${salaryRange[0] / 1000}k-${salaryRange[1] / 1000}k. You're targeting ${Math.floor(salaryRange[1] * 1.1) / 1000}k+ based on your background.</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h4 className="font-semibold mb-2">2. Opening Statement</h4>
                <p className="text-gray-300 text-sm">"Based on my {yearsExperience} years of experience, the market rate for this role in {userLocation} is ${salaryRange[1] / 1000}k. Given my background in [your strengths], I'm looking for ${Math.floor(salaryRange[1] * 1.1) / 1000}k+"</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h4 className="font-semibold mb-2">3. Justification</h4>
                <p className="text-gray-300 text-sm">Quantify your impact. "In my last role, I [specific achievement]. I'm confident I can deliver similar value here."</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h4 className="font-semibold mb-2">4. Negotiate Beyond Salary</h4>
                <p className="text-gray-300 text-sm">If they won't budge: ask for sign-on bonus, extra vacation, remote flexibility, professional development budget, or equity/stock options.</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h4 className="font-semibold mb-2">5. Closing</h4>
                <p className="text-gray-300 text-sm">"I'm excited about this opportunity. What can we do to make this work?" This puts the ball in their court in a collaborative way.</p>
              </div>
            </div>
          </div>

          {/* Don'ts */}
          <div className="bg-red-900/20 rounded-xl p-6 border border-red-500/30">
            <h4 className="font-bold mb-4 text-red-400">❌ Avoid These Mistakes</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Don't mention your previous salary (keep it private)</li>
              <li>• Don't accept the first offer unless it exceeds your target</li>
              <li>• Don't be emotional or demand; stay professional</li>
              <li>• Don't bluff about other offers unless you have them in writing</li>
              <li>• Don't negotiate via email—always do it in person or video call</li>
            </ul>
          </div>
        </div>
      </div>
    );
  };

  const renderRoadmap = () => {
    if (!selectedCareerForResume) return null;
    const career = selectedCareerForResume;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
        <div className="max-w-4xl mx-auto">
          <button onClick={() => setCurrentView('details')} className="mb-6 px-4 py-2 bg-slate-800 rounded-lg">
            ← Back
          </button>

          <h2 className="text-4xl font-bold mb-8">🗺️ Your {career.name} Roadmap</h2>

          <div className="space-y-8">
            {/* Immediate (Next 30 Days) */}
            <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-8 border border-blue-500/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center font-bold">1</div>
                <h3 className="text-2xl font-bold">Next 30 Days - Foundation</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>Start learning: {career.skills[0]}, {career.skills[1]}</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>Complete first online course ({career.credentials[1]})</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>Build your first beginner project</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>Join LinkedIn & follow {career.name} industry leaders</span>
                </li>
              </ul>
            </div>

            {/* 3 Months */}
            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-8 border border-purple-500/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center font-bold">3</div>
                <h3 className="text-2xl font-bold">3-6 Months - Build Skills</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>Complete 2-3 significant projects for portfolio</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>Earn certifications: {career.credentials.slice(1, 3).join(', ')}</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>Start networking with professionals in field</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>Apply for entry-level positions</span>
                </li>
              </ul>
            </div>

            {/* 6-12 Months */}
            <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-8 border border-orange-500/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center font-bold">6</div>
                <h3 className="text-2xl font-bold">6-12 Months - Transition</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Land first role as {career.name}</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Deepen skills: {career.skills.slice(2).join(', ')}</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Start building professional reputation</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span>Target salary: ${getSalaryForExperience(career) / 1000}k+</span>
                </li>
              </ul>
            </div>

            {/* 1-2 Years */}
            <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-8 border border-green-500/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center font-bold">1y</div>
                <h3 className="text-2xl font-bold">1-2 Years - Growth</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Become proficient in all core skills</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Consider specialization or advanced role</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Move to mid-level position</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Salary progression: ${(getSalaryForExperience(career) * 1.3) / 1000}k+</span>
                </li>
              </ul>
            </div>

            {/* Learning Resources */}
            <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-xl p-8 border border-indigo-500/50">
              <h3 className="text-2xl font-bold mb-6">📚 Recommended Resources</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <a href={AFFILIATE_LINKS.coursera} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-900/50 rounded-lg border border-slate-700 hover:border-indigo-500 transition">
                  <div className="font-semibold mb-1">Coursera</div>
                  <div className="text-sm text-gray-400">Professional certificates in {career.name}-related topics. 15-45% commission.</div>
                </a>
                <a href={AFFILIATE_LINKS.udemy} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-900/50 rounded-lg border border-slate-700 hover:border-indigo-500 transition">
                  <div className="font-semibold mb-1">Udemy</div>
                  <div className="text-sm text-gray-400">Affordable courses on {career.skills.join(', ')}. 15% per sale.</div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPaywall = () => {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 z-50">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-blue-500/50 w-full max-w-2xl">
          <div className="relative">
            <button onClick={() => setShowPaywall(false)} className="absolute top-6 right-6 p-2 hover:bg-slate-700 rounded-lg transition">
              <X className="w-6 h-6" />
            </button>

            <div className="p-8">
              <Crown className="w-12 h-12 text-yellow-400 mb-4" />
              <h2 className="text-3xl font-bold mb-2">Upgrade to Premium</h2>
              <p className="text-gray-400 mb-8">Unlock all career features and start your journey to success</p>

              {/* Plans */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Monthly */}
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 cursor-pointer hover:border-blue-500 transition"
                  onClick={() => setSelectedPlan('monthly')}>
                  <div className="flex items-center gap-3 mb-4">
                    <input type="radio" checked={selectedPlan === 'monthly'} readOnly className="w-4 h-4" />
                    <h3 className="text-xl font-bold">Monthly</h3>
                  </div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">$4.99<span className="text-lg text-gray-400">/mo</span></div>
                  <p className="text-sm text-gray-400 mb-6">Cancel anytime. Full access to all features.</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Resume Builder</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Interview Prep</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>All 12 Careers</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Skill Gap Analysis</span>
                    </li>
                  </ul>
                </div>

                {/* Lifetime */}
                <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-xl p-6 border border-blue-500/50 cursor-pointer hover:border-cyan-400 transition relative"
                  onClick={() => setSelectedPlan('lifetime')}>
                  <div className="absolute top-4 right-4 bg-yellow-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                    BEST VALUE
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <input type="radio" checked={selectedPlan === 'lifetime'} readOnly className="w-4 h-4" />
                    <h3 className="text-xl font-bold">Lifetime</h3>
                  </div>
                  <div className="text-3xl font-bold text-green-400 mb-2">$19.99<span className="text-lg text-gray-400"> one-time</span></div>
                  <p className="text-sm text-gray-400 mb-6">Permanent access. Never pay again. For subscribers who hate subscriptions.</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Everything Monthly Includes</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Forever Access</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Salary Negotiation Guide</span>
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Career Comparison Tools</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* CTA */}
              <button onClick={() => {
                setPaymentProcessing(true);
                setTimeout(() => {
                  setPremiumStatus('premium');
                  setPaymentProcessing(false);
                  setShowPaywall(false);
                }, 1500);
              }} disabled={!selectedPlan || paymentProcessing}
                className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 rounded-lg font-semibold transition flex items-center justify-center gap-2">
                {paymentProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Crown className="w-5 h-5" />
                    Upgrade Now - {selectedPlan === 'monthly' ? '$4.99/month' : '$19.99 lifetime'}
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">Secure payment powered by Stripe. 30-day money-back guarantee.</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ===== RENDER LOGIC =====
  if (currentView === 'home') return renderHome();
  if (currentView === 'quiz') return renderQuiz();
  if (currentView === 'results' || currentView === 'details') return renderDetails();
  if (currentView === 'interview') return renderInterview();
  if (currentView === 'resume') return renderResume();
  if (currentView === 'skills') return renderSkillsGap();
  if (currentView === 'salary') return renderSalaryNegotiation();
  if (currentView === 'roadmap') return renderRoadmap();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white flex items-center justify-center p-6">
      <div className="text-center">
        <Brain className="w-16 h-16 text-blue-400 mx-auto mb-6 animate-pulse" />
        <h1 className="text-4xl font-bold mb-4">Loading Career Wellness Finder...</h1>
      </div>
    </div>
  );
}
