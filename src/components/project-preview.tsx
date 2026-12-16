"use client";

import Image from "next/image";
import { ArrowUpRight, Expand, X } from "lucide-react";
import { useId, useRef } from "react";

type PreviewProps = {
  project: {
    title: string;
    href: string;
    image: { src: string; alt: string };
  };
};

export function ProjectPreview({ project }: PreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { title, image, href } = project;

  return (
    <div className="project-media">
      <a
        href={image.src}
        className="project-image"
        aria-label={`Preview ${title} screenshot`}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (!dialog.current?.showModal) return;
          event.preventDefault();
          dialog.current.showModal();
        }}
      >
        <Image
          className="project-preview"
          src={image.src}
          alt={image.alt}
          width={1440}
          height={900}
          sizes="(max-width: 56rem) 92vw, (max-width: 77rem) calc(45vw - 1.25rem), 34rem"
        />
        <span className="expand-preview"><Expand size={18} aria-hidden /></span>
      </a>
      <dialog
        ref={dialog}
        className="preview-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header>
            <h3 id={titleId}>{title}</h3>
            <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden />
            </button>
          </header>
          <Image src={image.src} alt={image.alt} width={1440} height={900} sizes="(max-width: 72rem) 96vw, 72rem" />
          <footer>
            <a className="inline-action" href={href}>Live demo <ArrowUpRight size={16} aria-hidden /></a>
            <a className="inline-action" href={image.src}>Full image <Expand size={16} aria-hidden /></a>
          </footer>
        </div>
      </dialog>
    </div>
  );
}
