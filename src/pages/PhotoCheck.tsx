import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Upload, Search, AlertCircle, CheckCircle2, X, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PhotoCheck = () => {
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<Array<{
    id: string;
    childName: string;
    age: number;
    lastSeen: string;
    reportDate: string;
    confidence: number;
    status: string;
  }>>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast({
          title: "File too large",
          description: "Please select an image smaller than 10MB.",
          variant: "destructive"
        });
        return;
      }

      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      setSearchResults([]);
      setHasSearched(false);
    }
  };

  const handleSearch = async () => {
    if (!selectedImage) {
      toast({
        title: "No image selected",
        description: "Please upload an image first.",
        variant: "destructive"
      });
      return;
    }

    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Mock search results
      const mockResults = [
        {
          id: "1",
          childName: "Sarah Williams",
          age: 7,
          lastSeen: "Central Park, New York",
          reportDate: "2024-01-15",
          confidence: 94,
          status: "Missing"
        },
        {
          id: "2", 
          childName: "David Martinez",
          age: 10,
          lastSeen: "Shopping Mall, California",
          reportDate: "2024-01-10",
          confidence: 78,
          status: "Missing"
        }
      ];
      
      setSearchResults(mockResults);
      setIsSearching(false);
      setHasSearched(true);
      
      if (mockResults.length > 0) {
        toast({
          title: "Matches Found",
          description: `Found ${mockResults.length} potential matches. Please review the results.`,
        });
      }
    }, 3000);
  };

  const handleReportMatch = (childName: string) => {
    toast({
      title: "Match Reported",
      description: `Thank you for reporting a potential match for ${childName}. Authorities have been notified.`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Photo Verification Check
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Upload a photo to check if it matches any children in our missing persons database using advanced facial recognition technology.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5 text-primary" />
                    Upload Photo
                  </CardTitle>
                  <CardDescription>
                    Select a clear photo for the best matching results
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Image Upload Area */}
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                      {imagePreview ? (
                        <div className="space-y-4">
                          <img
                            src={imagePreview}
                            alt="Uploaded photo"
                            className="max-w-full max-h-64 mx-auto rounded-lg shadow-md"
                          />
                          <div className="flex gap-2 justify-center">
                            <Button
                              variant="outline"
                              onClick={() => {
                                setSelectedImage(null);
                                setImagePreview(null);
                                setSearchResults([]);
                                setHasSearched(false);
                              }}
                            >
                              <X className="h-4 w-4 mr-2" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <ImageIcon className="mx-auto h-16 w-16 text-muted-foreground" />
                          <div>
                            <label htmlFor="photo-upload" className="cursor-pointer">
                              <span className="text-primary font-medium text-lg">Click to upload</span>
                              <span className="text-muted-foreground"> or drag and drop</span>
                            </label>
                            <input
                              id="photo-upload"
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

                    {/* Search Button */}
                    <Button
                      onClick={handleSearch}
                      disabled={!selectedImage || isSearching}
                      className="w-full bg-gradient-to-r from-primary to-accent"
                      size="lg"
                    >
                      {isSearching ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Searching Database...
                        </>
                      ) : (
                        <>
                          <Search className="h-4 w-4 mr-2" />
                          Search Database
                        </>
                      )}
                    </Button>

                    {/* Photo Guidelines */}
                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription className="text-sm">
                        <strong>Best Results:</strong> Use clear, front-facing photos with good lighting. Avoid blurry, dark, or profile shots for optimal matching accuracy.
                      </AlertDescription>
                    </Alert>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Results Section */}
            <div>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5 text-accent" />
                    Search Results
                  </CardTitle>
                  <CardDescription>
                    Potential matches from our database
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {!hasSearched ? (
                    <div className="text-center py-12">
                      <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Upload a photo and click search to see results
                      </p>
                    </div>
                  ) : searchResults.length === 0 ? (
                    <div className="text-center py-12">
                      <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">No Matches Found</h3>
                      <p className="text-muted-foreground">
                        This photo doesn't match any children in our missing persons database.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 mb-4">
                        <AlertCircle className="h-5 w-5 text-warning" />
                        <span className="font-medium">Found {searchResults.length} potential matches</span>
                      </div>
                      
                      {searchResults.map((result) => (
                        <div key={result.id} className="border rounded-lg p-4 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-lg">{result.childName}</h4>
                              <p className="text-muted-foreground">Age: {result.age}</p>
                            </div>
                            <Badge 
                              variant={result.confidence > 85 ? "destructive" : "secondary"}
                              className={result.confidence > 85 ? "bg-warning" : ""}
                            >
                              {result.confidence}% match
                            </Badge>
                          </div>
                          
                          <div className="text-sm space-y-1">
                            <p><strong>Last seen:</strong> {result.lastSeen}</p>
                            <p><strong>Reported:</strong> {new Date(result.reportDate).toLocaleDateString()}</p>
                            <p><strong>Status:</strong> <span className="text-destructive font-medium">{result.status}</span></p>
                          </div>

                          <div className="pt-2">
                            <Button
                              onClick={() => handleReportMatch(result.childName)}
                              className="w-full bg-gradient-to-r from-warning to-destructive text-white"
                            >
                              <AlertCircle className="h-4 w-4 mr-2" />
                              Report This Match
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Important Notice */}
              {hasSearched && searchResults.length > 0 && (
                <Alert className="mt-6 border-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Important:</strong> If you believe you have found a match, please report it immediately. Do not approach the child directly - contact local authorities right away.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </div>

          {/* How It Works Section */}
          <Card className="shadow-lg mt-12">
            <CardHeader>
              <CardTitle>How Photo Verification Works</CardTitle>
              <CardDescription>
                Understanding our facial recognition process
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">1</div>
                  <h4 className="font-semibold mb-2">Upload Photo</h4>
                  <p className="text-sm text-muted-foreground">Select a clear image from your device</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">2</div>
                  <h4 className="font-semibold mb-2">AI Analysis</h4>
                  <p className="text-sm text-muted-foreground">Our system analyzes facial features and characteristics</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">3</div>
                  <h4 className="font-semibold mb-2">Database Search</h4>
                  <p className="text-sm text-muted-foreground">Compare against our missing children database</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">4</div>
                  <h4 className="font-semibold mb-2">Show Results</h4>
                  <p className="text-sm text-muted-foreground">Display potential matches with confidence scores</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PhotoCheck;