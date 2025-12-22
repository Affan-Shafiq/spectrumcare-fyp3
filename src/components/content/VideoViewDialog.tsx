import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Calendar, Tag, Clock } from "lucide-react";
import { Video } from "@/services/contentService";

interface VideoViewDialogProps {
    video: Video | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const VideoViewDialog = ({ video, open, onOpenChange }: VideoViewDialogProps) => {
    if (!video) return null;

    const formatDate = (timestamp: any) => {
        if (!timestamp) return 'N/A';

        try {
            // Handle Firestore Timestamp object
            if (timestamp.toDate && typeof timestamp.toDate === 'function') {
                return timestamp.toDate().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
            }

            // Handle Firestore server timestamp (seconds and nanoseconds)
            if (timestamp._seconds !== undefined) {
                const date = new Date(timestamp._seconds * 1000);
                return date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
            }

            // Handle regular Date object or string
            const date = new Date(timestamp);
            if (!isNaN(date.getTime())) {
                return date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
            }

            return 'N/A';
        } catch (error) {
            console.error('Date formatting error:', error);
            return 'N/A';
        }
    };
    // Extract YouTube video ID from URL
    const getYouTubeEmbedUrl = (url: string) => {
        try {
            const urlObj = new URL(url);
            let videoId = '';

            if (urlObj.hostname.includes('youtube.com')) {
                videoId = urlObj.searchParams.get('v') || '';
            } else if (urlObj.hostname.includes('youtu.be')) {
                videoId = urlObj.pathname.slice(1);
            }

            return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
        } catch {
            return null;
        }
    };

    const embedUrl = getYouTubeEmbedUrl(video.youtubeLink);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-spectrum-text-primary pr-8">
                        {video.title}
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Metadata */}
                    <div className="flex flex-wrap gap-4 text-sm text-spectrum-text-secondary">
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{video.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(video.createdAt)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4" />
                            <Badge variant="outline" className="bg-spectrum-background text-spectrum-text-primary border-spectrum-text-primary/20">
                                {video.category}
                            </Badge>
                        </div>
                        {video.isHidden && (
                            <Badge className="bg-spectrum-text-secondary text-white">
                                Hidden
                            </Badge>
                        )}
                    </div>

                    {/* YouTube Player */}
                    {embedUrl ? (
                        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                            <iframe
                                className="absolute top-0 left-0 w-full h-full rounded-lg"
                                src={embedUrl}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    ) : (
                        <div className="w-full h-64 bg-spectrum-background rounded-lg flex items-center justify-center">
                            <p className="text-spectrum-text-secondary">Invalid YouTube URL</p>
                        </div>
                    )}

                    {/* Updated timestamp */}
                    {video.updatedAt && video.createdAt !== video.updatedAt && (
                        <div className="text-xs text-spectrum-text-secondary pt-2 border-t border-spectrum-text-primary/10">
                            Last updated: {formatDate(video.updatedAt)}
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};
