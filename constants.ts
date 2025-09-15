import { DesignFormData, ImageEditView } from './types';

export const CLIMATE_ZONES: string[] = [
  'Tropical', 'Dry', 'Temperate', 'Continental', 'Polar'
];

export const BUILDING_TYPES: string[] = [
  'Residential House', 'Apartment Building', 'Office Building', 'Commercial Space', 'Mixed-Use'
];

export const EXAMPLE_DESIGN: DesignFormData = {
  climateZone: 'Temperate',
  latitude: '40.7',
  minTemp: '5',
  maxTemp: '25',
  precipitation: '800',
  humidity: '65',
  buildingType: 'Residential House',
  floorArea: '150',
  stories: '2',
  bedrooms: '3',
  keyDesires: 'Abundant natural light, high energy efficiency, strong connection to the outdoors, and a rooftop garden.',
  stylePreferences: 'Modern Scandinavian minimalist, using sustainable materials like cross-laminated timber and recycled steel.',
};

export const IMAGE_EDITOR_PROMPTS: Record<ImageEditView, { title: string; basePrompt: string }> = {
    customExterior: {
        title: "Custom Exterior",
        basePrompt: "A photorealistic exterior view showing the building from a dynamic angle at golden hour."
    },
    customInterior: {
        title: "Custom Interior",
        basePrompt: "A photorealistic interior view of a beautifully lit room, focusing on material textures and the connection to the outside."
    }
};
