export function VideoPlayer({ title, url }: { title: string; url?: string }) {
    return (
        <div className="aspect-video w-full bg-black rounded-xl overflow-hidden relative group shadow-lg border border-border">
            {url ? (
                <iframe
                    src={url}
                    title={title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
                    <div className="text-center">
                        <p className="text-zinc-500 mb-2">Video Unavailable</p>
                        <h3 className="text-white font-bold text-xl">{title}</h3>
                    </div>
                </div>
            )}
        </div>
    );
}
