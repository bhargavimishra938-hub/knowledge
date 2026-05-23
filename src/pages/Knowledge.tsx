import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BookOpen, Download, Clock, Search, Filter, FileText, Video, Code, Award } from "lucide-react";
import knowledgeHubBg from "@/assets/css-bg.jpg";
import reactBg from "@/assets/react-bg.jpg";
import javaScriptBg from "@/assets/javascript2-bg.jpg";
import cssBg from "@/assets/css-bg.jpg";
import techBg from "@/assets/tech-bg.jpg";
import Layout from "@/components/Layout";

const Knowledge = () => {
  const categories = [
    { name: "All Resources", count: 245, icon: BookOpen },
    { name: "Video Tutorials", count: 89, icon: Video },
    { name: "Documentation", count: 67, icon: FileText },
    { name: "Code Examples", count: 52, icon: Code },
    { name: "Certificates", count: 37, icon: Award }
  ];

  const resources = [
    {
      title: "Complete React.js Fundamentals Guide",
      type: "Documentation",
      description: "Comprehensive guide covering React components, hooks, state management, and best practices",
      downloadCount: 1520,
      readTime: "45 min",
      category: "Web Development",
      featured: true
    },
    {
      title: "JavaScript ES6+ Features Tutorial",
      type: "Video Tutorial",
      description: "Learn modern JavaScript features including arrow functions, destructuring, async/await, and modules",
      downloadCount: 2340,
      readTime: "2h 30min",
      category: "Web Development",
      featured: true
    },
    {
      title: "Database Design Best Practices",
      type: "Documentation",
      description: "Learn how to design efficient, scalable databases with proper normalization and indexing",
      downloadCount: 890,
      readTime: "30 min",
      category: "Database",
      featured: false
    },
    {
      title: "Python Data Analysis Code Examples",
      type: "Code Examples",
      description: "Practical Python scripts for data cleaning, analysis, and visualization using pandas and matplotlib",
      downloadCount: 1150,
      readTime: "1h 15min",
      category: "Data Science",
      featured: false
    },
    {
      title: "Mobile App Development Checklist",
      type: "Documentation",
      description: "Step-by-step checklist for building, testing, and deploying mobile applications",
      downloadCount: 670,
      readTime: "20 min",
      category: "Mobile Development",
      featured: false
    },
    {
      title: "CSS Grid and Flexbox Masterclass",
      type: "Video Tutorial",
      description: "Master modern CSS layout techniques with practical examples and real-world projects",
      downloadCount: 1890,
      readTime: "3h 45min",
      category: "Web Development",
      featured: true
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Video Tutorial": return Video;
      case "Documentation": return FileText;
      case "Code Examples": return Code;
      default: return BookOpen;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Video Tutorial": return "bg-red-100 text-red-800 border-red-200";
      case "Documentation": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Code Examples": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white" style={{ backgroundImage: `url(${techBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay' }}>
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold">
              Knowledge Hub
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Access our comprehensive library of learning resources, tutorials, documentation,
              and code examples to accelerate your learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Categories */}
      <section className="py-12 bg-muted">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search tutorials, documentation, code examples..."
                className="pl-10 h-12 text-lg"
              />
            </div>

            {/* Categories */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {categories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <Card key={index} className="cursor-pointer hover:shadow-card-hover transition-smooth group">
                    <CardContent className="p-4 text-center">
                      <Icon className="h-8 w-8 mx-auto mb-2 text-primary group-hover:scale-110 transition-bounce" />
                      <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                      <p className="text-muted-foreground text-xs">{category.count} items</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}

      <section className="py-20">
        <div className="container px-4">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Resources</h2>
            <p className="text-muted-foreground">
              Handpicked resources that will accelerate your learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {resources.filter(resource => resource.featured).map((resource, index) => {
              const TypeIcon = getTypeIcon(resource.type);
              return (
                <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth group"
                  style={index === 0 ? {
                    backgroundImage: `url(${reactBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }: index === 1 ? {
                  backgroundImage: `url(${javaScriptBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'}:
                  index === 2 ? {
                  backgroundImage: `url(${cssBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'}:{}}

                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={getTypeColor(resource.type)}>
                        <TypeIcon className="h-3 w-3 mr-1" />
                        {resource.type}
                      </Badge>
                      <Badge variant="outline" className="text-white">{resource.category}</Badge>
                    </div>
                    <CardTitle className="text-white group-hover:text-primary transition-smooth">
                      {resource.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-white text-white leading-relaxed">
                      {resource.description}
                    </p>

                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Download className="h-4 w-4 text-white" />
                          <span>{resource.downloadCount.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-white" />
                          <span>{resource.readTime}</span>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full bg-gradient-primary hover:bg-primary-glow transition-smooth">
                      Access Resource
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* All Resources */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">All Resources</h2>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter & Sort
              </Button>
            </div>

            <div className="grid gap-6">
              {resources.map((resource, index) => {
                const TypeIcon = getTypeIcon(resource.type);
                return (
                  <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth">
                    <CardContent className="p-6">
                      <div className="grid md:grid-cols-4 gap-4 items-start">
                        <div className="md:col-span-3 space-y-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge className={getTypeColor(resource.type)}>
                              <TypeIcon className="h-3 w-3 mr-1" />
                              {resource.type}
                            </Badge>
                            <Badge variant="outline">{resource.category}</Badge>
                            {resource.featured && (
                              <Badge className="bg-gradient-primary text-white">Featured</Badge>
                            )}
                          </div>

                          <h3 className="text-xl font-semibold hover:text-primary transition-smooth cursor-pointer">
                            {resource.title}
                          </h3>

                          <p className="text-muted-foreground leading-relaxed">
                            {resource.description}
                          </p>

                          <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Download className="h-4 w-4" />
                              <span>{resource.downloadCount.toLocaleString()} downloads</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{resource.readTime}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <Button className="bg-gradient-primary hover:bg-primary-glow transition-smooth">
                            Access Now
                          </Button>
                          <Button variant="outline" size="sm">
                            Download
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-20 bg-muted">
        <div className="container px-4">
          <Card className="max-w-2xl mx-auto shadow-card">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Contribute to Knowledge Hub</CardTitle>
              <p className="text-muted-foreground">
                Share your expertise by contributing resources to help other students
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <Button className="bg-gradient-secondary hover:text-primary hover:bg-primary transition-smooth">
                  Submit Resource
                </Button>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                All submissions are reviewed by our expert team before publication
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Knowledge;