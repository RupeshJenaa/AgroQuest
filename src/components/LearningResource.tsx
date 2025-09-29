import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  X, 
  BookOpen, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle, 
  Sprout,
  Droplets,
  Bug,
  Leaf,
  Target,
  Clock,
  Award
} from 'lucide-react';

interface LearningResourceProps {
  resourceId: string;
  onComplete: (score: number) => void;
  onClose: () => void;
}

interface LearningSection {
  id: string;
  title: string;
  content: string;
  duration: number; // in seconds
  quiz?: QuizQuestion[];
}

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const learningResources = {
  'soil-health': {
    title: 'Soil Health Fundamentals',
    description: 'Learn the basics of soil health and how to improve it naturally',
    icon: <Sprout className="h-6 w-6" />,
    estimatedTime: '5 min read',
    sections: [
      {
        id: 'intro',
        title: 'What is Soil Health?',
        content: `Soil health refers to the continued capacity of soil to function as a vital living ecosystem that sustains plants, animals, and humans. Healthy soil is the foundation of productive and sustainable agriculture.

Key characteristics of healthy soil include:
• Good soil structure and aggregation
• Adequate organic matter content (2-4%)
• Balanced nutrient availability
• Active biological community
• Proper pH levels (6.0-7.0 for most crops)
• Good water infiltration and retention

Healthy soil supports biodiversity, filters water, stores carbon, and provides essential nutrients for plant growth.`,
        duration: 60,
        quiz: [
          {
            id: 'q1',
            question: 'What is the ideal organic matter content for healthy soil?',
            options: ['0.5-1%', '2-4%', '6-8%', '10-12%'],
            correctAnswer: 1,
            explanation: '2-4% organic matter content is ideal for most agricultural soils, providing good structure and nutrient cycling.'
          }
        ]
      },
      {
        id: 'testing',
        title: 'Soil Testing and Assessment',
        content: `Regular soil testing is crucial for understanding your soil's current health status and making informed management decisions.

Essential soil tests include:

**pH Testing:**
• Measures soil acidity/alkalinity
• Affects nutrient availability
• Most crops prefer pH 6.0-7.0
• Test every 2-3 years

**Nutrient Analysis:**
• Nitrogen (N) - for leaf growth
• Phosphorus (P) - for root development
• Potassium (K) - for disease resistance
• Secondary nutrients: Calcium, Magnesium, Sulfur

**Organic Matter Content:**
• Indicates soil biological activity
• Affects water retention
• Improves soil structure

**Soil Compaction:**
• Use penetrometer or simple tools
• Check for hardpan layers
• Affects root penetration and water movement`,
        duration: 90,
        quiz: [
          {
            id: 'q2',
            question: 'How often should you test soil pH?',
            options: ['Every month', 'Every year', 'Every 2-3 years', 'Every 10 years'],
            correctAnswer: 2,
            explanation: 'Soil pH changes slowly, so testing every 2-3 years is sufficient for most agricultural situations.'
          }
        ]
      },
      {
        id: 'improvement',
        title: 'Improving Soil Health Naturally',
        content: `There are many organic and sustainable methods to improve soil health:

**Organic Matter Addition:**
• Compost - well-decomposed organic materials
• Manure - aged animal waste (6+ months)
• Crop residues - leave stubble and roots
• Green manures - cover crops incorporated into soil

**Cover Cropping:**
• Plant between main crop seasons
• Prevents erosion and nutrient loss
• Adds organic matter when incorporated
• Examples: crimson clover, winter rye, buckwheat

**Crop Rotation:**
• Breaks pest and disease cycles
• Different crops have different nutrient needs
• Legumes fix nitrogen naturally
• Improves soil structure diversity

**Reduced Tillage:**
• Minimizes soil disturbance
• Preserves soil structure
• Maintains beneficial organisms
• Reduces erosion risk

**Biological Amendments:**
• Mycorrhizal fungi inoculants
• Beneficial bacteria
• Compost tea applications
• Earthworm castings`,
        duration: 120,
        quiz: [
          {
            id: 'q3',
            question: 'Which practice helps fix nitrogen naturally in soil?',
            options: ['Adding chemical fertilizer', 'Growing legume cover crops', 'Deep tillage', 'Removing crop residues'],
            correctAnswer: 1,
            explanation: 'Legume cover crops like clover and peas have symbiotic bacteria that convert atmospheric nitrogen into plant-available forms.'
          }
        ]
      }
    ]
  },
  'water-conservation': {
    title: 'Water Conservation Techniques',
    description: 'Efficient water management strategies for sustainable farming',
    icon: <Droplets className="h-6 w-6" />,
    estimatedTime: '8 min read',
    sections: [
      {
        id: 'principles',
        title: 'Water Conservation Principles',
        content: `Water is a precious resource in agriculture. Efficient water use not only conserves this vital resource but also saves costs and improves crop performance.

**Core Principles:**
• Use the right amount of water at the right time
• Minimize water loss through evaporation and runoff
• Improve soil water-holding capacity
• Match water application to crop needs
• Monitor soil moisture levels

**Benefits of Water Conservation:**
• Reduced water costs
• Better root development
• Improved nutrient uptake
• Reduced disease pressure
• Environmental protection
• Increased farm profitability

**Water Cycle Understanding:**
• Precipitation and irrigation inputs
• Evapotranspiration losses
• Runoff and deep percolation
• Soil water storage capacity`,
        duration: 80,
        quiz: [
          {
            id: 'q1',
            question: 'What is the main benefit of reducing evaporation in farming?',
            options: ['Faster plant growth', 'More water available for plants', 'Better pest control', 'Improved soil pH'],
            correctAnswer: 1,
            explanation: 'Reducing evaporation means more water stays in the soil and remains available for plant uptake.'
          }
        ]
      },
      {
        id: 'techniques',
        title: 'Water-Saving Techniques',
        content: `**Drip Irrigation:**
• Delivers water directly to root zone
• 30-50% water savings vs. sprinkler systems
• Reduces weed growth
• Minimizes disease from wet foliage

**Mulching:**
• Organic mulches: straw, leaves, grass clippings
• Plastic mulches for warm-season crops
• Reduces evaporation by 50-70%
• Suppresses weeds and moderates soil temperature

**Soil Improvement:**
• Add organic matter to increase water retention
• Improve soil structure for better infiltration
• Reduce compaction to allow root penetration

**Rainwater Harvesting:**
• Collect and store rainfall
• Reduce dependency on irrigation
• Simple roof collection systems
• Pond and tank storage options

**Alternate Wetting and Drying (AWD):**
• Especially effective for rice cultivation
• Allows soil to dry between irrigations
• Reduces methane emissions
• Saves 15-30% water without yield loss`,
        duration: 100,
        quiz: [
          {
            id: 'q2',
            question: 'How much water can drip irrigation save compared to sprinkler systems?',
            options: ['10-20%', '30-50%', '60-80%', '90-95%'],
            correctAnswer: 1,
            explanation: 'Drip irrigation can save 30-50% water compared to sprinkler systems by delivering water directly to the root zone.'
          }
        ]
      }
    ]
  },
  'pest-management': {
    title: 'Organic Pest Management',
    description: 'Natural methods for controlling agricultural pests',
    icon: <Bug className="h-6 w-6" />,
    estimatedTime: '12 min read',
    sections: [
      {
        id: 'ipm-basics',
        title: 'Integrated Pest Management (IPM)',
        content: `Integrated Pest Management is a holistic approach that combines multiple strategies to manage pests effectively while minimizing environmental impact.

**IPM Principles:**
• Prevention is better than cure
• Monitor pest populations regularly
• Use economic thresholds for treatment decisions
• Combine multiple control methods
• Minimize pesticide resistance development

**IPM Pyramid (in order of preference):**
1. **Cultural Controls** - crop rotation, resistant varieties
2. **Biological Controls** - natural enemies, beneficial insects
3. **Mechanical Controls** - traps, barriers, cultivation
4. **Chemical Controls** - organic pesticides as last resort

**Economic Threshold:**
The pest density at which control measures should be applied to prevent economic loss. Not all pest presence requires treatment.

**Monitoring Methods:**
• Visual scouting and inspection
• Pheromone traps for insects
• Yellow sticky traps
• Regular field walks
• Weather-based disease prediction models`,
        duration: 90,
        quiz: [
          {
            id: 'q1',
            question: 'What is the first line of defense in IPM?',
            options: ['Chemical pesticides', 'Cultural controls', 'Biological controls', 'Mechanical traps'],
            correctAnswer: 1,
            explanation: 'Cultural controls like crop rotation and resistant varieties are the foundation of IPM and should be implemented first.'
          }
        ]
      },
      {
        id: 'organic-methods',
        title: 'Organic Control Methods',
        content: `**Biological Controls:**
• **Beneficial Insects:**
  - Ladybugs for aphid control
  - Lacewings for soft-bodied insects
  - Parasitic wasps for caterpillars
  - Predatory mites for spider mites

• **Microbial Pesticides:**
  - Bacillus thuringiensis (Bt) for caterpillars
  - Beauveria bassiana for various insects
  - Trichoderma for soil-borne diseases

**Organic Sprays:**
• **Neem Oil:** Disrupts insect feeding and development
• **Insecticidal Soap:** Damages soft-bodied insects
• **Diatomaceous Earth:** Physical damage to insects
• **Essential Oils:** Rosemary, peppermint for repelling pests

**Cultural Practices:**
• **Crop Rotation:** Breaks pest life cycles
• **Companion Planting:** Marigolds, basil repel pests
• **Sanitation:** Remove diseased plants promptly
• **Timing:** Plant when pest pressure is low

**Physical Barriers:**
• Row covers for flying insects
• Copper strips for slugs and snails
• Mulch to prevent soil-dwelling pests
• Reflective mulches to confuse aphids`,
        duration: 110,
        quiz: [
          {
            id: 'q2',
            question: 'Which biological control is most effective against caterpillars?',
            options: ['Ladybugs', 'Bacillus thuringiensis', 'Neem oil', 'Insecticidal soap'],
            correctAnswer: 1,
            explanation: 'Bacillus thuringiensis (Bt) is a bacterial pesticide that specifically targets caterpillars and is highly effective and organic.'
          }
        ]
      }
    ]
  }
};

