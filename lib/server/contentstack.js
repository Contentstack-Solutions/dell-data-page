import "server-only";

import contentstack from "@contentstack/management";
import itemClassDefinition from "@/form-json/item_class.json";
import platformDefinition from "@/form-json/platform.json";
import productLineDefinition from "@/form-json/product_line.json";
import partsDefinition from "@/form-json/parts.json";
import categoryDefinition from "@/form-json/category.json";
import offerDefinition from "@/form-json/offer.json";
import { buildCmsEntryFromSchema } from "@/lib/server/cms-entry";

/**
 * Reads Contentstack credentials only on the server (env / deployment secrets).
 * Content type UIDs for create flows come from each form-json file (single source of truth).
 * Never import this module from client components.
 */
export function getContentstackConfig() {
  return {
    apiKey: process.env.CONTENTSTACK_API_KEY?.trim() ?? "",
    managementToken: process.env.CONTENTSTACK_MANAGEMENT_TOKEN?.trim() ?? "",
    region: process.env.CONTENTSTACK_REGION?.trim() || "NA",
    branchUid: process.env.CONTENTSTACK_BRANCH_UID?.trim() || "main",
    locale: process.env.CONTENTSTACK_LOCALE?.trim() || "en",
  };
}

export function isContentstackConfigured() {
  const { apiKey, managementToken } = getContentstackConfig();
  return Boolean(apiKey && managementToken);
}

function getStack() {
  const { apiKey, managementToken, region, branchUid } = getContentstackConfig();
  if (!apiKey || !managementToken) {
    const err = new Error("CONTENTSTACK_NOT_CONFIGURED");
    err.code = "CONTENTSTACK_NOT_CONFIGURED";
    throw err;
  }

  const client = contentstack.client({ region });

  const stackOpts = {
    api_key: apiKey,
    management_token: managementToken,
  };
  if (branchUid) {
    stackOpts.branch_uid = branchUid;
  }

  return client.stack(stackOpts);
}

/**
 * @param {string} contentTypeUid From form-json `uid`
 * @param {Record<string, unknown>} entry Field map for the new entry (must match stack schema)
 */
async function createEntry(contentTypeUid, entry) {
  const { locale } = getContentstackConfig();
  const stack = getStack();

  const created = await stack
    .contentType(contentTypeUid)
    .entry()
    .create({ entry }, { locale });

  return created;
}

/**
 * Item Class — fields match form-json/item_class.json (title, name).
 */
export async function createItemClassEntry(fieldValues) {
  const entry = {
    title: String(fieldValues.title ?? ""),
    name: String(fieldValues.name ?? ""),
  };
  return createEntry(itemClassDefinition.uid, entry);
}

/**
 * Platform — fields match form-json/platform.json (title, name).
 */
export async function createPlatformEntry(fieldValues) {
  const entry = {
    title: String(fieldValues.title ?? ""),
    name: String(fieldValues.name ?? ""),
  };
  return createEntry(platformDefinition.uid, entry);
}

/**
 * Product line — fields match form-json/product_line.json (title, name).
 */
export async function createProductLineEntry(fieldValues) {
  const entry = {
    title: String(fieldValues.title ?? ""),
    name: String(fieldValues.name ?? ""),
  };
  return createEntry(productLineDefinition.uid, entry);
}

/**
 * Parts — all fields from form-json/parts.json.
 */
export async function createPartsEntry(fieldValues) {
  const entry = buildCmsEntryFromSchema(partsDefinition, fieldValues);
  return createEntry(partsDefinition.uid, entry);
}

/**
 * Category — title, name, profile (dropdown) per form-json/category.json.
 */
export async function createCategoryEntry(fieldValues) {
  const entry = buildCmsEntryFromSchema(categoryDefinition, fieldValues);
  return createEntry(categoryDefinition.uid, entry);
}

/**
 * Offer — full schema from form-json/offer.json (references, dates, booleans, etc.).
 */
export async function createOfferEntry(fieldValues) {
  const entry = buildCmsEntryFromSchema(offerDefinition, fieldValues);
  return createEntry(offerDefinition.uid, entry);
}
