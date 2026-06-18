// AFFILIATE LINKS CONFIGURATION & INTEGRATION
// ============================================

export const AFFILIATE_CONFIG = {
  // AFFILIATE IDS & LINKS
  affiliates: {
    coursera: {
      name: 'Coursera',
      commission: '15-45%',
      description: 'Online certificates and degrees',
      baseUrl: 'https://coursera.pxf.io',
      affiliateId: 'YOUR_COURSERA_AFFILIATE_ID',
      signupUrl: 'https://coursera.org/affiliates',
      categories: {
        'Python': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Flearn%2Fpython-for-everybody',
        'JavaScript': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Flearn%2Fjavascript-basics',
        'Data Analysis': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Flearn%2Fdata-analysis',
        'Google Certificates': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fprofessional-certificates',
        'UI/UX Design': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Flearn%2Fui-ux-design',
        'Project Management': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Flearn%2Fproject-management'
      }
    },
    udemy: {
      name: 'Udemy',
      commission: '15%',
      description: 'Affordable online courses',
      baseUrl: 'https://udemy.com/affiliate',
      affiliateId: 'YOUR_UDEMY_AFFILIATE_ID',
      signupUrl: 'https://www.udemy.com/affiliate/',
      categories: {
        'Python': 'https://udemy.com/course/complete-python-bootcamp/?couponCode=AFFILIATE15',
        'JavaScript': 'https://udemy.com/course/the-complete-javascript-course/?couponCode=AFFILIATE15',
        'Data Science': 'https://udemy.com/course/python-for-data-analysis-and-visualization/?couponCode=AFFILIATE15',
        'UX Design': 'https://udemy.com/course/the-complete-web-designer-ux-course/?couponCode=AFFILIATE15',
        'AWS': 'https://udemy.com/course/aws-certified-solutions-architect/?couponCode=AFFILIATE15',
        'SQL': 'https://udemy.com/course/the-complete-sql-bootcamp/?couponCode=AFFILIATE15',
        'DevOps': 'https://udemy.com/course/docker-and-kubernetes-the-complete-guide/?couponCode=AFFILIATE15',
        'Nursing': 'https://udemy.com/course/nursing-exams/?couponCode=AFFILIATE15'
      }
    },
    indeed: {
      name: 'Indeed',
      commission: '$0.25 - $1.50 per click',
      description: 'Job board with employer network',
      baseUrl: 'https://publisher.indeed.com',
      affiliateId: 'YOUR_INDEED_PUBLISHER_ID',
      signupUrl: 'https://publisher.indeed.com/jobfeed',
      trackingId: 'your-tracking-id',
      jobCategories: {
        'Software Engineer': 'https://indeed.com/q-Software-Engineer-jobs.html?campaignid=YOUR_CAMPAIGN_ID',
        'Data Analyst': 'https://indeed.com/q-Data-Analyst-jobs.html?campaignid=YOUR_CAMPAIGN_ID',
        'Product Manager': 'https://indeed.com/q-Product-Manager-jobs.html?campaignid=YOUR_CAMPAIGN_ID',
        'UX Designer': 'https://indeed.com/q-UX-Designer-jobs.html?campaignid=YOUR_CAMPAIGN_ID',
        'DevOps Engineer': 'https://indeed.com/q-DevOps-Engineer-jobs.html?campaignid=YOUR_CAMPAIGN_ID',
        'Nurse Practitioner': 'https://indeed.com/q-Nurse-Practitioner-jobs.html?campaignid=YOUR_CAMPAIGN_ID',
        'Accountant': 'https://indeed.com/q-Accountant-jobs.html?campaignid=YOUR_CAMPAIGN_ID',
        'Sales': 'https://indeed.com/q-Sales-Executive-jobs.html?campaignid=YOUR_CAMPAIGN_ID'
      }
    },
    linkedin: {
      name: 'LinkedIn',
      commission: 'Variable (typically 10-25%)',
      description: 'Premium subscriptions & learning',
      baseUrl: 'https://impact.com/partners/linkedin/',
      affiliateId: 'YOUR_LINKEDIN_IMPACT_ID',
      signupUrl: 'https://impact.com/partners/linkedin/',
      categories: {
        'LinkedIn Learning': 'https://www.linkedin.com/learning/me?u=YOUR_REF_ID',
        'LinkedIn Premium': 'https://www.linkedin.com/premium/upgrade?u=YOUR_REF_ID'
      }
    },
    ziprecruiter: {
      name: 'ZipRecruiter',
      commission: '$100 per employer signup',
      description: 'Employer recruitment platform',
      baseUrl: 'https://www.ziprecruiter.com/Affiliate',
      affiliateId: 'YOUR_ZIPRECRUITER_AFFILIATE_ID',
      signupUrl: 'https://www.ziprecruiter.com/Affiliate',
      employerLink: 'https://www.ziprecruiter.com/employers/?ref=YOUR_REF_CODE'
    },
    googleCareers: {
      name: 'Google Career Certificates',
      commission: 'Commission through Coursera partnership',
      description: 'Google-backed professional certificates',
      baseUrl: 'https://grow.google/careers/',
      categories: {
        'Data Analytics': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fprofessional-certificates%2Fgoogle-data-analytics',
        'IT Support': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fprofessional-certificates%2Fgoogle-it-support',
        'Project Management': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fprofessional-certificates%2Fgoogle-project-management',
        'UX Design': 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fprofessional-certificates%2Fgoogle-ux-design'
      }
    },
    skillshare: {
      name: 'Skillshare',
      commission: '25-30%',
      description: 'Creative learning platform',
      baseUrl: 'https://skillshare.com/r',
      affiliateId: 'YOUR_SKILLSHARE_AFFILIATE_ID',
      signupUrl: 'https://www.skillshare.com/ref/creator',
      categories: {
        'Design': 'https://skillshare.com/r/design',
        'Business': 'https://skillshare.com/r/business',
        'Tech': 'https://skillshare.com/r/tech'
      }
    },
    masterclass: {
      name: 'MasterClass',
      commission: '20%',
      description: 'Premium online classes from experts',
      baseUrl: 'https://masterclass.com/r',
      affiliateId: 'YOUR_MASTERCLASS_AFFILIATE_ID',
      signupUrl: 'https://www.masterclass.com/affiliate',
      categories: {
        'Business': 'https://masterclass.com/r/business'
      }
    }
  },

  // CAREER-SPECIFIC AFFILIATE RECOMMENDATIONS
  careerAffiliates: {
    1: { // Software Engineer
      primary: ['coursera', 'udemy', 'indeed', 'googleCareers'],
      courses: [
        { platform: 'udemy', title: 'Complete Python Bootcamp', affiliate: 'https://udemy.com/course/complete-python-bootcamp/?couponCode=AFFILIATE15' },
        { platform: 'coursera', title: 'JavaScript Algorithms & Data Structures', affiliate: 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Flearn%2Falgorithms-part1' },
        { platform: 'udemy', title: 'Docker & Kubernetes Complete Guide', affiliate: 'https://udemy.com/course/docker-and-kubernetes-the-complete-guide/?couponCode=AFFILIATE15' }
      ]
    },
    2: { // UX/UI Designer
      primary: ['googleCareers', 'skillshare', 'udemy', 'indeed'],
      courses: [
        { platform: 'coursera', title: 'Google UX Design Certificate', affiliate: 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fprofessional-certificates%2Fgoogle-ux-design' },
        { platform: 'udemy', title: 'Complete Web Designer & Developer Course', affiliate: 'https://udemy.com/course/the-complete-web-designer-ux-course/?couponCode=AFFILIATE15' },
        { platform: 'skillshare', title: 'Advanced Figma Design', affiliate: 'https://skillshare.com/r/design' }
      ]
    },
    3: { // Data Analyst
      primary: ['googleCareers', 'coursera', 'udemy', 'indeed'],
      courses: [
        { platform: 'coursera', title: 'Google Data Analytics Certificate', affiliate: 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fprofessional-certificates%2Fgoogle-data-analytics' },
        { platform: 'udemy', title: 'Complete SQL Bootcamp', affiliate: 'https://udemy.com/course/the-complete-sql-bootcamp/?couponCode=AFFILIATE15' },
        { platform: 'udemy', title: 'Tableau for Business Analysis', affiliate: 'https://udemy.com/course/tableau-a-z/?couponCode=AFFILIATE15' }
      ]
    },
    4: { // Product Manager
      primary: ['linkedin', 'skillshare', 'masterclass', 'indeed'],
      courses: [
        { platform: 'masterclass', title: 'Product Management Fundamentals', affiliate: 'https://masterclass.com/r/business' },
        { platform: 'linkedin', title: 'LinkedIn Learning - Product Management', affiliate: 'https://www.linkedin.com/learning/me?u=YOUR_REF_ID' },
        { platform: 'skillshare', title: 'Product Strategy & Execution', affiliate: 'https://skillshare.com/r/business' }
      ]
    },
    5: { // Marketing Manager
      primary: ['coursera', 'skillshare', 'linkedin', 'indeed'],
      courses: [
        { platform: 'coursera', title: 'Digital Marketing & E-Commerce Specialization', affiliate: 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fspecializations%2Fdigital-marketing-ecommerce' },
        { platform: 'linkedin', title: 'Marketing Analytics & Strategy', affiliate: 'https://www.linkedin.com/learning/me?u=YOUR_REF_ID' }
      ]
    },
    6: { // Sales Executive
      primary: ['linkedin', 'masterclass', 'indeed', 'ziprecruiter'],
      courses: [
        { platform: 'linkedin', title: 'LinkedIn Learning - Sales Skills', affiliate: 'https://www.linkedin.com/learning/me?u=YOUR_REF_ID' },
        { platform: 'masterclass', title: 'Sales Mastery', affiliate: 'https://masterclass.com/r/business' }
      ]
    },
    7: { // DevOps Engineer
      primary: ['udemy', 'coursera', 'googleCareers', 'indeed'],
      courses: [
        { platform: 'udemy', title: 'Docker & Kubernetes Complete Guide', affiliate: 'https://udemy.com/course/docker-and-kubernetes-the-complete-guide/?couponCode=AFFILIATE15' },
        { platform: 'coursera', title: 'Google Cloud Fundamentals', affiliate: 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Flearn%2Fgcp-fundamentals-core-infrastructure' }
      ]
    },
    8: { // Nurse Practitioner
      primary: ['udemy', 'indeed', 'linkedin'],
      courses: [
        { platform: 'udemy', title: 'Advanced Pharmacology for NPs', affiliate: 'https://udemy.com/course/pharmacology-nursing/?couponCode=AFFILIATE15' },
        { platform: 'linkedin', title: 'Clinical Leadership for Nurses', affiliate: 'https://www.linkedin.com/learning/me?u=YOUR_REF_ID' }
      ]
    },
    9: { // Accountant
      primary: ['coursera', 'udemy', 'indeed', 'linkedin'],
      courses: [
        { platform: 'coursera', title: 'Accounting Fundamentals Specialization', affiliate: 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fspecializations%2Faccounting-fundamentals' },
        { platform: 'udemy', title: 'CPA Exam Preparation', affiliate: 'https://udemy.com/course/cpa-exam-preparation/?couponCode=AFFILIATE15' }
      ]
    },
    10: { // Graphic Designer
      primary: ['skillshare', 'udemy', 'linkedin', 'indeed'],
      courses: [
        { platform: 'skillshare', title: 'Adobe Illustrator & Photoshop Mastery', affiliate: 'https://skillshare.com/r/design' },
        { platform: 'udemy', title: 'Complete Web Designer & Developer Course', affiliate: 'https://udemy.com/course/the-complete-web-designer-ux-course/?couponCode=AFFILIATE15' }
      ]
    },
    11: { // HR Manager
      primary: ['linkedin', 'coursera', 'skillshare', 'indeed'],
      courses: [
        { platform: 'linkedin', title: 'HR Fundamentals & Talent Management', affiliate: 'https://www.linkedin.com/learning/me?u=YOUR_REF_ID' },
        { platform: 'coursera', title: 'Human Resource Management Specialization', affiliate: 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fspecializations%2Fhr-management' }
      ]
    },
    12: { // Data Scientist
      primary: ['coursera', 'udemy', 'googleCareers', 'indeed'],
      courses: [
        { platform: 'coursera', title: 'Machine Learning Specialization', affiliate: 'https://coursera.pxf.io/c/3477451/1164545/14726?u=https%3A%2F%2Fwww.coursera.org%2Fspecializations%2Fmachine-learning' },
        { platform: 'udemy', title: 'Complete Machine Learning & Data Science Bootcamp', affiliate: 'https://udemy.com/course/complete-machine-learning-and-data-science-zero-to-mastery/?couponCode=AFFILIATE15' },
        { platform: 'udemy', title: 'TensorFlow & Deep Learning', affiliate: 'https://udemy.com/course/tensorflow-developer-certificate-in-deep-learning/?couponCode=AFFILIATE15' }
      ]
    }
  },

  // COMMUNITY COLLEGE REFERRAL PROGRAM
  communityColleges: {
    description: 'Direct email outreach for student referrals',
    commission: 'Varies (typically $50-$200 per enrolled student)',
    emailTemplate: `
Subject: Career Wellness Finder - Student Referral Partnership

Dear [College Name] Career Services Team,

We're reaching out to partner with your institution. Career Wellness Finder helps students discover career paths and access affordable training resources.

For each student referral from your college, we offer:
- Lifetime premium access for referrer
- $100-$200 commission per enrolled student (varies)
- Co-branded materials
- Direct API integration for your career services portal

Would you be interested in discussing a partnership?

Best,
Career Wellness Finder Team
    `,
    targetColleges: [
      { name: 'Community College System', emails: ['careercenter@cc.edu', 'partnerships@cc.edu'] },
      { name: 'State University Career Services', emails: ['career.services@state.edu'] },
      { name: 'City College Career Center', emails: ['careerprograms@citycollege.edu'] }
    ]
  },

  // TRACKING & ANALYTICS
  tracking: {
    trackingPixels: {
      coursera: 'https://coursera.pxf.io/js/pxf/track.js',
      udemy: 'https://udemy.com/affiliate/tracking.js',
      indeed: 'https://indeed.com/c/affiliate-tracking.js',
      linkedin: 'https://linkedin.com/affiliate/tracking.js'
    },
    utmParameters: {
      source: 'careerWellnessFinder',
      medium: 'affiliate',
      campaign: 'career_match_{careerName}'
    }
  }
};

// HELPER FUNCTIONS
export const getAffiliateLink = (platform, careerName, courseType = null) => {
  const config = AFFILIATE_CONFIG.affiliates[platform];
  if (!config) return null;

  // Add UTM parameters
  const separator = config.categories?.[courseType] ? '?' : '&';
  const baseLink = config.categories?.[courseType] || config.baseUrl;
  const utm = `?utm_source=${AFFILIATE_CONFIG.tracking.utmParameters.source}&utm_medium=${AFFILIATE_CONFIG.tracking.utmParameters.medium}&utm_campaign=career_match_${careerName.replace(/\s/g, '_')}`;
  
  return `${baseLink}${baseLink.includes('?') ? '&' : '?'}${utm}`;
};

export const trackAffiliateClick = (platform, careerName, linkType) => {
  // Send to analytics/tracking service
  if (window.gtag) {
    window.gtag('event', 'affiliate_click', {
      'platform': platform,
      'career': careerName,
      'link_type': linkType,
      'timestamp': new Date().toISOString()
    });
  }
  
  // Log to backend for commission tracking
  fetch('/api/affiliate/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ platform, careerName, linkType })
  }).catch(e => console.error('Affiliate tracking error:', e));
};

export const getCareerRecommendedCourses = (careerId) => {
  return AFFILIATE_CONFIG.careerAffiliates[careerId]?.courses || [];
};

export const getPlatformCommission = (platform) => {
  return AFFILIATE_CONFIG.affiliates[platform]?.commission || 'Unknown';
};

// REACT COMPONENT FOR AFFILIATE LINKS
export function AffiliateLink({ platform, careerName, children, className = '' }) {
  const config = AFFILIATE_CONFIG.affiliates[platform];
  const link = getAffiliateLink(platform, careerName);

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer nofollow"
      onClick={() => trackAffiliateClick(platform, careerName, 'link')}
      className={className}
      title={`Affiliate link - ${config?.name || platform}`}
    >
      {children}
      <span className="text-xs text-gray-500 ml-1">(Commission: {config?.commission})</span>
    </a>
  );
}

export function AffiliateSection({ careerId, careerName }) {
  const courses = getCareerRecommendedCourses(careerId);
  
  return (
    <div className="bg-gradient-to-br from-amber-900/50 to-orange-900/50 rounded-xl p-6 border border-amber-500/50">
      <h4 className="font-bold mb-4 text-amber-400">💡 Recommended Learning Paths (With Affiliate Links)</h4>
      <div className="space-y-3">
        {courses.map((course, idx) => (
          <AffiliateLink
            key={idx}
            platform={course.platform}
            careerName={careerName}
            className="block p-3 bg-slate-900/50 rounded border border-slate-700 hover:border-amber-500 transition text-left"
          >
            <div className="font-semibold text-amber-400">{course.title}</div>
            <div className="text-xs text-gray-400 mt-1">
              {AFFILIATE_CONFIG.affiliates[course.platform]?.name} - Commission: {getPlatformCommission(course.platform)}
            </div>
          </AffiliateLink>
        ))}
      </div>
    </div>
  );
}
