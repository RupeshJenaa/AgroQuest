import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sprout, Target, Clock, CheckCircle, ArrowLeft, Play } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { MissionCard } from "@/components/MissionCard";

interface Mission {
  id: string;
  title: string;
  description: string;
  category: "soil" | "water" | "ipm" | "community";
  difficulty: "beginner" | "intermediate" | "advanced";
  points: number;
  timeEstimate: string;
  progress: number;
  status: "not_started" | "in_progress" | "completed";
  completedDate?: string;
}

const MyMissions = () => {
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

  // Mock missions data - in a real app, this would come from the database
  const missions: Mission[] = [
    {
      id: "soil-ph-test",
      title: "Soil pH Testing Mission",
      description: "Test your soil pH and learn how to adjust it naturally for optimal crop growth.",
      category: "soil",
      difficulty: "beginner",
      points: 150,
      timeEstimate: "2 hours",
      progress: 100,
      status: "completed",
      completedDate: "2024-09-20",
    },
    {
      id: "drip-irrigation",
      title: "Smart Water Management",
      description: "Implement alternate wetting and drying technique to save water while maintaining yield.",
      category: "water",
      difficulty: "intermediate",
      points: 200,
      timeEstimate: "1 week",
      progress: 65,
      status: "in_progress",
    },
    {
      id: "organic-pest-control",
      title: "Natural Pest Control",
      description: "Create and apply neem oil solution to control pests without harmful chemicals.",
      category: "ipm",
      difficulty: "beginner",
      points: 175,
      timeEstimate: "3 hours",
      progress: 100,
      status: "completed",
      completedDate: "2024-09-18",
    },
    {
      id: "companion-planting",
      title: "Companion Planting Challenge",
      description: "Plant legumes alongside your main crop to improve soil nitrogen.",
      category: "soil",
      difficulty: "intermediate",
      points: 250,
      timeEstimate: "4 hours",
      progress: 30,
      status: "in_progress",
    },
    {
      id: "farmer-group",
      title: "Share Knowledge",
      description: "Share your sustainable farming experience with 3 neighboring farmers.",
      category: "community",
      difficulty: "beginner",
      points: 100,
      timeEstimate: "2 days",
      progress: 0,
      status: "not_started",
    },
    {
      id: "composting",
      title: "Master Composting",
      description: "Create nutrient-rich compost from farm waste and kitchen scraps.",
      category: "soil",
      difficulty: "advanced",
      points: 300,
      timeEstimate: "2 weeks",
      progress: 0,
      status: "not_started",
    },
  ];

  const handleStartMission = (missionId: string) => {
    // In a real app, this would update the mission status in the database
    alert(`Starting mission: ${missionId}`);
  };

  const completedMissions = missions.filter(m => m.status === "completed");
  const inProgressMissions = missions.filter(m => m.status === "in_progress");
  const availableMissions = missions.filter(m => m.status === "not_started");

  const totalPoints = completedMissions.reduce((sum, mission) => sum + mission.points, 0);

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
          <h1 className="text-3xl font-bold text-foreground mb-2">My Missions</h1>
          <p className="text-muted-foreground">
            Track your mission progress and continue your sustainable farming journey.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{completedMissions.length}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-12 w-12 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{inProgressMissions.length}</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="h-12 w-12 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{availableMissions.length}</div>
              <div className="text-sm text-muted-foreground">Available</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Sprout className="h-12 w-12 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{totalPoints}</div>
              <div className="text-sm text-muted-foreground">Total Points</div>
            </CardContent>
          </Card>
        </div>

        {/* Mission Tabs */}
        <Tabs defaultValue="in-progress" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="in-progress">In Progress ({inProgressMissions.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({completedMissions.length})</TabsTrigger>
            <TabsTrigger value="available">Available ({availableMissions.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="in-progress" className="mt-6">
            {inProgressMissions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {inProgressMissions.map((mission) => (
                  <Card key={mission.id} className="relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600"></div>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{mission.title}</CardTitle>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline">{mission.difficulty}</Badge>
                            <Badge variant="secondary">{mission.category}</Badge>
                          </div>
                        </div>
                        <Clock className="h-5 w-5 text-orange-500" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{mission.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span>Progress</span>
                            <span>{mission.progress}%</span>
                          </div>
                          <Progress value={mission.progress} className="h-2" />
                        </div>
                        
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">⏱️ {mission.timeEstimate}</span>
                          <span className="font-medium text-primary">+{mission.points} pts</span>
                        </div>
                      </div>
                      
                      <Button className="w-full mt-4" onClick={() => handleStartMission(mission.id)}>
                        Continue Mission
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No missions in progress</h3>
                  <p className="text-muted-foreground mb-4">Start a new mission to begin your sustainable farming journey!</p>
                  <Button onClick={() => navigate('/')}>Browse Available Missions</Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            {completedMissions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedMissions.map((mission) => (
                  <Card key={mission.id} className="relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-green-600"></div>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{mission.title}</CardTitle>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline">{mission.difficulty}</Badge>
                            <Badge variant="secondary">{mission.category}</Badge>
                          </div>
                        </div>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{mission.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <Progress value={100} className="h-2" />
                        </div>
                        
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-green-600 font-medium">Completed {mission.completedDate}</span>
                          <span className="font-medium text-primary">+{mission.points} pts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <CheckCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No completed missions yet</h3>
                  <p className="text-muted-foreground mb-4">Complete your first mission to see it here!</p>
                  <Button onClick={() => navigate('/')}>Start Your First Mission</Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="available" className="mt-6">
            {availableMissions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableMissions.map((mission) => (
                  <MissionCard
                    key={mission.id}
                    title={mission.title}
                    description={mission.description}
                    category={mission.category}
                    difficulty={mission.difficulty}
                    points={mission.points}
                    progress={mission.progress}
                    timeEstimate={mission.timeEstimate}
                    onStartMission={() => handleStartMission(mission.id)}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Target className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">All missions started!</h3>
                  <p className="text-muted-foreground">You've started all available missions. Check back for new ones!</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default MyMissions;