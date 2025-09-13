
export interface StepDefinition {
  step: string;
  input: string;
  prompt: string;
}

export type StepKey = 'product' | 'model' | 'tryOn';

export interface ImageState {
  file: File | null;
  preview: string | null;
  processed: string | null; // This will store the base64 data URL
}

export interface ImageInput {
  file?: File;
  base64?: string; // base64 data URL
  mimeType: string;
}
