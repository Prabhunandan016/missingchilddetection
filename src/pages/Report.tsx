import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, AlertCircle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Report = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    childName: "",
    age: "",
    lastSeenLocation: "",
    identifyingMarks: "",
    additionalInfo: "",
    reporterName: "",
    reporterPhone: "",
    reporterEmail: "",
    relationship: "",
  });
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    toast({
      title: "Report Submitted",
      description: "Thank you. Your missing child report has been submitted and will be reviewed shortly.",
    });
    
    // Reset form
    setFormData({
      childName: "",
      age: "",
      lastSeenLocation: "",
      identifyingMarks: "",
      additionalInfo: "",
      reporterName: "",
      reporterPhone: "",
      reporterEmail: "",
      relationship: "",
    });
    setSelectedImage(null);
    setImagePreview(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Report a Missing Child
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Please provide as much detail as possible. All information will be handled with utmost care and confidentiality.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-warning" />
                    Child Information
                  </CardTitle>
                  <CardDescription>
                    Please provide detailed information about the missing child
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="childName">Child's Full Name *</Label>
                        <Input
                          id="childName"
                          value={formData.childName}
                          onChange={(e) => handleInputChange("childName", e.target.value)}
                          placeholder="Enter child's full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="age">Age *</Label>
                        <Input
                          id="age"
                          type="number"
                          value={formData.age}
                          onChange={(e) => handleInputChange("age", e.target.value)}
                          placeholder="Age in years"
                          min="0"
                          max="18"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastSeenLocation">Last Seen Location *</Label>
                      <Input
                        id="lastSeenLocation"
                        value={formData.lastSeenLocation}
                        onChange={(e) => handleInputChange("lastSeenLocation", e.target.value)}
                        placeholder="Detailed address or location description"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="identifyingMarks">Identifying Marks</Label>
                      <Textarea
                        id="identifyingMarks"
                        value={formData.identifyingMarks}
                        onChange={(e) => handleInputChange("identifyingMarks", e.target.value)}
                        placeholder="Birthmarks, scars, moles, tattoos, or other distinctive features"
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additionalInfo">Additional Information</Label>
                      <Textarea
                        id="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                        placeholder="Clothing worn, circumstances of disappearance, medical conditions, etc."
                        rows={4}
                      />
                    </div>

                    <div className="pt-6 border-t">
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-success" />
                        Reporter Information
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="reporterName">Your Full Name *</Label>
                          <Input
                            id="reporterName"
                            value={formData.reporterName}
                            onChange={(e) => handleInputChange("reporterName", e.target.value)}
                            placeholder="Your full name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="relationship">Relationship to Child *</Label>
                          <Select value={formData.relationship} onValueChange={(value) => handleInputChange("relationship", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select relationship" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="parent">Parent</SelectItem>
                              <SelectItem value="guardian">Guardian</SelectItem>
                              <SelectItem value="relative">Relative</SelectItem>
                              <SelectItem value="teacher">Teacher</SelectItem>
                              <SelectItem value="friend">Family Friend</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mt-4">
                        <div className="space-y-2">
                          <Label htmlFor="reporterPhone">Phone Number *</Label>
                          <Input
                            id="reporterPhone"
                            type="tel"
                            value={formData.reporterPhone}
                            onChange={(e) => handleInputChange("reporterPhone", e.target.value)}
                            placeholder="Your contact number"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="reporterEmail">Email Address *</Label>
                          <Input
                            id="reporterEmail"
                            type="email"
                            value={formData.reporterEmail}
                            onChange={(e) => handleInputChange("reporterEmail", e.target.value)}
                            placeholder="Your email address"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold py-3"
                      size="lg"
                    >
                      Submit Missing Child Report
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Photo Upload Section */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5 text-accent" />
                    Child's Photo
                  </CardTitle>
                  <CardDescription>
                    Upload a recent, clear photo of the child
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                      {imagePreview ? (
                        <div className="space-y-4">
                          <img
                            src={imagePreview}
                            alt="Child preview"
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                              setSelectedImage(null);
                              setImagePreview(null);
                            }}
                          >
                            Remove Photo
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                          <div>
                            <label htmlFor="photo" className="cursor-pointer">
                              <span className="text-primary font-medium">Click to upload</span>
                              <span className="text-muted-foreground"> or drag and drop</span>
                            </label>
                            <input
                              id="photo"
                              type="file"
                              accept="image/*"
                              onChange={handleImageSelect}
                              className="hidden"
                            />
                          </div>
                          <p className="text-sm text-muted-foreground">
                            PNG, JPG, GIF up to 10MB
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h4 className="font-medium text-sm mb-2">Photo Guidelines:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Use the most recent photo available</li>
                        <li>• Ensure the face is clearly visible</li>
                        <li>• Avoid blurry or low-quality images</li>
                        <li>• Front-facing photos work best</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact Card */}
              <Card className="shadow-lg mt-6">
                <CardHeader>
                  <CardTitle className="text-destructive">Emergency Contact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p className="font-medium">If this is an emergency:</p>
                    <p className="text-muted-foreground">Call local police immediately</p>
                    <Button variant="destructive" className="w-full mt-3">
                      Emergency: 911
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;