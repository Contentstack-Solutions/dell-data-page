"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { schemaFormCopy as t } from "@/lib/localeTexts";

const labelClass =
  "block text-sm font-medium text-zinc-800 mb-1.5";
const btnSecondary =
  "rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800 shadow-sm transition hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-teal-500/30";
const btnPrimary =
  "rounded-lg bg-teal-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/40";
/** Icon-only pagination (matches secondary style). */
const btnIcon =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-300 bg-white text-zinc-800 shadow-sm transition hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-teal-500/30 disabled:cursor-not-allowed disabled:opacity-40";

function ChevronLeftIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.75}
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 19.5 8.25 12l7.5-7.5"
      />
    </svg>
  );
}

function ChevronRightIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.75}
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 4.5l7.5 7.5-7.5 7.5"
      />
    </svg>
  );
}

/**
 * @param {object} props
 * @param {string} props.fieldUid — form field name / Contentstack field uid
 * @param {string} props.contentTypeUid — referenced content type (e.g. platform)
 * @param {string} props.label
 * @param {boolean} props.required
 * @param {string} props.formId
 */
export default function ReferenceEntryPicker({
  fieldUid,
  contentTypeUid,
  label,
  required,
  formId,
}) {
  const baseId = `${formId}-${fieldUid}`;
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [entries, setEntries] = useState([]);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState(null);
  /** Row highlighted in the modal before confirming (single Select button). */
  const [modalPick, setModalPick] = useState(null);
  const [mounted, setMounted] = useState(false);

  const pageSize = 30;

  useEffect(() => {
    setMounted(true);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/contentstack/entries?contentTypeUid=${encodeURIComponent(contentTypeUid)}&page=${page}&pageSize=${pageSize}`,
        { cache: "no-store" },
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setEntries(Array.isArray(data.entries) ? data.entries : []);
      setTotal(typeof data.total === "number" ? data.total : 0);
    } catch (e) {
      setError(e?.message ?? t.referencePickerError);
      setEntries([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [contentTypeUid, page]);

  useEffect(() => {
    setModalPick(null);
  }, [page]);

  useEffect(() => {
    if (open) {
      load();
      setModalPick(null);
    }
  }, [open, load]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open || !mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open, mounted]);

  const totalPages =
    total > 0 ? Math.max(1, Math.ceil(total / pageSize)) : 1;
  const canPrev = page > 1;
  const canNext =
    total > 0 ? page < totalPages : entries.length === pageSize;

  const hiddenValue =
    selected != null
      ? JSON.stringify({
          uid: selected.uid,
          _content_type_uid: contentTypeUid,
        })
      : "";

  return (
    <div>
      <label htmlFor={`${baseId}-trigger`} className={labelClass}>
        {label}
        {required && (
          <span className="text-red-600" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      <input
        id={`${baseId}-hidden`}
        type="hidden"
        name={fieldUid}
        value={hiddenValue}
        readOnly
        aria-hidden
      />
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <span
          id={`${baseId}-trigger`}
          className="min-h-[38px] flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800"
        >
          {selected ? selected.label : t.referencePickerNone}
        </span>
        <button
          type="button"
          className={btnSecondary}
          onClick={() => {
            setPage(1);
            setOpen(true);
          }}
        >
          {t.referencePickerBrowse}
        </button>
        {selected ? (
          <button
            type="button"
            className="text-sm font-medium text-red-700 underline-offset-2 hover:underline"
            onClick={() => setSelected(null)}
          >
            {t.referencePickerClear}
          </button>
        ) : null}
      </div>
      <p className="mt-1 text-xs text-zinc-500">
        {t.referenceTypePrefix} <code className="rounded bg-zinc-100 px-1">{contentTypeUid}</code>
      </p>

      {open && mounted
        ? createPortal(
            <div
              className="fixed inset-0 z-[1000] flex min-h-[100dvh] w-screen items-center justify-center bg-black/50 p-4"
              role="presentation"
              style={{ top: 0, left: 0, right: 0, bottom: 0 }}
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) setOpen(false);
              }}
            >
              <div
                className="flex max-h-[min(90dvh,800px)] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby={`${baseId}-dialog-title`}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <div className="flex shrink-0 items-center justify-between border-b border-zinc-200 px-4 py-3">
                  <h2
                    id={`${baseId}-dialog-title`}
                    className="text-lg font-semibold text-zinc-900"
                  >
                    {t.referencePickerModalTitle(contentTypeUid)}
                  </h2>
                  <button
                    type="button"
                    className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
                    onClick={() => setOpen(false)}
                    aria-label={t.referencePickerClose}
                  >
                    ✕
                  </button>
                </div>

                <p className="shrink-0 border-b border-zinc-100 bg-zinc-50 px-4 py-2 text-xs text-zinc-600">
                  {t.referencePickerRowHint}
                </p>

                <div className="min-h-[200px] flex-1 overflow-auto px-4 py-3">
                  {loading ? (
                    <p className="text-sm text-zinc-600">{t.referencePickerLoading}</p>
                  ) : error ? (
                    <p className="text-sm text-red-700" role="alert">
                      {error}
                    </p>
                  ) : entries.length === 0 ? (
                    <p className="text-sm text-zinc-600">{t.referencePickerEmpty}</p>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-zinc-200 text-zinc-600">
                          <th className="py-2 pr-2 font-medium">
                            {t.referencePickerColLabel}
                          </th>
                          <th className="py-2 font-mono text-xs font-medium">
                            {t.referencePickerColUid}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {entries.map((row) => {
                          const isActive = modalPick?.uid === row.uid;
                          return (
                            <tr
                              key={row.uid}
                              role="button"
                              tabIndex={0}
                              aria-selected={isActive}
                              className={`cursor-pointer border-b border-zinc-100 transition last:border-0 hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 ${
                                isActive
                                  ? "bg-teal-50 ring-1 ring-inset ring-teal-300"
                                  : ""
                              }`}
                              onClick={() =>
                                setModalPick({
                                  uid: row.uid,
                                  label: row.label,
                                })
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  setModalPick({
                                    uid: row.uid,
                                    label: row.label,
                                  });
                                }
                              }}
                            >
                              <td className="py-2.5 pr-2 text-zinc-900">
                                {row.label}
                              </td>
                              <td className="py-2.5 font-mono text-xs text-zinc-600">
                                {row.uid}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>

                <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50/80 px-4 py-3">
                  <div className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
                    <button
                      type="button"
                      className={btnIcon}
                      disabled={!canPrev || loading}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      aria-label={t.referencePickerPrev}
                      title={t.referencePickerPrev}
                    >
                      <ChevronLeftIcon className="h-5 w-5" />
                    </button>
                    <span className="text-sm whitespace-nowrap text-zinc-600">
                      {t.referencePickerPage(page, totalPages)} ·{" "}
                      {t.referencePickerPageSize(pageSize)}
                    </span>
                    <button
                      type="button"
                      className={btnIcon}
                      disabled={!canNext || loading}
                      onClick={() => setPage((p) => p + 1)}
                      aria-label={t.referencePickerNext}
                      title={t.referencePickerNext}
                    >
                      <ChevronRightIcon className="h-5 w-5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    className={`${btnPrimary} min-w-[140px] shrink-0 px-4 py-2`}
                    disabled={!modalPick || loading}
                    onClick={() => {
                      if (!modalPick) return;
                      setSelected(modalPick);
                      setOpen(false);
                      setModalPick(null);
                    }}
                  >
                    {t.referencePickerSelect}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
