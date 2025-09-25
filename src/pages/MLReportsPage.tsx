import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockMLStats, mockScreeningResults } from "@/data/mockData";
import { Brain, Download, RefreshCw, TrendingUp, CheckCircle } from "lucide-react";

export const MLReportsPage = () => {
  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case 'low': return 'default';
      case 'moderate': return 'secondary';
      case 'high': return 'destructive';
      default: return 'default';
    }
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 90) return 'text-spectrum-accent-success';
    if (accuracy >= 80) return 'text-spectrum-accent-primary';
    return 'text-spectrum-accent-info';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-spectrum-text-primary">
            ML Model Reports
          </h1>
          <p className="text-muted-foreground mt-2">
            Monitor machine learning model performance and screening accuracy metrics.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh Data
          </Button>
          <Button variant="spectrum" className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Model Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Accuracy</CardTitle>
            <Brain className="h-4 w-4 text-spectrum-accent-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-accent-primary">
              {mockMLStats.accuracy}%
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-spectrum-accent-success" />
              +2.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Precision</CardTitle>
            <CheckCircle className="h-4 w-4 text-spectrum-accent-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-accent-success">
              {mockMLStats.precision}%
            </div>
            <p className="text-xs text-muted-foreground">
              True positive rate
            </p>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recall</CardTitle>
            <TrendingUp className="h-4 w-4 text-spectrum-accent-info" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-accent-info">
              {mockMLStats.recall}%
            </div>
            <p className="text-xs text-muted-foreground">
              Sensitivity measure
            </p>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">F1 Score</CardTitle>
            <Brain className="h-4 w-4 text-spectrum-text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-text-primary">
              {mockMLStats.f1Score}%
            </div>
            <p className="text-xs text-muted-foreground">
              Harmonic mean
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Model Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="spectrum-card">
          <CardHeader>
            <CardTitle>Model Information</CardTitle>
            <CardDescription>
              Current ML model specifications and metadata
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-medium text-muted-foreground">Model Type</div>
                <div className="text-lg font-semibold">Random Forest Classifier</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Version</div>
                <div className="text-lg font-semibold">v2.1.3</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Training Data</div>
                <div className="text-lg font-semibold">15,847 samples</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Features</div>
                <div className="text-lg font-semibold">42 behavioral indicators</div>
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <div className="text-sm font-medium text-muted-foreground">Last Updated</div>
              <div className="text-lg font-semibold">
                {new Date(mockMLStats.lastUpdated).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
            <CardDescription>
              Detailed breakdown of model performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Accuracy</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-spectrum-accent-primary h-2 rounded-full" 
                      style={{ width: `${mockMLStats.accuracy}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold">{mockMLStats.accuracy}%</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Precision</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-spectrum-accent-success h-2 rounded-full" 
                      style={{ width: `${mockMLStats.precision}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold">{mockMLStats.precision}%</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Recall</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-spectrum-accent-info h-2 rounded-full" 
                      style={{ width: `${mockMLStats.recall}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold">{mockMLStats.recall}%</span>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <div className="text-sm font-medium text-muted-foreground">Total Predictions</div>
                <div className="text-2xl font-bold text-spectrum-text-primary">
                  {mockMLStats.totalPredictions.toLocaleString()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Screening Results */}
      <Card className="spectrum-card">
        <CardHeader>
          <CardTitle>Recent Screening Results</CardTitle>
          <CardDescription>
            Latest autism screening assessments with accuracy metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Accuracy</TableHead>
                <TableHead>Duration</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockScreeningResults.map((result) => (
                <TableRow key={result.id}>
                  <TableCell className="font-medium">{result.userName}</TableCell>
                  <TableCell>
                    {new Date(result.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </TableCell>
                  <TableCell>
                    <span className="font-semibold">{result.score}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getRiskBadgeVariant(result.riskLevel)}>
                      {result.riskLevel.charAt(0).toUpperCase() + result.riskLevel.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`font-semibold ${getAccuracyColor(result.accuracy)}`}>
                      {result.accuracy}%
                    </span>
                  </TableCell>
                  <TableCell>{result.duration} min</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Model Insights */}
      <Card className="spectrum-card">
        <CardHeader>
          <CardTitle>Key Insights & Recommendations</CardTitle>
          <CardDescription>
            AI-generated insights from model performance analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-spectrum-text-primary">Performance Highlights</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-spectrum-accent-success mt-0.5" />
                  <span>Model accuracy improved by 2.1% this month</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-spectrum-accent-success mt-0.5" />
                  <span>High precision rate indicates low false positive rate</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-spectrum-accent-success mt-0.5" />
                  <span>Recall performance excellent for early detection</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-spectrum-text-primary">Areas for Improvement</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-spectrum-accent-primary mt-0.5" />
                  <span>Consider additional training data for edge cases</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-spectrum-accent-primary mt-0.5" />
                  <span>Monitor performance across different age groups</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-spectrum-accent-primary mt-0.5" />
                  <span>Validate model with external datasets</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};