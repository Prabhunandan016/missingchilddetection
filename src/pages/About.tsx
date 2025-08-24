import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Heart, Users, Globe, Award, Zap } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Advanced Security",
      description: "End-to-end encryption and secure data handling to protect sensitive information."
    },
    {
      icon: Zap,
      title: "Real-time Detection",
      description: "State-of-the-art AI facial recognition technology for instant matching."
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Collaboration with law enforcement agencies and organizations worldwide."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Empowering communities to participate in child safety and recovery efforts."
    }
  ];

  const teamMembers = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Chief Technology Officer",
      background: "Former FBI Digital Forensics Specialist with 15 years in child protection technology."
    },
    {
      name: "Michael Rodriguez",
      role: "Director of Operations",
      background: "20+ years in law enforcement, specialized in missing persons investigations."
    },
    {
      name: "Dr. Emily Chen",
      role: "AI Research Lead",
      background: "PhD in Computer Vision, pioneering facial recognition systems for humanitarian causes."
    },
    {
      name: "James Thompson",
      role: "Community Outreach Director",
      background: "Former social worker with expertise in family crisis intervention and support."
    }
  ];

  const achievements = [
    { number: "1,247", label: "Children Reported" },
    { number: "892", label: "Successfully Reunited" },
    { number: "50+", label: "Partner Organizations" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-foreground mb-6">
              About SafeGuard
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We are dedicated to reuniting missing children with their families through innovative technology, 
              community collaboration, and unwavering commitment to child safety.
            </p>
          </div>

          {/* Mission Statement */}
          <Card className="shadow-lg mb-16 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                  To create a comprehensive, technology-driven platform that maximizes the chances of safely reuniting 
                  missing children with their families. We believe every child deserves to come home, and every family 
                  deserves hope, support, and the most advanced tools available in their search.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Key Features */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">How We Make a Difference</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Our Impact</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <Card key={index} className="shadow-lg text-center">
                  <CardContent className="p-6">
                    <div className="text-4xl font-bold text-primary mb-2">{achievement.number}</div>
                    <div className="text-muted-foreground font-medium">{achievement.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Our Story */}
          <Card className="shadow-lg mb-16">
            <CardHeader>
              <CardTitle className="text-2xl">Our Story</CardTitle>
              <CardDescription>How SafeGuard came to be</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                SafeGuard was founded in 2020 by a team of technologists, law enforcement professionals, 
                and child safety advocates who recognized the need for a modern, comprehensive approach 
                to missing children cases.
              </p>
              <p>
                After witnessing the limitations of traditional search methods and the potential of 
                emerging technologies like AI and facial recognition, our founders set out to create 
                a platform that could bridge the gap between cutting-edge technology and compassionate 
                human support.
              </p>
              <p>
                Today, SafeGuard partners with law enforcement agencies, child protection organizations, 
                and communities across the globe to provide hope and results for families in their 
                darkest hours.
              </p>
            </CardContent>
          </Card>

          {/* Leadership Team */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Leadership Team</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {teamMembers.map((member, index) => (
                <Card key={index} className="shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">{member.name}</h3>
                        <Badge variant="outline" className="mb-3">{member.role}</Badge>
                        <p className="text-sm text-muted-foreground">{member.background}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Values */}
          <Card className="shadow-lg mb-16">
            <CardHeader>
              <CardTitle className="text-2xl">Our Values</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Compassion</h3>
                  <p className="text-sm text-muted-foreground">
                    Every family crisis is handled with empathy, understanding, and care.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Integrity</h3>
                  <p className="text-sm text-muted-foreground">
                    Transparency, honesty, and ethical practices in all our operations.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Excellence</h3>
                  <p className="text-sm text-muted-foreground">
                    Continuous improvement and innovation in our technology and services.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card className="shadow-lg bg-gradient-to-r from-primary to-accent text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
              <p className="text-xl mb-6 text-white/90">
                Together, we can make a difference in bringing children home safely.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h3 className="font-semibold mb-1">For Families</h3>
                  <p className="text-sm text-white/80">Report missing children and access support resources</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h3 className="font-semibold mb-1">For Communities</h3>
                  <p className="text-sm text-white/80">Help identify missing children in your area</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h3 className="font-semibold mb-1">For Organizations</h3>
                  <p className="text-sm text-white/80">Partner with us to expand our reach and impact</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;