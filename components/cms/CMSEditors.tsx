"use client";

import { useState, ReactNode } from "react";
import { Modal, Btn } from "@/components/ui";
import { BlogCategory } from "@/types";
import { CATEGORIES } from "@/lib/data";
import { Hero } from "@/types";

// ── Field ─────────────────────────────────────────────────────
export interface FieldDef {
  key:         string;
  label:       string;
  multi?:      boolean;
  rows?:       number;
  select?:     boolean;
  large?:      boolean;
  placeholder?: string;
}

interface FieldProps {
  label:        string;
  value:        string;
  onChange:     (v: string) => void;
  multiline?:   boolean;
  rows?:        number;
  select?:      boolean;
  placeholder?: string;
}

export function Field({ label, value, onChange, multiline, rows, select, placeholder }: FieldProps) {
  const base =
    "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white mt-1.5 " +
    "transition-all focus:outline-none focus:border-emerald-400/60 focus:ring-1 focus:ring-emerald-400/20";

  return (
    <div className="mb-3.5">
      <label className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider block">
        {label}
      </label>
      {select ? (
        <select className={base} value={value} onChange={(e) => onChange(e.target.value)}>
          {(Object.keys(CATEGORIES) as BlogCategory[]).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      ) : multiline ? (
        <textarea
          className={base + " resize-y"}
          rows={rows ?? 4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          className={base}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

// ── List Editor ───────────────────────────────────────────────
interface ListEditorProps<T extends { id: number }> {
  items:    T[];
  fields:   FieldDef[];
  labelKey: keyof T;
  saving?:  boolean;
  onUpdate: (id: number, data: any) => Promise<void>;
  onAdd:    (data: any)             => Promise<void>;
  onDelete: (id: number)            => Promise<void>;
}

export function ListEditor<T extends { id: number }>({
  items, fields, labelKey, onUpdate, onAdd, onDelete, saving,
}: ListEditorProps<T>) {
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [draft,   setDraft]   = useState<Record<string, string> | null>(null);
  const [busy,    setBusy]    = useState(false);

  const emptyItem = fields.reduce<Record<string, string>>((a, f) => ({ ...a, [f.key]: "" }), {});

  const openEdit = (item: T) => {
    // stringify tags array for display in textarea
    const d = { ...(item as any) };
    if (Array.isArray(d.tags)) d.tags = d.tags.join(", ");
    setDraft(d);
    setEditing(item.id);
  };
  const openAdd = () => { setDraft({ ...emptyItem }); setEditing("new"); };

  const save = async () => {
    if (!draft) return;
    setBusy(true);
    try {
      if (editing === "new") {
        await onAdd(draft);
      } else {
        await onUpdate(Number(editing), draft);
      }
      setEditing(null);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this item?")) return;
    await onDelete(id);
  };

  return (
    <div>
      <div className="flex flex-col gap-2 mb-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5"
          >
            <span className="text-sm text-slate-200 truncate">{String(item[labelKey])}</span>
            <div className="flex gap-2 ml-3 shrink-0">
              <Btn small variant="ghost" onClick={() => openEdit(item)}>Edit</Btn>
              <Btn small variant="danger" onClick={() => handleDelete(item.id)}>Delete</Btn>
            </div>
          </div>
        ))}
      </div>

      <Btn onClick={openAdd}>+ Add Item</Btn>

      {editing !== null && draft && (
        <Modal
          title={editing === "new" ? "Add Item" : "Edit Item"}
          onClose={() => setEditing(null)}
          wide={fields.some((f) => f.large)}
        >
          {fields.map((f) => (
            <Field
              key={f.key}
              label={f.label}
              value={draft[f.key] ?? ""}
              onChange={(v) => setDraft((p) => ({ ...p!, [f.key]: v }))}
              multiline={f.multi}
              rows={f.rows}
              select={f.select}
              placeholder={f.placeholder}
            />
          ))}
          <div className="flex gap-2 mt-5">
            <Btn onClick={save} className={busy ? "opacity-60 pointer-events-none" : ""}>
              {busy ? "Saving…" : "Save"}
            </Btn>
            <Btn variant="ghost" onClick={() => setEditing(null)}>Cancel</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Hero Editor ───────────────────────────────────────────────
export function HeroEditor({
  data, onSave,
}: {
  data: Hero;
  onSave: (h: Hero) => Promise<void>;
}) {
  const [draft, setDraft] = useState<Hero>(data);
  const [busy,  setBusy]  = useState(false);
  const [saved, setSaved] = useState(false);

  const upd = (k: keyof Hero, v: string) => setDraft((d) => ({ ...d, [k]: v }));

  const handleSave = async () => {
    setBusy(true);
    try {
      await onSave(draft);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setBusy(false);
    }
  };

  const FIELDS: { key: keyof Hero; label: string; placeholder?: string; multi?: boolean }[] = [
    { key: "name",     label: "Name" },
    { key: "title",    label: "Title" },
    { key: "location", label: "Location" },
    { key: "email",    label: "Email" },
    { key: "phone",    label: "Phone" },
    { key: "linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/yourprofile" },
    { key: "github",   label: "GitHub URL",   placeholder: "https://github.com/yourusername" },
    { key: "summary",  label: "Summary", multi: true },
  ];

  return (
    <div>
      {FIELDS.map((f) => (
        <Field
          key={f.key}
          label={f.label}
          value={draft[f.key]}
          onChange={(v) => upd(f.key, v)}
          multiline={f.multi}
          placeholder={f.placeholder}
        />
      ))}
      <div className="flex items-center gap-3 mt-5">
        <Btn onClick={handleSave} className={busy ? "opacity-60 pointer-events-none" : ""}>
          {busy ? "Saving…" : "Save Changes"}
        </Btn>
        {saved && <span className="text-xs text-emerald-400 font-semibold">✓ Saved!</span>}
      </div>
    </div>
  );
}
