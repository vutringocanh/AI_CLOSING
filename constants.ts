
import type { StepDefinition } from './types';

export const STEPS_DATA: StepDefinition[] = [
  {
    step: "Product Normalization",
    input: "Upload clothing image",
    prompt: "Remove background. Place clothing on a neutral gray studio background with even soft lighting. Highlight fabric textures, stitching, and design details. Clean and minimal style for e-commerce catalog."
  },
  {
    step: "Model Normalization",
    input: "Upload model image",
    prompt: "Remove background. Place model on a neutral studio background with even lighting. Maintain accurate face and body details. Output should be square, clean, and catalog-ready."
  },
  {
    step: "Virtual Try-On",
    input: "Normalized product + model",
    prompt: "Dress the model with the clothing item. Ensure realistic proportions, natural fabric folds, and correct alignment. Preserve model’s face and body likeness. Keep background clean and studio-style for e-commerce catalog."
  }
];
