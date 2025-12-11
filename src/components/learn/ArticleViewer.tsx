export function ArticleViewer({ content }: { content: string }) {
    return (
        <div className="prose prose-slate dark:prose-invert max-w-none">
            {/* In a real app, use react-markdown here */}
            <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="text-xl font-bold mb-4">Key Concepts</h3>
                <p className="leading-relaxed text-muted-foreground">
                    {content}
                </p>

                <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
                    <h4 className="font-semibold mb-2 text-sm">Clinical Pearl</h4>
                    <p className="text-sm text-muted-foreground">
                        Always remember to check for X when observing Y in a patient with Z.
                    </p>
                </div>
            </div>
        </div>
    );
}
