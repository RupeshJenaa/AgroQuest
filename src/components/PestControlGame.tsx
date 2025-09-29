import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { X, Bug, Leaf, Droplets, Shield, CheckCircle, AlertCircle } from 'lucide-react';

interface Pest {
  id: string;
  name: string;
  type: 'aphid' | 'caterpillar' | 'mite' | 'whitefly' | 'thrip';
  icon: string;
  damage: number;
  position: { x: number; y: number };
  health: number;
  maxHealth: number;
}

interface Treatment {
  id: string;
  name: string;
  icon: React.ReactNode;
  effectiveness: Record<string, number>; // pest type -> damage
  cost: number;
  description: string;
  organic: boolean;
}

interface PestControlGameProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

const treatments: Treatment[] = [
  {
    id: 'neem',
    name: 'Neem Oil',
    icon: <Leaf className="h-4 w-4" />,
    effectiveness: { aphid: 80, mite: 70, whitefly: 75, caterpillar: 60, thrip: 65 },
    cost: 10,
    description: 'Natural oil that disrupts pest feeding',
    organic: true,
  },
  {
    id: 'soap',
    name: 'Insecticidal Soap',
    icon: <Droplets className="h-4 w-4" />,
    effectiveness: { aphid: 90, mite: 85, whitefly: 80, caterpillar: 30, thrip: 70 },
    cost: 8,
    description: 'Soap solution that damages soft-bodied insects',
    organic: true,
  },
  {
    id: 'btk',
    name: 'Bacillus thuringiensis',
    icon: <Shield className="h-4 w-4" />,
    effectiveness: { caterpillar: 95, aphid: 10, mite: 5, whitefly: 15, thrip: 20 },
    cost: 15,
    description: 'Bacterial pesticide specific to caterpillars',
    organic: true,
  },
  {
    id: 'predators',
    name: 'Beneficial Insects',
    icon: <Bug className="h-4 w-4" />,
    effectiveness: { aphid: 85, mite: 60, whitefly: 70, caterpillar: 40, thrip: 55 },
    cost: 20,
    description: 'Release ladybugs and lacewings',
    organic: true,
  },
];

const pestTypes = [
  { type: 'aphid', name: 'Aphids', icon: '🐛', color: 'text-green-600' },
  { type: 'caterpillar', name: 'Caterpillars', icon: '🐛', color: 'text-yellow-600' },
  { type: 'mite', name: 'Spider Mites', icon: '🕷️', color: 'text-red-600' },
  { type: 'whitefly', name: 'Whiteflies', icon: '🦟', color: 'text-blue-600' },
  { type: 'thrip', name: 'Thrips', icon: '🪲', color: 'text-purple-600' },
];

