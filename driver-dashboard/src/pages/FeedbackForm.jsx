import { useState, useMemo } from 'react';
import { featureFlags, feedbackEntities, drivers } from '../data/mockData';
import StarRating from '../components/StarRating';

export default function FeedbackForm() {
  const [config, setConfig] = useState(featureFlags);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const enabledEntities = useMemo(
    () => Object.entries(feedbackEntities).filter(([key]) => config[key]),
    [config]
  );

  const totalSteps = enabledEntities.length;
  const currentEntity = enabledEntities[currentStep];

  const handleRate = (entityKey, rating) => {
    setFormData((prev) => ({ ...prev, [entityKey]: { ...prev[entityKey], rating } }));
    setErrors((prev) => ({ ...prev, [`${entityKey}_rating`]: undefined }));
  };

  const handleTagToggle = (entityKey, tag) => {
    setFormData((prev) => {
      const existing = prev[entityKey]?.tags || [];
      const updated = existing.includes(tag) ? existing.filter((t) => t !== tag) : [...existing, tag];
      return { ...prev, [entityKey]: { ...prev[entityKey], tags: updated } };
    });
  };

  const handleTextChange = (entityKey, text) => {
    if (text.length <= 500) {
      setFormData((prev) => ({ ...prev, [entityKey]: { ...prev[entityKey], text } }));
    }
  };

  const validateStep = () => {
    const [key] = currentEntity;
    const entity = feedbackEntities[key];
    const data = formData[entity.key];
    const newErrors = {};

    if (!data?.rating || data.rating === 0) {
      newErrors[`${entity.key}_rating`] = 'Please provide a rating';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep < totalSteps - 1) setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-40 px-4 flex items-center justify-center bg-[#f4f7f9]">
        <div className="bg-white p-12 rounded-3xl border border-slate-200 shadow-xl text-center max-w-md w-full animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center text-4xl mx-auto mb-6 text-emerald-500">
            ✓
          </div>
          <h2 className="text-2xl font-black text-[#002d5b] uppercase tracking-tight mb-3">Transmission Complete</h2>
          <p className="text-slate-500 mb-8 font-medium">Your compliance data has been securely logged in our audit trail.</p>
          <button
            onClick={() => setSubmitted(false)}
            className="w-full bg-[#ff4c00] text-white py-4 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#ff4c00]/20 hover:bg-[#002d5b] transition-all"
          >
            NEW SUBMISSION
          </button>
        </div>
      </div>
    );
  }

  const [entityKey] = currentEntity;
  const entity = feedbackEntities[entityKey];
  const entityData = formData[entity.key] || {};

  return (
    <div className="min-h-screen pt-32 sm:pt-40 pb-16 px-4 max-w-2xl mx-auto bg-[#f4f7f9]">
      {/* Header */}
      <div className="text-center space-y-4 animate-fade-in mb-12">
        <h2 className="text-xs font-black tracking-[0.5em] text-[#ff4c00] uppercase">Compliance Portal</h2>
        <h1 className="text-4xl font-black text-[#002d5b] tracking-tighter uppercase">
          PROCESS <span className="text-[#ff4c00]">LOG</span>
        </h1>
        <div className="w-20 h-1.5 bg-[#ff4c00] mx-auto rounded-full"></div>
      </div>

      {/* Corporate Stepper */}
      <div className="mb-8 flex items-center justify-center gap-4">
        {enabledEntities.map((_, i) => (
          <div 
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === currentStep ? 'w-12 bg-[#ff4c00]' : i < currentStep ? 'w-6 bg-[#002d5b]' : 'w-6 bg-slate-200'
            }`}
          />
        ))}
      </div>

      {/* Form Content Card */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl animate-fade-in relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-16 -mt-16 z-0"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 rounded-2xl bg-[#002d5b] text-white flex items-center justify-center text-3xl shadow-xl shadow-navy/10">
              {entity.icon}
            </div>
            <div>
              <h3 className="text-xl font-black text-[#002d5b] uppercase tracking-tight">{entity.title}</h3>
              <p className="text-[10px] font-black text-[#ff4c00] uppercase tracking-widest">Step {currentStep + 1} of {totalSteps}</p>
            </div>
          </div>

          <div className="space-y-10">
             {/* Stars Section */}
             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Audit Rating</label>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex justify-center">
                    <StarRating
                        rating={entityData.rating || 0}
                        onRate={(r) => handleRate(entity.key, r)}
                    />
                </div>
                {errors[`${entity.key}_rating`] && (
                    <p className="text-red-500 text-[10px] font-black uppercase tracking-tighter text-center">{errors[`${entity.key}_rating`]}</p>
                )}
             </div>

             {/* Tags Section */}
             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Categorical Analysis</label>
                <div className="flex flex-wrap gap-2">
                    {entity.tags.map(tag => (
                        <button
                            key={tag}
                            type="button"
                            onClick={() => handleTagToggle(entity.key, tag)}
                            className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-2 transition-all ${
                                (entityData.tags || []).includes(tag)
                                    ? 'bg-[#002d5b] text-white border-[#002d5b]'
                                    : 'bg-white text-slate-400 border-slate-100 hover:border-[#ff4c00] hover:text-[#ff4c00]'
                            }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
             </div>

             {/* Commentary Section */}
             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Internal Commentary</label>
                <textarea
                    value={entityData.text || ''}
                    onChange={(e) => handleTextChange(entity.key, e.target.value)}
                    placeholder="Provide specific details for audit..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-medium text-[#002d5b] focus:border-[#ff4c00] focus:bg-white outline-none transition-all h-32 resize-none"
                />
             </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-12 flex gap-4">
            {currentStep > 0 && (
                <button
                    onClick={handlePrev}
                    className="flex-1 bg-white text-[#002d5b] border-2 border-slate-200 py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:border-[#002d5b] transition-all"
                >
                    BACK
                </button>
            )}
            {currentStep < totalSteps - 1 ? (
                <button
                    onClick={handleNext}
                    className="flex-[2] bg-[#002d5b] text-white py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#ff4c00] shadow-xl shadow-navy/10 transition-all"
                >
                    NEXT STAGE
                </button>
            ) : (
                <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="flex-[2] bg-[#ff4c00] text-white py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#002d5b] shadow-xl shadow-orange/20 transition-all flex items-center justify-center gap-3"
                >
                    {submitting ? 'PROCESSING...' : 'COMPLETE AUDIT ✓'}
                </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
