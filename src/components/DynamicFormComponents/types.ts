export type FieldType = "string" | "array_string" | "array_object";

export interface SchemaField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  objectFields?: SchemaField[]; // solo para array_object
}

export interface TemplateSchema {
  fields: SchemaField[];
}
export type FormValue =
  | string
  | string[]
  | Record<string, any>
  | Record<string, any>[]
  | undefined;
