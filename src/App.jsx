import React, { useState } from 'react';
import {
  Send, Settings, CheckCircle2, AlertCircle, Loader2,
  ChevronRight, ChevronLeft, Target, Users,
  ShieldCheck, Globe, Info, Zap, MessageSquare,
  BarChart3, Eye
} from 'lucide-react';

/**
 * INITIAL DATA: 
 * Pre-filled with the Zinzino JSON schema provided by the user.
 */
const INITIAL_ZINZINO_DATA = {
  "brand_identity.business_name": "Zinzino",
  "brand_identity.industry": "Health technology / nutritional supplements",
  "brand_identity.category": "Test-based personalized nutrition",
  "brand_identity.business_model": "B2C e-commerce + partner/consultant distribution",
  "brand_identity.location": "Global (Headquartered in Scandinavia / Sweden-Norway region)",
  "brand_identity.years_in_business": "Founded 2005",
  "brand_identity.team_size": "Global organization with 40,000+ independent partners",
  "brand_identity.mission": "Bring the world back into balance through test-based personalized nutrition",
  "brand_identity.vision": "Create a new standard in preventive health where people measure, understand and optimize their nutrition",
  "brand_identity.values": "science-backed health, personal responsibility for wellness, transparency through testing, sustainability, long-term health improvement",
  "brand_identity.website_url": "https://www.zinzino.com",
  "brand_identity.primary_platforms": "Website, Social media, Independent wellness consultants, Email newsletters",

  "offer_system.core_offer_name": "Zinzino Balance Concept",
  "offer_system.core_offer_description": "A test-based nutrition system combining home health tests with personalized supplement routines designed to balance essential fatty acids.",
  "offer_system.secondary_offers": "Omega supplements (BalanceOil+, EssentOil+), Gut health supplements (ZinoBiotic+), Immune and wellness supplements, Skin nutrition and collagen products, Skincare kits",
  "offer_system.pricing_range": "Premium supplement pricing with subscription discounts",
  "offer_system.pricing_positioning": "Premium value backed by scientific testing",
  "offer_system.delivery_model": "Direct-to-consumer shipping and subscription refills",
  "offer_system.sales_model": "E-commerce + wellness consultant referral model",
  "offer_system.subscription_model": "Monthly refill subscription for supplements",
  "offer_system.average_customer_lifetime": "Long-term subscription wellness routine",
  "offer_system.customer_transformation": "Achieve balanced omega-6:3 levels and maintain long-term health optimization",
  "offer_system.refund_policy": "Refund if already balanced in certain test programs",
  "offer_system.trial_available": "Initial test-based entry point",

  "audience_intelligence.primary_audience": "Health-conscious adults interested in preventive wellness and measurable health improvements",
  "audience_intelligence.secondary_audience": "Professionals and families seeking structured supplement routines",
  "audience_intelligence.age_range": "30–65",
  "audience_intelligence.gender_skew": "Slight female skew but broad gender distribution",
  "audience_intelligence.income_level": "Middle to upper-middle income",
  "audience_intelligence.geography": "North America, Europe, global developed markets",
  "audience_intelligence.decision_maker": "Individual health-conscious consumers",
  "audience_intelligence.buyer_awareness_level": "Solution aware to product aware",
  "audience_intelligence.pain_points": "low energy, inflammation concerns, uncertainty about supplement effectiveness, poor dietary omega balance, confusion from too many supplement options",
  "audience_intelligence.desires": "measurable health improvements, better energy levels, improved long-term health, scientifically validated supplements, structured wellness routines",
  "audience_intelligence.objections": "supplements seem expensive, skepticism about supplement effectiveness, doubt about home health test accuracy, subscription commitment concerns",
  "audience_intelligence.fears": "long-term health decline, chronic inflammation, wasting money on ineffective supplements",
  "audience_intelligence.aspirations": "age healthier, optimize physical and mental performance, take control of personal health, follow science-backed wellness strategies",
  "audience_intelligence.behavior_patterns": "research before buying, reads health blogs, trusts expert advice and reviews, follows wellness influencers",

  "differentiation.unique_mechanism": "Test-based nutrition using dried blood spot testing to measure omega-6:3 balance",
  "differentiation.unique_advantage": "Before-and-after tests proving the effect of supplements",
  "differentiation.unique_process": "Test → personalized supplement routine → retest after 120 days",
  "differentiation.why_customers_choose_you": "Evidence-driven supplements supported by measurable results",
  "differentiation.biggest_industry_myth": "Taking generic supplements without testing provides optimal health benefits",
  "differentiation.competitors": "Nordic Naturals, Thorne, Ritual, Athletic Greens",
  "differentiation.category_positioning": "Next-generation personalized nutrition based on measurable data",

  "trust_signals.years_experience": "Since 2005",
  "trust_signals.customers_served": "Millions of supplement users worldwide",
  "trust_signals.testimonials_available": "Yes",
  "trust_signals.case_studies_available": "Customer test result improvements",
  "trust_signals.certifications": "GMP certified manufacturing, Friend of the Sea sustainable sourcing",
  "trust_signals.awards": "",
  "trust_signals.media_features": "",
  "trust_signals.partnerships": "BioActive Foods research collaboration",
  "trust_signals.data_proof": "1.6M+ BalanceTests performed globally",
  "trust_signals.social_proof_numbers": "Global community of customers and wellness consultants",

  "voice_controls.brand_personality": "scientific, optimistic, supportive, future-focused, health-conscious",
  "voice_controls.tone_style": "calm, science-backed, educational, encouraging",
  "voice_controls.authority_level": "4",
  "voice_controls.emotional_intensity": "3",
  "voice_controls.emoji_usage": "minimal",
  "voice_controls.formality_level": "professional but friendly",
  "voice_controls.sentence_style": "clear educational statements",
  "voice_controls.paragraph_style": "short informative paragraphs",

  "marketing_intent.primary_goal": "Product sales and subscription growth",
  "marketing_intent.secondary_goal": "Educate consumers about personalized nutrition",
  "marketing_intent.preferred_platforms": "Instagram, Facebook, YouTube, Blog content",
  "marketing_intent.content_frequency": "3–5 posts weekly",
  "marketing_intent.funnel_priority": "Education → testing → subscription routine",
  "marketing_intent.call_to_action_styles": "Take the test, Start your health protocol, Subscribe to a better life",
  "marketing_intent.lead_capture_method": "email newsletter and wellness consultant follow-up",
  "marketing_intent.sales_cycle_length": "Short to medium (education before purchase)",

  "compliance_rules.restricted_words": "cure, diagnose, treat disease, instant results, miracle supplement",
  "compliance_rules.prohibited_claims": "medical cures, guaranteed health transformation",
  "compliance_rules.legal_claim_limits": "Supplements support normal bodily functions but do not treat diseases",
  "compliance_rules.industry_regulations": "dietary supplement marketing regulations, FDA / EFSA health claim restrictions",
  "compliance_rules.sensitive_topics": "disease treatment claims, medical diagnosis claims",
  "compliance_rules.competitor_names": "Nordic Naturals, Thorne, Ritual",
  "compliance_rules.required_disclaimers": "Food supplements are not intended to diagnose, treat or cure disease",

  "visual_identity.brand_colors": "#E1001A, #FFFFFF, #000000",
  "visual_identity.brand_fonts": "modern sans-serif, clean corporate typography",
  "visual_identity.logo_url": "https://www.zinzino.com",
  "visual_identity.visual_style": "clean scientific lifestyle imagery",
  "visual_identity.image_style": "health-focused lifestyle visuals and product photography",
  "visual_identity.layout_preference": "minimalist with clear product emphasis",
  "visual_identity.design_constraints": "avoid clutter, maintain scientific credibility"
};

