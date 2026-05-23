import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Clock, Users, Star, Search, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import fullStackBg from "@/assets/full-stack-bg.jpg";
import mobileAppBg from "@/assets/mobile-app-bg.png";
import dataScienceBg from "@/assets/data-science-bg.jpg";
import digitalMarketingBg from "@/assets/digital-marketing-bg.jpg";
import uiUxBg from "@/assets/ui-ux-bg.jpg";
import cybersecurityBg from "@/assets/cybersecurity-bg.jpg";
import techBg from "@/assets/tech-bg.jpg";
import Layout from "@/components/Layout";

const Explore = () => {
  const navigate = useNavigate();
  
  const categories = [
    "All Courses", "Web Development", "Mobile Apps", "Data Science", 
    "Digital Marketing", "Graphic Design", "Cybersecurity"
  ];

  const courses = [
    {
      title: "Full-Stack Web Development",
      description: "Learn HTML, CSS, JavaScript, React, and Node.js to build complete web applications",
      duration: "12 weeks",
      students: 1250,
      rating: 4.9,
      level: "Beginner to Advanced",
      price: "Free",
      category: "Web Development"
    },
    {
      title: "Mobile App Development with React Native",
      description: "Build cross-platform mobile apps for iOS and Android using React Native",
      duration: "10 weeks", 
      students: 890,
      rating: 4.8,
      level: "Intermediate",
      price: "Free",
      category: "Mobile Apps"
    },
    {
      title: "Data Science & Analytics",
      description: "Master Python, SQL, machine learning, and data visualization techniques",
      duration: "14 weeks",
      students: 2100,
      rating: 4.9,
      level: "Beginner to Advanced", 
      price: "Free",
      category: "Data Science"
    },
    {
      title: "Digital Marketing Mastery",
      description: "Learn SEO, social media marketing, Google Ads, and content marketing strategies",
      duration: "8 weeks",
      students: 1680,
      rating: 4.7,
      level: "Beginner",
      price: "Free",
      category: "Digital Marketing"
    },
    {
      title: "UI/UX Design Fundamentals", 
      description: "Create stunning user interfaces and experiences using Figma and design principles",
      duration: "6 weeks",
      students: 950,
      rating: 4.8,
      level: "Beginner",
      price: "Free",
      category: "Graphic Design"
    },
    {
      title: "Cybersecurity Essentials",
      description: "Learn to protect systems, networks, and data from cyber threats and attacks",
      duration: "16 weeks",
      students: 720,
      rating: 4.9,
      level: "Intermediate",
      price: "Free", 
      category: "Cybersecurity"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white" style={{ backgroundImage: `url(${techBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay' }}>
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold">
              Explore Our Courses
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Discover comprehensive programs designed to accelerate your career in technology. 
              All courses are completely free and taught by industry experts.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-muted">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search courses by name, technology, or skill..." 
                className="pl-10 h-12 text-lg"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  variant={index === 0 ? "default" : "outline"}
                  size="sm"
                  className={index === 0 ? "bg-primary" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <Card 
                key={index} 
                className="shadow-card hover:shadow-card-hover transition-smooth group cursor-pointer relative overflow-hidden"
                style={index === 0 ? {
                  backgroundImage: `url(${fullStackBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : index === 1 ? {
                  backgroundImage: `url(${mobileAppBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : index === 2 ? {
                  backgroundImage: `url(${dataScienceBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : index === 3 ? {
                  backgroundImage: `url(${digitalMarketingBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : index === 4 ? {
                  backgroundImage: `url(${uiUxBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : index === 5 ? {
                  backgroundImage: `url(${cybersecurityBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : {}}
              >
                {(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) && <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>}
                <CardHeader className={(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? "relative z-10" : ""}>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-gradient-primary text-white">
                      {course.category}
                    </Badge>
                    <Badge variant="outline" className="text-accent border-accent">
                      {course.price}
                    </Badge>
                  </div>
                  <CardTitle className={`text-xl group-hover:text-primary transition-smooth ${(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? 'text-white' : ''}`}>
                    {course.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className={`space-y-4 ${(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? 'relative z-10' : ''}`}>
                  <p className={`text-sm leading-relaxed ${(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? 'text-white/90' : 'text-muted-foreground'}`}>
                    {course.description}
                  </p>
                  
                  <div className={`grid grid-cols-2 gap-4 text-sm ${(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? 'text-white' : ''}`}>
                    <div className="flex items-center gap-2">
                      <Clock className={`h-4 w-4 ${(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? 'text-white' : 'text-primary'}`} />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className={`h-4 w-4 ${(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? 'text-white' : 'text-primary'}`} />
                      <span>{course.students.toLocaleString()} students</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className={`font-medium ${(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? 'text-white' : ''}`}>{course.rating}</span>
                      <span className={`text-sm ${(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? 'text-white/70' : 'text-muted-foreground'}`}>rating</span>
                    </div>
                    <Badge variant={(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? "secondary" : "outline"} className={(index === 0 || index === 1 || index === 2 || index === 3 || index === 4 || index === 5) ? "bg-white/20 text-white border-white/30" : ""}>{course.level}</Badge>
                  </div>
                  
                  <Button 
                     className="w-full bg-white/20 text-white border-white/30 hover:bg-white/30"
                    onClick={() => navigate('/playlist')}
                  >
                    Enroll Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="py-20 bg-muted">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Structured Learning Paths
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Follow our carefully designed learning paths to master complete skill sets
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Frontend Developer Path",
                courses: ["HTML/CSS Basics", "JavaScript Fundamentals", "React Development", "Advanced Frontend"],
                duration: "20 weeks",
                description: "Become a complete frontend developer",
                image: uiUxBg
              },
              {
                title: "Full-Stack Developer Path", 
                courses: ["Frontend Basics", "Backend Development", "Database Design", "Deployment"],
                duration: "24 weeks",
                description: "Master both frontend and backend development",
                image: fullStackBg
              },
              {
                title: "Data Science Path",
                courses: ["Python Basics", "Data Analysis", "Machine Learning", "Advanced Analytics"],
                duration: "18 weeks", 
                description: "Become a data science professional",
                image: dataScienceBg
              }
            ].map((path, index) => (
              <Card 
                key={index} 
                className="shadow-card hover:shadow-card-hover transition-smooth relative overflow-hidden"
                style={{
                  backgroundImage: `url(${path.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="text-xl text-white">{path.title}</CardTitle>
                  <p className="text-white/90">{path.description}</p>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                  <div className="space-y-2">
                    {path.courses.map((course, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <span className="text-sm text-white">{course}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/80">
                    <Clock className="h-4 w-4 text-white" />
                    <span>{path.duration} total</span>
                  </div>
                  <Button variant="outline" className="w-full bg-white/20 text-white border-white/30 hover:bg-white/30">
                    View Path Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Explore;