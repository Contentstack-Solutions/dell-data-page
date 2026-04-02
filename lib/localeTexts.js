/**
 * Application UI strings — import from here instead of hardcoding text in components.
 */

export const layoutCopy = {
  title: "Form App",
  description:
    "Next.js App Router with four dynamic form pages and Tailwind styling.",
};

export const homeCopy = {
  heading: "Form App",
  introBeforePath: "Dynamic routes under",
  introPath: "/forms/[slug]",
  openFormCta: "Open form →",
  formCards: [
    {
      slug: "offer",
      title: "Offer",
    },
    {
      slug: "category",
      title: "Category",
    },
    {
      slug: "product_line",
      title: "Product line",
    },
    {
      slug: "platform",
      title: "Platform",
    },
    {
      slug: "item_class",
      title: "Item class",
    },
    {
      slug: "parts",
      title: "Parts",
    },
  ],
};

export const formPageCopy = {
  navAllForms: "← All forms",
  subtitlePdp:
    "Fields are generated from imported JSON schema (data_type → Tailwind controls). Submissions are not persisted.",
  successItemClass:
    "Saved — a new Item Class entry was created in Contentstack.",
  successPlatform:
    "Saved — a new Platform entry was created in Contentstack.",
  successProductLine:
    "Saved — a new Product Line entry was created in Contentstack.",
  successParts:
    "Saved — a new Parts entry was created in Contentstack.",
  successCategory:
    "Saved — a new Category entry was created in Contentstack.",
  successOffer:
    "Saved — a new Offer entry was created in Contentstack.",
  /** Fallback if a stored-schema slug is added without a dedicated success string. */
  successGeneric: "Saved.",
  successPdp:
    "Thanks — your submission was received (demo; nothing is stored).",
  errorConfig:
    "Contentstack is not configured on the server. Set CONTENTSTACK_API_KEY and CONTENTSTACK_MANAGEMENT_TOKEN in .env.local (see .env.example).",
  errorCms:
    "Contentstack could not create the entry. Check credentials, content type UID, locale, and branch, then try again.",
  errorValidation:
    "Please fill all required fields correctly and try again.",
};

export const schemaFormCopy = {
  referencePlaceholders: {
    category: [
      { value: "", label: "Select a category…" },
      { value: "electronics", label: "Electronics" },
      { value: "computers", label: "Computers" },
      { value: "monitors", label: "Monitors" },
      { value: "accessories", label: "Accessories" },
    ],
    product_line: [
      { value: "", label: "Select a product line…" },
      { value: "pl-latitude", label: "Latitude" },
      { value: "pl-precision", label: "Precision" },
      { value: "pl-xps", label: "XPS" },
      { value: "pl-alienware", label: "Alienware" },
    ],
    platform: [
      { value: "", label: "Select a platform…" },
      { value: "plat-web", label: "Web" },
      { value: "plat-retail", label: "Retail" },
      { value: "plat-partner", label: "Partner portal" },
    ],
  },
  referenceDefaultEmpty: "Select…",
  referenceDefaultOpt1: "Option 1",
  referenceDefaultOpt2: "Option 2",
  enumSelectPlaceholder: "— Select —",
  richTextHint: "Rich text in CMS; here rendered as plain textarea.",
  placeholderEnter: (label) => `Enter ${label.toLowerCase()}…`,
  referenceTypePrefix: "Reference type:",
  fileMultipleSuffix: "(multiple)",
  fileAllowedPrefix: "Allowed:",
  globalFieldTabBadge: "Tab / group",
  globalFieldIntro: "Global field",
  globalFieldMultipleNote: " · Allows multiple entries in CMS",
  globalFieldValuesSuffix: "(values)",
  globalFieldTextareaPlaceholder:
    'e.g. { "cpu": "Intel i7", "ram": "16GB" } or free text',
  unsupportedDataTypeBefore: "Unsupported",
  unsupportedDataTypeTerm: "data_type",
  unsupportedDataTypeColon: ":",
  uidLabelPrefix: "uid:",
  urlPatternLabel: "URL pattern:",
  defaultEntryTitle: "entry",
  saveButton() {
    return `Create Entry`;
  },
  referencePickerNone: "No entry selected",
  referencePickerBrowse: "Browse entries…",
  referencePickerClear: "Clear",
  referencePickerModalTitle(ct) {
    return `Choose entry — ${ct}`;
  },
  referencePickerSelect: "Select",
  referencePickerClose: "Close",
  referencePickerLoading: "Loading…",
  referencePickerError: "Could not load entries from Contentstack.",
  referencePickerEmpty: "No entries found for this content type.",
  referencePickerPage(page, totalPages) {
    return `Page ${page} of ${totalPages}`;
  },
  referencePickerPageSize(n) {
    return `${n} per page`;
  },
  referencePickerPrev: "Previous",
  referencePickerNext: "Next",
  referencePickerColLabel: "Title",
  referencePickerColUid: "Entry UID",
  referencePickerRowHint:
    "Click a row to highlight it, then use Select below to confirm.",
};
