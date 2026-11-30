"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import type { ProductScreenshot } from "@/content/product-details";
import { asset } from "@/content/site";
import styles from "./KzProductDetail.module.css";

export function KzProductGallery({ screenshots }: { screenshots: ProductScreenshot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState(0);
  const current = screenshots[active];

  function move(offset: number) {
    setActive(index => (index + offset + screenshots.length) % screenshots.length);
  }

  return (
    <>
      <ul className={styles.gallery}>
        {screenshots.map((shot, index) => (
          <li key={shot.src}>
            <figure>
              <a
                className={styles.thumbnail}
                href={asset(shot.src)}
                aria-label={`Enlarge ${shot.title}`}
                onClick={event => {
                  if (!dialog.current || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  trigger.current = event.currentTarget;
                  setActive(index);
                  dialog.current.showModal();
                }}
              >
                <Image
                  src={asset(shot.src)}
                  alt=""
                  fill
                  sizes="(min-width: 850px) 48vw, 100vw"
                  loading={index < 2 ? "eager" : "lazy"}
                  fetchPriority="low"
                />
                <span aria-hidden="true">↗</span>
              </a>
              <figcaption>
                <strong>{shot.title}</strong>
                <p>{shot.caption}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-labelledby="gallery-caption"
        onClose={() => trigger.current?.focus()}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className={styles.viewer}>
          <div className={styles.viewerHeader}>
            <p id="gallery-caption" aria-live="polite">{current.title} <span>{active + 1} / {screenshots.length}</span></p>
            <button className={styles.secondary} type="button" aria-label="Close screenshot" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <div className={styles.viewerImage} data-orientation={current.orientation}>
            <Image src={asset(current.src)} alt={current.caption} fill sizes="100vw" />
          </div>
          <div className={styles.viewerActions}>
            <button className={styles.secondary} type="button" onClick={() => move(-1)}>← Previous</button>
            <button className={styles.secondary} type="button" onClick={() => move(1)}>Next →</button>
            <a className={styles.secondary} href={asset(current.src)} target="_blank" rel="noopener noreferrer">
              Full-size image <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
