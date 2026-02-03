import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
  
    if (name === 'name') {
   
      if (/^[A-Za-z\s]*$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      }
    } else if (name === 'mobile') {
    
      if (/^\d*$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
  
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateMobile = (mobile) => {
    return /^[0-9]{10}$/.test(mobile);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    if (!validateEmail(formData.email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    if (!validateMobile(formData.mobile)) {
      toast.error('Please enter a valid 10-digit mobile number.');
      return;
    }

  
    toast.success('Message sent successfully!');
    

    setFormData({ name: '', email: '', mobile: '', message: '' });
  };

  return (
    <div className='h-full p-[30px] max-[800px]:p-5 flex flex-col justify-between'>
       <ToastContainer position="top-right" autoClose={3000} />
      <form onSubmit={handleSubmit} className='h-full flex flex-col justify-between gap-4'>
        <div className='flex flex-col gap-2'>
          <label 
            className='text-start font-["Inter"] text-base font-semibold leading-6 text-[#100A5C] max-[800px]:text-xs max-[800px]:font-normal max-[800px]:leading-4' 
            htmlFor="name"
          >
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            className='p-2 rounded-lg bg-white font-["Inter"] text-base font-normal leading-[27px] text-left h-14 max-[800px]:text-[10px] max-[800px]:leading-[13.5px] max-[800px]:h-10'
            style={{ fontSize: '16px' }}
            required
          />
        </div>

        <div className='flex flex-col gap-2'>
          <label 
            className='text-start font-["Inter"] text-base font-semibold leading-6 text-[#100A5C] max-[800px]:text-xs max-[800px]:font-normal max-[800px]:leading-4' 
            htmlFor="mobile"
          >
            Mobile Number
          </label>
          <input
            type="text"
            id="mobile"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Enter your Mobile Number"
            className='p-2 rounded-lg bg-white font-["Inter"] text-base font-normal leading-[27px] text-left h-14 max-[800px]:text-[10px] max-[800px]:leading-[13.5px] max-[800px]:h-10'
            style={{ fontSize: '16px' }}
            required
          />
        </div>

        <div className='flex flex-col gap-2'>
          <label 
            className='text-start font-["Inter"] text-base font-semibold leading-6 text-[#100A5C] max-[800px]:text-xs max-[800px]:font-normal max-[800px]:leading-4' 
            htmlFor="email"
          >
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className='p-2 rounded-lg bg-white font-["Inter"] text-base font-normal leading-[27px] text-left h-14 max-[800px]:text-[10px] max-[800px]:leading-[13.5px] max-[800px]:h-10'
            style={{ fontSize: '16px' }}
            required
          />
        </div>

        <div className='flex flex-col gap-2'>
          <label 
            className='text-start font-["Inter"] text-base font-semibold leading-6 text-[#100A5C] max-[800px]:text-xs max-[800px]:font-normal max-[800px]:leading-4' 
            htmlFor="message"
          >
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter your message"
            className='p-2 rounded-lg bg-white font-["Inter"] text-base font-normal leading-[27px] text-left h-[120px] max-[800px]:text-[10px] max-[800px]:leading-[13.5px]'
            style={{ fontSize: '16px' }}
            rows="4"
            required
          />
        </div>

        <div className='flex flex-row justify-center'>
          <button
            type="submit"
            className='bg-[#020064] text-white p-2 flex flex-row justify-center rounded hover:bg-blue-600 font-["Inter"] text-base font-semibold leading-6 text-left w-full max-[800px]:w-[60%] max-[800px]:text-xs'
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;