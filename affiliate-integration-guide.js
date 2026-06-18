// AFFILIATE INTEGRATION GUIDE
// ===========================

/*
HOW TO INTEGRATE AFFILIATE SYSTEM INTO CAREER WELLNESS FINDER

1. IMPORT IN YOUR MAIN APP FILE:
   import { 
     AffiliateLink, 
     AffiliateSection, 
     getAffiliateLink,
     trackAffiliateClick,
     AFFILIATE_CONFIG 
   } from './affiliate-system.js';

2. UPDATE YOUR COMPONENTS:

=== EXAMPLE 1: Skills Gap Analysis Section ===
Replace this:
<p className="text-sm text-gray-300">
  <strong>Coursera:</strong> Search for "{skill} courses" on coursera.org
</p>

With this:
<AffiliateLink
  platform="coursera"
  careerName={career.name}
  className="text-sm text-blue-400 hover:underline"
>
  Learn {skill} on Coursera (15-45% commission)
</AffiliateLink>

=== EXAMPLE 2: Career Roadmap Resources ===
<div className="grid md:grid-cols-2 gap-6">
  <AffiliateLink
    platform="coursera"
    careerName={career.name}
    className="p-4 bg-slate-900/50 rounded-lg border border-slate-700 hover:border-indigo-500 transition block"
  >
    <div className="font-semibold">Coursera Professional Certificates</div>
    <div className="text-sm text-gray-400 mt-1">15-45% commission per enrollment</div>
  </AffiliateLink>
  
  <AffiliateLink
    platform="udemy"
    careerName={career.name}
    className="p-4 bg-slate-900/50 rounded-lg border border-slate-700 hover:border-indigo-500 transition block"
  >
    <div className="font-semibold">Udemy Courses</div>
    <div className="text-sm text-gray-400 mt-1">15% commission per course sale</div>
  </AffiliateLink>
</div>

=== EXAMPLE 3: Recommended Courses Component ===
In renderSkillsGap() function:

{Object.entries(career.missingSkills).map(([skill, level], i) => (
  <div key={i} className="p-4 bg-orange-900/30 border border-orange-500/50 rounded-lg">
    <div className="font-semibold text-orange-400">{skill}</div>
    <AffiliateLink
      platform="udemy"
      careerName={career.name}
      className="text-sm text-blue-400 hover:underline mt-2 block"
    >
      Learn {skill} on Udemy →
    </AffiliateLink>
    <AffiliateLink
      platform="coursera"
      careerName={career.name}
      className="text-sm text-blue-400 hover:underline mt-1 block"
    >
      Or find it on Coursera →
    </AffiliateLink>
  </div>
))}

=== EXAMPLE 4: Use AffiliateSection Component ===
In renderDetails() after career info:

<AffiliateSection 
  careerId={selectedCareerForResume.id} 
  careerName={selectedCareerForResume.name}
/>

=== EXAMPLE 5: Job Links from Indeed ===
In renderDetails() job opportunities section:

{career.jobs.map((job, i) => {
  const indeedLink = `${AFFILIATE_CONFIG.affiliates.indeed.jobCategories[career.name] || 'https://indeed.com'}&utm_source=careerWellnessFinder&utm_campaign=${career.name.replaceAll(' ', '_')}`;
  
  return (
    <a key={i} 
      href={indeedLink} 
      target="_blank" 
      rel="noopener noreferrer"
      onClick={() => trackAffiliateClick('indeed', career.name, 'job_listing')}
      className="block p-4 bg-slate-900/50 rounded border border-slate-600 hover:border-blue-500 transition">
      <div className="flex justify-between items-start">
        <div>
          <div className="font-semibold">{job.title}</div>
          <div className="text-sm text-gray-400">{job.company}</div>
        </div>
        <ArrowRight className="w-5 h-5 text-blue-400" />
      </div>
    </a>
  );
})}

=== EXAMPLE 6: Community College Referral Popup ===
Add this section to paywall or free tier:

function CommunityCollegePartnership() {
  return (
    <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 rounded-xl p-6 border border-green-500/50 mt-8">
      <h4 className="font-bold mb-3 text-green-400">🎓 Community College Program</h4>
      <p className="text-sm text-gray-300 mb-4">
        Are you with a community college? We'll send enrolled students to your career services portal. 
        Get $50-200 per referral.
      </p>
      <button 
        onClick={() => {
          const email = 'partnerships@careerwell.app';
          window.location.href = `mailto:${email}?subject=Community College Partnership`;
        }}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-sm font-semibold transition">
        Become a Partner
      </button>
    </div>
  );
}

=== EXAMPLE 7: Analytics & Tracking ===

In your app initialization:
window.gtag('config', 'GA_MEASUREMENT_ID', {
  'custom_map': {
    'dimension1': 'affiliate_platform',
    'dimension2': 'career_name',
    'metric1': 'affiliate_clicks'
  }
});

Or in React hook:
useEffect(() => {
  const trackClick = (platform, careerName) => {
    trackAffiliateClick(platform, careerName, 'skill_recommendation');
  };
  
  // Attach to affiliate links
}, []);

=== EXAMPLE 8: Email Outreach for Community Colleges ===

Create backend endpoint POST /api/partnerships/colleges
that sends emails to community colleges:

const colleges = AFFILIATE_CONFIG.communityColleges.targetColleges;
colleges.forEach(college => {
  // Send templated email from AFFILIATE_CONFIG.communityColleges.emailTemplate
});

---

3. SETUP INSTRUCTIONS (Before Going Live):

A) COURSERA AFFILIATE PROGRAM
   1. Go to: https://coursera.org/affiliates
   2. Sign up for affiliate program
   3. Generate your affiliate ID
   4. Replace 'YOUR_COURSERA_AFFILIATE_ID' throughout affiliate-system.js
   5. Update URLs with your tracking parameter
   Expected Revenue: 15-45% of course price (avg $40-49 per enrollment)

B) UDEMY AFFILIATE PROGRAM
   1. Go to: https://www.udemy.com/affiliate/
   2. Sign up and get your affiliate token
   3. Generate affiliate links for each course
   4. Replace 'YOUR_UDEMY_AFFILIATE_ID' in affiliate-system.js
   5. Use provided coupon codes
   Expected Revenue: 15% of course price (avg $10-15 per sale)

C) INDEED PUBLISHER PROGRAM (Job Board Clicks)
   1. Go to: https://publisher.indeed.com/jobfeed
   2. Set up as publisher
   3. Get your campaign tracking ID
   4. Create custom landing page for job searches
   5. Replace 'YOUR_INDEED_PUBLISHER_ID' in affiliate-system.js
   Expected Revenue: $0.25-$1.50 per click

D) LINKEDIN AFFILIATE (Through Impact.com)
   1. Go to: https://impact.com/partners/linkedin/
   2. Apply for LinkedIn affiliate partnership
   3. Get your unique referral URL
   4. Add to affiliate-system.js LinkedIn section
   Expected Revenue: Variable, typically 10-25%

E) ZIPRECRUITER EMPLOYER AFFILIATE
   1. Go to: https://www.ziprecruiter.com/Affiliate
   2. Apply for employer affiliate program
   3. Get your unique referral code
   4. Link to their employer signup page
   Expected Revenue: $100 per employer signup

F) GOOGLE CAREER CERTIFICATES
   - These funnel through Coursera affiliate program
   - Same 15-45% commission as Coursera
   - Already included in Coursera setup

G) SKILLSHARE AFFILIATE
   1. Go to: https://www.skillshare.com/ref/creator
   2. Create affiliate account
   3. Get your referral link
   4. Expected Revenue: 25-30% commission

H) MASTERCLASS AFFILIATE
   1. Go to: https://www.masterclass.com/affiliate
   2. Apply for partnership
   3. Get your affiliate code
   4. Expected Revenue: 20% commission per new member

I) COMMUNITY COLLEGE PARTNERSHIPS
   1. Create template email from AFFILIATE_CONFIG.communityColleges.emailTemplate
   2. Manually outreach to local/state community colleges
   3. Propose referral split (suggest $50-200 per enrolled student)
   4. Once partner, add to your dashboard to track referrals
   5. Set up automatic commission payments

---

4. REVENUE PROJECTIONS:

Assuming 10,000 monthly active users (premium):

COURSERA: 
- 2% take a course through your link = 200 conversions
- Avg commission: 30% × $49 = $14.70 per enrollment
- Monthly: $2,940

UDEMY:
- 3% take a course through your link = 300 conversions
- Avg commission: 15% × $12 = $1.80 per sale
- Monthly: $540

INDEED:
- 15% click job listings = 1,500 clicks
- Avg commission: $0.75 per click
- Monthly: $1,125

LINKEDIN:
- 1% upgrade to Premium = 100 conversions
- Avg commission: 15% × $240/year = $36
- Monthly: $300 (or $4,320 annually)

ZIPRECRUITER:
- 10 employer sign-ups per month
- Commission: $100 per signup
- Monthly: $1,000

GOOGLE CAREERS:
- Same as Coursera, included above

SKILLSHARE:
- 1% take design course = 100 conversions
- Avg commission: 27.5% × $32 = $8.80
- Monthly: $880

COMMUNITY COLLEGES:
- 5 referrals per month
- Avg commission: $150 per student
- Monthly: $750

TOTAL MONTHLY AFFILIATE REVENUE: ~$8,000-10,000
ANNUAL: ~$96,000-120,000 (plus subscription revenue of ~$25,000-50,000/month)

---

5. IMPORTANT NOTES:

✅ DISCLOSURES:
   - Add #ad or "affiliate link" disclosure on all affiliate links
   - Include in Terms of Service that affiliate links are monetized
   - Be transparent about commissions in tooltips/hovers

✅ COMPLIANCE:
   - FTC requires clear affiliate disclosures
   - Don't hide affiliate nature with cloaked links
   - Include in privacy policy

✅ TRACKING:
   - Use UTM parameters for tracking
   - Implement Google Analytics for conversion tracking
   - Set up affiliate dashboard to monitor commissions

✅ USER EXPERIENCE:
   - Make affiliate links feel natural, not spammy
   - Only show them when relevant to career path
   - Don't force clicks—they should be helpful recommendations

✅ OPTIMIZE:
   - A/B test different CTA text
   - Track which platforms convert best
   - Prioritize high-commission, high-conversion platforms

---

6. ADDITIONAL REVENUE OPPORTUNITIES:

   - Sponsored job listings from Indeed/ZipRecruiter: +$500-2,000/month
   - Sponsored courses featured in roadmap: +$1,000-5,000/month
   - Premium training partnerships: +$2,000-10,000/month
   - Employer branding packages: +$5,000+/month

This could easily 2-3x your affiliate revenue with partner deals.
*/

