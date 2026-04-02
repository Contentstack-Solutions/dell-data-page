"use client";

import { schemaFormCopy as t } from "@/lib/localeTexts";
import ReferenceEntryPicker from "@/components/schema-form/ReferenceEntryPicker";

const labelClass =
  "block text-sm font-medium text-zinc-800 mb-1.5";
const inputClass =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20";
const sectionClass =
  "rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 shadow-sm";

function defaultReferenceOptions(field) {
  const ref = field.reference_to;
  const key = Array.isArray(ref) ? ref[0] : ref;
  const placeholders = t.referencePlaceholders;
  if (key && placeholders[key]) {
    return placeholders[key];
  }
  return [
    { value: "", label: t.referenceDefaultEmpty },
    { value: "ref-1", label: t.referenceDefaultOpt1 },
    { value: "ref-2", label: t.referenceDefaultOpt2 },
  ];
}

function enumChoiceKey(c, i) {
  if (typeof c === "string") return c;
  return String(c?.value ?? i);
}

function enumChoiceValue(c) {
  if (typeof c === "string") return c;
  return String(c?.value ?? "");
}

function enumChoiceLabel(c) {
  if (typeof c === "string") return c;
  if (c?.key != null && c.key !== "") return String(c.key);
  return String(c?.value ?? "");
}

