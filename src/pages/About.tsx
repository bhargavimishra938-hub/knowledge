import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Target, Users, Zap } from "lucide-react";
import frontBg from "@/assets/front-bg.jpg";
import Layout from "@/components/Layout";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide world-class computer education that empowers students with practical skills and knowledge for successful careers in technology."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We embrace cutting-edge technologies and modern teaching methodologies to deliver the most effective learning experience."
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a supportive learning community where students, instructors, and industry professionals collaborate and grow together."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to maintaining the highest standards in education quality, student support, and career development."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white h-screen" style={{ backgroundImage: `url(${frontBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay' }}>
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold pt-40">
              About AIM Computer Academy
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              AIM Computer Academy is a leading institution dedicated to providing high-quality computer education and professional skill development.We offer a wide range of certified courses including Basic Computer Training, Tally, MS Office, DCA, ADCA, Graphic Designing, Web Development, Digital Marketing, and Programming Languages (C, C++, Python, Java).
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2002, AIM Computer Academy began with a simple vision: to make 
                  quality computer education accessible to everyone. What started as a small 
                  training center has grown into a comprehensive learning management system 
                  serving thousands of students worldwide.
                </p>
                <p>
                  Our journey has been marked by continuous innovation, adapting to the 
                  ever-evolving technology landscape while maintaining our core commitment 
                  to student success. We've pioneered online learning solutions, developed 
                  industry partnerships, and created a supportive community that extends 
                  far beyond the classroom.
                </p>
                <p>
                  Today, we're proud to be at the forefront of digital education, offering 
                  cutting-edge courses, flexible learning options, and comprehensive student 
                  support systems that prepare our graduates for successful technology careers.
                </p>
              </div>
            </div>
            <div className="bg-gradient-primary rounded-2xl p-8 text-white">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Our Impact</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold mb-2">5000+</div>
                    <div className="text-white/80">Graduates</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">95%</div>
                    <div className="text-white/80">Job Placement</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">50+</div>
                    <div className="text-white/80">Expert Instructors</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">10+</div>
                    <div className="text-white/80">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Directors */}
      <section className="py-20 bg-muted">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Director
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet the visionaries behind AIM Computer Academy's success
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {[
              { name: "Dr. Sarah Johnson", role: "Director & Founder", experience: "15+ years in EdTech" },
              { name: "Michael Chen", role: "Head of Curriculum", experience: "12+ years in Software Development" }              
            ].map((member, index) => (
              <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth text-center">
                <CardHeader>
                  <div className="w-24 h-24 bg-gradient-secondary rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <p className="text-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{member.experience}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and shape the future of education
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth text-center group">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-bounce">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet the visionaries behind AIM Computer Academy's success
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: "Dr. Sarah Johnson", role: "Director & Founder", experience: "15+ years in EdTech" },
              { name: "Michael Chen", role: "Head of Curriculum", experience: "12+ years in Software Development" },
              { name: "Lisa Rodriguez", role: "Student Success Manager", experience: "10+ years in Education" },
               { name: "Michael Chen", role: "Head of Curriculum", experience: "12+ years in Software Development" },
                { name: "Michael Chen", role: "Head of Curriculum", experience: "12+ years in Software Development" },
               { name: "Michael Chen", role: "Head of Curriculum", experience: "12+ years in Software Development" }              
            ].map((member, index) => (
              <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth text-center">
                <CardHeader>
                  <div className="w-24 h-24 bg-gradient-secondary rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <p className="text-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{member.experience}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;