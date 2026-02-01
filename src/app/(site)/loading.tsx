export default function Loading() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-brand-cream space-x-2">
            <div className="w-3 h-3 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-3 h-3 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-3 h-3 bg-brand-gold rounded-full animate-bounce"></div>
        </div>
    );
}
