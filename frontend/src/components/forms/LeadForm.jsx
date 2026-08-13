import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const LeadForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Service options
  const serviceOptions = [
    { value: 'Web Development', label: 'Web Development' },
    { value: 'Mobile App Development', label: 'Mobile App Development' },
    { value: 'AI Development', label: 'AI Development' },
    { value: 'UI/UX Design', label: 'UI/UX Design' },
    { value: 'Cloud Services', label: 'Cloud Services' },
    { value: 'Other', label: 'Other' }
  ];

  // Budget options
  const budgetOptions = [
    { value: '<$1,000', label: '<$1,000' },
    { value: '$1,000-$5,000', label: '$1,000-$5,000' },
    { value: '$5,000-$10,000', label: '$5,000-$10,000' },
    { value: '$10,000+', label: '$10,000+' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company is required';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }

    if (!formData.budget) {
      newErrors.budget = 'Please select a budget range';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Send data to n8n webhook
      console.log('Form data to submit:', formData);

      // For now, just show success and redirect
      alert('Thank you! Your inquiry has been received. Our team will contact you soon.');
      navigate('/');
    } catch (error) {
      console.error('Submission error:', error);
      alert('Something went wrong while submitting your inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Get in Touch</h2>
      <p className="form-description">Please fill out the form below and we'll get back to you as soon as possible.</p>

      <div className="form-grid">
        <div className="form-group-full">
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group-half">
          <Input
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="Enter your email"
            type="email"
          />
        </div>

        <div className="form-group-half">
          <Input
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
            placeholder="Enter your phone number"
          />
        </div>

        <div className="form-group-full">
          <Input
            label="Company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            error={errors.company}
            placeholder="Enter your company name"
          />
        </div>

        <div className="form-group-half">
          <Select
            label="Service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            error={errors.service}
            placeholder="Select a service"
            options={serviceOptions}
          />
        </div>

        <div className="form-group-half">
          <Select
            label="Budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            error={errors.budget}
            placeholder="Select budget range"
            options={budgetOptions}
          />
        </div>

        <div className="form-group-full">
          <Input
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            error={errors.message}
            placeholder="Tell us about your project"
            type="textarea"
          />
        </div>
      </div>

      <div className="form-actions">
        <Button
          variant="contained"
          color="primary"
          size="large"
          disabled={isSubmitting}
          onClick={handleSubmit}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
        </Button>
      </div>
    </form>
  );
};

export default LeadForm;