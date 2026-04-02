import categoryDefinition from "@/form-json/category.json";
import itemClassDefinition from "@/form-json/item_class.json";
import offerDefinition from "@/form-json/offer.json";
import platformDefinition from "@/form-json/platform.json";
import productLineDefinition from "@/form-json/product_line.json";
import partsDefinition from "@/form-json/parts.json";

/** Content-type JSON forms backed by form-json (excludes pdp.json). */
export const STORED_SCHEMA_FORMS = {
  offer: offerDefinition,
  category: categoryDefinition,
  item_class: itemClassDefinition,
  platform: platformDefinition,
  product_line: productLineDefinition,
  parts: partsDefinition,
};

export const STORED_SCHEMA_SLUGS = Object.keys(STORED_SCHEMA_FORMS);
