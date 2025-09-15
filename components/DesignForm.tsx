
import React from 'react';
import { DesignFormData } from '../types';
import { CLIMATE_ZONES, BUILDING_TYPES } from '../constants';

interface DesignFormProps {
  formData: DesignFormData;
  setFormData: React.Dispatch<React.SetStateAction<DesignFormData>>;
  onSubmit: (e: React.FormEvent) => void;
  onExample: () => void;
  isLoading: boolean;
}

// Define helper components inside the file but outside the main component
// to prevent re-creation on every render.
const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200 border-b-2 border-primary pb-2">{title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {children}
        </div>
    </div>
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}
const InputField: React.FC<InputProps> = ({ label, id, ...props }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
        <input id={id} {...props} className="block w-full text-sm rounded-md shadow-sm bg-white dark:bg-dark-card border-gray-300 dark:border-dark-border focus:border-primary focus:ring-primary" />
    </div>
);

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    children: React.ReactNode;
}
const SelectField: React.FC<SelectProps> = ({ label, id, children, ...props }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
        <select id={id} {...props} className="block w-full text-sm rounded-md shadow-sm bg-white dark:bg-dark-card border-gray-300 dark:border-dark-border focus:border-primary focus:ring-primary">
            {children}
        </select>
    </div>
);


const DesignForm: React.FC<DesignFormProps> = ({ formData, setFormData, onSubmit, onExample, isLoading }) => {
  const handleChange = <T extends HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,>(
    e: React.ChangeEvent<T>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white dark:bg-dark-card shadow-xl rounded-2xl p-6 md:p-10">
      <div className="mb-8 p-4 bg-secondary dark:bg-gray-800 rounded-lg">
        <h2 className="text-2xl font-bold text-primary dark:text-teal-400">🌍 Quick Start</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Generate a sustainable architecture design using AI. You can either fill out the detailed form below or try our example design first.</p>
        <button
            type="button"
            onClick={onExample}
            disabled={isLoading}
            className="mt-4 inline-flex items-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Generate Example Design
        </button>
      </div>
      
      <form onSubmit={onSubmit}>
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Custom Design</h2>
        <FormSection title="Location Context">
          <SelectField label="Climate Zone" name="climateZone" value={formData.climateZone} onChange={handleChange}>
            {CLIMATE_ZONES.map(zone => <option key={zone} value={zone}>{zone}</option>)}
          </SelectField>
          <InputField label="Latitude" name="latitude" type="number" placeholder="e.g., 40.7" value={formData.latitude} onChange={handleChange} />
          <InputField label="Min Temperature (°C)" name="minTemp" type="number" placeholder="e.g., 5" value={formData.minTemp} onChange={handleChange} />
          <InputField label="Max Temperature (°C)" name="maxTemp" type="number" placeholder="e.g., 25" value={formData.maxTemp} onChange={handleChange} />
          <InputField label="Annual Precipitation (mm)" name="precipitation" type="number" placeholder="e.g., 800" value={formData.precipitation} onChange={handleChange} />
          <InputField label="Average Humidity (%)" name="humidity" type="number" placeholder="e.g., 65" value={formData.humidity} onChange={handleChange} />
        </FormSection>

        <FormSection title="Building Requirements">
          <SelectField label="Building Type" name="buildingType" value={formData.buildingType} onChange={handleChange}>
            {BUILDING_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
          </SelectField>
          <InputField label="Floor Area (m²)" name="floorArea" type="number" placeholder="e.g., 150" value={formData.floorArea} onChange={handleChange} />
          <InputField label="Number of Stories" name="stories" type="number" placeholder="e.g., 2" value={formData.stories} onChange={handleChange} />
          <InputField label="Bedrooms (if residential)" name="bedrooms" type="number" placeholder="e.g., 3" value={formData.bedrooms} onChange={handleChange} />
          <div className="md:col-span-2">
            <label htmlFor="keyDesires" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Key Desires</label>
            <textarea id="keyDesires" name="keyDesires" rows={3} placeholder="e.g., natural light, energy efficiency, outdoor connection" value={formData.keyDesires} onChange={handleChange} className="block w-full text-sm rounded-md shadow-sm bg-white dark:bg-dark-card border-gray-300 dark:border-dark-border focus:border-primary focus:ring-primary"></textarea>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="stylePreferences" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Style Preferences</label>
            <textarea id="stylePreferences" name="stylePreferences" rows={2} placeholder="e.g., modern, sustainable, minimalist" value={formData.stylePreferences} onChange={handleChange} className="block w-full text-sm rounded-md shadow-sm bg-white dark:bg-dark-card border-gray-300 dark:border-dark-border focus:border-primary focus:ring-primary"></textarea>
          </div>
        </FormSection>

        <div className="mt-8 text-right">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex justify-center items-center py-3 px-8 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Generating...' : 'Generate Sustainable Design'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DesignForm;
