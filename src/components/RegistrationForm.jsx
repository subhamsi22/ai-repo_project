import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const initialForm = { name: '', email: '', phone: '' };

const validate = (fields) => {
  const errors = {};
  if (!fields.name.trim()) {
    errors.name = 'Name is required.';
  } else if (fields.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!fields.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!fields.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^[6-9]\d{9}$/.test(fields.phone.replace(/\s/g, ''))) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  return errors;
};

const InputField = ({ id, label, type = 'text', placeholder, value, onChange, error, icon }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-1.5">
      {label} <span className="text-rose-500">*</span>
    </label>
    <div className="relative">
      {icon && (
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
          {icon}
        </span>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full ${icon ? 'pl-11' : 'pl-4'} pr-4 py-3 rounded-xl border text-gray-800 placeholder-gray-400 text-sm transition-all duration-200 outline-none focus:ring-2 ${
          error
            ? 'border-rose-400 focus:ring-rose-200 bg-rose-50'
            : 'border-gray-200 focus:ring-purple-200 focus:border-brand-purple bg-white hover:border-purple-300'
        }`}
      />
    </div>
    {error && (
      <p className="mt-1.5 text-rose-500 text-xs flex items-center gap-1">
        <span>⚠️</span> {error}
      </p>
    )}
  </div>
);

const RegistrationForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [apiMessage, setApiMessage] = useState('');

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const newErrors = validate({ ...form, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validate(form);
    setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, phone: true };
    setTouched(allTouched);
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus('loading');
    try {
      const res = await fetch(`${API_URL}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setApiMessage(data.message || 'Enrollment submitted successfully!');
        setForm(initialForm);
        setTouched({});
        setErrors({});
      } else {
        setStatus('error');
        setApiMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setApiMessage('Unable to connect to the server. Please try again later.');
    }
  };

  if (status === 'success') {
    return (
      <section id="register" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-lg mx-auto text-center">
          <div className="bg-green-50 border border-green-200 rounded-3xl p-12">
            <div className="text-6xl mb-4 animate-float inline-block">🎉</div>
            <h3 className="font-display font-bold text-2xl text-green-700 mb-2">
              You're Enrolled!
            </h3>
            <p className="text-green-600 mb-6">{apiMessage}</p>
            <p className="text-gray-500 text-sm">
              Our team will reach out within 24 hours with workshop details and joining instructions.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-6 bg-brand-purple text-white font-semibold px-6 py-2.5 rounded-full hover:bg-violet-700 transition-colors"
            >
              Register Another →
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left info panel */}
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-full px-4 py-1.5 mb-5">
              <span className="text-brand-purple">📝</span>
              <span className="text-brand-purple text-sm font-semibold">Secure Your Spot</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark mb-4">
              Register for the{' '}
              <span className="text-gradient">Workshop</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Fill in the quick form and our team will get back to you with payment details and joining instructions within 24 hours.
            </p>

            {/* What happens next */}
            <div className="space-y-4">
              {[
                { step: '01', title: 'Submit this form', desc: 'Takes less than 1 minute.' },
                { step: '02', title: 'Receive confirmation call', desc: 'Our team will call within 24 hrs.' },
                { step: '03', title: 'Complete payment', desc: 'Multiple payment options available.' },
                { step: '04', title: 'Get workshop access', desc: 'Receive Zoom link & materials.' },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-light text-brand-purple font-display font-bold text-sm flex items-center justify-center flex-shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <div className="font-semibold text-brand-dark">{s.title}</div>
                    <div className="text-gray-500 text-sm">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Fee highlight */}
            <div className="mt-8 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-5 flex items-center gap-4">
              <span className="text-4xl">💳</span>
              <div>
                <div className="text-gray-500 text-sm">Workshop Fee</div>
                <div className="font-display font-extrabold text-3xl text-brand-dark">
                  ₹2,999{' '}
                  <span className="text-gray-400 line-through text-lg font-normal">₹5,999</span>
                </div>
                <div className="text-orange-600 text-xs font-semibold mt-0.5">50% Early Bird Discount Applied 🎁</div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-xl shadow-purple-100/50">
            <h3 className="font-display font-bold text-xl text-brand-dark mb-6">
              Your Information
            </h3>

            {status === 'error' && (
              <div className="mb-5 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 text-rose-600 text-sm flex items-center gap-2">
                <span>⚠️</span> {apiMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <InputField
                id="reg-name"
                label="Parent / Guardian Name"
                placeholder="e.g. Priya Sharma"
                value={form.name}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
                error={errors.name}
                icon="👤"
              />
              <InputField
                id="reg-email"
                label="Email Address"
                type="email"
                placeholder="e.g. priya@email.com"
                value={form.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                error={errors.email}
                icon="📧"
              />
              <InputField
                id="reg-phone"
                label="Phone Number"
                type="tel"
                placeholder="e.g. 9876543210"
                value={form.phone}
                onChange={handleChange('phone')}
                onBlur={handleBlur('phone')}
                error={errors.phone}
                icon="📱"
              />

              <button
                type="submit"
                id="submit-enquiry-btn"
                disabled={status === 'loading'}
                className="w-full bg-gradient-to-r from-brand-purple to-brand-indigo text-white font-bold text-lg py-4 rounded-xl transition-all duration-300 hover:opacity-90 hover:shadow-lg hover:shadow-purple-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 mt-2"
              >
                {status === 'loading' ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  '🚀 Submit Enrollment'
                )}
              </button>

              <p className="text-center text-gray-400 text-xs">
                🔒 Your information is 100% safe and will never be shared.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
