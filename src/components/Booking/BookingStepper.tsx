import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Upload, MapPin, Calendar, CreditCard } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';

interface BookingStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: BookingStep[] = [
  {
    id: 1,
    title: 'Select Service',
    description: 'Choose the service you need',
    icon: <Check size={20} />
  },
  {
    id: 2,
    title: 'Upload Details',
    description: 'Photos and measurements',
    icon: <Upload size={20} />
  },
  {
    id: 3,
    title: 'Choose Branch',
    description: 'Select location and date',
    icon: <MapPin size={20} />
  },
  {
    id: 4,
    title: 'Payment',
    description: 'Confirm and pay',
    icon: <CreditCard size={20} />
  }
];

const schema = yup.object({
  serviceKey: yup.string().required('Please select a service'),
  branchId: yup.string().required('Please select a branch'),
  scheduledAt: yup.string().required('Please select a date and time'),
  measurements: yup.object().required('Please provide measurements'),
  notes: yup.string().optional(),
});

const BookingStepper: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<any>({});

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm({
    resolver: yupResolver(schema)
  });

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data: any) => {
    toast.success('Booking submitted successfully!');
    console.log('Booking data:', data);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <ServiceSelection onNext={handleNext} setValue={setValue} />;
      case 2:
        return <UploadDetails onNext={handleNext} onPrevious={handlePrevious} setValue={setValue} />;
      case 3:
        return <BranchSelection onNext={handleNext} onPrevious={handlePrevious} setValue={setValue} />;
      case 4:
        return <PaymentConfirmation onPrevious={handlePrevious} onSubmit={handleSubmit(onSubmit)} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                currentStep > step.id 
                  ? 'bg-teal-600 border-teal-600 text-white'
                  : currentStep === step.id
                  ? 'border-teal-600 text-teal-600 bg-teal-50'
                  : 'border-gray-300 text-gray-400'
              }`}>
                {currentStep > step.id ? <Check size={20} /> : step.icon}
              </div>
              <div className="ml-3">
                <h3 className={`font-semibold ${currentStep >= step.id ? 'text-slate-800' : 'text-gray-400'}`}>
                  {step.title}
                </h3>
                <p className={`text-sm ${currentStep >= step.id ? 'text-slate-600' : 'text-gray-400'}`}>
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  currentStep > step.id ? 'bg-teal-600' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        {renderStepContent()}
      </div>
    </div>
  );
};

// Step Components
const ServiceSelection: React.FC<{ onNext: () => void; setValue: any }> = ({ onNext, setValue }) => {
  const [selectedService, setSelectedService] = useState('');

  const services = [
    { key: 'custom-tailoring', title: 'Custom Tailoring', price: 500, duration: '2-3 weeks' },
    { key: 'alterations', title: 'Clothing Alterations', price: 100, duration: '3-5 days' },
    { key: 'bridal', title: 'Bridal & Formalwear', price: 800, duration: '4-6 weeks' },
    { key: 'soft-furnishings', title: 'Soft Furnishings', price: 300, duration: '1-2 weeks' }
  ];

  const handleServiceSelect = (serviceKey: string) => {
    setSelectedService(serviceKey);
    setValue('serviceKey', serviceKey);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
        Select Your Service
      </h2>
      
      <div className="grid md:grid-cols-2 gap-4">
        {services.map((service) => (
          <div
            key={service.key}
            onClick={() => handleServiceSelect(service.key)}
            className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
              selectedService === service.key
                ? 'border-teal-600 bg-teal-50'
                : 'border-gray-200 hover:border-teal-300'
            }`}
          >
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-teal-600 font-medium">From AED {service.price}</p>
            <p className="text-gray-600 text-sm">{service.duration}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={onNext}
          disabled={!selectedService}
          className="bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
        >
          <span>Continue</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

