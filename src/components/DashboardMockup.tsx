export function DashboardMockup() {
  const visitors = [
    ["Aisha Mehra", "Checked in", "09:12"],
    ["Daniel Roy", "Pre-registered", "10:30"],
    ["Fatima Khan", "Badge printed", "11:05"],
  ];

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[#dfe7f3] bg-white p-4 shadow-[0_28px_80px_rgba(15,23,42,0.14)]">
      <div className="absolute inset-x-8 top-0 h-24 rounded-full bg-[#00c6d8]/20 blur-3xl" />
      <div className="relative rounded-2xl border border-[#e8eef7] bg-[#f8fbff] p-4">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#4f5cf6]">
              Visitor Pro
            </p>
            <h3 className="mt-1 text-xl font-black text-[#111827]">Live workplace desk</h3>
          </div>
          <div className="rounded-full bg-[#e8fff8] px-3 py-1 text-xs font-bold text-[#087f69]">
            Secure
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["Today", "348"],
            ["Invites", "72"],
            ["Avg check-in", "42s"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#e6edf7]">
              <p className="text-xs font-bold text-[#697386]">{label}</p>
              <p className="mt-2 text-2xl font-black text-[#111827]">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#e6edf7]">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-extrabold text-[#111827]">Recent visitors</p>
            <span className="rounded-full bg-[#eef6ff] px-3 py-1 text-xs font-bold text-[#4f5cf6]">
              Live
            </span>
          </div>
          <div className="space-y-3">
            {visitors.map(([name, status, time]) => (
              <div key={name} className="grid grid-cols-[1fr_auto] gap-3 rounded-xl bg-[#f7f9fc] p-3">
                <div>
                  <p className="text-sm font-bold text-[#172033]">{name}</p>
                  <p className="text-xs text-[#697386]">{status}</p>
                </div>
                <p className="text-sm font-bold text-[#4f5cf6]">{time}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl bg-[#111827] p-4 text-white">
            <p className="text-xs font-bold text-[#9fb3d0]">Security queue</p>
            <div className="mt-4 h-2 rounded-full bg-white/10">
              <div className="h-2 w-3/4 rounded-full bg-[#00c6d8]" />
            </div>
          </div>
          <div className="rounded-2xl bg-[#eef6ff] p-4">
            <p className="text-xs font-bold text-[#4f5cf6]">Host notified</p>
            <p className="mt-2 text-2xl font-black text-[#111827]">98%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