const FORM_SECTIONS = [
  { id: 'brand_identity', title: 'Identity', icon: Globe },
  { id: 'offer_system', title: 'Offers', icon: Target },
  { id: 'audience_intelligence', title: 'Audience', icon: Users },
  { id: 'differentiation', title: 'Edge', icon: Zap },
  { id: 'trust_signals', title: 'Trust', icon: ShieldCheck },
  { id: 'voice_controls', title: 'Voice', icon: MessageSquare },
  { id: 'marketing_intent', title: 'Marketing', icon: BarChart3 },
  { id: 'compliance_rules', title: 'Legal', icon: ShieldCheck },
  { id: 'visual_identity', title: 'Visuals', icon: Eye },
];

export default function App() {
  // Pre-filled with the n8n webhook URL
  const [webhookUrl, setWebhookUrl] = useState('https://n8n-production-134a.up.railway.app/webhook-test/brand-onboard');
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState(INITIAL_ZINZINO_DATA);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (fieldId, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  /**
   * n8n WEBHOOK SUBMISSION
   * Configured as per screenshot: 
   * - Method: POST
   * - Content-Type: application/json
   */
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    if (!webhookUrl) {
      setStatus('error');
      setErrorMessage('Please provide the n8n Webhook URL.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    // Transform flat state into nested structured payload with correct arrays/numbers
    const payload = {};
    const arrayFields = new Set([
      'values', 'primary_platforms', 'secondary_offers', 'pain_points', 'desires',
      'objections', 'fears', 'aspirations', 'behavior_patterns', 'competitors',
      'certifications', 'awards', 'media_features', 'partnerships',
      'brand_personality', 'tone_style', 'preferred_platforms', 'call_to_action_styles',
      'restricted_words', 'prohibited_claims', 'industry_regulations', 'sensitive_topics',
      'competitor_names', 'required_disclaimers', 'brand_colors', 'brand_fonts', 'design_constraints'
    ]);
    const numberFields = new Set(['authority_level', 'emotional_intensity']);

    for (const [flatKey, value] of Object.entries(formData)) {
      const parts = flatKey.split('.');
      if (parts.length === 2) {
        const [section, field] = parts;
        if (!payload[section]) payload[section] = {};

        if (arrayFields.has(field)) {
          payload[section][field] = typeof value === 'string' && value.trim() ? value.split(',').map(s => s.trim()).filter(Boolean) : [];
        } else if (numberFields.has(field)) {
          payload[section][field] = Number(value) || 0;
        } else {
          payload[section][field] = value;
        }
      }
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        throw new Error(`n8n responded with status ${response.status}`);
      }
    } catch (err) {
      console.error('Submission error:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Webhook transmission failed. Ensure n8n is active.');
    }
  };

  const nextStep = () => setActiveStep(prev => Math.min(prev + 1, FORM_SECTIONS.length - 1));
  const prevStep = () => setActiveStep(prev => Math.max(prev - 1, 0));

  const currentSection = FORM_SECTIONS[activeStep];
  const fields = Object.entries(formData).filter(([key]) => key.startsWith(`${currentSection.id}.`));

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 font-sans text-slate-900 selection:bg-red-100 selection:text-red-900">
      <div className="max-w-5xl mx-auto">

        {/* Header Section */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#E1001A] rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-xl shadow-red-200">
              Z
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900">Zinzino Intelligence</h1>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">Partner Onboarding Node</p>
            </div>
          </div>

          <div className="bg-white px-5 py-4 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-5 flex-grow max-w-xl transition-all focus-within:ring-2 focus-within:ring-red-100">
            <Target className="w-6 h-6 text-[#E1001A]" />
            <div className="flex-grow">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">n8n POST Path</label>
              <input
                type="url"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="w-full text-sm outline-none bg-transparent text-slate-700 font-mono tracking-tighter"
              />
            </div>
          </div>
        </header>

        {/* Multi-Step Navigation */}
        <div className="mb-10 overflow-x-auto no-scrollbar scroll-smooth">
          <div className="flex items-center gap-2 min-w-max px-2 py-2">
            {FORM_SECTIONS.map((section, idx) => {
              const Icon = section.icon;
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              return (
                <React.Fragment key={section.id}>
                  <button
                    onClick={() => setActiveStep(idx)}
                    className={`group flex flex-col items-center gap-3 px-5 py-3 rounded-2xl transition-all ${isActive ? 'bg-white shadow-lg ring-1 ring-slate-100 scale-105' : 'hover:bg-slate-200/50'
                      }`}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${isActive ? 'bg-[#E1001A] border-[#E1001A] text-white' :
                      isPast ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-200 text-slate-400'
                      }`}>
                      {isPast ? <CheckCircle2 size={20} /> : <Icon size={20} />}
                    </div>
                    <span className={`text-[11px] font-black uppercase tracking-widest transition-colors ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>
                      {section.title}
                    </span>
                  </button>
                  {idx < FORM_SECTIONS.length - 1 && <div className="w-6 h-0.5 bg-slate-200 shrink-0" />}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Form Body */}
        <main className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden flex flex-col min-h-[600px]">
          <div className="flex-grow p-8 md:p-14 lg:p-20">
            <div className="flex items-start gap-6 mb-12 pb-8 border-b border-slate-50">
              <div className="p-4 bg-red-50 rounded-3xl text-[#E1001A] shadow-inner shadow-red-100">
                <currentSection.icon size={40} strokeWidth={2.5} />
              </div>
              <div className="pt-1">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">{currentSection.title}</h2>
                <p className="text-slate-500 text-base font-medium">Verify and update the localized Zinzino parameters for this module.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {fields.map(([key, value]) => {
                const label = key.replace(`${currentSection.id}.`, '').replace(/_/g, ' ');
                const isLong = (typeof value === 'string' && value.length > 65) || key.includes('mission') || key.includes('vision') || key.includes('description') || key.includes('disclaimer');

                return (
                  <div key={key} className={isLong ? 'md:col-span-2 animate-in fade-in' : 'animate-in fade-in'}>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-3 ml-1">
                      {label}
                    </label>
                    {isLong ? (
                      <textarea
                        rows={4}
                        value={value}
                        onChange={(e) => handleInputChange(key, e.target.value)}
                        className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] focus:ring-4 focus:ring-red-50 focus:border-[#E1001A] focus:bg-white outline-none transition-all resize-none text-slate-700 leading-relaxed font-semibold text-sm"
                      />
                    ) : (
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => handleInputChange(key, e.target.value)}
                        className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:ring-4 focus:ring-red-50 focus:border-[#E1001A] focus:bg-white outline-none transition-all text-slate-700 font-semibold text-sm"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          <footer className="px-8 md:px-14 py-8 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between backdrop-blur-md">
            <button
              onClick={prevStep}
              disabled={activeStep === 0}
              className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all ${activeStep === 0 ? 'invisible' : ''}`}
            >
              <ChevronLeft size={20} strokeWidth={3} /> Previous
            </button>

            <div className="flex gap-5">
              {activeStep < FORM_SECTIONS.length - 1 ? (
                <button
                  onClick={nextStep}
                  className="bg-slate-900 text-white px-10 py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-black transition-all shadow-2xl shadow-slate-300 active:scale-95"
                >
                  Next Step <ChevronRight size={20} strokeWidth={3} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={status === 'loading'}
                  className={`px-14 py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest flex items-center gap-3 text-white transition-all transform active:scale-95 shadow-2xl ${status === 'loading' ? 'bg-slate-400 cursor-wait' : 'bg-[#E1001A] hover:bg-red-700 shadow-red-200'
                    }`}
                >
                  {status === 'loading' ? <Loader2 className="animate-spin w-5 h-5" /> : <Send size={20} strokeWidth={2.5} />}
                  {status === 'loading' ? 'Syncing...' : 'Sync with n8n'}
                </button>
              )}
            </div>
          </footer>
        </main>

        {/* Toast Notification */}
        {(status === 'success' || status === 'error') && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-10 fade-in duration-500">
            <div className={`px-10 py-5 rounded-[2rem] shadow-2xl flex items-center gap-5 text-white ${status === 'success' ? 'bg-emerald-600 shadow-emerald-200' : 'bg-rose-600 shadow-rose-200'
              }`}>
              <div className="bg-white/20 p-2 rounded-full">
                {status === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
              </div>
              <div className="pr-10 border-r border-white/20">
                <p className="font-black text-sm uppercase tracking-wider">{status === 'success' ? 'Sync Successful' : 'Sync Error'}</p>
                <p className="text-xs font-medium opacity-80">{status === 'success' ? 'Zinzino data pushed to Railway n8n.' : errorMessage}</p>
              </div>
              <button onClick={() => setStatus('idle')} className="text-white hover:scale-125 transition-transform font-black">✕</button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
