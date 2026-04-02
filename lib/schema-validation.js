/**
 * Validates FormData against a Contentstack-like content type definition.
 * @param {FormData} formData
 * @param {{ schema: Array<Record<string, unknown>> }} definition
 * @returns {boolean}
 */
export function validateSchemaSubmission(formData, definition) {
  for (const field of definition.schema) {
    if (!field.mandatory) continue;

    if (field.data_type === "file") {
      const files = formData.getAll(field.uid);
      const hasFile = files.some(
        (f) => f && typeof f.size === "number" && f.size > 0,
      );
      if (!hasFile) return false;
      continue;
    }

    if (field.data_type === "boolean") {
      const v = formData.get(field.uid);
      if (v !== "true") return false;
      continue;
    }

    if (field.data_type === "reference") {
      const v = formData.get(field.uid);
      if (v == null || String(v).trim() === "") return false;
      try {
        const o = JSON.parse(String(v));
        if (
          !o ||
          typeof o.uid !== "string" ||
          typeof o._content_type_uid !== "string"
        ) {
          return false;
        }
      } catch {
        return false;
      }
      continue;
    }

    const v = formData.get(field.uid);
    if (v == null || String(v).trim() === "") return false;
  }

  for (const field of definition.schema) {
    if (field.mandatory) continue;
    if (field.data_type !== "reference") continue;
    const v = formData.get(field.uid);
    if (v == null || String(v).trim() === "") continue;
    try {
      const o = JSON.parse(String(v));
      if (
        !o ||
        typeof o.uid !== "string" ||
        typeof o._content_type_uid !== "string"
      ) {
        return false;
      }
    } catch {
      return false;
    }
  }

  return true;
}
