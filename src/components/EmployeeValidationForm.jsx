import { useState } from 'react';

function EmployeeValidationForm() {
  // Here I am creating state to store all the input values of the form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    employeeId: '',
    joiningDate: '',
  });

  // This state will hold all the error messages for each input an i am initializing them with default messages so they show up even when fields are empty
  const [errors, setErrors] = useState({
    name: 'Name must be at least 4 characters long and only contain letters and spaces.',
    email: 'Email must be a valid email address.',
    employeeId: 'Employee ID must be exactly 6 digits.',
    joiningDate: 'Joining Date cannot be in the future.',
  });

  // These two states are for showing a loading spinner and a success toast
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  // This function runs whenever I type in any input
  // also i am updating the form data and validating his field at the same time
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  // Here I am checking each field one by one to see if it is valid or not
  const validateField = (field, value) => {
    let msg = '';

    if (field === 'name') {
      // If name is less than 4 chars or has non-letters, I set an error
      if (!/^[A-Za-z ]{4,}$/.test(value)) {
        msg =
          'Name must be at least 4 characters long and only contain letters and spaces.';
      }
    }

    if (field === 'email') {
      // I check if email looks like a real email
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        msg = 'Email must be a valid email address.';
      }
    }

    if (field === 'employeeId') {
      // Employee ID should be exactly 6 digits no letters
      if (!/^\d{6}$/.test(value)) {
        msg = 'Employee ID must be exactly 6 digits.';
      }
    }

    if (field === 'joiningDate') {
      // Joining date cannot be in the future
      if (new Date(value) > new Date()) {
        msg = 'Joining Date cannot be in the future.';
      }
    }

    // Here i am updating the errors state
    setErrors({ ...errors, [field]: msg });
  };

  // I want to enable submit only when all fields are valid and filled
  const isFormValid =
    Object.values(errors).every((err) => err === '') &&
    Object.values(formData).every((val) => val !== '');

  // This runs when user click Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return; // do not do anything if form is invalid, just return from function

    setLoading(true); // making loading state true for showing spinner

    // We can call API here and submit our form her but science its a test i am just using a setTimeout
    setTimeout(() => {
      setLoading(false); // making loading state false for hiding spinner
      setToast('Form submitted successfully! ✅'); // show success message

      // I clear the form now
      setFormData({
        name: '',
        email: '',
        employeeId: '',
        joiningDate: '',
      });

      // Resetting the error messages to initial state
      setErrors({
        name: 'Name must be at least 4 characters long and only contain letters and spaces.',
        email: 'Email must be a valid email address.',
        employeeId: 'Employee ID must be exactly 6 digits.',
        joiningDate: 'Joining Date cannot be in the future.',
      });

      // I want the toast to disappear after 3 seconds automatically
      setTimeout(() => setToast(''), 3000);
    }, 2000);
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-900 px-4 relative'>
      <form
        onSubmit={handleSubmit}
        className='max-w-lg w-full bg-white shadow-lg rounded-2xl p-8 space-y-6'
      >
        <h2 className='text-2xl font-bold text-center text-gray-800'>
          Employee Validation Form
        </h2>

        <div>
          {/* Here I’m rendering the Name input */}
          {/* We can use label here too */}
          <input
            type='text'
            name='name'
            placeholder='Name'
            value={formData.name}
            onChange={handleChange}
            className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
          {/* If there is an error for name, I show it below the input */}

          <p className='text-red-500 text-s mt-1 h-10'>
            {errors.name || '\u00A0'}
          </p>
        </div>

        <div>
          {/* Email input works the same way */}
          <input
            type='text'
            name='email'
            placeholder='Email'
            value={formData.email}
            onChange={handleChange}
            className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
          />

          <p className='text-red-500 text-s mt-1 h-8'>
            {errors.email || '\u00A0'}
          </p>
        </div>

        <div>
          {/* Employee ID input same ways */}
          <input
            type='text'
            name='employeeId'
            placeholder='Employee ID'
            value={formData.employeeId}
            onChange={handleChange}
            className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
          <p className='text-red-500 text-s mt-1 h-8'>
            {errors.employeeId || '\u00A0'}
          </p>
        </div>

        <div>
          {/* Joining Date input */}
          {/* I am using onClick to make the calendar show when input is clicked */}
          <input
            type='date'
            name='joiningDate'
            placeholder='Joining Date'
            value={formData.joiningDate}
            onChange={handleChange}
            onClick={(e) => e.target.showPicker && e.target.showPicker()}
            className='w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
          <p className='text-red-500 text-s mt-1 h-8'>
            {errors.joiningDate || '\u00A0'}
          </p>
        </div>

        {/* Submit button */}
        {/* Disabled until form is valid or loading */}
        <button
          type='submit'
          disabled={!isFormValid || loading}
          className={`w-full py-2 rounded-lg font-medium flex items-center justify-center ${
            isFormValid && !loading
              ? 'bg-blue-500 text-white hover:bg-blue-600 transition cursor-pointer'
              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
          }`}
        >
          {/* If loading show spinner, otherwise show "Submit" */}
          {/* I got this loader from google */}
          {loading ? (
            <span className='flex items-center'>
              <svg
                className='animate-spin h-5 w-5 mr-2 text-white'
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
              >
                <circle
                  className='opacity-25'
                  cx='12'
                  cy='12'
                  r='10'
                  stroke='currentColor'
                  strokeWidth='4'
                ></circle>
                <path
                  className='opacity-75'
                  fill='currentColor'
                  d='M4 12a8 8 0 018-8v8H4z'
                ></path>
              </svg>
              Submitting...
            </span>
          ) : (
            'Submit'
          )}
        </button>
      </form>

      {/* Toast message */}
      {/* Only shows when toast state has text */}
      {toast && (
        <div className='absolute bottom-5 right-5 bg-green-500 text-white px-4 py-2 rounded-lg shadow-md animate-fade-in'>
          {toast}
        </div>
      )}
    </div>
  );
}

export default EmployeeValidationForm;