const UploadDetails: React.FC<{ onNext: () => void; onPrevious: () => void; setValue: any }> = ({ onNext, onPrevious, setValue }) => {
  const [photos, setPhotos] = useState<File[]>([]);
  const [measurements, setMeasurements] = useState({
    chest: '',
    waist: '',
    hips: '',
    inseam: '',
    notes: ''
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setPhotos([...photos, ...Array.from(e.target.files)]);
    }
  };

  const handleMeasurementChange = (key: string, value: string) => {
    const newMeasurements = { ...measurements, [key]: value };
    setMeasurements(newMeasurements);
    setValue('measurements', newMeasurements);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
        Upload Photos & Measurements
      </h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Photo Upload */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Upload Photos</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center">
            <Upload size={48} className="text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">Drag and drop photos here, or click to browse</p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              id="photo-upload"
            />
            <label
              htmlFor="photo-upload"
              className="bg-teal-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-teal-700 transition-colors"
            >
              Choose Files
            </label>
          </div>
          
          {photos.length > 0 && (
            <div className="mt-4">
              <p className="font-medium mb-2">{photos.length} photo(s) uploaded</p>
              <div className="grid grid-cols-2 gap-2">
                {photos.slice(0, 4).map((photo, index) => (
                  <div key={index} className="text-sm text-gray-600 bg-gray-100 p-2 rounded">
                    {photo.name}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Measurements */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Measurements (cm)</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Chest</label>
              <input
                type="number"
                value={measurements.chest}
                onChange={(e) => handleMeasurementChange('chest', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter chest measurement"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Waist</label>
              <input
                type="number"
                value={measurements.waist}
                onChange={(e) => handleMeasurementChange('waist', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter waist measurement"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hips</label>
              <input
                type="number"
                value={measurements.hips}
                onChange={(e) => handleMeasurementChange('hips', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter hips measurement"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
              <textarea
                value={measurements.notes}
                onChange={(e) => handleMeasurementChange('notes', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
                rows={3}
                placeholder="Any special requirements or notes..."
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onPrevious}
          className="bg-gray-300 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-400 transition-colors flex items-center space-x-2"
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>
        <button
          onClick={onNext}
          className="bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700 transition-colors flex items-center space-x-2"
        >
          <span>Continue</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

const BranchSelection: React.FC<{ onNext: () => void; onPrevious: () => void; setValue: any }> = ({ onNext, onPrevious, setValue }) => {
  const [selectedBranch, setSelectedBranch] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const branches = [
    {
      id: '1',
      name: 'Dubai Mall Branch',
      address: 'Level 2, Dubai Mall, Downtown Dubai',
      phone: '+971 4 123 4567',
      hours: '10:00 AM - 10:00 PM'
    },
    {
      id: '2',
      name: 'Abu Dhabi Marina',
      address: 'Marina Mall, Abu Dhabi Marina',
      phone: '+971 2 987 6543',
      hours: '10:00 AM - 10:00 PM'
    }
  ];

  const handleBranchSelect = (branchId: string) => {
    setSelectedBranch(branchId);
    setValue('branchId', branchId);
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setValue('scheduledAt', date);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
        Choose Branch & Date
      </h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Branch Selection */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Select Branch</h3>
          <div className="space-y-4">
            {branches.map((branch) => (
              <div
                key={branch.id}
                onClick={() => handleBranchSelect(branch.id)}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedBranch === branch.id
                    ? 'border-teal-600 bg-teal-50'
                    : 'border-gray-200 hover:border-teal-300'
                }`}
              >
                <h4 className="font-semibold">{branch.name}</h4>
                <p className="text-gray-600 text-sm">{branch.address}</p>
                <p className="text-gray-600 text-sm">{branch.phone}</p>
                <p className="text-teal-600 text-sm font-medium">{branch.hours}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Date Selection */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Select Date & Time</h3>
          <div className="space-y-4">
            <input
              type="datetime-local"
              value={selectedDate}
              onChange={(e) => handleDateSelect(e.target.value)}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
            />
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Booking Information</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Consultations are typically 30-60 minutes</li>
                <li>• Please arrive 10 minutes early</li>
                <li>• Bring any inspiration photos</li>
                <li>• Free parking available</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onPrevious}
          className="bg-gray-300 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-400 transition-colors flex items-center space-x-2"
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>
        <button
          onClick={onNext}
          disabled={!selectedBranch || !selectedDate}
          className="bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
        >
          <span>Continue</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

const PaymentConfirmation: React.FC<{ onPrevious: () => void; onSubmit: () => void }> = ({ onPrevious, onSubmit }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
        Confirm & Pay
      </h2>
      
      <div className="bg-gray-50 rounded-xl p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Booking Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span>Service:</span>
            <span className="font-medium">Custom Tailoring</span>
          </div>
          <div className="flex justify-between">
            <span>Branch:</span>
            <span className="font-medium">Dubai Mall Branch</span>
          </div>
          <div className="flex justify-between">
            <span>Date & Time:</span>
            <span className="font-medium">Dec 25, 2024 at 2:00 PM</span>
          </div>
          <div className="flex justify-between border-t pt-3">
            <span className="font-semibold">Consultation Fee:</span>
            <span className="font-semibold">AED 50</span>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <p className="text-yellow-800 text-sm">
          <strong>Note:</strong> The consultation fee will be deducted from your final service cost if you proceed with the order.
        </p>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onPrevious}
          className="bg-gray-300 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-400 transition-colors flex items-center space-x-2"
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>
        <button
          onClick={onSubmit}
          className="bg-teal-600 text-white px-8 py-3 rounded-full hover:bg-teal-700 transition-colors flex items-center space-x-2"
        >
          <CreditCard size={20} />
          <span>Confirm Booking</span>
        </button>
      </div>
    </div>
  );
};

export default BookingStepper;