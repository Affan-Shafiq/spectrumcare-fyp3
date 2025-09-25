import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { mockCommunityPosts } from "@/data/mockData";
import { 
  MessageSquare, 
  Flag, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Filter,
  AlertTriangle
} from "lucide-react";

export const CommunityModerationPage = () => {
  const [posts, setPosts] = useState(mockCommunityPosts);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const { toast } = useToast();

  const handleApprove = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, status: 'approved' as const, flagged: false }
        : post
    ));
    toast({
      title: "Post approved",
      description: "The post has been approved and is now visible to users."
    });
  };

  const handleRemove = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, status: 'removed' as const }
        : post
    ));
    toast({
      title: "Post removed",
      description: "The post has been removed and is no longer visible.",
      variant: "destructive"
    });
  };

  const getStatusBadge = (status: string, flagged: boolean) => {
    if (flagged) {
      return <Badge variant="destructive" className="gap-1">
        <Flag className="h-3 w-3" />
        Flagged
      </Badge>;
    }
    
    switch (status) {
      case 'approved':
        return <Badge variant="default" className="gap-1 bg-spectrum-accent-success">
          <CheckCircle className="h-3 w-3" />
          Approved
        </Badge>;
      case 'pending':
        return <Badge variant="secondary" className="gap-1">
          <Clock className="h-3 w-3" />
          Pending
        </Badge>;
      case 'removed':
        return <Badge variant="destructive" className="gap-1">
          <XCircle className="h-3 w-3" />
          Removed
        </Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      question: 'bg-spectrum-accent-info',
      experience: 'bg-spectrum-accent-success',
      support: 'bg-spectrum-accent-primary',
      resource: 'bg-spectrum-accent-info'
    };
    
    return (
      <Badge variant="outline" className={`${colors[category as keyof typeof colors]} text-white`}>
        {category.charAt(0).toUpperCase() + category.slice(1)}
      </Badge>
    );
  };

  const filteredPosts = posts.filter(post => {
    if (statusFilter === "all") return true;
    if (statusFilter === "flagged") return post.flagged;
    return post.status === statusFilter;
  });

  const pendingCount = posts.filter(p => p.status === 'pending' || p.flagged).length;
  const flaggedCount = posts.filter(p => p.flagged).length;
  const approvedCount = posts.filter(p => p.status === 'approved').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-spectrum-text-primary">
          Community Moderation
        </h1>
        <p className="text-muted-foreground mt-2">
          Review and moderate community posts to ensure a safe and supportive environment.
        </p>
      </div>

      {/* Moderation Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <MessageSquare className="h-4 w-4 text-spectrum-accent-info" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-text-primary">
              {posts.length}
            </div>
            <p className="text-xs text-muted-foreground">
              All community posts
            </p>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-spectrum-accent-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-accent-primary">
              {pendingCount}
            </div>
            <p className="text-xs text-muted-foreground">
              Requires attention
            </p>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Flagged Posts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">
              {flaggedCount}
            </div>
            <p className="text-xs text-muted-foreground">
              User reports
            </p>
          </CardContent>
        </Card>

        <Card className="spectrum-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-spectrum-accent-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-accent-success">
              {approvedCount}
            </div>
            <p className="text-xs text-muted-foreground">
              Active posts
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="spectrum-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Post Moderation Queue
          </CardTitle>
          <CardDescription>
            Review, approve, or remove community posts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Posts</SelectItem>
                  <SelectItem value="pending">Pending Review</SelectItem>
                  <SelectItem value="flagged">Flagged Posts</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="removed">Removed</SelectItem>
                </SelectContent>
              </Select>
              <div className="text-sm text-muted-foreground">
                Showing {filteredPosts.length} of {posts.length} posts
              </div>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Content Preview</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reports</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPosts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.userName}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate" title={post.content}>
                      {post.content.length > 80 
                        ? `${post.content.substring(0, 80)}...` 
                        : post.content}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getCategoryBadge(post.category)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(post.status, post.flagged)}
                  </TableCell>
                  <TableCell>
                    {post.reports > 0 ? (
                      <span className="text-red-600 font-medium">{post.reports}</span>
                    ) : (
                      <span className="text-muted-foreground">0</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {new Date(post.timestamp).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {(post.status === 'pending' || post.flagged) && (
                        <>
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => handleApprove(post.id)}
                            className="gap-1"
                          >
                            <CheckCircle className="h-3 w-3" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleRemove(post.id)}
                            className="gap-1"
                          >
                            <XCircle className="h-3 w-3" />
                            Remove
                          </Button>
                        </>
                      )}
                      {post.status === 'approved' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRemove(post.id)}
                          className="gap-1"
                        >
                          <XCircle className="h-3 w-3" />
                          Remove
                        </Button>
                      )}
                      {post.status === 'removed' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleApprove(post.id)}
                          className="gap-1"
                        >
                          <CheckCircle className="h-3 w-3" />
                          Restore
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredPosts.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No posts found matching the current filter.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Moderation Guidelines */}
      <Card className="spectrum-card">
        <CardHeader>
          <CardTitle>Moderation Guidelines</CardTitle>
          <CardDescription>
            Guidelines for reviewing and moderating community content
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-spectrum-accent-success mb-3">✓ Approve Posts That:</h4>
              <ul className="space-y-2 text-sm">
                <li>• Share helpful experiences or advice</li>
                <li>• Ask genuine questions about autism support</li>
                <li>• Provide useful resources or information</li>
                <li>• Offer emotional support to community members</li>
                <li>• Follow community guidelines and tone</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-red-600 mb-3">✗ Remove Posts That:</h4>
              <ul className="space-y-2 text-sm">
                <li>• Contain inappropriate or offensive language</li>
                <li>• Share misinformation about autism</li>
                <li>• Include personal attacks or harassment</li>
                <li>• Violate user privacy or confidentiality</li>
                <li>• Promote harmful or dangerous advice</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};