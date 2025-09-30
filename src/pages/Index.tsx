"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { UserProfile } from "@/components/UserProfile"
import { supabase } from "@/integrations/supabase/client"
import type { Session, AuthChangeEvent } from "@supabase/supabase-js"
import { HeroSection } from "@/components/HeroSection"
import { MissionCard } from "@/components/MissionCard"
import { ProgressDashboard } from "@/components/ProgressDashboard"
import { LeaderboardCard } from "@/components/LeaderboardCard"
import { SoilPHGame } from "@/components/SoilPHGame"
import { PestControlGame } from "@/components/PestControlGame"
import { LearningResource } from "@/components/LearningResource"
import { ClimateInsights } from "@/components/ClimateInsights"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sprout, Users, Trophy, BookOpen, Target } from "lucide-react"

const Index = () => {
  const [currentTab, setCurrentTab] = useState("dashboard")
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<any>(null)
  const [showGame, setShowGame] = useState(false)
  const [showPestGame, setShowPestGame] = useState(false)
  const [showLearningResource, setShowLearningResource] = useState(false)
  const [currentLearningResourceId, setCurrentLearningResourceId] = useState<string | null>(null)
  const [currentMission, setCurrentMission] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event: AuthChangeEvent, session) => {
      setSession(session)
      if (session?.user) {
        fetchProfile(session.user.id)
      } else {
        setProfile(null)
      }
    })

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session?.user) {
        fetchProfile(session.user.id)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase.from("profiles").select("*").eq("user_id", userId).single()

      if (error && error.code !== "PGRST116") {
        console.error("Error fetching profile:", error)
        return
      }

      setProfile(data)
    } catch (error) {
      console.error("Error in fetchProfile:", error)
    }
  }

  const getDisplayName = () => {
    if (!session?.user) return "Farmer"
    return profile?.full_name || session.user.email?.split("@")[0] || "Farmer"
  }

  const userProgress = {
    sustainabilityScore: 78,
    totalMissions: 12,
    completedMissions: 9,
    totalPoints: 2350,
    badges: [
      {
        id: "soil-health",
        name: "Soil Health Guru",
        description: "Complete 5 soil missions",
        type: "gold" as const,
        earned: true,
      },
      {
        id: "water-saver",
        name: "Water Saver",
        description: "Save 500L of water",
        type: "silver" as const,
        earned: true,
      },
      {
        id: "ipm-master",
        name: "IPM Master",
        description: "Use organic pesticides",
        type: "bronze" as const,
        earned: true,
      },
      {
        id: "community-leader",
        name: "Community Leader",
        description: "Help 10 other farmers",
        type: "gold" as const,
        earned: false,
      },
      {
        id: "pioneer",
        name: "Pioneer",
        description: "First to try new practice",
        type: "silver" as const,
        earned: false,
      },
      {
        id: "mentor",
        name: "Mentor",
        description: "Teach 5 sustainable practices",
        type: "bronze" as const,
        earned: false,
      },
    ],
    weeklyGoal: {
      target: 5,
      current: 3,
    },
  }

  const availableMissions = [
    {
      id: "soil-ph-test",
      title: "Soil pH Testing Mission",
      description: "Test your soil pH and learn how to adjust it naturally for optimal crop growth.",
      category: "soil" as const,
      difficulty: "beginner" as const,
      points: 150,
      timeEstimate: "2 hours",
      progress: 0,
    },
    {
      id: "drip-irrigation",
      title: "Smart Water Management",
      description: "Implement alternate wetting and drying technique to save water while maintaining yield.",
      category: "water" as const,
      difficulty: "intermediate" as const,
      points: 200,
      timeEstimate: "1 week",
      progress: 45,
    },
    {
      id: "organic-pest-control",
      title: "Natural Pest Control",
      description: "Create and apply neem oil solution to control pests without harmful chemicals.",
      category: "ipm" as const,
      difficulty: "beginner" as const,
      points: 175,
      timeEstimate: "3 hours",
      progress: 0,
    },
    {
      id: "companion-planting",
      title: "Companion Planting Challenge",
      description: "Plant legumes alongside your main crop to improve soil nitrogen and reduce fertilizer needs.",
      category: "soil" as const,
      difficulty: "intermediate" as const,
      points: 250,
      timeEstimate: "4 hours",
      progress: 0,
    },
    {
      id: "farmer-group",
      title: "Share Knowledge",
      description: "Share your sustainable farming experience with 3 neighboring farmers.",
      category: "community" as const,
      difficulty: "beginner" as const,
      points: 100,
      timeEstimate: "2 days",
      progress: 33,
    },
    {
      id: "composting",
      title: "Master Composting",
      description: "Create nutrient-rich compost from farm waste and kitchen scraps.",
      category: "soil" as const,
      difficulty: "advanced" as const,
      points: 300,
      timeEstimate: "2 weeks",
      progress: 0,
    },
  ]

  const leaderboardData = [
    {
      id: "farmer1",
      name: "Rajesh Kumar",
      score: 4250,
      missions: 15,
      rank: 1,
      region: "Punjab",
    },
    {
      id: "farmer2",
      name: "Priya Sharma",
      score: 3890,
      missions: 14,
      rank: 2,
      region: "Haryana",
    },
    {
      id: "farmer3",
      name: "Mahesh Patel",
      score: 3456,
      missions: 12,
      rank: 3,
      region: "Gujarat",
    },
    {
      id: "farmer4",
      name: "Sunita Yadav",
      score: 3200,
      missions: 11,
      rank: 4,
      region: "Uttar Pradesh",
    },
    {
      id: "farmer5",
      name: "Arjun Singh",
      score: 2950,
      missions: 10,
      rank: 5,
      region: "Rajasthan",
    },
  ]

  const handleGetStarted = () => {
    setCurrentTab("missions")
    const element = document.getElementById("missions-section")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  const handleLearnMore = () => {
    setCurrentTab("about")
  }

  const handleStartMission = (missionId: string) => {
    if (missionId === "soil-ph-test") {
      setCurrentMission(missionId)
      setShowGame(true)
    } else if (missionId === "organic-pest-control") {
      setCurrentMission(missionId)
      setShowPestGame(true)
    } else {
      alert("Mission started! In a real app, this would navigate to the mission details page.")
    }
  }

  const handleGameComplete = (score: number) => {
    console.log(`[v0] Game completed with score: ${score}`)
    setShowGame(false)
    setCurrentMission(null)
    alert(`Congratulations! You earned ${score} points in the Soil pH Testing Challenge!`)
  }

  const handleGameClose = () => {
    setShowGame(false)
    setShowPestGame(false)
    setCurrentMission(null)
  }

  const handleLearningResourceStart = (resourceId: string) => {
    setCurrentLearningResourceId(resourceId)
    setShowLearningResource(true)
  }

  const handleLearningResourceComplete = (score: number) => {
    console.log(`Learning resource completed with score: ${score}`)
    setShowLearningResource(false)
    setCurrentLearningResourceId(null)
    alert(`Congratulations! You completed the learning module and earned ${score} points!`)
  }

  const handleLearningResourceClose = () => {
    setShowLearningResource(false)
    setCurrentLearningResourceId(null)
  }

  const handlePestGameComplete = (score: number) => {
    console.log(`[v0] Pest Control Game completed with score: ${score}`)
    setShowPestGame(false)
    setCurrentMission(null)
    alert(`Congratulations! You earned ${score} points in the Natural Pest Control Challenge!`)
  }

  if (currentTab === "dashboard") {
    return (
      <div className="min-h-screen bg-background">
        <HeroSection onGetStarted={handleGetStarted} onLearnMore={handleLearnMore} />

        <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-2">
                <Sprout className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-foreground">AgriQuest</span>
              </div>

              <div className="hidden md:flex items-center gap-6">
                <Button variant="ghost" onClick={() => navigate("/dashboard")}>
                  Dashboard
                </Button>
                <Button variant="ghost" onClick={() => setCurrentTab("missions")}>
                  Missions
                </Button>
                <Button variant="ghost" onClick={() => setCurrentTab("community")}>
                  Community
                </Button>
                <Button variant="ghost" onClick={() => navigate("/learning")}>
                  Learning
                </Button>
                <Button variant="ghost" onClick={() => setCurrentTab("about")}>
                  About
                </Button>
              </div>

              <div className="flex items-center gap-3">
                {session ? (
                  <UserProfile />
                ) : (
                  <Button variant="outline" size="sm" onClick={() => navigate("/auth")}>
                    Sign In
                  </Button>
                )}
                <Button variant="nature" size="sm">
                  <Users className="h-4 w-4 mr-2" />
                  Join Community
                </Button>
              </div>
            </div>
          </div>
        </nav>

        <section className="bg-gradient-primary py-8 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold">10,000+</div>
                <div className="text-white/80">Active Farmers</div>
              </div>
              <div>
                <div className="text-2xl font-bold">50,000+</div>
                <div className="text-white/80">Missions Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold">15M+</div>
                <div className="text-white/80">Points Earned</div>
              </div>
              <div>
                <div className="text-2xl font-bold">85%</div>
                <div className="text-white/80">Improved Sustainability</div>
              </div>
            </div>
          </div>
        </section>

        <main className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {getDisplayName()}! 👨‍🌾</h1>
            <p className="text-muted-foreground">Continue your journey towards sustainable farming excellence.</p>
          </div>

          <ProgressDashboard {...userProgress} />

          <section id="missions-section" className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Featured Missions</h2>
              <Button variant="outline" onClick={() => setCurrentTab("missions")}>
                <Target className="h-4 w-4 mr-2" />
                View All Missions
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableMissions.slice(0, 3).map((mission) => (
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
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <LeaderboardCard
              title="Regional Leaderboard"
              entries={leaderboardData}
              currentUserRank={8}
              currentUserScore={2350}
            />

            <Card className="shadow-soft">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <CardTitle className="text-foreground">Learning Resources</CardTitle>
                </div>
                <CardDescription>Enhance your farming knowledge with these resources</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div 
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => handleLearningResourceStart('soil-health')}
                  >
                    <div className="w-10 h-10 bg-gradient-nature rounded-lg flex items-center justify-center">
                      <Sprout className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Soil Health Fundamentals</h4>
                      <p className="text-sm text-muted-foreground">5 min read • Interactive learning</p>
                    </div>
                  </div>

                  <div 
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => handleLearningResourceStart('water-conservation')}
                  >
                    <div className="w-10 h-10 bg-gradient-sky rounded-lg flex items-center justify-center">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Water Conservation Techniques</h4>
                      <p className="text-sm text-muted-foreground">8 min read • Interactive learning</p>
                    </div>
                  </div>

                  <div 
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => handleLearningResourceStart('pest-management')}
                  >
                    <div className="w-10 h-10 bg-gradient-earth rounded-lg flex items-center justify-center">
                      <Trophy className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Organic Pest Management</h4>
                      <p className="text-sm text-muted-foreground">12 min read • Interactive learning</p>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full bg-transparent" onClick={() => navigate('/learning')}>
                  View All Resources
                </Button>
              </CardContent>
            </Card>
          </section>

          {/* Climate Insights Section */}
          <section className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Local Climate Insights</h2>
              <Button variant="outline" onClick={() => navigate('/climate')}>
                <Target className="h-4 w-4 mr-2" />
                View Full Climate Data
              </Button>
            </div>
            
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-primary" />
                  Weather-Based Farming Recommendations
                </CardTitle>
                <CardDescription>Real-time insights to optimize your farming decisions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                      <Trophy className="h-5 w-5" />
                      <span className="font-medium">Rain Alert</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Rain expected tomorrow — reduce irrigation by 70%</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
                      <Sprout className="h-5 w-5" />
                      <span className="font-medium">Planting Conditions</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Perfect conditions for transplanting this weekend</p>
                  </div>
                  
                  <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                    <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 mb-2">
                      <Target className="h-5 w-5" />
                      <span className="font-medium">Harvest Window</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Dry conditions next week ideal for grain harvest</p>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full mt-4" onClick={() => navigate('/climate')}>
                  Get Detailed Weather Insights
                </Button>
              </CardContent>
            </Card>
          </section>
        </main>

        {showGame && <SoilPHGame onComplete={handleGameComplete} onClose={handleGameClose} />}
        {showPestGame && <PestControlGame onComplete={handlePestGameComplete} onClose={handleGameClose} />}
        {showLearningResource && currentLearningResourceId && (
          <LearningResource 
            resourceId={currentLearningResourceId}
            onComplete={handleLearningResourceComplete} 
            onClose={handleLearningResourceClose} 
          />
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Sprout className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">AgriQuest</span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <Button
                variant={currentTab === "dashboard" ? "default" : "ghost"}
                onClick={() => setCurrentTab("dashboard")}
              >
                Dashboard
              </Button>
              <Button
                variant={currentTab === "missions" ? "default" : "ghost"}
                onClick={() => setCurrentTab("missions")}
              >
                Missions
              </Button>
              <Button
                variant={currentTab === "community" ? "default" : "ghost"}
                onClick={() => setCurrentTab("community")}
              >
                Community
              </Button>
              <Button
                variant={currentTab === "learning" ? "default" : "ghost"}
                onClick={() => setCurrentTab("learning")}
              >
                Learning
              </Button>
              <Button variant={currentTab === "about" ? "default" : "ghost"} onClick={() => setCurrentTab("about")}>
                About
              </Button>
            </div>

            <div className="flex items-center gap-3">
              {session ? (
                <UserProfile />
              ) : (
                <Button variant="outline" size="sm" onClick={() => navigate("/auth")}>
                  Sign In
                </Button>
              )}
              <Button variant="nature" size="sm">
                <Users className="h-4 w-4 mr-2" />
                Join Community
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        {currentTab === "missions" && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Available Missions</h1>
              <p className="text-muted-foreground">
                Choose from various sustainable farming challenges to earn points and improve your skills.
              </p>
            </div>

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
          </div>
        )}

        {currentTab === "community" && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Community</h1>
              <p className="text-muted-foreground">
                Connect with fellow farmers and see who's leading the sustainable farming revolution.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <LeaderboardCard
                title="Global Leaderboard"
                entries={leaderboardData}
                currentUserRank={8}
                currentUserScore={2350}
              />
              <LeaderboardCard title="Monthly Champions" entries={leaderboardData.slice(0, 3)} />
            </div>
          </div>
        )}

        {currentTab === "learning" && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Learning Resources</h1>
              <p className="text-muted-foreground">
                Comprehensive interactive learning modules to enhance your agricultural knowledge and skills.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card 
                className="shadow-soft cursor-pointer hover:shadow-lg transition-shadow" 
                onClick={() => handleLearningResourceStart('soil-health')}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-nature rounded-lg flex items-center justify-center">
                      <Sprout className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-foreground">Soil Health Fundamentals</CardTitle>
                      <p className="text-sm text-muted-foreground">5 min • Interactive</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Learn the basics of soil health, testing methods, and natural improvement techniques. Includes practical knowledge checks.
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Beginner</Badge>
                    <Badge variant="outline">3 Sections</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="shadow-soft cursor-pointer hover:shadow-lg transition-shadow" 
                onClick={() => handleLearningResourceStart('water-conservation')}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-sky rounded-lg flex items-center justify-center">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-foreground">Water Conservation</CardTitle>
                      <p className="text-sm text-muted-foreground">8 min • Interactive</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Master efficient water management strategies including drip irrigation, mulching, and rainwater harvesting.
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Intermediate</Badge>
                    <Badge variant="outline">2 Sections</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="shadow-soft cursor-pointer hover:shadow-lg transition-shadow" 
                onClick={() => handleLearningResourceStart('pest-management')}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-earth rounded-lg flex items-center justify-center">
                      <Trophy className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-foreground">Organic Pest Management</CardTitle>
                      <p className="text-sm text-muted-foreground">12 min • Interactive</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Discover Integrated Pest Management (IPM) principles and organic control methods for sustainable farming.
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Advanced</Badge>
                    <Badge variant="outline">2 Sections</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {currentTab === "about" && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">About AgriQuest</h1>
              <p className="text-muted-foreground">
                Transforming agriculture through gamified learning and sustainable practices.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="text-foreground">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    To revolutionize farming education through interactive challenges that make sustainable practices
                    engaging, accessible, and rewarding for farmers across India.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="text-foreground">Our Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Over 10,000 farmers have improved their sustainability scores by 85% through our platform, leading
                    to better yields and environmental protection.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>

      {showGame && <SoilPHGame onComplete={handleGameComplete} onClose={handleGameClose} />}
      {showPestGame && <PestControlGame onComplete={handlePestGameComplete} onClose={handleGameClose} />}
      {showLearningResource && currentLearningResourceId && (
        <LearningResource 
          resourceId={currentLearningResourceId}
          onComplete={handleLearningResourceComplete} 
          onClose={handleLearningResourceClose} 
        />
      )}
    </div>
  )
}

export default Index