export const INTEGRATION_CHECKLIST = [
  { task: 'Set up Coursera affiliate account', status: false, revenue: '$2,940/mo' },
  { task: 'Set up Udemy affiliate account', status: false, revenue: '$540/mo' },
  { task: 'Set up Indeed publisher account', status: false, revenue: '$1,125/mo' },
  { task: 'Set up LinkedIn Impact.com affiliate', status: false, revenue: '$300/mo' },
  { task: 'Set up ZipRecruiter employer affiliate', status: false, revenue: '$1,000/mo' },
  { task: 'Set up Skillshare affiliate', status: false, revenue: '$880/mo' },
  { task: 'Set up MasterClass affiliate', status: false, revenue: '$200/mo' },
  { task: 'Create community college partnership program', status: false, revenue: '$750/mo' },
  { task: 'Add FTC affiliate disclosures throughout app', status: false, revenue: '-' },
  { task: 'Implement Google Analytics event tracking', status: false, revenue: '-' },
  { task: 'Add affiliate links to Skills Gap section', status: false, revenue: '-' },
  { task: 'Add affiliate links to Career Roadmap', status: false, revenue: '-' },
  { task: 'Add affiliate links to Job listings (Indeed)', status: false, revenue: '-' },
  { task: 'Set up affiliate dashboard to monitor earnings', status: false, revenue: '-' },
  { task: 'Create backend endpoint for commission tracking', status: false, revenue: '-' },
  { task: 'Launch and test affiliate tracking', status: false, revenue: '-' }
];
