import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Heart, 
  Clock, 
  MapPin, 
  Calendar,
  Target,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";

const Statistics = () => {
  // Mock data for statistics
  const overallStats = {
    totalReported: 1247,
    successfullyReunited: 892,
    activeCases: 355,
    foundThisMonth: 47,
    averageReunificationTime: "3.2 days",
    successRate: 71.5
  };

  const monthlyData = [
    { month: "Jan", reported: 89, found: 67 },
    { month: "Feb", reported: 76, found: 54 },
    { month: "Mar", reported: 95, found: 71 },
    { month: "Apr", reported: 82, found: 59 },
    { month: "May", reported: 91, found: 68 },
    { month: "Jun", reported: 103, found: 78 }
  ];

  const ageGroupStats = [
    { range: "0-5 years", count: 234, percentage: 18.8, found: 187 },
    { range: "6-10 years", count: 412, percentage: 33.0, found: 298 },
    { range: "11-15 years", count: 456, percentage: 36.6, found: 316 },
    { range: "16+ years", count: 145, percentage: 11.6, found: 91 }
  ];

  const locationStats = [
    { state: "California", cases: 267, success: 189 },
    { state: "Texas", cases: 198, success: 143 },
    { state: "Florida", cases: 156, success: 112 },
    { state: "New York", cases: 134, success: 98 },
    { state: "Illinois", cases: 89, success: 64 }
  ];

  const responseTimeStats = [
    { timeframe: "< 6 hours", count: 156, percentage: 45.2 },
    { timeframe: "6-24 hours", count: 98, percentage: 28.4 },
    { timeframe: "1-3 days", count: 67, percentage: 19.4 },
    { timeframe: "3+ days", count: 24, percentage: 7.0 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Statistics & Dashboard
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real-time insights into missing children reports, successful reunifications, and system performance.
            </p>
          </div>

          {/* Overall Statistics */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Reported</p>
                    <p className="text-3xl font-bold text-foreground">{overallStats.totalReported.toLocaleString()}</p>
                  </div>
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Successfully Reunited</p>
                    <p className="text-3xl font-bold text-success">{overallStats.successfullyReunited.toLocaleString()}</p>
                  </div>
                  <Heart className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Cases</p>
                    <p className="text-3xl font-bold text-warning">{overallStats.activeCases.toLocaleString()}</p>
                  </div>
                  <Clock className="h-8 w-8 text-warning" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                    <p className="text-3xl font-bold text-primary">{overallStats.successRate}%</p>
                  </div>
                  <Target className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Trends */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Monthly Reports vs. Found
                </CardTitle>
                <CardDescription>
                  Comparison of reported cases and successful recoveries
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyData.map((data, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{data.month} 2024</span>
                        <span className="text-muted-foreground">
                          {data.found}/{data.reported} ({Math.round((data.found / data.reported) * 100)}%)
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${(data.reported / 120) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-muted-foreground w-12">{data.reported}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-muted rounded-full h-2">
                            <div 
                              className="bg-success h-2 rounded-full" 
                              style={{ width: `${(data.found / 120) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-muted-foreground w-12">{data.found}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-success" />
                  Key Performance Metrics
                </CardTitle>
                <CardDescription>
                  Current month highlights and achievements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-success/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-8 w-8 text-success" />
                      <div>
                        <p className="font-semibold">Found This Month</p>
                        <p className="text-sm text-muted-foreground">Children safely returned</p>
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-success">{overallStats.foundThisMonth}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Clock className="h-8 w-8 text-primary" />
                      <div>
                        <p className="font-semibold">Average Response Time</p>
                        <p className="text-sm text-muted-foreground">Time to reunification</p>
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-primary">{overallStats.averageReunificationTime}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Success Rate Progress</span>
                      <span>{overallStats.successRate}%</span>
                    </div>
                    <Progress value={overallStats.successRate} className="h-3" />
                    <p className="text-xs text-muted-foreground">Target: 75% success rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Age Groups and Location Stats */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  Cases by Age Group
                </CardTitle>
                <CardDescription>
                  Distribution of missing children by age ranges
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {ageGroupStats.map((group, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{group.range}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{group.count} total</Badge>
                          <Badge className="bg-success">{group.found} found</Badge>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-accent h-2 rounded-full" 
                          style={{ width: `${group.percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{group.percentage}% of total cases</span>
                        <span>{Math.round((group.found / group.count) * 100)}% success rate</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-warning" />
                  Top States by Cases
                </CardTitle>
                <CardDescription>
                  States with the highest number of reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {locationStats.map((location, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {index + 1}
                        </span>
                        <span className="font-medium">{location.state}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{location.cases} cases</p>
                        <p className="text-sm text-success">
                          {location.success} found ({Math.round((location.success / location.cases) * 100)}%)
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Response Time Analysis */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Response Time Analysis
              </CardTitle>
              <CardDescription>
                How quickly we respond to missing child reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                {responseTimeStats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold text-foreground mb-2">{stat.count}</div>
                    <div className="text-sm font-medium text-muted-foreground mb-1">{stat.timeframe}</div>
                    <div className="text-xs text-primary">{stat.percentage}%</div>
                    <div className="w-full bg-muted rounded-full h-1 mt-2">
                      <div 
                        className="bg-primary h-1 rounded-full" 
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-primary" />
                  <span className="font-medium text-primary">Goal: 90% of cases responded to within 24 hours</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Current performance: 73.6% within 24 hours. We're continuously working to improve our response times.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Statistics;