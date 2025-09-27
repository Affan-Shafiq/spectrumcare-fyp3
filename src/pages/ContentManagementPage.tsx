import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff, 
  Play, 
  FileText, 
  Gamepad2,
  Calendar,
  Download,
  Star
} from "lucide-react";
import { mockBlogs, mockVideos, mockGames, BlogPost, VideoContent, GameContent } from "@/data/mockData";

export const ContentManagementPage = () => {
  const [blogs, setBlogs] = useState(mockBlogs);
  const [videos, setVideos] = useState(mockVideos);
  const [games, setGames] = useState(mockGames);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("blogs");

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
      case 'active':
        return 'bg-spectrum-success text-white';
      case 'draft':
      case 'inactive':
        return 'bg-spectrum-info text-white';
      case 'archived':
      case 'maintenance':
        return 'bg-spectrum-text-secondary text-white';
      default:
        return 'bg-spectrum-text-primary text-white';
    }
  };

  const toggleBlogStatus = (id: string) => {
    setBlogs(blogs.map(blog => 
      blog.id === id 
        ? { ...blog, status: blog.status === 'published' ? 'draft' : 'published' as any }
        : blog
    ));
  };

  const toggleVideoStatus = (id: string) => {
    setVideos(videos.map(video => 
      video.id === id 
        ? { ...video, status: video.status === 'active' ? 'inactive' : 'active' as any }
        : video
    ));
  };

  const toggleGameStatus = (id: string) => {
    setGames(games.map(game => 
      game.id === id 
        ? { ...game, status: game.status === 'active' ? 'inactive' : 'active' as any }
        : game
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-spectrum-text-primary">Content Management</h1>
          <p className="text-spectrum-text-secondary mt-1">Manage blogs, videos, and games for the SpectrumCare app</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-spectrum-accent-primary hover:bg-spectrum-accent-primary/90 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Content
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Content</DialogTitle>
              <DialogDescription>
                Create new blog post, video content, or game for the app.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input id="title" className="col-span-3" placeholder="Enter content title" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  Type
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select content type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blog">Blog Post</SelectItem>
                    <SelectItem value="video">Video Content</SelectItem>
                    <SelectItem value="game">Game</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  Description
                </Label>
                <Textarea id="description" className="col-span-3" placeholder="Enter description" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" className="bg-spectrum-accent-primary hover:bg-spectrum-accent-primary/90 text-white">
                Create Content
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="blogs" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Blog Posts</span>
            <span className="sm:hidden">Blogs</span>
          </TabsTrigger>
          <TabsTrigger value="videos" className="flex items-center gap-2">
            <Play className="w-4 h-4" />
            <span className="hidden sm:inline">Video Content</span>
            <span className="sm:hidden">Videos</span>
          </TabsTrigger>
          <TabsTrigger value="games" className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4" />
            <span className="hidden sm:inline">Games</span>
            <span className="sm:hidden">Games</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="blogs" className="space-y-4">
          <div className="grid gap-4">
            {blogs.map((blog) => (
              <Card key={blog.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{blog.title}</CardTitle>
                      <CardDescription className="mt-1">
                        By {blog.author} • {new Date(blog.publishDate).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(blog.status)}>
                        {blog.status}
                      </Badge>
                      <Badge variant="outline" className="bg-spectrum-background text-spectrum-text-primary border-spectrum-text-primary/20">
                        {blog.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-4 text-sm text-spectrum-text-secondary">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {blog.views} views
                      </span>
                      <span>{blog.tags.join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleBlogStatus(blog.id)}
                        className="text-spectrum-text-primary border-spectrum-text-primary/20 hover:bg-spectrum-background"
                      >
                        {blog.status === 'published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                      <Button variant="outline" size="sm" className="text-spectrum-text-primary border-spectrum-text-primary/20 hover:bg-spectrum-background">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="videos" className="space-y-4">
          <div className="grid gap-4">
            {videos.map((video) => (
              <Card key={video.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{video.title}</CardTitle>
                      <CardDescription className="mt-1">
                        Duration: {video.duration} • Uploaded: {new Date(video.uploadDate).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(video.status)}>
                        {video.status}
                      </Badge>
                      <Badge variant="outline" className="bg-spectrum-background text-spectrum-text-primary border-spectrum-text-primary/20">
                        {video.ageGroup}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-4 text-sm text-spectrum-text-secondary">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {video.views} views
                      </span>
                      <span>{video.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleVideoStatus(video.id)}
                        className="text-spectrum-text-primary border-spectrum-text-primary/20 hover:bg-spectrum-background"
                      >
                        {video.status === 'active' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                      <Button variant="outline" size="sm" className="text-spectrum-text-primary border-spectrum-text-primary/20 hover:bg-spectrum-background">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="games" className="space-y-4">
          <div className="grid gap-4">
            {games.map((game) => (
              <Card key={game.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{game.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {game.description}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(game.status)}>
                        {game.status}
                      </Badge>
                      <Badge variant="outline" className="bg-spectrum-background text-spectrum-text-primary border-spectrum-text-primary/20">
                        {game.ageGroup}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-4 text-sm text-spectrum-text-secondary">
                      <span className="flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        {game.downloads}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        {game.rating}
                      </span>
                      <span>{game.levels} levels</span>
                      <span>{game.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleGameStatus(game.id)}
                        className="text-spectrum-text-primary border-spectrum-text-primary/20 hover:bg-spectrum-background"
                      >
                        {game.status === 'active' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                      <Button variant="outline" size="sm" className="text-spectrum-text-primary border-spectrum-text-primary/20 hover:bg-spectrum-background">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};