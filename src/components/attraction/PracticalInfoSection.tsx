import { Clock, Globe, MapPin, MessageCircle, Phone, Siren } from 'lucide-react';
import type { PracticalInfo } from '@/types/attraction';

export function PracticalInfoSection({ info }: { info: PracticalInfo }) {
  const rows = [
    { icon: Clock, label: '开放时间', value: info.openingHours },
    { icon: MapPin, label: '详细地址', value: info.address },
    { icon: Phone, label: '咨询电话', value: info.contact },
    { icon: Siren, label: '紧急电话', value: info.emergency },
    { icon: MessageCircle, label: '官方公众号', value: info.wechatOfficial },
    { icon: Globe, label: '官方网站', value: info.officialSite },
    { icon: MapPin, label: '到达方式', value: info.transportToSite },
  ].filter((r) => Boolean(r.value));

  return (
    <dl className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
      {rows.map(({ icon: Icon, label, value }) => (
        <div key={label} className="bg-white px-5 py-4">
          <dt className="flex items-center gap-1.5 text-xs text-ink-faint">
            <Icon size={12} aria-hidden />
            {label}
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}