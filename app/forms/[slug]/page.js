import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import SchemaDrivenForm from "@/components/schema-form/SchemaDrivenForm";
import StripFlashQuery from "./strip-flash-query";
import { formPageCopy } from "@/lib/localeTexts";
import {
  STORED_SCHEMA_FORMS,
  STORED_SCHEMA_SLUGS,
} from "@/lib/stored-schema-forms";
import pdpDefinition from "@/form-json/pdp.json";
import {
  submitCategoryForm,
  submitItemClassForm,
  submitOfferForm,
  submitPartsForm,
  submitPdpForm,
  submitPlatformForm,
  submitProductLineForm,
} from "./actions";

const SLUGS = ["pdp", ...STORED_SCHEMA_SLUGS];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

function Banner({ type, children }) {
  const base =
    "mb-6 rounded-lg border px-4 py-3 text-sm";
  if (type === "success") {
    return (
      <div
        className={`${base} border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200`}
        role="status"
      >
        {children}
      </div>
    );
  }
  return (
    <div
      className={`${base} border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-100`}
      role="alert"
    >
      {children}
    </div>
  );
}

export default async function FormPage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const sent = sp?.sent === "1";
  const err = sp?.error === "1";
  const errConfig = sp?.error === "config";
  const errCms = sp?.error === "cms";

  if (!SLUGS.includes(slug)) {
    notFound();
  }

  const isPdp = slug === "pdp";
  const isItemClass = slug === "item_class";
  const isPlatform = slug === "platform";
  const isProductLine = slug === "product_line";
  const isParts = slug === "parts";
  const isCategory = slug === "category";
  const isOffer = slug === "offer";
  const storedDef = STORED_SCHEMA_FORMS[slug];
  const isStoredSchema = Boolean(storedDef);

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 px-4 py-12 dark:from-zinc-950 dark:to-zinc-900">
      <Suspense fallback={null}>
        <StripFlashQuery />
      </Suspense>
      <div className="mx-auto max-w-3xl">
        <nav className="mb-8 text-center">
          <Link
            href="/"
            className="text-sm text-teal-700 underline-offset-4 hover:underline dark:text-teal-400"
          >
            {formPageCopy.navAllForms}
          </Link>
        </nav>

        <header className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground capitalize">
            {isPdp ? pdpDefinition.title : storedDef.title}
          </h1>
          {isPdp ? (
            <p className="mt-2 text-sm text-foreground/60">
              {formPageCopy.subtitlePdp}
            </p>
          ) : null}
        </header>

        <div className="rounded-2xl border border-black/5 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-900/80">
          {sent && (
            <Banner type="success">
              {isStoredSchema
                ? isItemClass
                  ? formPageCopy.successItemClass
                  : isPlatform
                    ? formPageCopy.successPlatform
                    : isProductLine
                      ? formPageCopy.successProductLine
                      : isParts
                        ? formPageCopy.successParts
                        : isCategory
                          ? formPageCopy.successCategory
                          : isOffer
                            ? formPageCopy.successOffer
                            : formPageCopy.successGeneric
                : formPageCopy.successPdp}
            </Banner>
          )}
          {errConfig && !sent && (
            <Banner type="error">{formPageCopy.errorConfig}</Banner>
          )}
          {errCms && !sent && (
            <Banner type="error">{formPageCopy.errorCms}</Banner>
          )}
          {err && !sent && !errConfig && !errCms && (
            <Banner type="error">{formPageCopy.errorValidation}</Banner>
          )}

          {isPdp && (
            <SchemaDrivenForm
              definition={pdpDefinition}
              action={submitPdpForm}
              formId="pdp-form"
            />
          )}

          {isStoredSchema && isItemClass && (
            <SchemaDrivenForm
              definition={storedDef}
              action={submitItemClassForm}
              formId={`form-${slug}`}
            />
          )}
          {isStoredSchema && isPlatform && (
            <SchemaDrivenForm
              definition={storedDef}
              action={submitPlatformForm}
              formId={`form-${slug}`}
            />
          )}
          {isStoredSchema && isProductLine && (
            <SchemaDrivenForm
              definition={storedDef}
              action={submitProductLineForm}
              formId={`form-${slug}`}
            />
          )}
          {isStoredSchema && isParts && (
            <SchemaDrivenForm
              definition={storedDef}
              action={submitPartsForm}
              formId={`form-${slug}`}
            />
          )}
          {isStoredSchema && isCategory && (
            <SchemaDrivenForm
              definition={storedDef}
              action={submitCategoryForm}
              formId={`form-${slug}`}
            />
          )}
          {isStoredSchema && isOffer && (
            <SchemaDrivenForm
              definition={storedDef}
              action={submitOfferForm}
              formId={`form-${slug}`}
            />
          )}
        </div>
      </div>
    </div>
  );
}
