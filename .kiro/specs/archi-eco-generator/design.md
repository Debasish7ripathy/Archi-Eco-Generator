# Design Document

## Overview

The Archi-Eco Sustainable Design Generator is a two-phase AI-powered architectural design system that combines environmental analysis with generative AI image capabilities. The system leverages advanced image generation models (like Gemini 2.5 Flash Image) to create sustainable building designs that are both environmentally optimized and aesthetically pleasing.

The architecture follows a pipeline approach where environmental data flows through analysis modules to inform prompt generation, which then drives AI image generation. User feedback and refinement requests create an iterative loop that progressively improves the design while maintaining sustainable principles.

## Architecture

### High-Level System Architecture

```mermaid
graph TB
    A[User Input] --> B[Environmental Analyzer]
    A --> C[Requirements Parser]
    B --> D[Sustainability Engine]
    C --> D
    D --> E[Prompt Generator]
    E --> F[AI Image Generator]
    F --> G[Image Post-Processor]
    G --> H[Design Validator]
    H --> I[Output Manager]
    I --> J[User Interface]
    J --> K[Refinement Controller]
    K --> L[Aesthetic Merger]
    L --> E
    I --> M[Design Storage]
```

### Core Components

1. **Environmental Analyzer**: Processes location context (climate, topography, sun path, winds, materials, vegetation) to determine optimal building strategies
2. **Sustainability Engine**: Applies sustainable design principles based on environmental analysis
3. **Prompt Generator**: Creates detailed, context-aware prompts for AI image generation
4. **AI Image Generator**: Interfaces with image generation models to create architectural renderings
5. **Aesthetic Merger**: Handles user-provided aesthetic inputs (text descriptions or reference images)
6. **Design Validator**: Ensures generated designs maintain sustainable principles during refinement
7. **Design Storage**: Manages design iterations and version history

## Components and Interfaces

### Environmental Analyzer

**Purpose**: Analyzes location-specific environmental data to inform sustainable design decisions.

**Inputs**:
- Climate data (temperature ranges, precipitation, humidity)
- Topography information (slope, orientation, elevation)
- Solar path data (seasonal sun angles, daylight hours)
- Wind patterns (prevailing directions, seasonal variations)
- Available materials (local stone, wood, earth materials)
- Vegetation data (native plants, drought resistance, shading potential)

**Outputs**:
- Optimal building orientation recommendations
- Passive solar design parameters
- Natural ventilation strategies
- Material sustainability scores
- Landscape integration guidelines

**Interface**:
```typescript
interface EnvironmentalAnalyzer {
  analyzeLocation(locationData: LocationContext): EnvironmentalAnalysis;
  calculateSolarOptimization(sunPath: SolarData, topography: TopographyData): SolarStrategy;
  assessWindPatterns(windData: WindData): VentilationStrategy;
  evaluateLocalMaterials(materials: MaterialData[]): MaterialRecommendations;
}
```

### Sustainability Engine

**Purpose**: Applies sustainable design principles and validates design decisions against environmental performance criteria.

**Inputs**:
- Environmental analysis results
- Building requirements (size, type, usage patterns)
- User preferences and constraints

**Outputs**:
- Sustainable design framework
- Performance optimization parameters
- Constraint validation results

**Interface**:
```typescript
interface SustainabilityEngine {
  generateDesignFramework(analysis: EnvironmentalAnalysis, requirements: BuildingRequirements): SustainableFramework;
  validateDesignDecision(decision: DesignDecision, framework: SustainableFramework): ValidationResult;
  optimizeEnergyPerformance(design: DesignParameters): EnergyOptimization;
}
```

### Prompt Generator

**Purpose**: Creates detailed, contextually appropriate prompts for AI image generation based on sustainable design principles and user requirements.

**Inputs**:
- Sustainable design framework
- Image type specification (exterior, interior, detail, blueprint)
- Aesthetic preferences or reference images
- Technical requirements and constraints

**Outputs**:
- Structured prompts for AI image generation
- Style and composition guidelines
- Technical specification parameters

**Interface**:
```typescript
interface PromptGenerator {
  generateImagePrompt(framework: SustainableFramework, imageType: ImageType, aesthetics?: AestheticPreferences): ImagePrompt;
  mergeAestheticReferences(basePrompt: ImagePrompt, references: ReferenceImage[]): ImagePrompt;
  validatePromptConsistency(prompts: ImagePrompt[]): ConsistencyReport;
}
```

### AI Image Generator

**Purpose**: Interfaces with AI image generation services to create architectural renderings based on generated prompts.

**Inputs**:
- Structured image prompts
- Reference images (for aesthetic merging)
- Generation parameters (resolution, style, quality)

**Outputs**:
- Generated architectural images
- Generation metadata and parameters
- Quality assessment metrics

**Interface**:
```typescript
interface AIImageGenerator {
  generateImage(prompt: ImagePrompt, parameters: GenerationParameters): Promise<GeneratedImage>;
  editImage(baseImage: Image, editPrompt: ImagePrompt, maskRegion?: Region): Promise<GeneratedImage>;
  mergeImageStyles(contentImage: Image, styleReference: Image, prompt: ImagePrompt): Promise<GeneratedImage>;
}
```