export const PestControlGame: React.FC<PestControlGameProps> = ({ onComplete, onClose }) => {
  const [gameState, setGameState] = useState<'playing' | 'completed' | 'failed'>('playing');
  const [score, setScore] = useState(0);
  const [budget, setBudget] = useState(100);
  const [cropHealth, setCropHealth] = useState(100);
  const [round, setRound] = useState(1);
  const [pests, setPests] = useState<Pest[]>([]);
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameLog, setGameLog] = useState<string[]>([]);
  const [pestsEliminated, setPestsEliminated] = useState(0);
  const [organicBonus, setOrganicBonus] = useState(0);

  // Generate random pests
  const generatePests = (roundNumber: number) => {
    const numPests = Math.min(3 + roundNumber, 8);
    const newPests: Pest[] = [];
    
    for (let i = 0; i < numPests; i++) {
      const pestType = pestTypes[Math.floor(Math.random() * pestTypes.length)];
      const maxHealth = 50 + (roundNumber * 10);
      
      newPests.push({
        id: `pest-${i}-${Date.now()}`,
        name: pestType.name,
        type: pestType.type as any,
        icon: pestType.icon,
        damage: 5 + (roundNumber * 2),
        position: {
          x: Math.random() * 80 + 10,
          y: Math.random() * 60 + 20,
        },
        health: maxHealth,
        maxHealth: maxHealth,
      });
    }
    
    setPests(newPests);
  };

  // Initialize game
  useEffect(() => {
    generatePests(1);
    addToLog('🌱 New pest infestation detected! Choose your organic treatments wisely.');
  }, []);

  // Game timer
  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameState === 'playing') {
      endGame();
    }
  }, [timeLeft, gameState]);

  // Pest damage over time
  useEffect(() => {
    if (gameState === 'playing') {
      const damageTimer = setInterval(() => {
        setPests(currentPests => {
          if (currentPests.length === 0) return currentPests;
          
          const totalDamage = currentPests.reduce((sum, pest) => sum + pest.damage, 0);
          setCropHealth(health => {
            const newHealth = Math.max(0, health - totalDamage * 0.5);
            if (newHealth <= 0) {
              setGameState('failed');
            }
            return newHealth;
          });
          
          return currentPests;
        });
      }, 2000);

      return () => clearInterval(damageTimer);
    }
  }, [gameState, pests]);

  const addToLog = (message: string) => {
    setGameLog(prev => [message, ...prev.slice(0, 4)]);
  };

  const applyTreatment = (pest: Pest, treatment: Treatment) => {
    if (budget < treatment.cost) {
      addToLog(`❌ Not enough budget for ${treatment.name}!`);
      return;
    }

    const effectiveness = treatment.effectiveness[pest.type] || 0;
    const damage = Math.floor((effectiveness / 100) * pest.health);
    
    setBudget(prev => prev - treatment.cost);
    
    setPests(currentPests => 
      currentPests.map(p => {
        if (p.id === pest.id) {
          const newHealth = Math.max(0, p.health - damage);
          
          if (newHealth === 0) {
            setPestsEliminated(prev => prev + 1);
            setScore(prev => prev + 50 + (treatment.organic ? 25 : 0));
            if (treatment.organic) {
              setOrganicBonus(prev => prev + 25);
            }
            addToLog(`✅ ${pest.name} eliminated with ${treatment.name}!`);
          } else {
            addToLog(`🎯 ${treatment.name} damaged ${pest.name} (${damage} damage)`);
          }
          
          return { ...p, health: newHealth };
        }
        return p;
      }).filter(p => p.health > 0)
    );

    setSelectedTreatment(null);
  };

  const nextRound = () => {
    if (pests.length === 0) {
      const roundBonus = round * 100;
      const healthBonus = Math.floor(cropHealth * 2);
      const timeBonus = timeLeft * 5;
      
      setScore(prev => prev + roundBonus + healthBonus + timeBonus);
      
      if (round >= 3) {
        setGameState('completed');
        const finalScore = score + roundBonus + healthBonus + timeBonus + organicBonus;
        addToLog(`🎉 Game completed! Final score: ${finalScore}`);
        return;
      }
      
      setRound(prev => prev + 1);
      generatePests(round + 1);
      setBudget(prev => prev + 50);
      setTimeLeft(60);
      addToLog(`🌟 Round ${round + 1} started! Budget increased by $50.`);
    }
  };

  const endGame = () => {
    setGameState(cropHealth > 0 ? 'completed' : 'failed');
    addToLog(cropHealth > 0 ? '🎉 Time\'s up! Game completed!' : '💀 Crop destroyed! Game over!');
  };

  const handleComplete = () => {
    const finalScore = score + organicBonus;
    onComplete(finalScore);
  };

  useEffect(() => {
    if (pests.length === 0 && gameState === 'playing') {
      nextRound();
    }
  }, [pests.length]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Bug className="h-6 w-6" />
              Natural Pest Control Challenge
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20">
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{score}</div>
              <div className="text-sm opacity-90">Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">${budget}</div>
              <div className="text-sm opacity-90">Budget</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{cropHealth}%</div>
              <div className="text-sm opacity-90">Crop Health</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{timeLeft}s</div>
              <div className="text-sm opacity-90">Time Left</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{round}/3</div>
              <div className="text-sm opacity-90">Round</div>
            </div>
          </div>
          
          <Progress value={cropHealth} className="mt-2 bg-white/20" />
        </CardHeader>

        <CardContent className="p-6">
          {gameState === 'playing' && (
            <>
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Available Organic Treatments</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {treatments.map(treatment => (
                    <Button
                      key={treatment.id}
                      variant={selectedTreatment?.id === treatment.id ? "default" : "outline"}
                      onClick={() => setSelectedTreatment(treatment)}
                      disabled={budget < treatment.cost}
                      className="h-auto p-3 flex flex-col items-center gap-2"
                    >
                      {treatment.icon}
                      <span className="text-xs text-center">{treatment.name}</span>
                      <span className="text-xs font-bold">${treatment.cost}</span>
                    </Button>
                  ))}
                </div>
                
                {selectedTreatment && (
                  <div className="mt-3 p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      {selectedTreatment.icon}
                      <span className="font-medium">{selectedTreatment.name}</span>
                      <Badge variant="secondary">Organic</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedTreatment.description}</p>
                    <p className="text-sm mt-1">💡 Click on pests to apply treatment</p>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Pest Infestation - Round {round}</h3>
                <div className="relative bg-green-50 dark:bg-green-950/20 border-2 border-green-200 dark:border-green-800 rounded-lg h-64 overflow-hidden">
                  {pests.map(pest => (
                    <div
                      key={pest.id}
                      className={`absolute cursor-pointer transform hover:scale-110 transition-transform ${
                        selectedTreatment ? 'hover:ring-2 hover:ring-blue-400' : 'cursor-not-allowed'
                      }`}
                      style={{
                        left: `${pest.position.x}%`,
                        top: `${pest.position.y}%`,
                      }}
                      onClick={() => selectedTreatment && applyTreatment(pest, selectedTreatment)}
                    >
                      <div className="bg-white dark:bg-gray-800 rounded-lg p-2 shadow-lg border">
                        <div className="text-2xl mb-1">{pest.icon}</div>
                        <div className="text-xs font-medium">{pest.name}</div>
                        <Progress 
                          value={(pest.health / pest.maxHealth) * 100} 
                          className="h-1 mt-1"
                        />
                        <div className="text-xs text-muted-foreground">
                          {pest.health}/{pest.maxHealth}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {pests.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-2" />
                        <p className="text-lg font-semibold text-green-600">All pests eliminated!</p>
                        <p className="text-sm text-muted-foreground">Preparing next round...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Game Statistics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Pests Eliminated:</span>
                      <span className="font-medium">{pestsEliminated}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Organic Bonus:</span>
                      <span className="font-medium text-green-600">+{organicBonus}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Remaining Pests:</span>
                      <span className="font-medium">{pests.length}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Activity Log</h4>
                  <div className="bg-muted rounded-lg p-3 h-32 overflow-y-auto">
                    {gameLog.map((entry, index) => (
                      <div key={index} className="text-sm mb-1">
                        {entry}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {gameState === 'completed' && (
            <div className="text-center space-y-4">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
              <h3 className="text-2xl font-bold text-green-600">Mission Accomplished!</h3>
              <p className="text-lg">You've successfully controlled the pest outbreak using organic methods!</p>
              
              <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span>Base Score:</span>
                  <span className="font-bold">{score - organicBonus}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Organic Bonus:</span>
                  <span className="font-bold">+{organicBonus}</span>
                </div>
                <div className="border-t pt-2 flex justify-between text-lg font-bold">
                  <span>Final Score:</span>
                  <span>{score + organicBonus}</span>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>🌱 You eliminated {pestsEliminated} pests using only organic methods!</p>
                <p>🎯 Final crop health: {cropHealth}%</p>
                <p>💚 Your sustainable approach earned you bonus points!</p>
              </div>
              
              <Button onClick={handleComplete} className="bg-green-600 hover:bg-green-700">
                Complete Mission (+{score + organicBonus} points)
              </Button>
            </div>
          )}

          {gameState === 'failed' && (
            <div className="text-center space-y-4">
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto" />
              <h3 className="text-2xl font-bold text-red-600">Mission Failed</h3>
              <p className="text-lg">The pests have overwhelmed your crops!</p>
              
              <div className="bg-red-50 dark:bg-red-950/20 rounded-lg p-4">
                <p className="text-red-600 font-medium">Final Score: {score}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  💡 Tip: Apply treatments early and use the most effective treatment for each pest type!
                </p>
              </div>
              
              <div className="flex gap-3 justify-center">
                <Button onClick={() => window.location.reload()} variant="outline">
                  Try Again
                </Button>
                <Button onClick={() => onComplete(score)}>
                  Continue (+{score} points)
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};