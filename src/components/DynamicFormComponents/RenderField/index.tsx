import type { SchemaField, FormValue } from "../types";
import styles from "./styles.module.scss";

interface RenderFieldProps {
  field: SchemaField;
  value: FormValue;
  onChange: (value: FormValue) => void;
}

export const RenderField = ({ field, value, onChange }: RenderFieldProps) => {
  // 1. STRING
  if (field.type === "string") {
    return (
      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          {field.label}
          {field.required && <span className={styles.required}>*</span>}
        </label>
        <input
          type="text"
          className={styles.input}
          value={(value as string) || ""}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
        />
      </div>
    );
  }

  // 2. ARRAY STRING
  if (field.type === "array_string") {
    const arr = (value as string[]) || [];

    return (
      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          {field.label}
          {field.required && <span className={styles.required}>*</span>}
        </label>

        <div className={styles.arrayContainer}>
          {arr.map((item, index) => (
            <div key={index} className={styles.arrayItem}>
              <input
                type="text"
                className={styles.arrayItemInput}
                value={item}
                onChange={(e) => {
                  const next = [...arr];
                  next[index] = e.target.value;
                  onChange(next);
                }}
              />
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => {
                  const next = arr.filter((_, i) => i !== index);
                  onChange(next);
                }}
              >
                ✕
              </button>
            </div>
          ))}

          <button
            type="button"
            className={styles.addButton}
            onClick={() => onChange([...arr, ""])}
          >
            + Añadir {field.label}
          </button>
        </div>
      </div>
    );
  }

  // 3. ARRAY OBJECT
  if (field.type === "array_object" && field.objectFields) {
    const arr = (value as Record<string, any>[]) || [];

    return (
      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          {field.label}
          {field.required && <span className={styles.required}>*</span>}
        </label>

        <div className={styles.arrayContainer}>
          {arr.map((obj, index) => (
            <div key={index} className={styles.objectContainer}>
              <div className={styles.objectFields}>
                {field.objectFields!.map((sub) => (
                  <RenderField
                    key={sub.name}
                    field={sub}
                    value={obj[sub.name]}
                    onChange={(subValue) => {
                      const next = [...arr];
                      next[index] = { ...obj, [sub.name]: subValue };
                      onChange(next);
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => {
                  const next = arr.filter((_, i) => i !== index);
                  onChange(next);
                }}
                style={{ marginTop: "var(--spacing-md)" }}
              >
                ✕ Eliminar
              </button>
            </div>
          ))}

          <button
            type="button"
            className={styles.addButton}
            onClick={() => onChange([...arr, {}])}
          >
            + Añadir {field.label}
          </button>
        </div>
      </div>
    );
  }

  return null;
};
