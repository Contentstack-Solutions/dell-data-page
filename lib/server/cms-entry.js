import "server-only";

/**
 * Builds a Contentstack entry body from form-json schema + extracted FormData values.
 * @param {{ schema: Array<Record<string, unknown>> }} definition
 * @param {Record<string, unknown>} fieldValues from extractSerializableValues
 * @returns {Record<string, unknown>}
 */
export function buildCmsEntryFromSchema(definition, fieldValues) {
  const entry = {};

  for (const field of definition.schema) {
    const uid = field.uid;
    if (!Object.prototype.hasOwnProperty.call(fieldValues, uid)) continue;

    const raw = fieldValues[uid];

    if (field.data_type === "boolean") {
      entry[uid] = Boolean(raw);
      continue;
    }

    if (field.data_type === "file") {
      entry[uid] = raw;
      continue;
    }

    if (field.data_type === "reference") {
      const refTo = field.reference_to;
      const types = Array.isArray(refTo)
        ? refTo
        : refTo
          ? [refTo]
          : [];

      /** When true, Contentstack expects `{ uid, _content_type_uid }`, not a bare UID. */
      const multiTypeCapable =
        field.field_metadata?.ref_multiple_content_types === true;

      let refUid = null;
      let contentTypeUid = null;
      if (raw && typeof raw === "object" && typeof raw.uid === "string") {
        refUid = raw.uid;
        contentTypeUid =
          typeof raw._content_type_uid === "string"
            ? raw._content_type_uid
            : null;
      } else if (typeof raw === "string" && raw.trim() !== "") {
        refUid = raw.trim();
      }

      if (!refUid) {
        continue;
      }

      const resolvedContentTypeUid =
        contentTypeUid ||
        (types.length === 1 ? String(types[0]) : null);

      // CMA docs: reference fields use an array of { uid, _content_type_uid }, not a lone object.
      // https://www.contentstack.com/docs/developers/apis/content-management-api (Create an Entry)
      if (multiTypeCapable || types.length > 1) {
        if (!resolvedContentTypeUid) {
          continue;
        }
        entry[uid] = [
          {
            uid: refUid,
            _content_type_uid: resolvedContentTypeUid,
          },
        ];
      } else {
        entry[uid] = refUid;
      }
      continue;
    }

    if (field.data_type === "isodate") {
      const s = raw == null ? "" : String(raw).trim();
      if (!s) continue;
      entry[uid] = s;
      continue;
    }

    entry[uid] = raw == null ? "" : String(raw);
  }

  return entry;
}
