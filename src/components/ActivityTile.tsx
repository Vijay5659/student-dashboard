export default function ActivityTile() {
  const bars = [40, 80, 20, 60, 90, 50, 70];

  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">
        Weekly Activity
      </h2>

      <div className="flex items-end gap-2 h-32">
        {bars.map((height, index) => (
          <div
            key={index}
            className="bg-green-500 rounded w-8"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </section>
  );
}