## Data Models

### Core Data Structures

```typescript
interface LocationContext {
  climate: ClimateData;
  topography: TopographyData;
  sunPath: SolarData;
  windPatterns: WindData;
  localMaterials: MaterialData[];
  vegetation: VegetationData;
}

interface BuildingRequirements {
  type: BuildingType;
  size: DimensionData;
  bedrooms?: number;
  keyDesires: string[];
  aestheticPreferences: AestheticPreferences;
  budget?: BudgetConstraints;
}

interface SustainableFramework {
  orientation: OrientationStrategy;
  passiveSolar: SolarStrategy;
  ventilation: VentilationStrategy;
  materials: MaterialStrategy;
  landscaping: LandscapeStrategy;
  energyEfficiency: EfficiencyMetrics;
}

interface DesignIteration {
  id: string;
  timestamp: Date;
  images: GeneratedImage[];
  framework: SustainableFramework;
  userFeedback?: UserFeedback;
  changes: DesignChange[];
  sustainabilityScore: number;
}

interface GeneratedImage {
  id: string;
  type: ImageType; // 'exterior' | 'interior' | 'detail' | 'blueprint'
  imageData: Buffer;
  prompt: ImagePrompt;
  sustainabilityExplanation: string;
  generationMetadata: GenerationMetadata;
}
```

### Validation Models

```typescript
interface ValidationResult {
  isValid: boolean;
  sustainabilityScore: number;
  warnings: ValidationWarning[];
  suggestions: ImprovementSuggestion[];
}

interface DesignChange {
  type: ChangeType;
  description: string;
  impactOnSustainability: SustainabilityImpact;
  aestheticBenefit: number;
  implementationComplexity: number;
}
```

## Error Handling

### Error Categories and Strategies

1. **Environmental Data Errors**
   - Missing or incomplete location data
   - Invalid climate parameters
   - Conflicting environmental constraints
   - **Strategy**: Provide default values based on similar climates, prompt user for critical missing data

2. **AI Generation Errors**
   - Image generation service failures
   - Prompt processing errors
   - Quality validation failures
   - **Strategy**: Retry with simplified prompts, fallback to alternative generation approaches, cache successful generations

3. **Aesthetic Merging Conflicts**
   - Incompatible aesthetic preferences with sustainability requirements
   - Reference image processing failures
   - Style transfer inconsistencies
   - **Strategy**: Suggest alternative aesthetic approaches, provide sustainability impact explanations, offer compromise solutions

4. **Design Validation Errors**
   - Sustainability principle violations
   - Structural feasibility issues
   - Code compliance problems
   - **Strategy**: Automatic correction suggestions, user education about sustainability impacts, alternative design paths

### Error Recovery Mechanisms

```typescript
interface ErrorHandler {
  handleEnvironmentalDataError(error: EnvironmentalError): RecoveryStrategy;
  handleGenerationError(error: GenerationError): RetryStrategy;
  handleValidationError(error: ValidationError): CorrectionStrategy;
  logErrorForImprovement(error: SystemError): void;
}
```

## Testing Strategy

### Unit Testing

1. **Environmental Analyzer Tests**
   - Climate data processing accuracy
   - Solar calculation validation
   - Wind pattern analysis correctness
   - Material assessment logic

2. **Sustainability Engine Tests**
   - Design framework generation
   - Performance optimization algorithms
   - Constraint validation logic
   - Energy efficiency calculations

3. **Prompt Generator Tests**
   - Prompt structure validation
   - Aesthetic integration accuracy
   - Technical specification inclusion
   - Consistency across image types

### Integration Testing

1. **End-to-End Design Generation**
   - Complete workflow from location input to final images
   - Aesthetic refinement cycles
   - Design iteration management
   - Performance under various input scenarios

2. **AI Service Integration**
   - Image generation service reliability
   - Error handling and recovery
   - Quality validation processes
   - Performance optimization

### User Acceptance Testing

1. **Design Quality Assessment**
   - Sustainability principle adherence
   - Aesthetic appeal and coherence
   - Technical feasibility validation
   - User satisfaction metrics

2. **Workflow Usability**
   - Input process efficiency
   - Refinement interaction quality
   - Design comparison capabilities
   - Learning curve assessment

### Performance Testing

1. **Generation Speed**
   - Image generation latency
   - Prompt processing time
   - Design validation speed
   - Storage and retrieval performance

2. **Scalability**
   - Concurrent user handling
   - Large design iteration management
   - Resource utilization optimization
   - Service degradation gracefully

### Sustainability Validation Testing

1. **Environmental Accuracy**
   - Climate analysis correctness
   - Solar optimization validation
   - Material sustainability scoring
   - Energy efficiency predictions

2. **Design Principle Adherence**
   - Passive design strategy implementation
   - Local material usage optimization
   - Site integration effectiveness
   - Long-term sustainability impact