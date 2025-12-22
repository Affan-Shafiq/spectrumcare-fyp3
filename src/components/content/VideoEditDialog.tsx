import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Video, UpdateVideoData } from "@/services/contentService";

interface VideoEditDialogProps {
    video: Video | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSave: (id: string, data: UpdateVideoData) => Promise<void>;
}

export const VideoEditDialog = ({ video, open, onOpenChange, onSave }: VideoEditDialogProps) => {
    const [title, setTitle] = useState("");
    const [youtubeLink, setYoutubeLink] = useState("");
    const [duration, setDuration] = useState("");
    const [category, setCategory] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (video) {
            setTitle(video.title);
            setYoutubeLink(video.youtubeLink);
            setDuration(video.duration);
            setCategory(video.category);
        }
    }, [video]);

    const handleSave = async () => {
        if (!video) return;

        setIsLoading(true);
        try {
            await onSave(video.id, {
                title,
                youtubeLink,
                duration,
                category
            });
            onOpenChange(false);
        } catch (error) {
            console.error('Save error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!video) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-xl">
                <DialogHeader>
                    <DialogTitle className="text-spectrum-text-primary">Edit Video</DialogTitle>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="edit-video-title">Title</Label>
                        <Input
                            id="edit-video-title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter video title"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="edit-youtube-link">YouTube Link</Label>
                        <Input
                            id="edit-youtube-link"
                            value={youtubeLink}
                            onChange={(e) => setYoutubeLink(e.target.value)}
                            placeholder="https://youtube.com/watch?v=..."
                            type="url"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="edit-duration">Duration</Label>
                        <Input
                            id="edit-duration"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            placeholder="e.g., 15:32"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="edit-video-category">Category</Label>
                        <Input
                            id="edit-video-category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="e.g., educational, therapy-techniques"
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isLoading}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        disabled={isLoading}
                        className="bg-spectrum-accent-primary hover:bg-spectrum-accent-primary/90 text-white"
                    >
                        {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
