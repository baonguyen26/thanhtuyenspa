export default function AdminLoading() {
    return (
        <div className="space-y-6 animate-pulse p-8">
            <div className="h-8 bg-zinc-200 rounded w-1/4 mb-8"></div>

            <div className="grid grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-32 bg-zinc-200 rounded-2xl"></div>
                ))}
            </div>

            <div className="h-64 bg-zinc-200 rounded-2xl mt-8"></div>
        </div>
    );
}
