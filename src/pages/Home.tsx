import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { useState } from "react";
import { 
  BookOpen, 
  Users, 
  Award, 
  Clock, 
  Monitor, 
  CheckCircle,
  TrendingUp,
  Globe,
  Zap
} from "lucide-react";
import techBg from "@/assets/tech-bg.jpg";
import sampleCertificate from "@/assets/sample-certificate.jpg";
import labBg from "@/assets/lab1-bg.jpg";
import Layout from "@/components/Layout";

const Home = () => {
  const [certificateOpen, setCertificateOpen] = useState(false);
  const features = [
    {
      icon: Monitor,
      title: "Online Classes",
      description: "Interactive live sessions with expert instructors"
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Learn at your own pace with recorded sessions"
    },
    {
      icon: Users,
      title: "Student Attendance",
      description: "Track and manage attendance seamlessly"
    },
    {
      icon: Award,
      title: "Certificates",
      description: "Get recognized with official course certificates"
    },
    {
      icon: BookOpen,
      title: "Knowledge Hub",
      description: "Access vast library of learning resources"
    },
    {
      icon: CheckCircle,
      title: "Assignments",
      description: "Practice with hands-on projects and assessments"
    }
  ];

  const stats = [
    { number: "5000+", label: "Students Enrolled" },
    { number: "50+", label: "Expert Instructors" },
    { number: "100+", label: "Courses Available" },
    { number: "95%", label: "Success Rate" }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white py-20 lg:py-32" style={{backgroundImage: `url(${techBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay'}}>
        <div className="absolute inset-0 bg-gradient-hero/80"></div>
        <div className="container px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Master Technology with 
                <span className="block text-secondary-glow">AIM Computer Academy</span>
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                Transform your career with our comprehensive computer education programs. 
                Learn from industry experts and gain practical skills for the digital world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent-glow transition-smooth text-lg px-8" asChild>
                  <Link to="/join">Join for Free</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-secondary hover:bg-white hover:text-primary text-lg px-8" asChild>
                  <Link to="/explore">Explore Courses</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={labBg} 
                alt="Students learning with computers" 
                className="rounded-2xl shadow-glow w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-primary p-4 rounded-xl shadow-card">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-accent" />
                  <div>
                    <div className="font-bold">95% Success Rate</div>
                    <div className="text-sm text-muted-foreground">Job Placement</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose AIM Computer Academy?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience modern education with our comprehensive learning management system
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth group">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    {feature.title === "Certificates" ? (
                      <Dialog open={certificateOpen} onOpenChange={setCertificateOpen}>
                        <DialogTrigger asChild>
                          <CardTitle className="text-xl cursor-pointer hover:text-primary transition-smooth">
                            {feature.title}
                          </CardTitle>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl">
                          <img 
                            src={sampleCertificate} 
                            alt="AIM Computer Academy Certificate" 
                            className="w-full h-auto rounded-lg"
                          />
                        </DialogContent>
                      </Dialog>
                    ) : (
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    )}
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-secondary text-white">
        <div className="container px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-white/90">
              Join thousands of students who have transformed their careers with our expert-led courses
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-secondary hover:bg-white hover:text-primary transition-smooth text-lg px-8" asChild>
                <Link to="/join">Get Started Today</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-secondary hover:bg-white hover:text-primary text-lg px-8" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;