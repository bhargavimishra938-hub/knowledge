import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  Code, 
  PlayCircle,
  Upload,
  Download
} from "lucide-react";
import Layout from "@/components/Layout";

const Assignments = () => {
  const activeAssignments = [
    {
      id: 1,
      title: "Build a React Todo App",
      course: "Full-Stack Web Development",
      type: "Project",
      dueDate: "2024-03-25",
      difficulty: "Intermediate",
      points: 100,
      description: "Create a fully functional todo application using React with add, edit, delete, and filter functionality",
      requirements: ["Use React hooks", "Implement local storage", "Add responsive design", "Include form validation"],
      timeEstimate: "6-8 hours",
      status: "in-progress",
      progress: 45
    },
    {
      id: 2,
      title: "Data Analysis with Python",
      course: "Data Science Fundamentals", 
      type: "Analysis",
      dueDate: "2024-03-28",
      difficulty: "Beginner",
      points: 75,
      description: "Analyze a dataset of customer purchases and create visualizations to identify trends and patterns",
      requirements: ["Use pandas for data manipulation", "Create 3 different chart types", "Write analysis summary"],
      timeEstimate: "4-5 hours",
      status: "not-started",
      progress: 0
    },
    {
      id: 3,
      title: "Database Design Exercise",
      course: "Database Fundamentals",
      type: "Design",
      dueDate: "2024-03-30",
      difficulty: "Advanced", 
      points: 125,
      description: "Design a normalized database schema for an e-commerce platform with proper relationships",
      requirements: ["Create ER diagram", "Normalize to 3NF", "Include sample queries", "Document design decisions"],
      timeEstimate: "8-10 hours",
      status: "not-started",
      progress: 0
    }
  ];

  const completedAssignments = [
    {
      id: 4,
      title: "HTML/CSS Landing Page",
      course: "Web Development Basics",
      type: "Project",
      completedDate: "2024-03-10",
      grade: "A+",
      points: 80,
      feedback: "Excellent work! Great attention to detail and responsive design implementation."
    },
    {
      id: 5,
      title: "JavaScript Fundamentals Quiz",
      course: "JavaScript Essentials",
      type: "Quiz",
      completedDate: "2024-03-05",
      grade: "A",
      points: 90,
      feedback: "Strong understanding of core concepts. Minor improvements needed in async programming."
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in-progress": return "bg-blue-100 text-blue-800 border-blue-200";
      case "not-started": return "bg-gray-100 text-gray-800 border-gray-200";
      case "overdue": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-800 border-green-200";
      case "Intermediate": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Advanced": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Project": return Code;
      case "Quiz": return FileText;
      case "Analysis": return PlayCircle;
      case "Design": return FileText;
      default: return FileText;
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold">
              Your Assignments
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Track your progress, submit assignments, and receive feedback to accelerate your learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-12 bg-muted">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-primary mb-2">3</div>
                <div className="text-muted-foreground text-sm">Active</div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-green-600 mb-2">12</div>
                <div className="text-muted-foreground text-sm">Completed</div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-yellow-600 mb-2">1</div>
                <div className="text-muted-foreground text-sm">Due Soon</div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-primary mb-2">87%</div>
                <div className="text-muted-foreground text-sm">Avg. Grade</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Assignment Tabs */}
      <section className="py-20">
        <div className="container px-4">
          <Tabs defaultValue="active" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="active">Active Assignments</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-6">
              {activeAssignments.map((assignment) => {
                const TypeIcon = getTypeIcon(assignment.type);
                const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
                
                return (
                  <Card key={assignment.id} className="shadow-card hover:shadow-card-hover transition-smooth">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <TypeIcon className="h-5 w-5 text-primary" />
                            <CardTitle className="text-xl">{assignment.title}</CardTitle>
                          </div>
                          <p className="text-muted-foreground">{assignment.course}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge className={getStatusColor(assignment.status)}>
                            {assignment.status === "in-progress" && <PlayCircle className="h-3 w-3 mr-1" />}
                            {assignment.status === "not-started" && <Clock className="h-3 w-3 mr-1" />}
                            {assignment.status.replace("-", " ")}
                          </Badge>
                          <Badge className={getDifficultyColor(assignment.difficulty)}>
                            {assignment.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-muted-foreground leading-relaxed">
                        {assignment.description}
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">Requirements:</h4>
                            <ul className="text-sm space-y-1">
                              {assignment.requirements.map((req, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-primary" />
                              <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                            </div>
                            <span className={daysUntilDue <= 3 ? "text-red-600 font-medium" : ""}>
                              {daysUntilDue > 0 ? `${daysUntilDue} days left` : "Overdue"}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-primary" />
                              <span>Est. time: {assignment.timeEstimate}</span>
                            </div>
                            <span className="font-medium">{assignment.points} points</span>
                          </div>
                          
                          {assignment.status === "in-progress" && (
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Progress</span>
                                <span>{assignment.progress}%</span>
                              </div>
                              <Progress value={assignment.progress} className="w-full" />
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex gap-3 pt-4">
                        <Button className="bg-gradient-primary hover:bg-primary-glow transition-smooth">
                          {assignment.status === "in-progress" ? "Continue Work" : "Start Assignment"}
                        </Button>
                        <Button variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Download Materials
                        </Button>
                        {assignment.status === "in-progress" && (
                          <Button variant="outline">
                            <Upload className="h-4 w-4 mr-2" />
                            Submit Work
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </TabsContent>

            <TabsContent value="completed" className="space-y-6">
              {completedAssignments.map((assignment) => {
                const TypeIcon = getTypeIcon(assignment.type);
                
                return (
                  <Card key={assignment.id} className="shadow-card">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <TypeIcon className="h-5 w-5 text-primary" />
                            <CardTitle className="text-xl">{assignment.title}</CardTitle>
                          </div>
                          <p className="text-muted-foreground">{assignment.course}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Completed
                          </Badge>
                          <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                            Grade: {assignment.grade}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span>Completed: {new Date(assignment.completedDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            <span>Points earned: {assignment.points}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <h4 className="font-medium">Instructor Feedback:</h4>
                          <p className="text-sm text-muted-foreground italic">
                            "{assignment.feedback}"
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex gap-3 pt-4">
                        <Button variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Download Submission
                        </Button>
                        <Button variant="outline">
                          View Detailed Feedback
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Upcoming Deadlines */}
      <section className="py-20 bg-muted">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Upcoming Deadlines</h2>
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {activeAssignments.slice(0, 3).map((assignment, index) => {
                    const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
                    
                    return (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background">
                        <div className="flex-1">
                          <h4 className="font-medium">{assignment.title}</h4>
                          <p className="text-sm text-muted-foreground">{assignment.course}</p>
                        </div>
                        <div className="text-right">
                          <div className={`text-sm font-medium ${daysUntilDue <= 3 ? "text-red-600" : "text-muted-foreground"}`}>
                            {daysUntilDue > 0 ? `${daysUntilDue} days` : "Overdue"}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(assignment.dueDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Assignments;