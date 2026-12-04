"use client";

import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Youtube from "@tiptap/extension-youtube";
import { TableKit } from "@tiptap/extension-table";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Columns3,
  Heading2,
  Heading3,
  Heading4,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Rows3,
  Strikethrough,
  Table as TableIcon,
  Trash2,
  Underline as UnderlineIcon,
  Undo2,
  Unlink,
  Youtube as YoutubeIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Figure } from "@/components/admin/editor/Figure";
import { ImageDialog } from "@/components/admin/ImageDialog";

export function RichEditor({ value, onChange, invalid }: { value: string; onChange: (html: string) => void; invalid?: boolean }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Figure,
      Image,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TableKit.configure({ table: { resizable: false } }),
      Youtube.configure({ nocookie: true, width: 640, height: 360 }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: "post-content min-h-[420px] px-5 py-5 outline-none md:px-8 md:py-7",
        "aria-label": "Article content",
        id: "editor-content",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  return (
    <div className={`admin-card overflow-hidden ${invalid ? "ring-2 ring-red-400" : ""}`}>
      {editor && <Toolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const [imgOpen, setImgOpen] = useState(false);
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      h4: e.isActive("heading", { level: 4 }),
      p: e.isActive("paragraph"),
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      ul: e.isActive("bulletList"),
      ol: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      link: e.isActive("link"),
      table: e.isActive("table"),
      left: e.isActive({ textAlign: "left" }),
      center: e.isActive({ textAlign: "center" }),
      right: e.isActive({ textAlign: "right" }),
      justify: e.isActive({ textAlign: "justify" }),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const c = () => editor.chain().focus();

  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link address (https://… or /page)", prev ?? "https://");
    if (url === null) return;
    if (url.trim() === "" || url === "https://") return c().extendMarkRange("link").unsetLink().run();
    if (!/^(https?:\/\/|\/|mailto:|tel:)/.test(url.trim())) return alert("Links must start with https://, /, mailto: or tel:");
    c().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const addVideo = () => {
    const url = window.prompt("YouTube link");
    if (!url) return;
    if (!/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(url.trim())) return alert("Paste a YouTube link (https://www.youtube.com/… or https://youtu.be/…)");
    c().setYoutubeVideo({ src: url.trim() }).run();
  };

  return (
    <div className="sticky top-[57px] z-10 flex flex-wrap items-center gap-0.5 border-b border-ink/10 bg-white/95 px-2 py-1.5 backdrop-blur lg:top-0">
      <Btn label="Paragraph" on={s.p} onClick={() => c().setParagraph().run()}><Pilcrow /></Btn>
      <Btn label="Heading 2" on={s.h2} onClick={() => c().toggleHeading({ level: 2 }).run()}><Heading2 /></Btn>
      <Btn label="Heading 3" on={s.h3} onClick={() => c().toggleHeading({ level: 3 }).run()}><Heading3 /></Btn>
      <Btn label="Heading 4" on={s.h4} onClick={() => c().toggleHeading({ level: 4 }).run()}><Heading4 /></Btn>
      <Sep />
      <Btn label="Bold" on={s.bold} onClick={() => c().toggleBold().run()}><Bold /></Btn>
      <Btn label="Italic" on={s.italic} onClick={() => c().toggleItalic().run()}><Italic /></Btn>
      <Btn label="Underline" on={s.underline} onClick={() => c().toggleUnderline().run()}><UnderlineIcon /></Btn>
      <Btn label="Strikethrough" on={s.strike} onClick={() => c().toggleStrike().run()}><Strikethrough /></Btn>
      <Btn label="Link" on={s.link} onClick={setLink}><Link2 /></Btn>
      {s.link && <Btn label="Remove link" onClick={() => c().unsetLink().run()}><Unlink /></Btn>}
      <Sep />
      <Btn label="Bulleted list" on={s.ul} onClick={() => c().toggleBulletList().run()}><List /></Btn>
      <Btn label="Numbered list" on={s.ol} onClick={() => c().toggleOrderedList().run()}><ListOrdered /></Btn>
      <Btn label="Quote / tip box" on={s.quote} onClick={() => c().toggleBlockquote().run()}><Quote /></Btn>
      <Btn label="Divider" onClick={() => c().setHorizontalRule().run()}><Minus /></Btn>
      <Sep />
      <Btn label="Align left" on={s.left} onClick={() => c().setTextAlign("left").run()}><AlignLeft /></Btn>
      <Btn label="Align centre" on={s.center} onClick={() => c().setTextAlign("center").run()}><AlignCenter /></Btn>
      <Btn label="Align right" on={s.right} onClick={() => c().setTextAlign("right").run()}><AlignRight /></Btn>
      <Btn label="Justify" on={s.justify} onClick={() => c().setTextAlign("justify").run()}><AlignJustify /></Btn>
      <Sep />
      <Btn label="Image with caption" onClick={() => setImgOpen(true)}><ImagePlus /></Btn>
      <Btn label="YouTube video" onClick={addVideo}><YoutubeIcon /></Btn>
      <Btn label="Table" on={s.table} onClick={() => c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}><TableIcon /></Btn>
      {s.table && (
        <>
          <Btn label="Add row below" onClick={() => c().addRowAfter().run()}><Rows3 /></Btn>
          <Btn label="Add column right" onClick={() => c().addColumnAfter().run()}><Columns3 /></Btn>
          <Btn label="Delete row" onClick={() => c().deleteRow().run()}><span className="text-[11px] font-bold">−R</span></Btn>
          <Btn label="Delete column" onClick={() => c().deleteColumn().run()}><span className="text-[11px] font-bold">−C</span></Btn>
          <Btn label="Delete table" onClick={() => c().deleteTable().run()}><Trash2 /></Btn>
        </>
      )}
      <span className="ml-auto flex">
        <Btn label="Undo" disabled={!s.canUndo} onClick={() => c().undo().run()}><Undo2 /></Btn>
        <Btn label="Redo" disabled={!s.canRedo} onClick={() => c().redo().run()}><Redo2 /></Btn>
      </span>
      <ImageDialog
        open={imgOpen}
        withCaption
        onClose={() => setImgOpen(false)}
        onPick={(img) => c().insertFigure({ src: img.src, alt: img.alt, caption: img.caption }).run()}
      />
    </div>
  );
}

function Btn({ label, on, disabled, onClick, children }: { label: string; on?: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={on}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`grid h-8 min-w-8 place-items-center rounded-lg px-1.5 transition-colors disabled:opacity-30 [&_svg]:h-4 [&_svg]:w-4 ${
        on ? "bg-brand-dark text-white" : "text-ink/75 hover:bg-ink/5"
      }`}
    >
      {children}
    </button>
  );
}

const Sep = () => <span aria-hidden className="mx-1 h-5 w-px bg-ink/10" />;
