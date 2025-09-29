"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Droplets, Target, Trophy, RotateCcw, CheckCircle, Beaker, X } from "lucide-react"

interface SoilSpot {
  id: string
  x: number
  y: number
  ph: number
  tested: boolean
  crop: string
  description: string
}

interface SoilPHGameProps {
  onComplete: (score: number) => void
  onClose: () => void
}

export const SoilPHGame = ({ onComplete, onClose }: SoilPHGameProps) => {
  const [gameState, setGameState] = useState<"intro" | "playing" | "complete">("intro")
  const [score, setScore] = useState(0)
  const [testsRemaining, setTestsRemaining] = useState(5)
  const [currentSpot, setCurrentSpot] = useState<SoilSpot | null>(null)
  const [isTestingAnimation, setIsTestingAnimation] = useState(false)
  const [correctTests, setCorrectTests] = useState(0)
  const [timeLeft, setTimeLeft] = useState(120) // 2 minutes

  // Generate random soil spots with different pH levels
  const [soilSpots] = useState<SoilSpot[]>(() => [
    {
      id: "spot1",
      x: 15,
      y: 25,
      ph: 5.5,
      tested: false,
      crop: "Blueberries",
      description: "Acidic soil - perfect for acid-loving plants",
    },
    {
      id: "spot2",
      x: 35,
      y: 40,
      ph: 7.0,
      tested: false,
      crop: "Tomatoes",
      description: "Neutral soil - ideal for most vegetables",
    },
    {
      id: "spot3",
      x: 60,
      y: 30,
      ph: 8.2,
      tested: false,
      crop: "Asparagus",
      description: "Alkaline soil - good for certain crops",
    },
    {
      id: "spot4",
      x: 80,
      y: 45,
      ph: 6.5,
      tested: false,
      crop: "Corn",
      description: "Slightly acidic - great for grains",
    },
    {
      id: "spot5",
      x: 25,
      y: 60,
      ph: 4.8,
      tested: false,
      crop: "Potatoes",
      description: "Very acidic - needs lime treatment",
    },
    {
      id: "spot6",
      x: 70,
      y: 65,
      ph: 7.5,
      tested: false,
      crop: "Lettuce",
      description: "Slightly alkaline - good for leafy greens",
    },
  ])

  // Timer countdown
  useEffect(() => {
    if (gameState === "playing" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && gameState === "playing") {
      handleGameComplete()
    }
  }, [timeLeft, gameState])

  const startGame = () => {
    setGameState("playing")
    setScore(0)
    setTestsRemaining(5)
    setCorrectTests(0)
    setTimeLeft(120)
    // Reset all spots
    soilSpots.forEach((spot) => (spot.tested = false))
  }

  const testSoil = async (spot: SoilSpot) => {
    if (testsRemaining <= 0 || spot.tested) return

    setCurrentSpot(spot)
    setIsTestingAnimation(true)

    // Simulate testing animation
    setTimeout(() => {
      spot.tested = true
      setTestsRemaining((prev) => prev - 1)

      // Calculate score based on pH interpretation accuracy
      let points = 0
      if (spot.ph < 6.0) {
        points = 30 // Acidic soil identified
      } else if (spot.ph >= 6.0 && spot.ph <= 7.5) {
        points = 50 // Neutral soil - highest points
      } else {
        points = 25 // Alkaline soil identified
      }

      setScore((prev) => prev + points)
      setCorrectTests((prev) => prev + 1)
      setIsTestingAnimation(false)

      // Check if game should end
      if (testsRemaining <= 1) {
        setTimeout(() => handleGameComplete(), 1500)
      }
    }, 2000)
  }

  const handleGameComplete = () => {
    setGameState("complete")
    onComplete(score)
  }

  const getPHColor = (ph: number) => {
    if (ph < 6.0) return "ph-indicator-acidic"
    if (ph <= 7.5) return "ph-indicator-neutral"
    return "ph-indicator-alkaline"
  }

  const getPHLabel = (ph: number) => {
    if (ph < 6.0) return "Acidic"
    if (ph <= 7.5) return "Neutral"
    return "Alkaline"
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (gameState === "intro") {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center">
              <Beaker className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-balance">Soil pH Testing Challenge</CardTitle>
            <CardDescription className="text-lg">
              Test different soil spots to learn about pH levels and their impact on crop growth
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                <div className="w-8 h-8 mx-auto mb-2 ph-indicator-acidic rounded-full"></div>
                <h4 className="font-semibold text-red-800">Acidic (pH &lt; 6.0)</h4>
                <p className="text-sm text-red-600">Good for blueberries, potatoes</p>
              </div>
              <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                <div className="w-8 h-8 mx-auto mb-2 ph-indicator-neutral rounded-full"></div>
                <h4 className="font-semibold text-green-800">Neutral (pH 6.0-7.5)</h4>
                <p className="text-sm text-green-600">Ideal for most vegetables</p>
              </div>
              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <div className="w-8 h-8 mx-auto mb-2 ph-indicator-alkaline rounded-full"></div>
                <h4 className="font-semibold text-blue-800">Alkaline (pH &gt; 7.5)</h4>
                <p className="text-sm text-blue-600">Good for asparagus, spinach</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h4 className="font-semibold text-amber-800 mb-2">How to Play:</h4>
              <ul className="text-sm text-amber-700 space-y-1">
                <li>• Click on soil spots in the field to test their pH</li>
                <li>• You have 5 tests and 2 minutes to complete the challenge</li>
                <li>• Learn which crops grow best in different pH levels</li>
                <li>• Earn points for each successful soil test</li>
              </ul>
            </div>

            <div className="flex gap-3 justify-center">
              <Button onClick={onClose} variant="outline">
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button
                onClick={startGame}
                className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800"
              >
                <Target className="h-4 w-4 mr-2" />
                Start Testing
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameState === "complete") {
    const finalGrade = score >= 200 ? "Excellent" : score >= 150 ? "Good" : score >= 100 ? "Fair" : "Needs Practice"
    const gradeColor =
      score >= 200
        ? "text-green-600"
        : score >= 150
          ? "text-blue-600"
          : score >= 100
            ? "text-yellow-600"
            : "text-red-600"

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold">Mission Complete!</CardTitle>
            <CardDescription>You've successfully completed the Soil pH Testing Challenge</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">{score} Points</div>
              <div className={`text-xl font-semibold ${gradeColor}`}>{finalGrade}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{correctTests}</div>
                <div className="text-sm text-blue-800">Tests Completed</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{formatTime(120 - timeLeft)}</div>
                <div className="text-sm text-green-800">Time Used</div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">What You Learned:</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Different crops prefer different pH levels</li>
                <li>• Soil testing is crucial for optimal crop growth</li>
                <li>• pH affects nutrient availability in soil</li>
                <li>• Regular testing helps maintain soil health</li>
              </ul>
            </div>

            <div className="flex gap-3 justify-center">
              <Button onClick={startGame} variant="outline">
                <RotateCcw className="h-4 w-4 mr-2" />
                Play Again
              </Button>
              <Button
                onClick={onClose}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Continue
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold">Soil pH Testing Game</CardTitle>
              <CardDescription>Click on soil spots to test their pH levels</CardDescription>
            </div>
            <Button onClick={onClose} variant="ghost" size="sm">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Game Stats */}
          <div className="grid grid-cols-4 gap-4 mt-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">{score}</div>
              <div className="text-xs text-muted-foreground">Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{testsRemaining}</div>
              <div className="text-xs text-muted-foreground">Tests Left</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{correctTests}</div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${timeLeft < 30 ? "text-red-600" : "text-gray-600"}`}>
                {formatTime(timeLeft)}
              </div>
              <div className="text-xs text-muted-foreground">Time Left</div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Game Field */}
          <div className="relative h-96 grass-texture border-t border-b overflow-hidden">
            {/* Sky and grass background */}
            <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-green-200"></div>

            {/* Underground soil section */}
            <div className="absolute bottom-0 left-0 right-0 h-48 soil-texture bg-gradient-to-b from-amber-800 via-amber-900 to-amber-950">
              {/* Soil layers */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-green-600"></div>
              <div className="absolute top-2 left-0 right-0 h-1 bg-amber-700"></div>

              {/* Soil spots */}
              {soilSpots.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => testSoil(spot)}
                  disabled={spot.tested || testsRemaining <= 0 || isTestingAnimation}
                  className={`absolute w-8 h-8 rounded-full border-2 border-white/50 transition-all duration-300 hover:scale-110 ${
                    spot.tested
                      ? `${getPHColor(spot.ph)} cursor-default`
                      : "bg-amber-600 hover:bg-amber-500 cursor-pointer animate-bounce-gentle"
                  } ${isTestingAnimation && currentSpot?.id === spot.id ? "animate-soil-test" : ""}`}
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {spot.tested && (
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white rounded px-2 py-1 text-xs font-bold shadow-lg whitespace-nowrap">
                      pH {spot.ph}
                    </div>
                  )}
                  {!spot.tested && <Droplets className="h-4 w-4 text-white mx-auto" />}
                </button>
              ))}

              {/* Testing animation overlay */}
              {isTestingAnimation && currentSpot && (
                <div
                  className="absolute w-16 h-16 border-4 border-yellow-400 rounded-full animate-ping"
                  style={{
                    left: `${currentSpot.x}%`,
                    top: `${currentSpot.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              )}
            </div>

            {/* Instructions overlay */}
            <div className="absolute top-4 left-4 bg-white/90 rounded-lg p-3 max-w-xs">
              <div className="flex items-center gap-2 mb-2">
                <Beaker className="h-4 w-4 text-amber-600" />
                <span className="font-semibold text-sm">Testing Instructions</span>
              </div>
              <p className="text-xs text-gray-600">
                Click the glowing soil spots to test their pH levels. Each test reveals the soil's acidity and suitable
                crops.
              </p>
            </div>
          </div>

          {/* Current test results */}
          {currentSpot && currentSpot.tested && (
            <div className="p-4 bg-gradient-to-r from-amber-50 to-green-50 border-t">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full ${getPHColor(currentSpot.ph)} flex items-center justify-center`}
                >
                  <span className="text-white font-bold text-sm">pH {currentSpot.ph}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">
                    {getPHLabel(currentSpot.ph)} Soil - Perfect for {currentSpot.crop}
                  </h4>
                  <p className="text-sm text-gray-600">{currentSpot.description}</p>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  +{currentSpot.ph < 6.0 ? 30 : currentSpot.ph <= 7.5 ? 50 : 25} points
                </Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
