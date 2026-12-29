const stats = [["Total chats", "12,580"], ["Total leads", "3,420"], ["Appointments", "1,250"]];
const trend = [35, 50, 62, 52, 60, 72, 85];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function DashboardPreview() {
  return (
    <section className="bg-mist px-5 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-extrabold">Admin panel for complete control</h2>
        <p className="mt-2 text-slate-600">Sample data shown.</p>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-mist p-4">
                <p className="text-sm text-slate-600">{label}</p>
                <p className="text-3xl font-extrabold">{value}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-6 font-bold">Conversation trend</h3>
          <div className="mt-3 flex h-40 items-end gap-3">
            {trend.map((v, i) => (
              <div key={days[i]} className="flex h-full flex-1 flex-col justify-end text-center text-xs">
                <div className="rounded-t bg-brand" style={{ height: `${v}%` }} />
                <span className="mt-1">{days[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}