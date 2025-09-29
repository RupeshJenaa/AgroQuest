import { Button } from "@/components/ui/button";
import { Sprout, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface NavbarProps {
  title?: string;
  showBackButton?: boolean;
  backTo?: string;
  children?: React.ReactNode;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  title = "AgriQuest", 
  showBackButton = false, 
  backTo = "/",
  children 
}) => {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            {showBackButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(backTo)}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">{title}</span>
          </div>
          
          {children && (
            <div className="flex items-center gap-3">
              {children}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};