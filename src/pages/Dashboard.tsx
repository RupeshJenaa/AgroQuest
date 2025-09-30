import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Droplets, 
  Beaker, 
  Sprout, 
  TrendingUp,
  Calendar,
  Award,
  BarChart3,
  PieChart,
  Target,
  Leaf,
  Globe,
  Users,
  ArrowUp,
  ArrowDown,
  Activity
} from 'lucide-react';

interface ImpactMetric {
  id: string;
  title: string;
  value: number;
  unit: string;
  icon: React.ReactNode;
  color: string;
  bgGradient: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  description: string;
  target: number;
  achievements: string[];
}

interface TimelineItem {
  date: string;
  action: string;
  impact: string;
  category: 'water' | 'chemical' | 'soil' | 'community';
}

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({});

  const impactMetrics: ImpactMetric[] = [
    {
      id: 'water-saved',
      title: 'Water Saved',
      value: 12750,
      unit: 'Liters',
      icon: <Droplets className="h-8 w-8" />,
      color: 'text-blue-600',
      bgGradient: 'bg-gradient-to-br from-blue-500 to-blue-600',
      trend: 'up',
      trendValue: 23,
      description: 'Through efficient irrigation and water conservation practices',
      target: 15000,
      achievements: [
        'Implemented drip irrigation system',
        'Collected 3,200L rainwater',
        'Reduced irrigation frequency by 35%',
        'Installed moisture sensors'
      ]
    },
    {
      id: 'chemical-reduction',
      title: 'Chemical Reduction',
      value: 85,
      unit: '% Reduction',
      icon: <Beaker className="h-8 w-8" />,
      color: 'text-orange-600',
      bgGradient: 'bg-gradient-to-br from-orange-500 to-orange-600',
      trend: 'up',
      trendValue: 12,
      description: 'Replaced synthetic pesticides with organic alternatives',
      target: 90,
      achievements: [
        'Switched to neem-based pesticides',
        'Introduced beneficial insects',
        'Applied IPM strategies',
        'Reduced fertilizer use by 60%'
      ]
    },
    {
      id: 'soil-health',
      title: 'Soil Health Score',
      value: 78,
      unit: '/100',
      icon: <Sprout className="h-8 w-8" />,
      color: 'text-green-600',
      bgGradient: 'bg-gradient-to-br from-green-500 to-green-600',
      trend: 'up',
      trendValue: 18,
      description: 'Improved through organic matter addition and cover cropping',
      target: 85,
      achievements: [
        'Added 2 tons compost',
        'Planted cover crops',
        'Improved soil pH from 5.8 to 6.5',
        'Increased organic matter to 3.2%'
      ]
    },
    {
      id: 'carbon-sequestered',
      title: 'Carbon Sequestered',
      value: 2.4,
      unit: 'Tons CO₂',
      icon: <Leaf className="h-8 w-8" />,
      color: 'text-emerald-600',
      bgGradient: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
      trend: 'up',
      trendValue: 31,
      description: 'Carbon captured through improved soil management',
      target: 3.0,
      achievements: [
        'No-till farming adopted',
        'Cover crop rotation implemented',
        'Agroforestry practices started',
        'Reduced machinery emissions'
      ]
    }
  ];

  const timelineData: TimelineItem[] = [
    {
      date: '2024-09-25',
      action: 'Installed drip irrigation system',
      impact: 'Saved 450L water daily',
      category: 'water'
    },
    {
      date: '2024-09-20',
      action: 'Applied organic compost',
      impact: 'Improved soil organic matter by 0.5%',
      category: 'soil'
    },
    {
      date: '2024-09-15',
      action: 'Released beneficial insects',
      impact: 'Reduced pest damage by 40%',
      category: 'chemical'
    },
    {
      date: '2024-09-10',
      action: 'Shared knowledge with 5 farmers',
      impact: 'Community adoption increased',
      category: 'community'
    },
    {
      date: '2024-09-05',
      action: 'Planted nitrogen-fixing cover crops',
      impact: 'Reduced fertilizer need by 25%',
      category: 'soil'
    }
  ];

  const communityImpact = {
    farmersHelped: 23,
    knowledgeShared: 8,
    practicesAdopted: 156,
    regionalRanking: 7
  };

  // Animate values on component mount
  useEffect(() => {
    const animateValues = () => {
      impactMetrics.forEach((metric) => {
        let current = 0;
        const increment = metric.value / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= metric.value) {
            current = metric.value;
            clearInterval(timer);
          }
          setAnimatedValues(prev => ({ ...prev, [metric.id]: current }));
        }, 30);
      });
    };

    animateValues();
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'water': return <Droplets className="h-4 w-4 text-blue-500" />;
      case 'chemical': return <Beaker className="h-4 w-4 text-orange-500" />;
      case 'soil': return <Sprout className="h-4 w-4 text-green-500" />;
      case 'community': return <Users className="h-4 w-4 text-purple-500" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const formatValue = (value: number, unit: string) => {
    if (unit === 'Liters') {
      return value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value.toString();
    }
    if (unit === 'Tons CO₂') {
      return value.toFixed(1);
    }
    return Math.round(value).toString();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar title="Impact Dashboard" showBackButton={true} backTo="/" />

      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Environmental Impact</h1>
          <p className="text-muted-foreground text-lg">
            Track your real-world impact on sustainability and environmental conservation.
          </p>
        </div>

        {/* Period Selector */}
        <div className="mb-8">
          <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="week">This Week</TabsTrigger>
              <TabsTrigger value="month">This Month</TabsTrigger>
              <TabsTrigger value="year">This Year</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Main Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {impactMetrics.map((metric) => (
            <Card key={metric.id} className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`${metric.bgGradient} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    {metric.icon}
                  </div>
                  <div className="flex items-center gap-1">
                    {metric.trend === 'up' ? (
                      <ArrowUp className="h-4 w-4" />
                    ) : metric.trend === 'down' ? (
                      <ArrowDown className="h-4 w-4" />
                    ) : null}
                    <span className="text-sm font-medium">
                      {metric.trend !== 'stable' ? `${metric.trendValue}%` : '0%'}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-sm font-medium opacity-90 mb-1">{metric.title}</h3>
                <div className="text-2xl font-bold mb-1">
                  {formatValue(animatedValues[metric.id] || 0, metric.unit)}
                  <span className="text-sm font-normal ml-1 opacity-80">{metric.unit}</span>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs opacity-75">
                    Target: {formatValue(metric.target, metric.unit)} {metric.unit}
                  </span>
                  <span className="text-xs">
                    {Math.round((metric.value / metric.target) * 100)}%
                  </span>
                </div>
                <Progress 
                  value={(metric.value / metric.target) * 100} 
                  className="mt-2 bg-white/20"
                />
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Detailed Impact Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Impact Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Impact Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {impactMetrics.map((metric) => (
                  <div key={metric.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${metric.bgGradient} rounded-lg flex items-center justify-center text-white`}>
                          {React.cloneElement(metric.icon as React.ReactElement, { className: "h-5 w-5" })}
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">{metric.title}</h4>
                          <p className="text-sm text-muted-foreground">{metric.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-foreground">
                          {formatValue(metric.value, metric.unit)} {metric.unit}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          of {formatValue(metric.target, metric.unit)} target
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{Math.round((metric.value / metric.target) * 100)}%</span>
                      </div>
                      <Progress value={(metric.value / metric.target) * 100} className="h-2" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {metric.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {achievement}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Activity Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Recent Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {timelineData.map((item, index) => (
                    <div key={index} className="flex items-start gap-4 pb-4 border-b border-border last:border-0">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        {getCategoryIcon(item.category)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-foreground">{item.action}</h4>
                          <span className="text-sm text-muted-foreground">
                            {new Date(item.date).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.impact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community Impact */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Community Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg">
                  <Globe className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">#{communityImpact.regionalRanking}</div>
                  <div className="text-sm text-muted-foreground">Regional Ranking</div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Farmers Helped</span>
                    <span className="font-medium text-foreground">{communityImpact.farmersHelped}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Knowledge Sessions</span>
                    <span className="font-medium text-foreground">{communityImpact.knowledgeShared}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Practices Adopted</span>
                    <span className="font-medium text-foreground">{communityImpact.practicesAdopted}</span>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full">
                  Share Your Impact
                </Button>
              </CardContent>
            </Card>

            {/* Environmental Badges */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Environmental Badges
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <Droplets className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Water Guardian</h4>
                    <p className="text-sm text-muted-foreground">Saved 10,000+ liters</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                    <Leaf className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Organic Champion</h4>
                    <p className="text-sm text-muted-foreground">80%+ chemical reduction</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <Sprout className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Soil Improver</h4>
                    <p className="text-sm text-muted-foreground">Improved soil health by 15%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Goals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  This Month's Goals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Save 2,000L more water</span>
                    <span>85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Reach 90% chemical reduction</span>
                    <span>94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Help 5 more farmers</span>
                    <span>60%</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;