import { AlertCircle, CheckCircle2, Ticket } from 'lucide-react';
import type { Attraction } from '@/types/attraction';

export function TicketTable({ a }: { a: Attraction }) {
  const { tickets } = a;
  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs text-ink-faint">
              <th className="py-2.5 pr-4 font-medium">票种</th>
              <th className="py-2.5 pr-4 font-medium">适用人群</th>
              <th className="py-2.5 pr-4 font-medium">价格</th>
              <th className="py-2.5 font-medium">备注</th>
            </tr>
          </thead>
          <tbody>
            {tickets.types.map((t, i) => (
              <tr key={i} className="border-b border-line/70 last:border-0">
                <td className="py-3 pr-4 font-medium">{t.name}</td>
                <td className="py-3 pr-4 text-ink-muted">{t.audience}</td>
                <td className="py-3 pr-4 font-num font-semibold text-accent">{t.price}</td>
                <td className="py-3 text-ink-faint">{t.note ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-5">
          <h3 className="flex items-center gap-2 font-semibold">
            <Ticket size={16} className="text-primary" aria-hidden />
            预约信息
          </h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div>
              <dt className="text-xs text-ink-faint">预约渠道</dt>
              <dd className="mt-0.5 text-ink-muted">{tickets.booking.channels.join('；')}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">提前天数</dt>
              <dd className="mt-0.5 text-ink-muted">{tickets.booking.advanceDays}</dd>
            </div>
            {tickets.booking.releaseTime ? (
              <div>
                <dt className="text-xs text-ink-faint">放票时间</dt>
                <dd className="mt-0.5 font-num text-ink-muted">{tickets.booking.releaseTime}</dd>
              </div>
            ) : null}
            {tickets.booking.quotaNote ? (
              <div>
                <dt className="text-xs text-ink-faint">限流说明</dt>
                <dd className="mt-0.5 text-ink-muted">{tickets.booking.quotaNote}</dd>
              </div>
            ) : null}
          </dl>
        </div>

        <div className="card p-5">
          <h3 className="flex items-center gap-2 font-semibold">
            <CheckCircle2 size={16} className="text-primary" aria-hidden />
            免票政策
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink-muted">
            {tickets.freePolicy.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary" aria-hidden>
                  ·
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {tickets.notes.length > 0 ? (
        <div className="card border-state-warn/30 bg-state-warn/5 p-5">
          <h3 className="flex items-center gap-2 font-semibold text-state-warn">
            <AlertCircle size={16} aria-hidden />
            预约提示
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink-muted">
            {tickets.notes.map((n, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-state-warn" aria-hidden>
                  ·
                </span>
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}