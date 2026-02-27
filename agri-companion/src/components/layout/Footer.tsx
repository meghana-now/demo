import { Leaf } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="container py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Leaf className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-semibold text-foreground">
              KrishiMitra
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} KrishiMitra — Empowering Indian Farmers
          </p>
        </div>
      </div>
    </footer>
  );
};
