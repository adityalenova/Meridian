import { useState } from 'react';
import { Bell, Check, FileText, GitBranch, Mail, PackageCheck, Slack } from 'lucide-react';

interface ShowcaseTile {
  id: string;
  title: string;
  bg: string;
  renderInner: () => React.ReactNode;
}

export function TeamBuildsMarquee() {
  const [approvedClose, setApprovedClose] = useState(false);

  const row1: ShowcaseTile[] = [
    {
      id: 'month-end',
      title: 'Month end workflows',
      bg: 'linear-gradient(135deg, #436a2c 0%, #2a451a 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm">
          <div className="text-[11px] text-[#737373]">Month-end close</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-[20px] font-semibold tabular-nums">
              {approvedClose ? '100%' : '72%'}
            </span>
            <span className="text-[11px] text-[#737373]">done</span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-[#e4e9df] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#5b7a3d] transition-all duration-300"
              style={{ width: approvedClose ? '100%' : '72%' }}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setApprovedClose(true)}
              className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                approvedClose
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-black/[0.08] bg-[#fafafa] hover:bg-[#f0f0f2] text-[#262626]'
              }`}
            >
              <Check className="w-3 h-3" />
              {approvedClose ? 'Approved' : 'Approve'}
            </button>
            <button
              type="button"
              onClick={() => setApprovedClose(false)}
              className="rounded-lg border border-black/[0.08] bg-[#fafafa] hover:bg-[#f0f0f2] px-2 py-1.5 text-[11px] font-medium text-[#262626] cursor-pointer transition-colors"
            >
              Review
            </button>
          </div>
        </div>
      ),
    },
    {
      id: 'sales-leaderboard',
      title: 'Sales leaderboard',
      bg: 'linear-gradient(135deg, #98623d 0%, #6d4124 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm">
          <div className="text-[11px] text-[#737373] mb-2.5">Weekly leaderboard</div>
          <div className="space-y-2.5">
            {[
              { rank: 1, name: 'Aditi', score: 142, pct: '88%' },
              { rank: 2, name: 'Rohan', score: 128, pct: '78%' },
              { rank: 3, name: 'Sana', score: 117, pct: '68%' },
            ].map((row) => (
              <div key={row.name} className="grid grid-cols-[12px_44px_1fr_28px] items-center gap-2 text-[11px]">
                <span className="text-[#a3a3a3] tabular-nums">{row.rank}</span>
                <span className="font-medium text-[#262626]">{row.name}</span>
                <div className="h-2 rounded-full bg-[#f2e8e1] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#8c5431]"
                    style={{ width: row.pct }}
                  />
                </div>
                <span className="text-right font-medium tabular-nums text-[#262626]">
                  {row.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'carrier-sync',
      title: 'Carrier sync',
      bg: 'linear-gradient(135deg, #6d691c 0%, #494711 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm">
          <div className="text-[11px] text-[#737373] mb-2">Carriers</div>
          <div className="space-y-2 text-[11px]">
            <div className="flex items-center justify-between border-b border-black/[0.05] pb-1.5">
              <div>
                <div className="font-medium">Courierly</div>
                <div className="text-[10px] text-[#737373] tabular-nums">482 orders today</div>
              </div>
              <span className="text-[10px] text-[#15803d] font-medium">Synced</span>
            </div>
            <div className="flex items-center justify-between border-b border-black/[0.05] pb-1.5">
              <div>
                <div className="font-medium">Red Comet</div>
                <div className="text-[10px] text-[#737373] tabular-nums">126 orders today</div>
              </div>
              <span className="text-[10px] text-[#15803d] font-medium">Synced</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Parcelpath</div>
                <div className="text-[10px] text-[#737373]">Syncing orders...</div>
              </div>
              <span className="text-[10px] text-[#a16207] font-medium">Active</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const row2: ShowcaseTile[] = [
    {
      id: 'incident-alerts',
      title: 'Support alerts',
      bg: 'linear-gradient(135deg, #4b759c 0%, #2f4f6e 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm">
          <div className="flex items-center justify-between gap-3 py-2">
            <div className="flex flex-col items-center text-center">
              <span className="w-8 h-8 rounded-full border border-black/[0.08] bg-[#f8fafc] flex items-center justify-center">
                <Slack className="w-3.5 h-3.5 text-[#334155]" />
              </span>
              <span className="mt-1.5 text-[10.5px] font-medium">Posted to</span>
              <span className="text-[9.5px] text-[#737373]">#support</span>
            </div>
            <div className="flex-1 h-[1px] bg-black/[0.12]" />
            <div className="flex flex-col items-center text-center">
              <span className="w-8 h-8 rounded-full border border-black/[0.08] bg-[#f8fafc] flex items-center justify-center">
                <Bell className="w-3.5 h-3.5 text-[#334155]" />
              </span>
              <span className="mt-1.5 text-[10.5px] font-medium">Paged</span>
              <span className="text-[9.5px] text-[#737373]">on-call lead</span>
            </div>
          </div>
          <div className="mt-2 text-right text-[10px] text-[#737373]">Next step in 4 min</div>
        </div>
      ),
    },
    {
      id: 'invoice-approval',
      title: 'Invoice approval flow',
      bg: 'linear-gradient(135deg, #74538d 0%, #4b3260 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm">
          <div className="grid grid-cols-2 gap-2.5 items-center text-[10.5px]">
            <div className="space-y-2.5">
              <div className="rounded-lg border border-black/[0.08] bg-[#fafafa] px-2.5 py-1.5 flex items-center gap-1.5">
                <FileText className="w-3 h-3 text-[#6b7280] shrink-0" />
                <span className="font-medium truncate">Invoice received</span>
              </div>
              <div className="rounded-lg border border-purple-200 bg-purple-50/60 px-2.5 py-1.5">
                <div className="flex items-center gap-1 font-medium text-[#3b0764]">
                  <GitBranch className="w-3 h-3 shrink-0" />
                  <span>Amount &gt; ₹1L?</span>
                </div>
                <div className="text-[9.5px] text-[#6b7280]">Checks vendor terms</div>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-1.5 text-emerald-900 font-medium flex items-center gap-1.5">
                <Check className="w-3 h-3 shrink-0" />
                <span>Auto-approve</span>
              </div>
              <div className="rounded-lg border border-purple-200 bg-purple-50/70 px-2.5 py-1.5 text-[#3b0764] font-medium flex items-center gap-1.5">
                <Mail className="w-3 h-3 shrink-0" />
                <span>Send to CFO</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'venture-runway',
      title: 'Venture runway tracker',
      bg: 'linear-gradient(135deg, #2d626e 0%, #1c424b 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm">
          <div className="text-[11px] text-[#737373]">Portfolio cash</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-[18px] font-semibold tabular-nums">24.5 mo</span>
            <span className="text-[10.5px] font-medium text-emerald-700 tabular-nums">
              Burn -8.2%
            </span>
          </div>
          <div className="mt-3 flex items-end gap-1.5 h-10">
            {[45, 52, 60, 58, 70, 76, 84].map((height, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-sm bg-[#2d626e]/80"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      ),
    },
  ];

  const row3: ShowcaseTile[] = [
    {
      id: 'policy-controls',
      title: 'Active guardrails',
      bg: 'linear-gradient(135deg, #875538 0%, #5c3721 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm">
          <div className="text-[11px] text-[#737373] mb-2 tabular-nums">3 of 3 active</div>
          <div className="space-y-2">
            {['PII Redaction', 'Audit Stream', 'Spend Gate'].map((rule) => (
              <div key={rule} className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[#262626]">{rule}</span>
                <span className="w-7 h-4 rounded-full bg-[#15803d] p-0.5 flex justify-end">
                  <span className="w-3 h-3 rounded-full bg-white" />
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'stock-reorder',
      title: 'Stock reorder agent',
      bg: 'linear-gradient(135deg, #2b3f8c 0%, #1a265c 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-black/[0.07] bg-[#fafafa] p-2">
              <div className="text-[11px] font-medium">A2 Milk</div>
              <div className="text-[9.5px] text-[#737373]">6 crates left</div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#e4e4e7] overflow-hidden">
                <div className="h-full w-2/5 rounded-full bg-[#4338ca]" />
              </div>
            </div>
            <div className="rounded-lg border border-black/[0.07] bg-[#fafafa] p-2">
              <div className="flex items-center gap-1 text-[10.5px] font-medium">
                <PackageCheck className="w-3 h-3 text-[#4338ca]" />
                <span>Create PO 219</span>
              </div>
              <div className="mt-1 text-[12px] font-semibold tabular-nums">₹27,600</div>
            </div>
          </div>
          <div className="rounded-lg border border-black/[0.07] bg-[#fafafa] px-2.5 py-1.5 flex items-center gap-2 text-[10px]">
            <Mail className="w-3 h-3 text-[#4338ca] shrink-0" />
            <div className="truncate">
              <div className="font-medium text-[#262626]">Email sent to Workman Traders</div>
              <div className="text-[#737373]">Sent at 10:15 am</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'delivery-alerts',
      title: 'Delivery delay alerts',
      bg: 'linear-gradient(135deg, #5a772e 0%, #3d521d 100%)',
      renderInner: () => (
        <div className="rounded-xl bg-white p-3.5 text-[#141414] shadow-sm">
          <div className="text-[11px] text-[#737373] mb-2">Late deliveries</div>
          <div className="space-y-1.5 text-[11.5px]">
            {[
              { city: 'Tokyo', delay: '+40 min' },
              { city: 'New York', delay: '+25 min' },
              { city: 'Paris', delay: '+1h 10 min' },
            ].map((item) => (
              <div key={item.city} className="flex items-center justify-between">
                <span className="font-medium text-[#262626]">{item.city}</span>
                <span className="text-[#737373] tabular-nums">{item.delay}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  const renderTile = (tile: ShowcaseTile, keySuffix: string) => (
    <div
      key={`${tile.id}-${keySuffix}`}
      className="w-[290px] sm:w-[330px] shrink-0 rounded-2xl p-4 fabric-dots border border-black/[0.06] shadow-sm"
      style={{ background: tile.bg }}
    >
      <div className="text-[14px] font-medium text-white mb-3">{tile.title}</div>
      {tile.renderInner()}
    </div>
  );

  return (
    <section className="bg-white py-20 sm:py-28 overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <h2 className="text-[clamp(1.9rem,4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#141414] max-w-lg mx-auto">
          Every team builds what it needs most
        </h2>
      </div>

      {/* 3 Staggered Horizontal Marquee Rows */}
      <div className="mt-12 sm:mt-16 space-y-5 marquee-container">
        {/* Row 1 */}
        <div className="overflow-hidden">
          <div className="flex gap-5 w-max animate-marquee-slow">
            {[...row1, ...row1, ...row1, ...row1].map((tile, i) => renderTile(tile, `r1-${i}`))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="overflow-hidden">
          <div className="flex gap-5 w-max animate-marquee-reverse">
            {[...row2, ...row2, ...row2, ...row2].map((tile, i) => renderTile(tile, `r2-${i}`))}
          </div>
        </div>

        {/* Row 3 */}
        <div className="overflow-hidden">
          <div className="flex gap-5 w-max animate-marquee-slow">
            {[...row3, ...row3, ...row3, ...row3].map((tile, i) => renderTile(tile, `r3-${i}`))}
          </div>
        </div>
      </div>
    </section>
  );
}