export const LearningResource: React.FC<LearningResourceProps> = ({ 
  resourceId, 
  onComplete, 
  onClose 
}) => {
  const resource = learningResources[resourceId as keyof typeof learningResources];
  const [currentSection, setCurrentSection] = useState(0);
  const [readingProgress, setReadingProgress] = useState(0);
  const [isReading, setIsReading] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set());
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizResults, setQuizResults] = useState<Record<string, boolean>>({});
  const [totalScore, setTotalScore] = useState(0);

  if (!resource) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <p>Learning resource not found.</p>
            <Button onClick={onClose} className="mt-4">Close</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Auto-progress reading simulation
  React.useEffect(() => {
    if (!isReading) return;
    
    const section = resource.sections[currentSection];
    const interval = setInterval(() => {
      setReadingProgress(prev => {
        const newProgress = prev + 1;
        setTimeSpent(t => t + 1);
        
        if (newProgress >= section.duration) {
          setCompletedSections(prev => new Set([...prev, section.id]));
          setIsReading(false);
          setShowQuiz(true);
          return section.duration;
        }
        
        return newProgress;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isReading, currentSection]);

  const handleStartReading = () => {
    setIsReading(true);
    setReadingProgress(0);
  };

  const handlePauseReading = () => {
    setIsReading(false);
  };

  const handleQuizAnswer = (questionId: string, answerIndex: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleQuizSubmit = () => {
    const section = resource.sections[currentSection];
    if (!section.quiz) return;

    const results: Record<string, boolean> = {};
    let correctAnswers = 0;

    section.quiz.forEach(question => {
      const userAnswer = quizAnswers[question.id];
      const isCorrect = userAnswer === question.correctAnswer;
      results[question.id] = isCorrect;
      if (isCorrect) correctAnswers++;
    });

    setQuizResults(results);
    const sectionScore = (correctAnswers / section.quiz.length) * 100;
    setTotalScore(prev => prev + sectionScore);
    
    // Move to next section or complete
    setTimeout(() => {
      if (currentSection < resource.sections.length - 1) {
        setCurrentSection(prev => prev + 1);
        setShowQuiz(false);
        setQuizAnswers({});
        setQuizResults({});
      } else {
        // Complete learning module
        const finalScore = Math.round(totalScore + sectionScore);
        onComplete(finalScore);
      }
    }, 3000);
  };

  const section = resource.sections[currentSection];
  const progressPercent = (readingProgress / section.duration) * 100;
  const overallProgress = ((currentSection + (completedSections.has(section.id) ? 1 : 0)) / resource.sections.length) * 100;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              {resource.icon}
              {resource.title}
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20">
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{Math.round(overallProgress)}%</div>
              <div className="text-sm opacity-90">Overall Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{currentSection + 1}/{resource.sections.length}</div>
              <div className="text-sm opacity-90">Current Section</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}</div>
              <div className="text-sm opacity-90">Time Spent</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{Math.round(totalScore)}</div>
              <div className="text-sm opacity-90">Score</div>
            </div>
          </div>
          
          <Progress value={overallProgress} className="mt-2 bg-white/20" />
        </CardHeader>

        <CardContent className="p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">{section.title}</h2>
              <Badge variant="outline">
                Section {currentSection + 1} of {resource.sections.length}
              </Badge>
            </div>
            
            <Progress value={progressPercent} className="mb-4" />
            
            <div className="flex items-center gap-4 mb-4">
              {!isReading && readingProgress === 0 && (
                <Button onClick={handleStartReading} className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Start Reading
                </Button>
              )}
              
              {isReading && (
                <Button onClick={handlePauseReading} variant="outline" className="flex items-center gap-2">
                  <Pause className="h-4 w-4" />
                  Pause
                </Button>
              )}
              
              {!isReading && readingProgress > 0 && readingProgress < section.duration && (
                <Button onClick={() => setIsReading(true)} className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Continue Reading
                </Button>
              )}
              
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {Math.ceil((section.duration - readingProgress) / 60)} min remaining
              </div>
            </div>
          </div>

          {!showQuiz ? (
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <div className="whitespace-pre-line text-foreground leading-relaxed">
                {section.content}
              </div>
              
              {completedSections.has(section.id) && (
                <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Section Completed!</span>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                    Great job! You've finished reading this section.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Knowledge Check</h3>
                <p className="text-muted-foreground">Test your understanding of this section</p>
              </div>
              
              {section.quiz?.map((question, qIndex) => (
                <Card key={question.id} className="p-4">
                  <div className="space-y-4">
                    <h4 className="font-medium">{qIndex + 1}. {question.question}</h4>
                    
                    <div className="space-y-2">
                      {question.options.map((option, oIndex) => (
                        <Button
                          key={oIndex}
                          variant={quizAnswers[question.id] === oIndex ? "default" : "outline"}
                          onClick={() => handleQuizAnswer(question.id, oIndex)}
                          className="w-full justify-start text-left h-auto p-3"
                          disabled={question.id in quizResults}
                        >
                          {String.fromCharCode(65 + oIndex)}. {option}
                        </Button>
                      ))}
                    </div>
                    
                    {question.id in quizResults && (
                      <div className={`p-3 rounded-lg ${
                        quizResults[question.id] 
                          ? 'bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800'
                          : 'bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800'
                      }`}>
                        <div className={`flex items-center gap-2 font-medium ${
                          quizResults[question.id] ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {quizResults[question.id] ? (
                            <>
                              <CheckCircle className="h-4 w-4" />
                              Correct!
                            </>
                          ) : (
                            <>
                              <X className="h-4 w-4" />
                              Incorrect
                            </>
                          )}
                        </div>
                        <p className="text-sm mt-1 text-muted-foreground">
                          {question.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
              
              {section.quiz && Object.keys(quizAnswers).length === section.quiz.length && 
               !Object.keys(quizResults).length && (
                <div className="text-center">
                  <Button onClick={handleQuizSubmit} className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    Submit Quiz
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};