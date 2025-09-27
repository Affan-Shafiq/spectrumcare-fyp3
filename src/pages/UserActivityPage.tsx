import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "@/components/ui/chart";
import { mockActivityData } from "@/data/mockData";
import { TrendingUp, Users, Activity } from "lucide-react";

const chartColors = {
  users: "#FF7700",
  screenings: "#26694B", 
  posts: "#3D9CE1"
};

const chartConfig = {
  users: {
    label: "Users",
    color: chartColors.users,
  },
  screenings: {
    label: "Screenings",
    color: chartColors.screenings,
  },
  posts: {
    label: "Posts",
    color: chartColors.posts,
  },
};

export const UserActivityPage = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-spectrum-text-primary">
          User Activity Analytics
        </h1>
        <p className="text-muted-foreground mt-2">
          Track user engagement, screening frequency, and community interaction patterns.
        </p>
      </div>

      {/* Activity Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Active Users</CardTitle>
            <Users className="h-4 w-4 text-spectrum-accent-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-accent-primary">
              {mockActivityData.reduce((sum, day) => sum + day.users, 0)}
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-spectrum-accent-success" />
              +12% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Screenings</CardTitle>
            <Activity className="h-4 w-4 text-spectrum-accent-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-accent-success">
              {mockActivityData.reduce((sum, day) => sum + day.screenings, 0)}
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-spectrum-accent-success" />
              +18% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Community Posts</CardTitle>
            <Activity className="h-4 w-4 text-spectrum-accent-info" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-accent-info">
              {mockActivityData.reduce((sum, day) => sum + day.posts, 0)}
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-spectrum-accent-success" />
              +8% from last week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
        {/* User Activity Trend */}
        <Card className="spectrum-card">
          <CardHeader>
            <CardTitle>Daily User Activity</CardTitle>
            <CardDescription>
              Track daily active users over the past week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis 
                    dataKey="date" 
                    fontSize={12}
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    }}
                  />
                  <YAxis fontSize={12} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const date = new Date(label);
                        return (
                          <div className="bg-white p-3 border rounded-lg shadow-lg">
                            <p className="font-medium">
                              {date.toLocaleDateString('en-US', { 
                                weekday: 'long', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </p>
                            <p className="text-sm" style={{ color: chartColors.users }}>
                              Active Users: {payload[0].value}
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="users" 
                    stroke={chartColors.users}
                    strokeWidth={3}
                    dot={{ fill: chartColors.users, strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Screening Activity */}
        <Card className="spectrum-card">
          <CardHeader>
            <CardTitle>Daily Screenings Completed</CardTitle>
            <CardDescription>
              Number of autism screenings completed each day
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis 
                    dataKey="date" 
                    fontSize={12}
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    }}
                  />
                  <YAxis fontSize={12} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const date = new Date(label);
                        return (
                          <div className="bg-white p-3 border rounded-lg shadow-lg">
                            <p className="font-medium">
                              {date.toLocaleDateString('en-US', { 
                                weekday: 'long', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </p>
                            <p className="text-sm" style={{ color: chartColors.screenings }}>
                              Screenings: {payload[0].value}
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar 
                    dataKey="screenings" 
                    fill={chartColors.screenings}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Combined Activity Chart */}
      <Card className="spectrum-card">
        <CardHeader>
          <CardTitle>Weekly Activity Overview</CardTitle>
          <CardDescription>
            Combined view of users, screenings, and community posts
          </CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height={400}>
              <LineChart data={mockActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis 
                  dataKey="date" 
                  fontSize={12}
                  tickFormatter={(value) => {
                    const date = new Date(value);
                    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                  }}
                />
                <YAxis fontSize={12} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const date = new Date(label);
                      return (
                        <div className="bg-white p-3 border rounded-lg shadow-lg">
                          <p className="font-medium mb-2">
                            {date.toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </p>
                          {payload.map((entry, index) => (
                            <p key={index} className="text-sm" style={{ color: entry.color }}>
                              {entry.name}: {entry.value}
                            </p>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke={chartColors.users}
                  strokeWidth={2}
                  name="Active Users"
                />
                <Line 
                  type="monotone" 
                  dataKey="screenings" 
                  stroke={chartColors.screenings}
                  strokeWidth={2}
                  name="Screenings"
                />
                <Line 
                  type="monotone" 
                  dataKey="posts" 
                  stroke={chartColors.posts}
                  strokeWidth={2}
                  name="Community Posts"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};