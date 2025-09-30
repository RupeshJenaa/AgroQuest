import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { LearningResource } from '@/components/LearningResource';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Sprout, 
  Droplets, 
  Bug, 
  Clock, 
  Award, 
  Search,
  Filter,
  Star
} from 'lucide-react';

const Learning = () => {
  const [showLearningResource, setShowLearningResource] = useState(false);
  const [currentLearningResourceId, setCurrentLearningResourceId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const learningModules = [
    {
      id: 'soil-health',
      title: 'Soil Health Fundamentals',
      description: 'Learn the basics of soil health, testing methods, and natural improvement techniques. Master the foundation of sustainable agriculture.',
      category: 'soil',
      difficulty: 'Beginner',
      duration: '5 min',
      rating: 4.8,
      enrolled: 1247,
      icon: <Sprout className="h-6 w-6 text-white" />,
      bgGradient: 'bg-gradient-to-br from-green-500 to-green-600',
      tags: ['Soil Testing', 'Organic Matter', 'pH Management'],
      sections: 3,
      completionRate: 92
    },
    {
      id: 'water-conservation',
      title: 'Water Conservation Techniques',
      description: 'Master efficient water management strategies including drip irrigation, mulching, and rainwater harvesting for sustainable farming.',
      category: 'water',
      difficulty: 'Intermediate',
      duration: '8 min',
      rating: 4.9,
      enrolled: 934,
      icon: <Droplets className="h-6 w-6 text-white" />,
      bgGradient: 'bg-gradient-to-br from-blue-500 to-blue-600',
      tags: ['Drip Irrigation', 'Mulching', 'Water Harvesting'],
      sections: 4,
      completionRate: 87
    },
    {
      id: 'pest-management',
      title: 'Organic Pest Management',
      description: 'Discover Integrated Pest Management (IPM) principles and organic control methods for sustainable farming practices.',
      category: 'pest',
      difficulty: 'Advanced',
      duration: '12 min',
      rating: 4.7,
      enrolled: 756,
      icon: <Bug className="h-6 w-6 text-white" />,
      bgGradient: 'bg-gradient-to-br from-orange-500 to-orange-600',
      tags: ['IPM', 'Biological Control', 'Organic Sprays'],
      sections: 5,
      completionRate: 79
    },
    {
      id: 'crop-rotation',
      title: 'Effective Crop Rotation',
      description: 'Learn how to design and implement crop rotation systems that improve soil health and reduce pest pressure.',
      category: 'soil',
      difficulty: 'Intermediate',
      duration: '10 min',
      rating: 4.6,
      enrolled: 623,
      icon: <Sprout className="h-6 w-6 text-white" />,
      bgGradient: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
      tags: ['Rotation Planning', 'Nutrient Cycling', 'Disease Prevention'],
      sections: 4,
      completionRate: 84
    },
    {
      id: 'composting',
      title: 'Advanced Composting Techniques',
      description: 'Master the art of composting to create nutrient-rich organic matter for your soil and reduce farm waste.',
      category: 'soil',
      difficulty: 'Intermediate',
      duration: '15 min',
      rating: 4.8,
      enrolled: 892,
      icon: <Sprout className="h-6 w-6 text-white" />,
      bgGradient: 'bg-gradient-to-br from-amber-500 to-amber-600',
      tags: ['Compost Making', 'Waste Management', 'Soil Amendment'],
      sections: 6,
      completionRate: 88
    },
    {
      id: 'precision-agriculture',
      title: 'Precision Agriculture Basics',
      description: 'Introduction to modern farming technologies including GPS, sensors, and data-driven decision making.',
      category: 'technology',
      difficulty: 'Advanced',
      duration: '18 min',
      rating: 4.5,
      enrolled: 445,
      icon: <Award className="h-6 w-6 text-white" />,
      bgGradient: 'bg-gradient-to-br from-purple-500 to-purple-600',
      tags: ['GPS Technology', 'Sensors', 'Data Analysis'],
      sections: 7,
      completionRate: 76
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', count: learningModules.length },
    { id: 'soil', name: 'Soil Management', count: learningModules.filter(m => m.category === 'soil').length },
    { id: 'water', name: 'Water Conservation', count: learningModules.filter(m => m.category === 'water').length },
    { id: 'pest', name: 'Pest Control', count: learningModules.filter(m => m.category === 'pest').length },
    { id: 'technology', name: 'Technology', count: learningModules.filter(m => m.category === 'technology').length }
  ];

  const filteredModules = learningModules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || module.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLearningResourceStart = (resourceId: string) => {
    setCurrentLearningResourceId(resourceId);
    setShowLearningResource(true);
  };

  const handleLearningResourceComplete = (score: number) => {
    console.log(`Learning resource completed with score: ${score}`);
    setShowLearningResource(false);
    setCurrentLearningResourceId(null);
    alert(`Congratulations! You completed the learning module and earned ${score} points!`);
  };

  const handleLearningResourceClose = () => {
    setShowLearningResource(false);
    setCurrentLearningResourceId(null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar title="Learning Hub" showBackButton={true} backTo="/" />

      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Learning Resources</h1>
          <p className="text-muted-foreground text-lg">
            Comprehensive interactive learning modules to enhance your agricultural knowledge and skills.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{learningModules.length}</div>
              <div className="text-sm text-muted-foreground">Learning Modules</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">
                {learningModules.reduce((total, module) => total + parseInt(module.duration), 0)}
              </div>
              <div className="text-sm text-muted-foreground">Minutes of Content</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">4.7</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Star className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">85%</div>
              <div className="text-sm text-muted-foreground">Completion Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search learning modules..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full md:w-auto">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-xs">
                  {category.name} ({category.count})
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Learning Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => (
            <Card 
              key={module.id} 
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-0 shadow-md"
              onClick={() => handleLearningResourceStart(module.id)}
            >
              <CardHeader className="p-0">
                <div className={`${module.bgGradient} p-6 rounded-t-lg`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      {module.icon}
                    </div>
                    <div className="flex items-center gap-1 text-white">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">{module.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-white text-lg group-hover:text-white/90 transition-colors">
                    {module.title}
                  </CardTitle>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {module.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {module.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {module.tags.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{module.tags.length - 2} more
                    </Badge>
                  )}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <Badge className={getDifficultyColor(module.difficulty)}>
                      {module.difficulty}
                    </Badge>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {module.duration}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{module.enrolled} enrolled</span>
                    <span>{module.sections} sections</span>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Completion Rate</span>
                      <span>{module.completionRate}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div 
                        className="bg-primary rounded-full h-1.5 transition-all duration-300"
                        style={{ width: `${module.completionRate}%` }}
                      />
                    </div>
                  </div>
                </div>
                
                <Button className="w-full mt-4 group-hover:bg-primary/90 transition-colors">
                  Start Learning
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredModules.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No modules found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or category filter.
            </p>
          </div>
        )}
      </main>

      {showLearningResource && currentLearningResourceId && (
        <LearningResource 
          resourceId={currentLearningResourceId}
          onComplete={handleLearningResourceComplete} 
          onClose={handleLearningResourceClose} 
        />
      )}
    </div>
  );
};

export default Learning;