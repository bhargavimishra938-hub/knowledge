import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import techBg from "@/assets/tech-bg.jpg";
import Layout from "@/components/Layout";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 93350 26106", "+91 96218 67745"],
      description: "Call us during business hours"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["aim.cica@gmail.com", "support@aimacademy.edu"],
      description: "We'll respond within 24 hours"
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["53 A , main road Karrahi, Barra, Kanpur city-208027"],
      description: "Visit our campus"
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Sat: 7:30 AM - 8:00 PM","lunch-break: 11:30 PM - 3:00 PM"],
      description: "Sunday closed"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white" style={{ backgroundImage: `url(${techBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay'}} >
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold">
              Get in Touch
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Have questions about our programs? Ready to start your learning journey? 
              We're here to help you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth text-center group">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-bounce">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{info.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {info.details.map((detail, i) => (
                      <p key={i} className="font-medium">{detail}</p>
                    ))}
                    <p className="text-muted-foreground text-sm">{info.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Send us a Message</h2>
              <p className="text-muted-foreground">
                Fill out the form below and we'll get back to you as soon as possible. 
                Whether you have questions about courses, admissions, or technical support, 
                we're here to help.
              </p>
              
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Enter your first name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Enter your last name" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="Enter your phone number" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="What is this regarding?" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us more about your inquiry..." 
                        className="min-h-[120px]"
                      />
                    </div>
                    
                    <Button className="w-full bg-gradient-primary hover:bg-primary-glow transition-smooth">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
              
              <div className="space-y-4">
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="text-lg">How do I enroll in a course?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      You can enroll by clicking "Join for Free" and creating an account. 
                      Browse our course catalog and select the programs that interest you.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Are the classes live or recorded?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      We offer both live interactive sessions and recorded classes for 
                      maximum flexibility. You can attend live sessions or watch recordings 
                      at your convenience.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Do you provide certificates?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Yes! Upon successful completion of courses, you'll receive official 
                      certificates that you can add to your resume and LinkedIn profile.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="text-lg">What technical support is available?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Our technical support team is available during business hours to 
                      help with platform issues, course access, and general technical questions.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Visit Our Campus</h2>
            <p className="text-muted-foreground">
              Located in the heart of the education district, our modern facilities 
              provide the perfect environment for learning.
            </p>
          </div>
          
          <div className="bg-gradient-secondary rounded-2xl h-96 flex items-center justify-center text-white">
            <div className="text-center">
              <MapPin className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Interactive Map</h3>
              <p className="text-white/80">Map integration would be implemented here</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;