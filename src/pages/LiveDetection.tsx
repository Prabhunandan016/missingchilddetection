import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Camera, Square, Play, AlertTriangle, CheckCircle2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const LiveDetection = () => {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [detections, setDetections] = useState<Array<{
    id: string;
    confidence: number;
    childName: string;
    age: number;
    lastSeen: string;
    status: 'potential' | 'confirmed' | 'dismissed';
  }>>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setIsStreaming(true);
        
        // Simulate face detection process
        setTimeout(() => {
          setIsProcessing(true);
          simulateDetection();
        }, 2000);
      }
    } catch (error) {
      toast({
        title: "Camera Access Denied",
        description: "Please allow camera access to use live detection feature.",
        variant: "destructive"
      });
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
    setIsProcessing(false);
    setDetections([]);
  };

  const simulateDetection = () => {
    // Simulate detection results (in real app, this would be actual face recognition)
    const mockDetections = [
      {
        id: "1",
        confidence: 87,
        childName: "Emma Johnson",
        age: 8,
        lastSeen: "Downtown Mall, 2 days ago",
        status: 'potential' as const
      },
      {
        id: "2", 
        confidence: 72,
        childName: "Michael Chen",
        age: 12,
        lastSeen: "City Park, 1 week ago",
        status: 'potential' as const
      }
    ];
    
    setDetections(mockDetections);
  };

  const handleDetectionAction = (id: string, action: 'confirm' | 'dismiss') => {
    setDetections(prev => prev.map(detection => 
      detection.id === id 
        ? { ...detection, status: action === 'confirm' ? 'confirmed' : 'dismissed' }
        : detection
    ));

    if (action === 'confirm') {
      toast({
        title: "Match Confirmed",
        description: "Authorities have been notified. Thank you for your help.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Live Video Detection
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Use your camera to help identify missing children in real-time using advanced facial recognition technology.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Camera Feed */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5 text-primary" />
                    Camera Feed
                  </CardTitle>
                  <CardDescription>
                    Position yourself clearly in front of the camera for accurate detection
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <div className="bg-muted rounded-lg overflow-hidden aspect-video">
                      {isStreaming ? (
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="text-center">
                            <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                            <p className="text-muted-foreground">Camera feed will appear here</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Detection Overlay */}
                    {isProcessing && (
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="bg-primary text-primary-foreground">
                          Analyzing faces...
                        </Badge>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-center gap-4 mt-6">
                    {!isStreaming ? (
                      <Button 
                        onClick={startCamera}
                        className="bg-gradient-to-r from-primary to-accent"
                        size="lg"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Start Detection
                      </Button>
                    ) : (
                      <Button 
                        onClick={stopCamera}
                        variant="destructive"
                        size="lg"
                      >
                        <Square className="h-4 w-4 mr-2" />
                        Stop Detection
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Instructions */}
              <Card className="shadow-lg mt-6">
                <CardHeader>
                  <CardTitle>How It Works</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">1</div>
                      <p>Click "Start Detection" to activate your camera</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">2</div>
                      <p>Position yourself clearly in the camera frame</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">3</div>
                      <p>Our AI will analyze faces and check against the missing children database</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">4</div>
                      <p>Review any potential matches and confirm or dismiss them</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detection Results */}
            <div>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    Detection Results
                  </CardTitle>
                  <CardDescription>
                    Potential matches will appear here
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {detections.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No detections yet</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Start the camera to begin scanning
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {detections.map((detection) => (
                        <div 
                          key={detection.id}
                          className={`p-4 rounded-lg border ${
                            detection.status === 'confirmed' ? 'bg-success/10 border-success' :
                            detection.status === 'dismissed' ? 'bg-muted border-muted-foreground/20' :
                            'bg-warning/10 border-warning'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">{detection.childName}</h4>
                              <p className="text-sm text-muted-foreground">Age: {detection.age}</p>
                            </div>
                            <Badge 
                              variant={
                                detection.status === 'confirmed' ? 'default' :
                                detection.status === 'dismissed' ? 'secondary' :
                                'destructive'
                              }
                              className={
                                detection.status === 'confirmed' ? 'bg-success' :
                                detection.status === 'dismissed' ? '' :
                                'bg-warning'
                              }
                            >
                              {detection.confidence}% match
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-3">
                            Last seen: {detection.lastSeen}
                          </p>

                          {detection.status === 'potential' && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                onClick={() => handleDetectionAction(detection.id, 'confirm')}
                                className="bg-success hover:bg-success/90"
                              >
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Confirm
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDetectionAction(detection.id, 'dismiss')}
                              >
                                <X className="h-3 w-3 mr-1" />
                                Dismiss
                              </Button>
                            </div>
                          )}

                          {detection.status === 'confirmed' && (
                            <div className="flex items-center gap-2 text-success">
                              <CheckCircle2 className="h-4 w-4" />
                              <span className="text-sm font-medium">Match confirmed - Authorities notified</span>
                            </div>
                          )}

                          {detection.status === 'dismissed' && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <X className="h-4 w-4" />
                              <span className="text-sm">Match dismissed</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Privacy Notice */}
              <Alert className="mt-6">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription className="text-sm">
                  <strong>Privacy Notice:</strong> Camera feeds are processed locally and not stored. Only confirmed matches are reported to authorities.
                </AlertDescription>
              </Alert>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveDetection;