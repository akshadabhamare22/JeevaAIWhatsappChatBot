import { features } from "../data";

export default function FeatureList() {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {features.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-4 border-t border-slate-200 py-6">
          <Icon className="shrink-0 text-brand" size={28} />
          <div>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-1 text-slate-600">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}