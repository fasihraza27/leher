import React, { useState, useEffect } from 'react';

const ContactUsPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [isActive, setIsActive] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Sending...');
    setTimeout(() => {
      if (formData.name && formData.email && formData.subject && formData.message) {
        setStatus('Your message has been sent successfully!');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('Please fill out all required fields.');
      }
    }, 1500);
  };

  useEffect(() => {
    setTimeout(() => setIsActive(true), 200);
  }, []);

  const animationStyle = (li: number) => ({
    transform: isActive ? 'translateX(0%)' : 'translateX(120%)',
    opacity: isActive ? 1 : 0,
    filter: isActive ? 'blur(0)' : 'blur(10px)',
    transition: '0.7s ease',
    transitionDelay: isActive ? `${0.1 * li}s` : '0s',
  });

  return (
    <div className="bg-[#f5f5dc] min-h-screen">
      {/* Contact Section */}
      <section className="py-20 md:py-28" style={animationStyle(2)}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg" style={animationStyle(3)}>
              <h2 className="text-3xl font-bold text-leher-dark mb-8">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <InputField label="Full Name" name="name" type="text" value={formData.name} onChange={handleChange} required />
                  <InputField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required />
                </div>
                <InputField label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} />
                <InputField label="Subject" name="subject" type="text" value={formData.subject} onChange={handleChange} required />
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-leher-green focus:border-leher-green"
                  ></textarea>
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full flex justify-center py-4 px-4 border border-transparent rounded-full shadow-sm text-base font-bold text-white bg-leher-green hover:bg-leher-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-leher-green transition-colors duration-300"
                  >
                    Submit Message
                  </button>
                </div>
                {status && <p className="text-center text-leher-green font-semibold mt-4">{status}</p>}
              </form>
            </div>

            {/* Contact Info */}
            <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg space-y-12 mt-8 md:mt-0" style={animationStyle(4)}>
              <ContactInfoItem
                icon="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"
                title="Our Office"
                content="123 Agritech Avenue, Karachi, Pakistan 74000"
              />
              <ContactInfoItem
                icon="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                title="Phone Number"
                content="+92 300 1234567"
              />
              <ContactInfoItem
                icon="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2 2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                title="Email Address"
                content="contact@leheragritech.com"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Single Geo Location Section */}
      <section className=" px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="rounded-xl overflow-hidden shadow-lg">
      
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28557863.355661936!2d38.776607!3d29.10369429999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3913cb00092b1705%3A0x43136e18b3c9603f!2sLeher%20Drone%20Centre!5e0!3m2!1sen!2s!4v1759543585133!5m2!1sen!2s" width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen={true} loading="lazy" referrerpolicy="no-referrer-when-downgrade">
              </iframe>
          </div>
        </div>
      </section>

      {/* Gap before footer */}
      <div className="h-16"></div>
    </div>
  );
};

const InputField = ({
  label,
  name,
  type,
  value,
  onChange,
  required = false
}: {
  label: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: any) => void;
  required?: boolean;
}) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-slate-700">
      {label}
    </label>
    <input
      type={type}
      name={name}
      id={name}
      required={required}
      value={value}
      onChange={onChange}
      className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-leher-green focus:border-leher-green"
    />
  </div>
);

const ContactInfoItem: React.FC<{ icon: string; title: string; content: string }> = ({ icon, title, content }) => (
  <div className="flex items-start">
    <div className="flex-shrink-0">
      <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-leher-accent text-leher-green">
        <svg
          className="h-8 w-8"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
        </svg>
      </div>
    </div>
    <div className="ml-5">
      <h3 className="text-xl font-semibold text-leher-dark">{title}</h3>
      <p className="mt-1 text-slate-600 text-lg">{content}</p>
    </div>
  </div>
);

export default ContactUsPage;
