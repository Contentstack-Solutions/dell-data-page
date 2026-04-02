"use server";

import { redirect } from "next/navigation";
import { extractSerializableValues } from "@/lib/extract-form-values";
import { validateSchemaSubmission } from "@/lib/schema-validation";
import {
  createCategoryEntry,
  createItemClassEntry,
  createOfferEntry,
  createPartsEntry,
  createPlatformEntry,
  createProductLineEntry,
  isContentstackConfigured,
} from "@/lib/server/contentstack";
import categoryDefinition from "@/form-json/category.json";
import offerDefinition from "@/form-json/offer.json";
import itemClassDefinition from "@/form-json/item_class.json";
import partsDefinition from "@/form-json/parts.json";
import platformDefinition from "@/form-json/platform.json";
import productLineDefinition from "@/form-json/product_line.json";
import pdpDefinition from "@/form-json/pdp.json";

const ITEM_CLASS_UID = itemClassDefinition.uid;
const PLATFORM_UID = platformDefinition.uid;
const PRODUCT_LINE_UID = productLineDefinition.uid;
const PARTS_UID = partsDefinition.uid;
const CATEGORY_UID = categoryDefinition.uid;
const OFFER_UID = offerDefinition.uid;

export async function submitOfferForm(formData) {
  const uid = String(formData.get("_formUid") ?? "");
  if (uid !== OFFER_UID || offerDefinition.uid !== OFFER_UID) {
    redirect("/?error=1");
  }
  if (!validateSchemaSubmission(formData, offerDefinition)) {
    redirect(`/forms/${OFFER_UID}?error=1`);
  }
  if (!isContentstackConfigured()) {
    redirect(`/forms/${OFFER_UID}?error=config`);
  }
  const values = extractSerializableValues(formData, offerDefinition);
  try {
    await createOfferEntry(values);
  } catch {
    redirect(`/forms/${OFFER_UID}?error=cms`);
  }
  redirect(`/forms/${OFFER_UID}?sent=1`);
}

export async function submitItemClassForm(formData) {
  const uid = String(formData.get("_formUid") ?? "");
  if (uid !== ITEM_CLASS_UID || itemClassDefinition.uid !== ITEM_CLASS_UID) {
    redirect("/?error=1");
  }
  if (!validateSchemaSubmission(formData, itemClassDefinition)) {
    redirect(`/forms/${ITEM_CLASS_UID}?error=1`);
  }
  if (!isContentstackConfigured()) {
    redirect(`/forms/${ITEM_CLASS_UID}?error=config`);
  }
  const values = extractSerializableValues(formData, itemClassDefinition);
  try {
    await createItemClassEntry(values);
  } catch {
    redirect(`/forms/${ITEM_CLASS_UID}?error=cms`);
  }
  redirect(`/forms/${ITEM_CLASS_UID}?sent=1`);
}

export async function submitPlatformForm(formData) {
  const uid = String(formData.get("_formUid") ?? "");
  if (uid !== PLATFORM_UID || platformDefinition.uid !== PLATFORM_UID) {
    redirect("/?error=1");
  }
  if (!validateSchemaSubmission(formData, platformDefinition)) {
    redirect(`/forms/${PLATFORM_UID}?error=1`);
  }
  if (!isContentstackConfigured()) {
    redirect(`/forms/${PLATFORM_UID}?error=config`);
  }
  const values = extractSerializableValues(formData, platformDefinition);
  try {
    await createPlatformEntry(values);
  } catch {
    redirect(`/forms/${PLATFORM_UID}?error=cms`);
  }
  redirect(`/forms/${PLATFORM_UID}?sent=1`);
}

export async function submitProductLineForm(formData) {
  const uid = String(formData.get("_formUid") ?? "");
  if (uid !== PRODUCT_LINE_UID || productLineDefinition.uid !== PRODUCT_LINE_UID) {
    redirect("/?error=1");
  }
  if (!validateSchemaSubmission(formData, productLineDefinition)) {
    redirect(`/forms/${PRODUCT_LINE_UID}?error=1`);
  }
  if (!isContentstackConfigured()) {
    redirect(`/forms/${PRODUCT_LINE_UID}?error=config`);
  }
  const values = extractSerializableValues(formData, productLineDefinition);
  try {
    await createProductLineEntry(values);
  } catch {
    redirect(`/forms/${PRODUCT_LINE_UID}?error=cms`);
  }
  redirect(`/forms/${PRODUCT_LINE_UID}?sent=1`);
}

export async function submitPartsForm(formData) {
  const uid = String(formData.get("_formUid") ?? "");
  if (uid !== PARTS_UID || partsDefinition.uid !== PARTS_UID) {
    redirect("/?error=1");
  }
  if (!validateSchemaSubmission(formData, partsDefinition)) {
    redirect(`/forms/${PARTS_UID}?error=1`);
  }
  if (!isContentstackConfigured()) {
    redirect(`/forms/${PARTS_UID}?error=config`);
  }
  const values = extractSerializableValues(formData, partsDefinition);
  try {
    await createPartsEntry(values);
  } catch {
    redirect(`/forms/${PARTS_UID}?error=cms`);
  }
  redirect(`/forms/${PARTS_UID}?sent=1`);
}

export async function submitCategoryForm(formData) {
  const uid = String(formData.get("_formUid") ?? "");
  if (uid !== CATEGORY_UID || categoryDefinition.uid !== CATEGORY_UID) {
    redirect("/?error=1");
  }
  if (!validateSchemaSubmission(formData, categoryDefinition)) {
    redirect(`/forms/${CATEGORY_UID}?error=1`);
  }
  if (!isContentstackConfigured()) {
    redirect(`/forms/${CATEGORY_UID}?error=config`);
  }
  const values = extractSerializableValues(formData, categoryDefinition);
  try {
    await createCategoryEntry(values);
  } catch {
    redirect(`/forms/${CATEGORY_UID}?error=cms`);
  }
  redirect(`/forms/${CATEGORY_UID}?sent=1`);
}

export async function submitPdpForm(formData) {
  if (!validateSchemaSubmission(formData, pdpDefinition)) {
    redirect("/forms/pdp?error=1");
  }
  redirect("/forms/pdp?sent=1");
}
