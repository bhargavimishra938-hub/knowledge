import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, User, ChevronLeft, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";

const Playlist = () => {
  const navigate = useNavigate();
  
  // Simulate login status - in a real app, this would come from authentication context
  const isLoggedIn = false;

  const videoPlaylists = [
    {
      id: 1,
      title: "Getting Started with Web Development",
      description: "Essential basics for beginners starting their coding journey",
      videosCount: 8,
      duration: "45 min",
      instructor: "Priya Sharma",
      thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=225&fit=crop",
      level: "Beginner",
      category: "Web Development"
    },
    {
      id: 2,
      title: "JavaScript Fundamentals",
      description: "Core JavaScript concepts every developer should know",
      videosCount: 12,
      duration: "1h 20min",
      instructor: "Rajesh Kumar",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop",
      level: "Beginner",
      category: "Programming"
    },
    {
      id: 3,
      title: "React Components Deep Dive",
      description: "Master React components, props, and state management",
      videosCount: 15,
      duration: "2h 10min",
      instructor: "Anita Verma",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=225&fit=crop",
      level: "Intermediate",
      category: "React"
    },
    {
      id: 4,
      title: "CSS Styling Techniques",
      description: "Modern CSS techniques for beautiful web interfaces",
      videosCount: 10,
      duration: "1h 30min",
      instructor: "Vikash Singh",
      thumbnail: "https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?w=400&h=225&fit=crop",
      level: "Beginner",
      category: "CSS"
    },
    {
      id: 5,
      title: "Database Design Basics",
      description: "Learn how to design efficient and scalable databases",
      videosCount: 9,
      duration: "1h 15min",
      instructor: "Sunita Gupta",
      thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=225&fit=crop",
      level: "Intermediate",
      category: "Database"
    }
  ];

  return (
    <Layout>
      {/* Header Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            
            
            <div className="text-center space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold">
                Video Learning Playlists
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                Start your learning journey with our curated video playlists. 
                Each playlist is designed to build your skills step by step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Playlists Grid */}
      <section className="py-20">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videoPlaylists.map((playlist, index) => {
              const isLocked = !isLoggedIn && index !== 0; // First video (index 0) is always unlocked
              
              return (
                <Card 
                  key={playlist.id} 
                  className={`shadow-card hover:shadow-card-hover transition-smooth group cursor-pointer overflow-hidden ${
                    isLocked ? 'opacity-75' : ''
                  }`}
                >
                  <div className="relative">
                    <img 
                      src={playlist.thumbnail} 
                      alt={playlist.title}
                      className={`w-full h-48 object-cover transition-smooth ${
                        isLocked ? 'filter grayscale' : 'group-hover:scale-105'
                      }`}
                    />
                    
                    {/* Lock overlay for locked videos */}
                    {isLocked && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <div className="text-center space-y-2">
                          <Lock className="h-8 w-8 text-white mx-auto" />
                          <p className="text-white text-sm font-medium">Login to Unlock</p>
                          <Button 
                            size="sm" 
                            onClick={() => navigate('/login')}
                            className="bg-primary hover:bg-primary-glow"
                          >
                            Login Now
                          </Button>
                        </div>
                      </div>
                    )}
                    
                    {/* Play button for unlocked videos */}
                    {!isLocked && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
                        <Button size="lg" className="bg-primary hover:bg-primary-glow">
                          <Play className="h-5 w-5 mr-2" />
                          Play Playlist
                        </Button>
                      </div>
                    )}
                  <Badge 
                    variant="secondary" 
                    className="absolute top-4 left-4 bg-black/70 text-white"
                  >
                    {playlist.videosCount} Videos
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className={`absolute top-4 right-4 ${
                      playlist.level === 'Beginner' ? 'bg-green-500/20 text-green-300 border-green-500' :
                      playlist.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500' :
                      'bg-red-500/20 text-red-300 border-red-500'
                    }`}
                  >
                    {playlist.level}
                  </Badge>
                </div>
                
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-gradient-primary text-white">
                      {playlist.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-smooth">
                    {playlist.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {playlist.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{playlist.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{playlist.instructor}</span>
                    </div>
                  </div>
                  
                  {isLocked ? (
                    <Button 
                      className="w-full bg-muted hover:bg-muted transition-smooth"
                      disabled
                    >
                      <Lock className="h-4 w-4 mr-2" />
                      Login Required
                    </Button>
                  ) : (
                    <Button className="w-full bg-gradient-primary hover:bg-primary-glow transition-smooth">
                      Start Learning
                    </Button>
                  )}
                </CardContent>
              </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-16 bg-muted">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-2xl lg:text-3xl font-bold">
              Learning Tips
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <Play className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold">Practice Along</h3>
                <p className="text-sm text-muted-foreground">
                  Code along with the videos for better understanding
                </p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold">Take Your Time</h3>
                <p className="text-sm text-muted-foreground">
                  Learn at your own pace, pause and replay as needed
                </p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <User className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold">Ask Questions</h3>
                <p className="text-sm text-muted-foreground">
                  Join our community and ask questions when stuck
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Playlist;