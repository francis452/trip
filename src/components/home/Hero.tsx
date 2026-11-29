import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { getAttraction } from '@/lib/attractions';

export function Hero() {
  const cover = getAttraction('huangshan')!.cover;
  return (
    <section className="relative isolate overflow-hidden bg-canvas-subtle">
      <div className="absolute inset-0 -z-10">
        <Image
          src={cover.src}
          alt={cover.alt}
          width={1920}
          height={1080}
          priority
          className="h-full w-full object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
      </div>

      <div className="container-page flex min-h-[480px] flex-col justify-center py-20 sm:min-h-[560px]">
        <div className="max-w-2xl">
          <span className="tag bg-white/15 text-white backdrop-blur">中国十大旅行景点</span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            把十天假期
            <br />
            交给十个值得去的地方
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            每个景点都整理成一份可以直接照着执行的攻略：最佳时间、交通接驳、门票预约、分日路线、
            打卡点机位、吃住建议与避坑提醒。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/attractions/" variant="accent" size="lg">
              浏览十大景点
              <ArrowRight size={18} />
            </ButtonLink>
            <ButtonLink
              href="/attractions/jiuzhaigou/"
              variant="outline"
              size="lg"
              className="border-white/40 bg-white/10 text-white hover:border-white hover:bg-white/20 hover:text-white"
            >
              先看一个示例
            </ButtonLink>
          </div>
        </div>
      </div>
      <a href="/photo-credits/" className="absolute bottom-3 right-4 text-xs text-white/80 underline hover:text-white">
        摄影：{cover.credit?.author} · {cover.credit?.license}
      </a>
    </section>
  );
}
