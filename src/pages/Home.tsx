import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Search, Camera, BarChart3, Heart, Users, Clock, MapPin } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Report Missing Child",
      description: "Quickly submit detailed information about missing children with our secure reporting system.",
      link: "/report",
      color: "text-primary"
    },
    {
      icon: Camera,
      title: "Live Video Detection",
      description: "Advanced face detection technology to match faces from live camera feeds with our database.",
      link: "/live-detection",
      color: "text-accent"
    },
    {
      icon: Search,
      title: "Photo Verification",
      description: "Upload photos to check if they match any children in our missing persons database.",
      link: "/photo-check",
      color: "text-success"
    },
    {
      icon: BarChart3,
      title: "Statistics Dashboard",
      description: "Real-time insights on missing children reports, matches, and successful reunifications.",
      link: "/statistics",
      color: "text-warning"
    }
  ];

  const stats = [
    { label: "Children Reported", value: "1,247", icon: Users },
    { label: "Successfully Reunited", value: "892", icon: Heart },
    { label: "Active Cases", value: "355", icon: Clock },
    { label: "Locations Covered", value: "50+", icon: MapPin }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-accent text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Bringing Children
              <span className="block text-accent">Home Safely</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              A comprehensive platform dedicated to helping families reunite with their missing children through advanced technology and community collaboration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/report">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 text-lg">
                  Report Missing Child
                </Button>
              </Link>
              <Link to="/missing-children">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 text-lg">
                  View Missing Children
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center shadow-lg border-0 bg-gradient-to-br from-card to-muted/30">
                <CardContent className="p-6">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              How We Help Find Missing Children
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform combines cutting-edge technology with compassionate support to maximize the chances of safe reunification.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center pb-3">
                  <feature.icon className={`h-12 w-12 mx-auto mb-4 ${feature.color} group-hover:scale-110 transition-transform duration-300`} />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-base mb-6 text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                  <Link to={feature.link}>
                    <Button className="w-full bg-gradient-to-r from-primary to-accent">
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Every Second Counts
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            If you have information about a missing child or need to report a disappearance, don't wait. Our team is here to help 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/report">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4">
                Report Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-4">
                Get Help
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Shield className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Your Privacy & Security Matter
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              All information is handled with the highest level of security and confidentiality. We work closely with law enforcement and follow strict protocols to protect families and children.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="bg-muted/30 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">Encrypted Data</h3>
                <p className="text-muted-foreground text-sm">All personal information is encrypted and securely stored.</p>
              </div>
              <div className="bg-muted/30 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">Law Enforcement Partnership</h3>
                <p className="text-muted-foreground text-sm">We collaborate directly with police departments and agencies.</p>
              </div>
              <div className="bg-muted/30 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">24/7 Support</h3>
                <p className="text-muted-foreground text-sm">Our team is available around the clock for emergencies.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;