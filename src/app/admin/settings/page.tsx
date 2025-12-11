import { Button } from "@/components/ui/Button";

export default function AdminSettingsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage platform configuration and preferences.</p>
            </div>

            <div className="bg-card rounded-xl border border-border shadow-sm p-6 space-y-8">
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">General Settings</h3>
                    <div className="grid gap-4 max-w-xl">
                        <div className="space-y-2">
                            <label htmlFor="siteName" className="text-sm font-medium">Site Name</label>
                            <input
                                id="siteName"
                                type="text"
                                defaultValue="MasterMed"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="supportEmail" className="text-sm font-medium">Support Email</label>
                            <input
                                id="supportEmail"
                                type="email"
                                defaultValue="support@mastermed.com"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                    <h3 className="text-lg font-semibold">Maintenance</h3>
                    <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/20">
                        <div>
                            <p className="font-medium">Maintenance Mode</p>
                            <p className="text-sm text-muted-foreground">Disable access to the platform for non-admins.</p>
                        </div>
                        <Button variant="outline">Enable</Button>
                    </div>
                </div>

                <div className="pt-4">
                    <Button>Save Changes</Button>
                </div>
            </div>
        </div>
    );
}
