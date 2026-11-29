import type { ImageAsset } from '@/types/attraction';

export function PhotoCredits({ images }: { images: ImageAsset[] }) {
  return (
    <details className="mt-4 rounded-lg border border-line px-4 py-3 text-xs text-ink-muted">
      <summary className="cursor-pointer font-medium text-ink">照片来源与授权</summary>
      <p className="mt-3">照片经裁剪、缩放和 WebP 压缩，沿用各自原许可。</p>
      <ol className="mt-3 space-y-3">
        {images.map((image, index) => (
          <li key={image.src} className="break-words leading-relaxed">
            <span className="font-medium">{index === 0 ? '封面' : `图 ${index}`}：{image.alt}</span>
            {image.credit ? (
              <span className="mt-0.5 block">
                <a className="underline hover:text-primary" href={image.credit.url} target="_blank" rel="noreferrer">
                  {image.credit.title ?? image.credit.source}
                </a>
                {' · '}{image.credit.author}{' · '}
                {image.credit.licenseUrl ? (
                  <a className="underline hover:text-primary" href={image.credit.licenseUrl} target="_blank" rel="noreferrer">
                    {image.credit.license}
                  </a>
                ) : image.credit.license}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </details>
  );
}
