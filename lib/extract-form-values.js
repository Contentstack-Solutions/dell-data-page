/**
 * Maps FormData to a plain object using the content type schema (server-side).
 * @param {FormData} formData
 * @param {{ schema: Array<Record<string, unknown>> }} definition
 * @returns {Record<string, unknown>}
 */
export function extractSerializableValues(formData, definition) {
  const out = {};

  for (const field of definition.schema) {
    const uid = field.uid;

    switch (field.data_type) {
      case "reference": {
        const raw = formData.get(uid);
        const s = raw == null ? "" : String(raw).trim();
        if (!s) {
          out[uid] = null;
          break;
        }
        try {
          const parsed = JSON.parse(s);
          if (
            parsed &&
            typeof parsed === "object" &&
            typeof parsed.uid === "string" &&
            typeof parsed._content_type_uid === "string"
          ) {
            out[uid] = parsed;
          } else {
            out[uid] = s;
          }
        } catch {
          out[uid] = s;
        }
        break;
      }
      case "boolean": {
        out[uid] = formData.get(uid) === "true";
        break;
      }
      case "file": {
        const files = formData.getAll(uid).filter(
          (f) => f && typeof f.size === "number" && f.size > 0,
        );
        out[uid] = files.map((f) => ({
          name: f.name,
          size: f.size,
          type: f.type,
        }));
        break;
      }
      default: {
        const raw = formData.get(uid);
        out[uid] = raw == null ? "" : String(raw).trim();
      }
    }
  }

  return out;
}
