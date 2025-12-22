import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Play } from "lucide-react";
import { CreateBlogData, CreateVideoData } from "@/services/contentService";

interface AddContentFormProps {
    onCreateBlog: (data: CreateBlogData) => Promise<void>;
    onCreateVideo: (data: CreateVideoData) => Promise<void>;
}

export const AddContentForm = ({ onCreateBlog, onCreateVideo }: AddContentFormProps) => {
    const [contentType, setContentType] = useState<"blog" | "video" | "">("");
    const [isLoading, setIsLoading] = useState(false);

    // Blog fields
    const [blogTitle, setBlogTitle] = useState("");
    const [blogSummary, setBlogSummary] = useState("");
    const [blogContent, setBlogContent] = useState("");
    const [blogCategory, setBlogCategory] = useState("");

    // Video fields
    const [videoTitle, setVideoTitle] = useState("");
    const [youtubeLink, setYoutubeLink] = useState("");
    const [duration, setDuration] = useState("");
    const [videoCategory, setVideoCategory] = useState("");

    const resetForm = () => {
        setBlogTitle("");
        setBlogSummary("");
        setBlogContent("");
        setBlogCategory("");
        setVideoTitle("");
        setYoutubeLink("");
        setDuration("");
        setVideoCategory("");
        setContentType("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (contentType === "blog") {
                await onCreateBlog({
                    title: blogTitle,
                    summary: blogSummary,
                    content: blogContent,
                    category: blogCategory
                });
            } else if (contentType === "video") {
                await onCreateVideo({
                    title: videoTitle,
                    youtubeLink,
                    duration,
                    category: videoCategory
                });
            }
            resetForm();
        } catch (error) {
            console.error('Submit error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-spectrum-text-primary">Add New Content</CardTitle>
                <CardDescription>Create a new blog post or add a video resource</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Content Type Selection */}
                    <div className="space-y-2">
                        <Label htmlFor="content-type">Content Type *</Label>
                        <Select value={contentType} onValueChange={(value: "blog" | "video") => setContentType(value)}>
                            <SelectTrigger id="content-type">
                                <SelectValue placeholder="Select content type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="blog">
                                    <div className="flex items-center gap-2">
                                        <FileText className="w-4 h-4" />
                                        <span>Blog Post</span>
                                    </div>
                                </SelectItem>
                                <SelectItem value="video">
                                    <div className="flex items-center gap-2">
                                        <Play className="w-4 h-4" />
                                        <span>Video Content</span>
                                    </div>
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Blog Form Fields */}
                    {contentType === "blog" && (
                        <div className="space-y-4 animate-in fade-in-50 duration-300">
                            <div className="space-y-2">
                                <Label htmlFor="blog-title">Title *</Label>
                                <Input
                                    id="blog-title"
                                    value={blogTitle}
                                    onChange={(e) => setBlogTitle(e.target.value)}
                                    placeholder="Enter blog title"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="blog-category">Category *</Label>
                                <Input
                                    id="blog-category"
                                    value={blogCategory}
                                    onChange={(e) => setBlogCategory(e.target.value)}
                                    placeholder="e.g., autism-awareness, parenting-tips"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="blog-summary">Summary *</Label>
                                <Textarea
                                    id="blog-summary"
                                    value={blogSummary}
                                    onChange={(e) => setBlogSummary(e.target.value)}
                                    placeholder="Brief summary of the blog post"
                                    rows={3}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="blog-content">Content *</Label>
                                <Textarea
                                    id="blog-content"
                                    value={blogContent}
                                    onChange={(e) => setBlogContent(e.target.value)}
                                    placeholder="Full blog content"
                                    rows={10}
                                    className="font-mono text-sm"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    {/* Video Form Fields */}
                    {contentType === "video" && (
                        <div className="space-y-4 animate-in fade-in-50 duration-300">
                            <div className="space-y-2">
                                <Label htmlFor="video-title">Title *</Label>
                                <Input
                                    id="video-title"
                                    value={videoTitle}
                                    onChange={(e) => setVideoTitle(e.target.value)}
                                    placeholder="Enter video title"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="youtube-link">YouTube Link *</Label>
                                <Input
                                    id="youtube-link"
                                    type="url"
                                    value={youtubeLink}
                                    onChange={(e) => setYoutubeLink(e.target.value)}
                                    placeholder="https://youtube.com/watch?v=..."
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="video-duration">Duration *</Label>
                                <Input
                                    id="video-duration"
                                    value={duration}
                                    onChange={(e) => setDuration(e.target.value)}
                                    placeholder="e.g., 15:32"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="video-category">Category *</Label>
                                <Input
                                    id="video-category"
                                    value={videoCategory}
                                    onChange={(e) => setVideoCategory(e.target.value)}
                                    placeholder="e.g., educational, therapy-techniques"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    {/* Submit Button */}
                    {contentType && (
                        <div className="flex gap-3 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={resetForm}
                                disabled={isLoading}
                            >
                                Reset
                            </Button>
                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="bg-spectrum-accent-primary hover:bg-spectrum-accent-primary/90 text-white"
                            >
                                {isLoading ? "Creating..." : `Create ${contentType === "blog" ? "Blog Post" : "Video"}`}
                            </Button>
                        </div>
                    )}
                </form>
            </CardContent>
        </Card>
    );
};
