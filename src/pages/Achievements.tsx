import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sprout, Trophy, Medal, Star, ArrowLeft, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Achievement {
  id: string;
  name: string;
  description: string;
  type: "gold" | "silver" | "bronze";
  category: string;
  earned: boolean;
  progress?: number;
  maxProgress?: number;
  earnedDate?: string;
}

const Achievements = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/auth');
      return;
    }
    setLoading(false);
  };

  // Mock achievements data - in a real app, this would come from the database
  const achievements: Achievement[] = [
    {
      id: "first-mission",
      name: "First Steps",
      description: "Complete your first mission",
      type: "bronze",
      category: "Getting Started",
      earned: true,
      earnedDate: "2024-09-15",
    },
    {
      id: "soil-health",
      name: "Soil Health Guru",
      description: "Complete 5 soil health missions",
      type: "gold",
      category: "Soil Management",
      earned: true,
      progress: 5,
      maxProgress: 5,
      earnedDate: "2024-09-20",
    },
    {
      id: "water-saver",
      name: "Water Conservation Expert",
      description: "Save 500L of water through efficient practices",
      type: "silver",
      category: "Water Management",
      earned: true,
      progress: 650,
      maxProgress: 500,
      earnedDate: "2024-09-25",
    },
    {
      id: "ipm-master",
      name: "IPM Master",
      description: "Successfully implement organic pest control methods",
      type: "bronze",
      category: "Pest Management",
      earned: true,
      earnedDate: "2024-09-18",
    },
    {
      id: "community-leader",
      name: "Community Leader",
      description: "Help 10 other farmers with their missions",
      type: "gold",
      category: "Community",
      earned: false,
      progress: 6,
      maxProgress: 10,
    },
    {
      id: "pioneer",
      name: "Pioneer",
      description: "Be the first to try a new sustainable practice",
      type: "silver",
      category: "Innovation",
      earned: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: "mentor",
      name: "Mentor",
      description: "Teach 5 sustainable practices to other farmers",
      type: "bronze",
      category: "Education",
      earned: false,
      progress: 2,
      maxProgress: 5,
    },
    {
      id: "eco-champion",
      name: "Eco Champion",
      description: "Achieve 90% sustainability score",
      type: "gold",
      category: "Sustainability",
      earned: false,
      progress: 78,
      maxProgress: 90,
    },
  ];

  const getAchievementIcon = (type: string) => {
    switch (type) {
      case "gold":
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case "silver":
        return <Medal className="h-6 w-6 text-gray-400" />;
      case "bronze":
        return <Star className="h-6 w-6 text-orange-600" />;
      default:
        return <Trophy className="h-6 w-6 text-gray-300" />;
    }
  };

  const getAchievementBadgeColor = (type: string) => {
    switch (type) {
      case "gold":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "silver":
        return "bg-gray-100 text-gray-800 border-gray-300";
      case "bronze":
        return "bg-orange-100 text-orange-800 border-orange-300";
      default:
        return "bg-gray-100 text-gray-500 border-gray-200";
    }
  };

  const earnedAchievements = achievements.filter(a => a.earned);
  const inProgressAchievements = achievements.filter(a => !a.earned && a.progress && a.progress > 0);
  const lockedAchievements = achievements.filter(a => !a.earned && (!a.progress || a.progress === 0));

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Sprout className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">AgriQuest</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Achievements</h1>
          <p className="text-muted-foreground">
            Track your progress and celebrate your sustainable farming milestones.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{earnedAchievements.length}</div>
              <div className="text-sm text-muted-foreground">Achievements Earned</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Star className="h-12 w-12 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{inProgressAchievements.length}</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Lock className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{lockedAchievements.length}</div>
              <div className="text-sm text-muted-foreground">Locked</div>
            </CardContent>
          </Card>
        </div>

        {/* Earned Achievements */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Earned Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {earnedAchievements.map((achievement) => (
              <Card key={achievement.id} className="relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-green-600"></div>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {getAchievementIcon(achievement.type)}
                      <div>
                        <CardTitle className="text-lg">{achievement.name}</CardTitle>
                        <Badge className={getAchievementBadgeColor(achievement.type)}>
                          {achievement.type.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-3">{achievement.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{achievement.category}</span>
                    <span className="text-green-600 font-medium">
                      Earned {achievement.earnedDate}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* In Progress Achievements */}
        {inProgressAchievements.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">In Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inProgressAchievements.map((achievement) => (
                <Card key={achievement.id} className="relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600"></div>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {getAchievementIcon(achievement.type)}
                        <div>
                          <CardTitle className="text-lg">{achievement.name}</CardTitle>
                          <Badge variant="outline">{achievement.type.toUpperCase()}</Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-3">{achievement.description}</p>
                    {achievement.progress !== undefined && achievement.maxProgress && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{achievement.progress}/{achievement.maxProgress}</span>
                        </div>
                        <Progress 
                          value={(achievement.progress / achievement.maxProgress) * 100} 
                          className="h-2"
                        />
                      </div>
                    )}
                    <div className="text-sm text-muted-foreground">{achievement.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Locked Achievements */}
        {lockedAchievements.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Locked Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lockedAchievements.map((achievement) => (
                <Card key={achievement.id} className="relative opacity-60">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gray-300"></div>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Lock className="h-6 w-6 text-gray-400" />
                        <div>
                          <CardTitle className="text-lg text-gray-600">{achievement.name}</CardTitle>
                          <Badge variant="outline" className="text-gray-500">
                            {achievement.type.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-3">{achievement.description}</p>
                    <div className="text-sm text-muted-foreground">{achievement.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Achievements;