import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Crown, Medal, Trophy } from "lucide-react";

interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  missions: number;
  rank: number;
  region: string;
  avatar?: string;
}

interface LeaderboardCardProps {
  title: string;
  entries: LeaderboardEntry[];
  currentUserRank?: number;
  currentUserScore?: number;
}

export const LeaderboardCard = ({
  title,
  entries,
  currentUserRank,
  currentUserScore,
}: LeaderboardCardProps) => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-badge-gold" />;
      case 2:
        return <Medal className="h-5 w-5 text-badge-silver" />;
      case 3:
        return <Medal className="h-5 w-5 text-badge-bronze" />;
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-badge-gold text-white";
      case 2:
        return "bg-badge-silver text-white";
      case 3:
        return "bg-badge-bronze text-white";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="shadow-soft hover:shadow-nature transition-all duration-300">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-primary" />
          <CardTitle className="text-foreground">{title}</CardTitle>
        </div>
        {currentUserRank && currentUserScore && (
          <CardDescription>
            Your rank: #{currentUserRank} with {currentUserScore.toLocaleString()} points
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {entries.map((entry, index) => (
          <div 
            key={entry.id}
            className={`flex items-center gap-4 p-3 rounded-lg transition-all duration-300 ${
              entry.rank <= 3 
                ? 'bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20' 
                : 'hover:bg-muted/50'
            }`}
          >
            {/* Rank */}
            <div className="flex items-center justify-center w-8">
              {getRankIcon(entry.rank)}
            </div>

            {/* Avatar */}
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-gradient-primary text-white font-bold">
                {entry.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            {/* User Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-foreground truncate">{entry.name}</h4>
                {entry.rank <= 3 && (
                  <Badge className={`text-xs ${getRankBadgeColor(entry.rank)} border-0`}>
                    {entry.rank === 1 ? "Champion" : 
                     entry.rank === 2 ? "Runner-up" : "Bronze"}
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {entry.missions} missions • {entry.region}
              </p>
            </div>

            {/* Score */}
            <div className="text-right">
              <div className="font-bold text-foreground">
                {entry.score.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">points</div>
            </div>
          </div>
        ))}

        {entries.length === 0 && (
          <div className="text-center py-8">
            <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No farmers in this leaderboard yet.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Complete missions to appear here!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
