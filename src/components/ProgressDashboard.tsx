import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Trophy, Target, Zap, Award, Leaf } from "lucide-react";

interface ProgressDashboardProps {
  sustainabilityScore: number;
  totalMissions: number;
  completedMissions: number;
  totalPoints: number;
  badges: Array<{
    id: string;
    name: string;
    description: string;
    type: "gold" | "silver" | "bronze";
    earned: boolean;
  }>;
  weeklyGoal: {
    target: number;
    current: number;
  };
}

export const ProgressDashboard = ({
  sustainabilityScore,
  totalMissions,
  completedMissions,
  totalPoints,
  badges,
  weeklyGoal,
}: ProgressDashboardProps) => {
  const completionRate = Math.round((completedMissions / totalMissions) * 100);
  const weeklyProgress = Math.round((weeklyGoal.current / weeklyGoal.target) * 100);
  const earnedBadges = badges.filter(badge => badge.earned);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Sustainability Score */}
      <Card className="bg-gradient-nature text-white border-0 shadow-nature animate-bounce-in">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold">Sustainability Score</CardTitle>
            <Leaf className="h-6 w-6 animate-float" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold mb-2">{sustainabilityScore}%</div>
          <Progress value={sustainabilityScore} className="h-3 bg-white/20" />
          <p className="text-sm mt-2 text-white/80">
            {sustainabilityScore >= 80 ? "Excellent!" : 
             sustainabilityScore >= 60 ? "Good progress" : 
             "Keep growing!"}
          </p>
        </CardContent>
      </Card>

      {/* Mission Progress */}
      <Card className="shadow-soft hover:shadow-nature transition-all duration-300">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold text-foreground">Mission Progress</CardTitle>
            <Target className="h-6 w-6 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground mb-2">
            {completedMissions}/{totalMissions}
          </div>
          <Progress value={completionRate} className="h-3" />
          <p className="text-sm mt-2 text-muted-foreground">
            {completionRate}% missions completed
          </p>
        </CardContent>
      </Card>

      {/* Total Points */}
      <Card className="shadow-soft hover:shadow-nature transition-all duration-300">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold text-foreground">Total Points</CardTitle>
            <Zap className="h-6 w-6 text-warning" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground mb-2">{totalPoints.toLocaleString()}</div>
          <Badge variant="outline" className="bg-badge-gold text-foreground border-badge-gold">
            Power Farmer
          </Badge>
          <p className="text-sm mt-2 text-muted-foreground">
            Rank: Top 10% in your region
          </p>
        </CardContent>
      </Card>

      {/* Weekly Goal */}
      <Card className="shadow-soft hover:shadow-nature transition-all duration-300">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold text-foreground">Weekly Goal</CardTitle>
            <Trophy className="h-6 w-6 text-success" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground mb-2">
            {weeklyGoal.current}/{weeklyGoal.target}
          </div>
          <Progress value={weeklyProgress} className="h-3" />
          <p className="text-sm mt-2 text-muted-foreground">
            {weeklyGoal.target - weeklyGoal.current} tasks remaining
          </p>
        </CardContent>
      </Card>

      {/* Badges Showcase */}
      <Card className="md:col-span-2 lg:col-span-4 shadow-soft">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Award className="h-6 w-6 text-primary" />
            <CardTitle className="text-foreground">Your Achievements</CardTitle>
            <CardDescription className="ml-auto">
              {earnedBadges.length}/{badges.length} badges earned
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {badges.map((badge) => (
              <div 
                key={badge.id}
                className={`text-center p-4 rounded-lg border-2 transition-all duration-300 ${
                  badge.earned 
                    ? 'border-primary bg-primary/5 shadow-glow' 
                    : 'border-muted bg-muted/20 opacity-50'
                }`}
              >
                <div className={`w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center ${
                  badge.earned 
                    ? badge.type === 'gold' ? 'bg-badge-gold' :
                      badge.type === 'silver' ? 'bg-badge-silver' : 'bg-badge-bronze'
                    : 'bg-muted'
                }`}>
                  <Award className={`h-6 w-6 ${badge.earned ? 'text-white' : 'text-muted-foreground'}`} />
                </div>
                <h4 className={`font-medium text-sm ${badge.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {badge.name}
                </h4>
                <p className={`text-xs mt-1 ${badge.earned ? 'text-muted-foreground' : 'text-muted-foreground/70'}`}>
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
