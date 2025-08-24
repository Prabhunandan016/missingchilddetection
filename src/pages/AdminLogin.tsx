import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Eye, EyeOff, AlertCircle, Heart, UserCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminLogin = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    adminId: "",
    password: "",
    securityCode: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate admin login process
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Admin Access Granted",
        description: "Welcome to the SafeGuard Admin Dashboard.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-2xl text-foreground">SafeGuard</span>
          </Link>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Admin Portal</h1>
          </div>
          <p className="text-muted-foreground">
            Secure administrative access to SafeGuard systems
          </p>
        </div>

        <Card className="shadow-xl border-0 bg-gradient-to-br from-card to-muted/30">
          <CardHeader className="space-y-1 pb-6">
            <div className="flex items-center justify-center mb-2">
              <Badge variant="destructive" className="bg-gradient-to-r from-primary to-accent">
                <UserCheck className="h-3 w-3 mr-1" />
                Administrator Access
              </Badge>
            </div>
            <CardTitle className="text-2xl font-semibold text-center">Admin Login</CardTitle>
            <CardDescription className="text-center">
              Enter your administrative credentials
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="adminId">Admin ID</Label>
                <div className="relative">
                  <Shield className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="adminId"
                    placeholder="Enter your admin ID"
                    value={formData.adminId}
                    onChange={(e) => handleInputChange("adminId", e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="securityCode">Security Code</Label>
                <div className="relative">
                  <AlertCircle className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="securityCode"
                    placeholder="6-digit security code"
                    value={formData.securityCode}
                    onChange={(e) => handleInputChange("securityCode", e.target.value)}
                    className="pl-10"
                    maxLength={6}
                    pattern="[0-9]{6}"
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Enter the 6-digit code from your authenticator app
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold py-6 text-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Authenticating...
                  </>
                ) : (
                  <>
                    <Shield className="h-4 w-4 mr-2" />
                    Access Admin Dashboard
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t">
              <div className="space-y-3">
                <Alert className="border-warning/20 bg-warning/5">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    <strong>Security Notice:</strong> All admin activities are logged and monitored for security purposes.
                  </AlertDescription>
                </Alert>
                
                <div className="text-center">
                  <Link 
                    to="/admin-support"
                    className="text-sm text-primary hover:text-primary/80 font-medium"
                  >
                    Need admin support?
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Admin Features Preview */}
        <Card className="shadow-lg mt-6 bg-gradient-to-r from-muted/50 to-muted/30">
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm mb-3 text-center">Admin Dashboard Features</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-background/50 p-2 rounded text-center">
                <Shield className="h-4 w-4 mx-auto mb-1 text-primary" />
                <span>Case Management</span>
              </div>
              <div className="bg-background/50 p-2 rounded text-center">
                <UserCheck className="h-4 w-4 mx-auto mb-1 text-success" />
                <span>User Management</span>
              </div>
              <div className="bg-background/50 p-2 rounded text-center">
                <AlertCircle className="h-4 w-4 mx-auto mb-1 text-warning" />
                <span>System Monitoring</span>
              </div>
              <div className="bg-background/50 p-2 rounded text-center">
                <Heart className="h-4 w-4 mx-auto mb-1 text-destructive" />
                <span>Reports & Analytics</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Regular User Login Link */}
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground mb-2">
            Not an administrator?
          </p>
          <Link to="/login">
            <Button variant="outline" className="font-medium">
              User Login
            </Button>
          </Link>
        </div>

        {/* Help Links */}
        <div className="text-center mt-8 space-y-2">
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <Link to="/contact" className="hover:text-primary">Admin Support</Link>
            <Link to="/about" className="hover:text-primary">About</Link>
            <span className="text-muted-foreground/50">|</span>
            <span className="text-destructive font-medium">Emergency: 911</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;