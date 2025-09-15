export interface DesignFormData {
  climateZone: string;
  latitude: string;
  minTemp: string;
  maxTemp: string;
  precipitation: string;
  humidity: string;
  buildingType: string;
  floorArea: string;
  stories: string;
  bedrooms: string;
  keyDesires: string;
  stylePreferences: string;
}

export interface ImagePrompts {
  front: string;
  side: string;
  top: string;
  living: string;
  kitchen: string;
  bedroom: string;
}

export interface DesignResult {
  description: string;
  imagePrompts: ImagePrompts;
  styleId: string;
}

export type ImageView = keyof ImagePrompts;

export type ImageEditView = 'customExterior' | 'customInterior';
