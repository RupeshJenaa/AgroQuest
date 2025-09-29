import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Sprout, Droplets, Leaf, Users } from "lucide-react";

interface MissionCardProps {
  title: string;
  description: string;
  category: "soil" | "water" | "ipm" | "community";
  difficulty: "beginner" | "intermediate" | "advanced";
  points: number;
  progress?: number;
  timeEstimate: string;
  isCompleted?: boolean;
  onStartMission: () => void;
}

const categoryIcons = {
  soil: Sprout,
  water: Droplets,
  ipm: Leaf,
  community: Users,
};

const categoryColors = {
  soil: "bg-gradient-earth",
  water: "bg-gradient-sky", 
  ipm: "bg-gradient-nature",
  community: "bg-gradient-primary",
};

const difficultyColors = {
  beginner: "bg-success",
  intermediate: "bg-warning",
  advanced: "bg-destructive",
};

export const MissionCard = ({
  title,
  description,
  category,
  difficulty,
  points,
  progress = 0,
  timeEstimate,
  isCompleted = false,
  onStartMission,
}: MissionCardProps) => {
  const IconComponent = categoryIcons[category];

  return (
    <Card className="group hover:shadow-nature transition-all duration-300 hover:-translate-y-1 border-0 shadow-soft">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className={`p-3 rounded-lg ${categoryColors[category]} shadow-glow`}>
            <IconComponent className="h-6 w-6 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className={`${difficultyColors[difficulty]} text-white border-0`}>
              {difficulty}
            </Badge>
            <Badge variant="outline" className="bg-badge-gold text-foreground border-badge-gold">
              {points} pts
            </Badge>
          </div>
        </div>
        
        <CardTitle className="text-foreground group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {progress > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="text-foreground font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            ⏱️ {timeEstimate}
          </span>
          
          <Button 
            onClick={onStartMission}
            variant={isCompleted ? "secondary" : "default"}
            size="sm"
            className="shadow-soft hover:shadow-nature transition-all duration-300"
          >
            {isCompleted ? "View Details" : progress > 0 ? "Continue" : "Start Mission"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
