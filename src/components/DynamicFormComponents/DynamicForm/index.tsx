import { useState, useEffect } from "react";
import type { TemplateSchema, FormValue } from "../types";
import { RenderField } from "../RenderField";
import styles from "./styles.module.scss";

interface DynamicFormProps {
  schema: TemplateSchema;
  initialValues?: Record<string, FormValue>;
  onSubmit: (data: Record<string, FormValue>) => void;
  hideSubmitButton?: boolean;
}

export const DynamicForm = ({
  schema,
  initialValues,
  onSubmit,
  hideSubmitButton = false
}: DynamicFormProps) => {
  const [formData, setFormData] = useState<Record<string, FormValue>>(initialValues || {});

  // Actualizar formData cuando cambien los initialValues
  useEffect(() => {
    if (initialValues) {
      setFormData(initialValues);
    }
  }, [initialValues]);

  const updateValue = (name: string, value: FormValue) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form
      id="dynamic-form"
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
    >
      {schema.fields.map((field) => (
        <RenderField
          key={field.name}
          field={field}
          value={formData[field.name]}
          onChange={(value) => updateValue(field.name, value)}
        />
      ))}

      {!hideSubmitButton && (
        <button type="submit" className={styles.submitButton}>
          Guardar
        </button>
      )}
    </form>
  );
};
