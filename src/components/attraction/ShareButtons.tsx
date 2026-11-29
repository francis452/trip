'use client';

import { useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';

export function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* 用户取消分享 */
      }
    } else {
      void copy();
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={copy}
        className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-medium text-ink hover:border-primary hover:text-primary"
      >
        {copied ? <Check size={16} aria-hidden /> : <Link2 size={16} aria-hidden />}
        {copied ? '已复制' : '复制链接'}
      </button>
      <button
        onClick={share}
        className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-medium text-ink hover:border-primary hover:text-primary"
      >
        <Share2 size={16} aria-hidden />
        分享
      </button>
    </div>
  );
}