function SchemaField({ field, formId, formDefinitionUid }) {
  const id = `${formId}-${field.uid}`;
  const label = field.display_name;
  const required = Boolean(field.mandatory);

  switch (field.data_type) {
    case "text": {
      const meta = field.field_metadata ?? {};
      const choices = field.enum?.choices;

      if (field.display_type === "dropdown" && Array.isArray(choices) && choices.length > 0) {
        const defaultVal =
          meta.default_value != null && meta.default_value !== ""
            ? String(meta.default_value)
            : "";
        return (
          <div>
            <label htmlFor={id} className={labelClass}>
              {label}
              {required && (
                <span className="text-red-600" aria-hidden>
                  {" "}
                  *
                </span>
              )}
            </label>
            <select
              id={id}
              name={field.uid}
              required={required}
              className={inputClass}
              defaultValue={defaultVal}
            >
              {!required && (
                <option value="">{t.enumSelectPlaceholder}</option>
              )}
              {choices.map((c, i) => {
                const val = enumChoiceValue(c);
                const lab = enumChoiceLabel(c);
                return (
                  <option key={enumChoiceKey(c, i)} value={val}>
                    {lab}
                  </option>
                );
              })}
            </select>
          </div>
        );
      }

      const useTextarea =
        meta.allow_rich_text === true || meta.multiline === true;
      const inputType =
        field.uid === "url" || field.format === "url" ? "url" : "text";

      if (useTextarea) {
        return (
          <div>
            <label htmlFor={id} className={labelClass}>
              {label}
              {required && (
                <span className="text-red-600" aria-hidden>
                  {" "}
                  *
                </span>
              )}
            </label>
            <textarea
              id={id}
              name={field.uid}
              rows={meta.allow_rich_text ? 8 : 4}
              required={required}
              className={`${inputClass} resize-y min-h-[120px] font-sans`}
              placeholder={
                meta.description || t.placeholderEnter(label)
              }
            />
            {meta.allow_rich_text ? (
              <p className="mt-1 text-xs text-zinc-500">{t.richTextHint}</p>
            ) : null}
          </div>
        );
      }

      return (
        <div>
          <label htmlFor={id} className={labelClass}>
            {label}
            {required && (
              <span className="text-red-600" aria-hidden>
                {" "}
                *
              </span>
            )}
          </label>
          <input
            id={id}
            name={field.uid}
            type={inputType}
            required={required}
            className={inputClass}
            placeholder={
              field.field_metadata?.default_value ||
              t.placeholderEnter(label)
            }
          />
        </div>
      );
    }

    case "isodate": {
      return (
        <div>
          <label htmlFor={id} className={labelClass}>
            {label}
            {required && (
              <span className="text-red-600" aria-hidden>
                {" "}
                *
              </span>
            )}
          </label>
          <input
            id={id}
            name={field.uid}
            type="date"
            required={required}
            className={inputClass}
            suppressHydrationWarning
          />
        </div>
      );
    }

    case "boolean": {
      const defaultOn = field.field_metadata?.default_value === true;
      return (
        <div className="flex items-center justify-between gap-4 rounded-lg border border-zinc-200 bg-white px-4 py-3">
          <span className="text-sm font-medium text-zinc-800" id={`${id}-label`}>
            {label}
            {required && (
              <span className="text-red-600" aria-hidden>
                {" "}
                *
              </span>
            )}
          </span>
          <label
            htmlFor={id}
            className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center"
          >
            <input
              id={id}
              name={field.uid}
              type="checkbox"
              value="true"
              role="switch"
              aria-labelledby={`${id}-label`}
              defaultChecked={defaultOn}
              required={required}
              className="peer sr-only"
              suppressHydrationWarning
            />
            <span
              aria-hidden
              className="block h-7 w-12 rounded-full bg-zinc-300 transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-500 peer-checked:bg-teal-600"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow ring-1 ring-zinc-900/10 transition-transform peer-checked:translate-x-5"
            />
          </label>
        </div>
      );
    }

    case "reference": {
      const refTo = field.reference_to;
      const contentTypeUid = Array.isArray(refTo) ? refTo[0] : refTo;

      if (formDefinitionUid === "offer" && contentTypeUid) {
        return (
          <ReferenceEntryPicker
            fieldUid={field.uid}
            contentTypeUid={String(contentTypeUid)}
            label={label}
            required={required}
            formId={formId}
          />
        );
      }

      const options = defaultReferenceOptions(field);
      return (
        <div>
          <label htmlFor={id} className={labelClass}>
            {label}
            {required && (
              <span className="text-red-600" aria-hidden>
                {" "}
                *
              </span>
            )}
          </label>
          <select
            id={id}
            name={field.uid}
            required={required}
            className={inputClass}
            defaultValue=""
          >
            {options.map((opt) => (
              <option
                key={`${field.uid}-${opt.value || "placeholder"}`}
                value={opt.value}
                disabled={required && opt.value === ""}
              >
                {opt.label}
              </option>
            ))}
          </select>
          {field.reference_to ? (
            <p className="mt-1 text-xs text-zinc-500">
              {t.referenceTypePrefix}{" "}
              {Array.isArray(field.reference_to)
                ? field.reference_to.join(", ")
                : field.reference_to}
            </p>
          ) : null}
        </div>
      );
    }

    case "file": {
      const multiple = Boolean(field.multiple);
      return (
        <div>
          <label htmlFor={id} className={labelClass}>
            {label}
            {multiple ? (
              <span className="font-normal text-zinc-500">
                {" "}
                {t.fileMultipleSuffix}
              </span>
            ) : null}
            {required && (
              <span className="text-red-600" aria-hidden>
                {" "}
                *
              </span>
            )}
          </label>
          <input
            id={id}
            name={field.uid}
            type="file"
            multiple={multiple}
            required={required}
            className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-teal-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-teal-800 hover:file:bg-teal-100`}
            suppressHydrationWarning
          />
          {field.extensions?.length ? (
            <p className="mt-1 text-xs text-zinc-500">
              {t.fileAllowedPrefix} {field.extensions.join(", ")}
            </p>
          ) : null}
        </div>
      );
    }

    case "global_field": {
      const isTab = field.field_metadata?.isTab === true;
      const refTo = field.reference_to;
      return (
        <fieldset
          className={`${sectionClass} space-y-3`}
          aria-labelledby={`${id}-legend`}
        >
          <legend
            id={`${id}-legend`}
            className={`${labelClass} mb-0 text-base font-semibold text-zinc-900`}
          >
            {label}
            {isTab ? (
              <span className="ml-2 rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800">
                {t.globalFieldTabBadge}
              </span>
            ) : null}
          </legend>
          <p className="text-xs text-zinc-600">
            {t.globalFieldIntro}
            {refTo ? (
              <>
                {" "}
                → <code className="rounded bg-white px-1">{refTo}</code>
              </>
            ) : null}
            {field.multiple ? t.globalFieldMultipleNote : ""}
          </p>
          <div>
            <label htmlFor={id} className={`${labelClass} sr-only`}>
              {label} {t.globalFieldValuesSuffix}
            </label>
            <textarea
              id={id}
              name={field.uid}
              rows={5}
              required={required}
              className={`${inputClass} resize-y min-h-[100px] font-mono text-sm`}
              placeholder={t.globalFieldTextareaPlaceholder}
            />
          </div>
        </fieldset>
      );
    }

    default:
      return (
        <div
          className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900"
          role="note"
        >
          {t.unsupportedDataTypeBefore}{" "}
          <code>{t.unsupportedDataTypeTerm}</code>
          {t.unsupportedDataTypeColon}{" "}
          <strong>{String(field.data_type)}</strong> ({field.uid})
        </div>
      );
  }
}

const btnClass =
  "inline-flex w-full sm:w-auto items-center justify-center rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/40";

export default function SchemaDrivenForm({
  definition,
  action: formAction,
  formId = "schema-form",
}) {
  const schema = definition.schema ?? [];

  return (
    <form
      action={formAction}
      id={formId}
      className="space-y-5"
      suppressHydrationWarning
    >
      <input type="hidden" name="_formUid" value={definition.uid} />

      <div className="rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-xs text-zinc-600">
        {/* <span className="font-medium text-zinc-800">{definition.title}</span> */}
        {definition.uid ? (
          <>
            {" "}
            <code className="rounded bg-white px-1">
              {t.uidLabelPrefix} {definition.uid}
            </code>
          </>
        ) : null}
        {definition.options?.url_pattern ? (
          <span className="ml-2 block sm:inline">
            {t.urlPatternLabel}{" "}
            <code className="rounded bg-white px-1">
              {definition.options.url_pattern}
            </code>
          </span>
        ) : null}
      </div>

      {schema.map((field) => (
        <SchemaField
          key={field.uid}
          field={field}
          formId={formId}
          formDefinitionUid={definition.uid}
        />
      ))}

      <button type="submit" className={btnClass}>
        {t.saveButton(definition.title)}
      </button>
    </form>
  );
}
