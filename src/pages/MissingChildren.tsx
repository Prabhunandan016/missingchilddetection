import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Calendar, User, Phone, Mail, Filter } from "lucide-react";

const MissingChildren = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [ageFilter, setAgeFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  // Mock data for missing children
  const missingChildren = [
    {
      id: 1,
      name: "Emma Johnson",
      age: 8,
      lastSeen: "Downtown Mall, Seattle",
      reportDate: "2024-01-20",
      description: "Brown hair, blue eyes, wearing pink dress with flower pattern",
      reportedBy: "Sarah Johnson (Mother)",
      contact: "+1 (555) 123-4567",
      email: "sarah.johnson@email.com",
      status: "Active",
      image: "/api/placeholder/200/250"
    },
    {
      id: 2,
      name: "Michael Chen",
      age: 12,
      lastSeen: "City Park, Los Angeles",
      reportDate: "2024-01-18",
      description: "Black hair, brown eyes, wearing blue jeans and red t-shirt",
      reportedBy: "Linda Chen (Mother)",
      contact: "+1 (555) 987-6543",
      email: "linda.chen@email.com",
      status: "Active",
      image: "/api/placeholder/200/250"
    },
    {
      id: 3,
      name: "Sofia Rodriguez",
      age: 6,
      lastSeen: "School playground, Miami",
      reportDate: "2024-01-15",
      description: "Long curly brown hair, green eyes, wearing school uniform",
      reportedBy: "Carlos Rodriguez (Father)",
      contact: "+1 (555) 456-7890",
      email: "carlos.rodriguez@email.com",
      status: "Active",
      image: "/api/placeholder/200/250"
    },
    {
      id: 4,
      name: "James Wilson",
      age: 10,
      lastSeen: "Grocery store, Chicago",
      reportDate: "2024-01-12",
      description: "Blonde hair, blue eyes, wearing green hoodie and black pants",
      reportedBy: "Maria Wilson (Mother)",
      contact: "+1 (555) 321-0987",
      email: "maria.wilson@email.com",
      status: "Found",
      image: "/api/placeholder/200/250"
    },
    {
      id: 5,
      name: "Aisha Patel",
      age: 9,
      lastSeen: "Community center, Houston",
      reportDate: "2024-01-10",
      description: "Black hair in braids, brown eyes, wearing purple jacket",
      reportedBy: "Raj Patel (Father)",
      contact: "+1 (555) 654-3210",
      email: "raj.patel@email.com",
      status: "Active",
      image: "/api/placeholder/200/250"
    },
    {
      id: 6,
      name: "Tyler Brown",
      age: 14,
      lastSeen: "Shopping center, Phoenix",
      reportDate: "2024-01-08",
      description: "Brown hair, hazel eyes, wearing black jacket and blue jeans",
      reportedBy: "Jennifer Brown (Mother)",
      contact: "+1 (555) 789-0123",
      email: "jennifer.brown@email.com",
      status: "Active",
      image: "/api/placeholder/200/250"
    }
  ];

  const filteredChildren = missingChildren.filter(child => {
    const matchesSearch = child.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         child.lastSeen.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAge = ageFilter === "all" || 
                      (ageFilter === "0-5" && child.age <= 5) ||
                      (ageFilter === "6-10" && child.age >= 6 && child.age <= 10) ||
                      (ageFilter === "11-15" && child.age >= 11 && child.age <= 15) ||
                      (ageFilter === "16+" && child.age >= 16);
    const matchesLocation = locationFilter === "all" || child.lastSeen.toLowerCase().includes(locationFilter.toLowerCase());
    
    return matchesSearch && matchesAge && matchesLocation;
  }).sort((a, b) => {
    if (sortBy === "recent") return new Date(b.reportDate).getTime() - new Date(a.reportDate).getTime();
    if (sortBy === "oldest") return new Date(a.reportDate).getTime() - new Date(b.reportDate).getTime();
    if (sortBy === "age-asc") return a.age - b.age;
    if (sortBy === "age-desc") return b.age - a.age;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  const activeCount = missingChildren.filter(child => child.status === "Active").length;
  const foundCount = missingChildren.filter(child => child.status === "Found").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Missing Children Database
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Help us bring these children home safely. If you have any information, please contact the authorities immediately.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-destructive mb-2">{activeCount}</div>
                <div className="text-muted-foreground">Active Cases</div>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-success mb-2">{foundCount}</div>
                <div className="text-muted-foreground">Children Found</div>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{missingChildren.length}</div>
                <div className="text-muted-foreground">Total Reports</div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="shadow-lg mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Search & Filter
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-5 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or location..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={ageFilter} onValueChange={setAgeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Age Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ages</SelectItem>
                    <SelectItem value="0-5">0-5 years</SelectItem>
                    <SelectItem value="6-10">6-10 years</SelectItem>
                    <SelectItem value="11-15">11-15 years</SelectItem>
                    <SelectItem value="16+">16+ years</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="seattle">Seattle</SelectItem>
                    <SelectItem value="los angeles">Los Angeles</SelectItem>
                    <SelectItem value="miami">Miami</SelectItem>
                    <SelectItem value="chicago">Chicago</SelectItem>
                    <SelectItem value="houston">Houston</SelectItem>
                    <SelectItem value="phoenix">Phoenix</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="age-asc">Age (Youngest)</SelectItem>
                    <SelectItem value="age-desc">Age (Oldest)</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {filteredChildren.length} of {missingChildren.length} children
            </p>
          </div>

          {/* Children Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChildren.map((child) => (
              <Card key={child.id} className="shadow-lg overflow-hidden">
                <div className="aspect-[4/5] bg-muted relative">
                  <img
                    src={`https://api.dicebear.com/7.x/personas/svg?seed=${child.name}&backgroundColor=b6e3f4,c0aede,d1d4f9`}
                    alt={child.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge 
                    className={`absolute top-2 right-2 ${
                      child.status === "Active" ? "bg-destructive" : "bg-success"
                    }`}
                  >
                    {child.status}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{child.name}</h3>
                      <p className="text-muted-foreground">Age: {child.age} years old</p>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">
                          <strong>Last seen:</strong> {child.lastSeen}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          <strong>Reported:</strong> {new Date(child.reportDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="border-t pt-3">
                      <p className="text-sm text-muted-foreground mb-3">
                        <strong>Description:</strong> {child.description}
                      </p>
                    </div>

                    <div className="border-t pt-3 space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{child.reportedBy}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{child.contact}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground break-all">{child.email}</span>
                      </div>
                    </div>

                    {child.status === "Active" && (
                      <Button className="w-full bg-gradient-to-r from-primary to-accent mt-4">
                        I Have Information
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredChildren.length === 0 && (
            <Card className="shadow-lg">
              <CardContent className="p-12 text-center">
                <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No Results Found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or filters to find what you're looking for.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default MissingChildren;