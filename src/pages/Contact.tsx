import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Mail, Phone, MapPin, Clock, AlertTriangle, Send, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Message Sent",
      description: "Thank you for contacting us. We'll respond within 24 hours.",
    });
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      inquiryType: ""
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Emergency Hotline",
      info: "+1 (800) SAFEGUARD",
      description: "24/7 immediate assistance for missing child reports",
      urgent: true
    },
    {
      icon: Mail,
      title: "General Inquiries",
      info: "contact@safeguard.org",
      description: "Questions, partnerships, and general information"
    },
    {
      icon: MapPin,
      title: "Headquarters",
      info: "123 Child Safety Ave, Washington, DC 20001",
      description: "Main office location"
    },
    {
      icon: Clock,
      title: "Support Hours",
      info: "24/7 Emergency | 9 AM - 6 PM ET General",
      description: "Our availability for different types of assistance"
    }
  ];

  const faqItems = [
    {
      question: "How quickly do you respond to missing child reports?",
      answer: "Emergency reports are processed immediately 24/7. For non-emergency inquiries, we respond within 24 hours during business days."
    },
    {
      question: "Is my information kept confidential?",
      answer: "Yes, all personal information is encrypted and handled according to strict privacy protocols. We only share information with law enforcement when necessary."
    },
    {
      question: "How accurate is your facial recognition technology?",
      answer: "Our AI system has a 94% accuracy rate and continues to improve. All potential matches are reviewed by trained professionals before reporting."
    },
    {
      question: "Can I use this service from outside the United States?",
      answer: "Yes, we work with international law enforcement and have partnerships in over 50 countries. Contact us for country-specific information."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Contact SafeGuard
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're here to help 24/7. Whether you need to report a missing child, have questions about our services, 
              or want to partner with us, we're ready to assist.
            </p>
          </div>

          {/* Emergency Alert */}
          <Alert className="mb-8 border-destructive bg-destructive/5">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Emergency:</strong> If this is a missing child emergency, call 911 immediately, then use our emergency hotline at +1 (800) SAFEGUARD for additional support.
            </AlertDescription>
          </Alert>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    Send us a Message
                  </CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you as soon as possible
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="your.email@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="inquiryType">Type of Inquiry *</Label>
                        <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange("inquiryType", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select inquiry type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="missing-report">Missing Child Report</SelectItem>
                            <SelectItem value="technical-support">Technical Support</SelectItem>
                            <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                            <SelectItem value="media">Media Inquiries</SelectItem>
                            <SelectItem value="feedback">Feedback & Suggestions</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange("subject", e.target.value)}
                        placeholder="Brief description of your inquiry"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Please provide detailed information about your inquiry..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold py-3"
                      size="lg"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>
                    Multiple ways to reach our team
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contactInfo.map((contact, index) => (
                    <div 
                      key={index} 
                      className={`p-4 rounded-lg border ${
                        contact.urgent ? 'bg-destructive/5 border-destructive/20' : 'bg-muted/30'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <contact.icon className={`h-5 w-5 mt-1 ${
                          contact.urgent ? 'text-destructive' : 'text-primary'
                        }`} />
                        <div>
                          <h4 className="font-semibold text-foreground">{contact.title}</h4>
                          <p className={`font-medium ${
                            contact.urgent ? 'text-destructive' : 'text-primary'
                          }`}>
                            {contact.info}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {contact.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-destructive hover:bg-destructive/90">
                    <Phone className="h-4 w-4 mr-2" />
                    Report Missing Child
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Mail className="h-4 w-4 mr-2" />
                    General Inquiry
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Technical Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <Card className="shadow-lg mt-12">
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>
                Common questions about our services and processes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {faqItems.map((faq, index) => (
                  <div key={index} className="space-y-2">
                    <h4 className="font-semibold text-foreground">{faq.question}</h4>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Additional Resources */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 text-destructive mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Crisis Support</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Immediate emotional support for families in crisis
                </p>
                <Button variant="outline" size="sm">24/7 Helpline</Button>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Local Resources</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Find support services and law enforcement in your area
                </p>
                <Button variant="outline" size="sm">Find Resources</Button>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <MessageSquare className="h-8 w-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Community Forum</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Connect with other families and share experiences
                </p>
                <Button variant="outline" size="sm">Join Community</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;