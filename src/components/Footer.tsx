export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 px-6 md:px-12 bg-background border-t border-border">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-lg tracking-tight">Sonam</span>
                </div>

                <div className="flex items-center gap-8 text-sm font-medium text-muted">
                    <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
                    <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
                    <a href="mailto:hello@example.com" className="hover:text-foreground transition-colors">Email</a>
                </div>

                <p className="text-sm text-muted">
                    &copy; {currentYear} Sonam. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
