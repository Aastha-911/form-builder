export interface Field {
  _id?: string;
  label: string;
  type: string;
  name: string;
  required: boolean;
  order: number;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    regex?: string;
  };
}

export interface Form {
  _id?: string;
  title: string;
  description: string;
  fields: Field[];
}
