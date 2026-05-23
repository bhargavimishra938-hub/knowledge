import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Download, Calendar, CheckCircle, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import sampleCertificate from "@/assets/sample-certificate.jpg";

const Certificates = () => {
  const completedCourses = [
    {
      title: "Full-Stack Web Development",
      completedDate: "2024-03-15",
      grade: "A+",
      skills: ["React", "Node.js", "MongoDB", "Express"],
      certificateId: "AIM-2024-FS-001"
    },
    {
      title: "Data Science Fundamentals", 
      completedDate: "2024-02-28",
      grade: "A",
      skills: ["Python", "Pandas", "Matplotlib", "Statistics"],
      certificateId: "AIM-2024-DS-002"
    }
  ];

  const availableCertifications = [
    {
      title: "Certified Web Developer",
      description: "Complete certification for modern web development skills",
      requirements: ["Complete 3 core web development courses", "Pass final assessment", "Submit portfolio project"],
      duration: "3-6 months",
      level: "Professional"
    },
    {
      title: "Data Science Specialist",
      description: "Advanced certification in data analysis and machine learning",
      requirements: ["Complete 4 data science courses", "Complete capstone project", "Peer review participation"],
      duration: "4-8 months", 
      level: "Expert"
    },
    {
      title: "Mobile App Developer",
      description: "Certification for cross-platform mobile application development",
      requirements: ["Complete mobile development track", "Build and deploy 2 apps", "Code review assessment"],
      duration: "3-5 months",
      level: "Professional"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="h-10 w-10" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold">
              Your Certificates
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Showcase your achievements with official certificates from AIM Computer Academy. 
              Download, share, and add them to your professional profile.
            </p>
          </div>
        </div>
      </section>

      {/* Sample Certificate */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Sample Certificate</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              This is what your certificate will look like when you complete a course. 
              Each certificate is personalized with your name and course details.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-glow overflow-hidden">
              <CardContent className="p-0">
                <img 
                  src={sampleCertificate} 
                  alt="Sample AIM Computer Academy Certificate" 
                  className="w-full h-auto"
                />
              </CardContent>
            </Card>
            
            <div className="text-center mt-6 space-y-4">
              <p className="text-muted-foreground">
                All certificates include verification codes and can be verified on our website
              </p>
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                Verify a Certificate
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* My Certificates */}
      <section className="py-20 bg-muted">
        <div className="container px-4">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">My Certificates</h2>
            <p className="text-muted-foreground">
              Certificates you've earned from completed courses
            </p>
          </div>
          
          {completedCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8">
              {completedCourses.map((course, index) => (
                <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                        <Award className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl">{course.title}</CardTitle>
                        <p className="text-muted-foreground">Certificate ID: {course.certificateId}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        Grade: {course.grade}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Completed on {new Date(course.completedDate).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="font-medium">Skills Certified:</p>
                      <div className="flex flex-wrap gap-2">
                        {course.skills.map((skill, i) => (
                          <Badge key={i} variant="outline">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-4">
                      <Button className="flex-1 bg-gradient-primary hover:bg-primary-glow transition-smooth">
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </Button>
                      <Button variant="outline">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="shadow-card text-center p-12">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-4">No Certificates Yet</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Complete your first course to earn your certificate and showcase your new skills!
              </p>
              <Button className="bg-gradient-primary hover:bg-primary-glow transition-smooth">
                Browse Courses
              </Button>
            </Card>
          )}
        </div>
      </section>

      {/* Professional Certifications */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Professional Certifications</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take your career to the next level with our comprehensive professional certification programs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {availableCertifications.map((cert, index) => (
              <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-center">{cert.title}</CardTitle>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">{cert.level}</Badge>
                    <Badge variant="outline">{cert.duration}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-center">
                    {cert.description}
                  </p>
                  
                  <div className="space-y-2">
                    <p className="font-medium">Requirements:</p>
                    <ul className="text-sm space-y-1">
                      {cert.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button className="w-full bg-gradient-primary hover:bg-primary-glow transition-smooth">
                    Start Certification Path
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Section */}
      <section className="py-20 bg-muted">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Certificate Verification</h2>
            <p className="text-muted-foreground mb-8">
              All AIM Computer Academy certificates can be verified using their unique certificate ID. 
              Employers and institutions can verify the authenticity of any certificate.
            </p>
            
            <Card className="shadow-card">
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Certificate ID</label>
                    <input 
                      type="text" 
                      placeholder="Enter certificate ID (e.g., AIM-2024-FS-001)"
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <Button className="w-full bg-gradient-primary hover:bg-primary-glow transition-smooth">
                    Verify Certificate
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Certificates;