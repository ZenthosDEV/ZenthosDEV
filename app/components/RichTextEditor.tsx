"use client";

import { useState, type ReactNode } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageExtension from "@tiptap/extension-image";
import LinkExtension from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Undo2,
  X,
} from "lucide-react";
import ImageUploader from "@/app/components/ImageUploader";
import { notoSerif } from "@/app/fonts/fonts";
import type { NewsImageDTO } from "@/app/lib/news-validation";

interface RichTextEditorProps {
  initialHtml: string;
  onChange: (html: string, json: Record<string, unknown>) => void;
  onImageUploaded?: (image: NewsImageDTO) => void;
}

interface ToolbarButtonProps {
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
  label: string;
  children: ReactNode;
}

const ToolbarButton = ({
  onClick,
  isActive = false,
  disabled = false,
  label,
  children,
}: ToolbarButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    aria-pressed={isActive}
    title={label}
    className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-40 disabled:cursor-not-allowed ${
      isActive
        ? "bg-red-900/60 text-gold ring-1 ring-gold/40"
        : "text-ivory/70 hover:bg-white/[0.07] hover:text-white"
    }`}
  >
    {children}
  </button>
);

const RichTextEditor = ({
  initialHtml,
  onChange,
  onImageUploaded,
}: RichTextEditorProps) => {
  const [imageModalOpen, setImageModalOpen] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: false,
      }),
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: "noopener noreferrer",
          target: "_blank",
        },
      }),
      ImageExtension.configure({
        HTMLAttributes: {
          class: "rounded-xl border border-gold/25 shadow-lg shadow-black/60 my-4 max-w-full h-auto",
        },
      }),
      Placeholder.configure({
        placeholder: "Write your studio news or devlog update here...",
      }),
    ],
    content: initialHtml || "",
    editorProps: {
      attributes: {
        class: `${notoSerif.className} min-h-[280px] max-w-none px-5 py-4 text-sm sm:text-base leading-relaxed text-ivory/90 focus:outline-none [&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ivory [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-medium [&_h3]:text-ivory [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-1 [&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-gold/50 [&_blockquote]:bg-red-950/25 [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:italic [&_blockquote]:text-ivory/80 [&_a]:text-gold [&_a]:underline [&_a]:decoration-gold/40 [&_code]:rounded [&_code]:bg-black/50 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-red-200 [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-ivory/10 [&_pre]:bg-black/60 [&_pre]:p-4 [&_hr]:my-6 [&_hr]:border-0 [&_hr]:h-px [&_hr]:bg-gradient-to-r [&_hr]:from-transparent [&_hr]:via-gold/50 [&_hr]:to-transparent`,
      },
    },
    onUpdate: ({ editor: current }) => {
      onChange(current.getHTML(), current.getJSON() as Record<string, unknown>);
    },
  });

  const handleSetLink = () => {
    if (!editor) return;
    const previousUrl = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Enter HTTPS URL (leave empty to remove link):", previousUrl ?? "https://");
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    if (!/^https?:\/\//i.test(url.trim()) && !url.trim().startsWith("mailto:")) {
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  };

  const handleInsertImage = (img: NewsImageDTO) => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .setImage({ src: img.displayUrl ?? img.url, alt: img.alt })
      .run();
    onImageUploaded?.(img);
    setImageModalOpen(false);
  };

  return (
    <div className="surface rounded-2xl overflow-hidden focus-within:border-gold/50">
      <div
        role="toolbar"
        aria-label="Rich text formatting"
        className="flex flex-wrap items-center gap-1 border-b border-ivory/10 bg-black/30 px-3 py-2"
      >
        <ToolbarButton
          label="Bold"
          isActive={editor?.isActive("bold")}
          onClick={() => editor?.chain().focus().toggleBold().run()}
        >
          <Bold size={15} aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label="Italic"
          isActive={editor?.isActive("italic")}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        >
          <Italic size={15} aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label="Strikethrough"
          isActive={editor?.isActive("strike")}
          onClick={() => editor?.chain().focus().toggleStrike().run()}
        >
          <Strikethrough size={15} aria-hidden="true" />
        </ToolbarButton>

        <span className="mx-1 h-5 w-px bg-ivory/10" aria-hidden="true" />

        <ToolbarButton
          label="Heading 2"
          isActive={editor?.isActive("heading", { level: 2 })}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 size={15} aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label="Heading 3"
          isActive={editor?.isActive("heading", { level: 3 })}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 size={15} aria-hidden="true" />
        </ToolbarButton>

        <span className="mx-1 h-5 w-px bg-ivory/10" aria-hidden="true" />

        <ToolbarButton
          label="Bullet list"
          isActive={editor?.isActive("bulletList")}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        >
          <List size={15} aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label="Ordered list"
          isActive={editor?.isActive("orderedList")}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered size={15} aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label="Quote"
          isActive={editor?.isActive("blockquote")}
          onClick={() => editor?.chain().focus().toggleBlockquote().run()}
        >
          <Quote size={15} aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label="Code block"
          isActive={editor?.isActive("codeBlock")}
          onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
        >
          <Code size={15} aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label="Divider"
          onClick={() => editor?.chain().focus().setHorizontalRule().run()}
        >
          <Minus size={15} aria-hidden="true" />
        </ToolbarButton>

        <span className="mx-1 h-5 w-px bg-ivory/10" aria-hidden="true" />

        <ToolbarButton
          label="Insert link"
          isActive={editor?.isActive("link")}
          onClick={handleSetLink}
        >
          <LinkIcon size={15} aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label="Upload & insert image"
          onClick={() => setImageModalOpen(true)}
        >
          <ImagePlus size={15} aria-hidden="true" />
        </ToolbarButton>

        <div className="ml-auto flex items-center gap-1">
          <ToolbarButton
            label="Undo"
            disabled={!editor?.can().undo()}
            onClick={() => editor?.chain().focus().undo().run()}
          >
            <Undo2 size={15} aria-hidden="true" />
          </ToolbarButton>
          <ToolbarButton
            label="Redo"
            disabled={!editor?.can().redo()}
            onClick={() => editor?.chain().focus().redo().run()}
          >
            <Redo2 size={15} aria-hidden="true" />
          </ToolbarButton>
        </div>
      </div>

      <EditorContent editor={editor} />

      {imageModalOpen && (
        <dialog
          open
          aria-label="Insert image into article"
          className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-transparent p-4"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close image dialog"
            onClick={() => setImageModalOpen(false)}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-default"
          />
          <div className="surface relative z-10 w-full max-w-lg rounded-3xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className={`${notoSerif.className} text-lg text-ivory`}>
                Upload Inline Image
              </h3>
              <button
                type="button"
                onClick={() => setImageModalOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 bg-black/50 text-ivory/75 hover:border-red-500/50 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <ImageUploader
              label="Select image to upload to ImgBB"
              onUploaded={handleInsertImage}
            />
          </div>
        </dialog>
      )}
    </div>
  );
};

export default RichTextEditor;
