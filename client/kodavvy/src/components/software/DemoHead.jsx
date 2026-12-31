/* Title row at the top of every demo */
export default function DemoHead({ title, note, children }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-0">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-1 text-sm text-[#A3A3A3]">{note}</p>
      </div>
      {children}
    </div>
  );
}
