import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye,
  AlertTriangle,
  CheckCircle,
  Info,
  Calendar,
  MapPin,
  TrendingUp,
  TrendingDown,
  BarChart3
} from 'lucide-react';

interface WeatherData {
  current: {
    temperature: number;
    humidity: number;
    windSpeed: number;
    condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy';
    description: string;
  };
  forecast: {
    day: string;
    high: number;
    low: number;
    condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy';
    precipitation: number;
    humidity: number;
  }[];
}

interface WeatherNotification {
  id: string;
  type: 'info' | 'warning' | 'success';
  title: string;
  message: string;
  action?: string;
  timestamp: string;
  priority: 'high' | 'medium' | 'low';
}

interface FarmingRecommendation {
  id: string;
  category: 'irrigation' | 'planting' | 'harvesting' | 'protection';
  title: string;
  description: string;
  urgency: 'high' | 'medium' | 'low';
  icon: React.ReactNode;
}

export const ClimateInsights: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [notifications, setNotifications] = useState<WeatherNotification[]>([]);
  const [recommendations, setRecommendations] = useState<FarmingRecommendation[]>([]);
  const [selectedLocation, setSelectedLocation] = useState('Current Location');

  // Simulated weather data - in real app, this would come from weather API
  useEffect(() => {
    const mockWeatherData: WeatherData = {
      current: {
        temperature: 28,
        humidity: 65,
        windSpeed: 12,
        condition: 'cloudy',
        description: 'Partly cloudy with chances of afternoon showers'
      },
      forecast: [
        { day: 'Today', high: 32, low: 22, condition: 'cloudy', precipitation: 30, humidity: 65 },
        { day: 'Tomorrow', high: 29, low: 20, condition: 'rainy', precipitation: 80, humidity: 78 },
        { day: 'Wednesday', high: 26, low: 18, condition: 'rainy', precipitation: 90, humidity: 85 },
        { day: 'Thursday', high: 31, low: 21, condition: 'sunny', precipitation: 10, humidity: 55 },
        { day: 'Friday', high: 33, low: 23, condition: 'sunny', precipitation: 5, humidity: 50 }
      ]
    };

    const mockNotifications: WeatherNotification[] = [
      {
        id: '1',
        type: 'warning',
        title: 'Heavy Rain Expected',
        message: 'Rain expected tomorrow — reduce irrigation by 70%. Protect sensitive crops from excessive moisture.',
        action: 'Adjust Irrigation Schedule',
        timestamp: '2 hours ago',
        priority: 'high'
      },
      {
        id: '2',
        type: 'info',
        title: 'Optimal Planting Conditions',
        message: 'Thursday and Friday will have ideal conditions for transplanting seedlings with moderate temperatures.',
        action: 'Plan Transplanting',
        timestamp: '4 hours ago',
        priority: 'medium'
      },
      {
        id: '3',
        type: 'success',
        title: 'Perfect Harvest Weather',
        message: 'Next week looks perfect for harvesting with dry conditions and low humidity.',
        timestamp: '6 hours ago',
        priority: 'low'
      }
    ];

    const mockRecommendations: FarmingRecommendation[] = [
      {
        id: '1',
        category: 'irrigation',
        title: 'Reduce Irrigation Tomorrow',
        description: 'Expected rainfall of 15-20mm. Reduce watering by 70% to prevent waterlogging and root rot.',
        urgency: 'high',
        icon: <Droplets className="h-5 w-5" />
      },
      {
        id: '2',
        category: 'protection',
        title: 'Prepare Crop Protection',
        description: 'Strong winds (15-20 km/h) expected. Consider supporting tall plants and protecting nursery areas.',
        urgency: 'medium',
        icon: <Wind className="h-5 w-5" />
      },
      {
        id: '3',
        category: 'harvesting',
        title: 'Harvest Window Available',
        description: 'Dry conditions this weekend ideal for harvesting grains. Plan accordingly for best quality.',
        urgency: 'medium',
        icon: <Sun className="h-5 w-5" />
      },
      {
        id: '4',
        category: 'planting',
        title: 'Ideal Transplanting Conditions',
        description: 'Thursday-Friday will have perfect temperatures (26-31°C) and moderate humidity for transplanting.',
        urgency: 'low',
        icon: <CheckCircle className="h-5 w-5" />
      }
    ];

    setWeatherData(mockWeatherData);
    setNotifications(mockNotifications);
    setRecommendations(mockRecommendations);
  }, []);

  const getWeatherIcon = (condition: string, size: string = "h-6 w-6") => {
    switch (condition) {
      case 'sunny': return <Sun className={`${size} text-yellow-500`} />;
      case 'cloudy': return <Cloud className={`${size} text-gray-500`} />;
      case 'rainy': return <CloudRain className={`${size} text-blue-500`} />;
      default: return <Cloud className={`${size} text-gray-500`} />;
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />;
      default: return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'border-l-red-500 bg-red-50 dark:bg-red-950/20';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20';
      case 'low': return 'border-l-green-500 bg-green-50 dark:bg-green-950/20';
      default: return 'border-l-gray-500 bg-gray-50 dark:bg-gray-950/20';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return <Badge variant="destructive">High Priority</Badge>;
      case 'medium': return <Badge variant="secondary">Medium Priority</Badge>;
      case 'low': return <Badge variant="outline">Low Priority</Badge>;
      default: return <Badge variant="outline">Normal</Badge>;
    }
  };

  if (!weatherData) {
    return <div>Loading weather data...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Location Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-muted-foreground" />
          <span className="text-lg font-medium text-foreground">{selectedLocation}</span>
        </div>
        <Button variant="outline" size="sm">
          Change Location
        </Button>
      </div>

      {/* Current Weather Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {getWeatherIcon(weatherData.current.condition, "h-6 w-6")}
            Current Conditions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-1">
                {weatherData.current.temperature}°C
              </div>
              <div className="text-sm text-muted-foreground">Temperature</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-1">
                {weatherData.current.humidity}%
              </div>
              <div className="text-sm text-muted-foreground">Humidity</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-1">
                {weatherData.current.windSpeed}
              </div>
              <div className="text-sm text-muted-foreground">km/h Wind</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-2">Conditions</div>
              <div className="text-sm font-medium text-foreground">
                {weatherData.current.description}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weather Notifications */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Weather Alerts & Recommendations</h3>
          
          {notifications.map((notification) => (
            <Alert key={notification.id} className="border-l-4">
              <div className="flex items-start gap-3">
                {getNotificationIcon(notification.type)}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{notification.title}</h4>
                    <div className="flex items-center gap-2">
                      {getPriorityBadge(notification.priority)}
                      <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                    </div>
                  </div>
                  <AlertDescription className="text-muted-foreground">
                    {notification.message}
                  </AlertDescription>
                  {notification.action && (
                    <Button variant="outline" size="sm" className="mt-3">
                      {notification.action}
                    </Button>
                  )}
                </div>
              </div>
            </Alert>
          ))}
        </div>

        {/* 5-Day Forecast */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">5-Day Forecast</h3>
          <div className="space-y-3">
            {weatherData.forecast.map((day, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getWeatherIcon(day.condition, "h-5 w-5")}
                    <span className="font-medium text-foreground">{day.day}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-foreground">
                      {day.high}° / {day.low}°
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {day.precipitation}% rain
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Farming Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Smart Farming Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div 
                key={rec.id} 
                className={`p-4 rounded-lg border-l-4 ${getUrgencyColor(rec.urgency)}`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    {rec.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-foreground">{rec.title}</h4>
                      <Badge 
                        variant={rec.urgency === 'high' ? 'destructive' : rec.urgency === 'medium' ? 'secondary' : 'outline'}
                        className="text-xs"
                      >
                        {rec.urgency}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{rec.description}</p>
                    <Badge variant="outline" className="mt-2 capitalize">
                      {rec.category}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weather Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Weather Trends & Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-blue-500" />
                <span className="font-medium text-foreground">Rainfall Trend</span>
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-1">+15%</div>
              <div className="text-sm text-muted-foreground">vs last month</div>
            </div>
            
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingDown className="h-5 w-5 text-orange-500" />
                <span className="font-medium text-foreground">Temperature</span>
              </div>
              <div className="text-2xl font-bold text-orange-600 mb-1">-2°C</div>
              <div className="text-sm text-muted-foreground">cooler than average</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Eye className="h-5 w-5 text-green-500" />
                <span className="font-medium text-foreground">Visibility</span>
              </div>
              <div className="text-2xl font-bold text-green-600 mb-1">Good</div>
              <div className="text-sm text-muted-foreground">8-10 km range</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};