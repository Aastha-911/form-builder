// Option used inside select, radio, checkbox
export interface FieldOption {
  label: string;
  value: string;
  children?: FieldOption[]; // nested options
}

export interface FieldValidation {
  min?: number;
  max?: number;
  regex?: string;
}

export interface Field {
  _id?: string;
  label: string;
  type: string;
  name: string;
  required: boolean;
  order: number;

  // For select / radio / checkbox
  options?: FieldOption[];

  // Nested fields (conditional sections)
  nestedFields?: Field[];
  validation?: FieldValidation;
}

export interface Form {
  _id?: string;
  title: string;
  description: string;
  fields: Field[];
}
