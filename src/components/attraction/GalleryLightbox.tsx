'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ImageAsset } from '@/types/attraction';

export function GalleryLightbox({ images, name }: { images: ImageAsset[]; name: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openedIndex = useRef<number | null>(null);

  function close() {
    const previousIndex = openedIndex.current;
    setIndex(null);
    if (previousIndex !== null) triggerRef.current[previousIndex]?.focus();
  }

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') setIndex((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === 'ArrowLeft')
        setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, images.length]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              ref={(el) => {
                if (el) triggerRef.current[i] = el;
              }}
              onClick={() => {
                openedIndex.current = i;
                setIndex(i);
              }}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-image bg-canvas-deep"
              aria-label={`放大查看第 ${i + 1} 张图片：${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 33vw"
              />
            </button>
          </li>
        ))}
      </ul>

      {index !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name} 图片浏览`}
          onKeyDown={(event) => {
            if (event.key !== 'Tab') return;
            const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button');
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }}
          className="fixed inset-0 z-50 flex flex-col bg-black/90 no-print"
        >
          <div className="flex items-center justify-between p-4 text-white">
            <span className="font-num text-sm">
              {index + 1} / {images.length}
            </span>
            <button
              ref={closeRef}
              onClick={close}
              aria-label="关闭图片"
              className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10"
            >
              <X size={22} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6">
            <button
              onClick={() => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length))}
              aria-label="上一张"
              className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft size={24} />
            </button>
            <Image
              src={images[index].src}
              alt={images[index].alt}
              width={images[index].width}
              height={images[index].height}
              className="h-full min-h-0 max-w-full rounded-lg object-contain"
              sizes="90vw"
            />
            <button
              onClick={() => setIndex((i) => (i === null ? i : (i + 1) % images.length))}
              aria-label="下一张"
              className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <p className="px-6 pb-6 text-center text-sm text-white/75">{images[index].alt}</p>
        </div>
      ) : null}
    </>
  );
}
