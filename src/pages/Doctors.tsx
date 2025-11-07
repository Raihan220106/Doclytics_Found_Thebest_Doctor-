import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Award, DollarSign, Search, Filter, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface Doctor {
  id: string;
  specialty: string;
  years_experience: number;
  consultation_fee: number;
  hospital_affiliation: string;
  bio: string;
  profiles: {
    full_name: string;
    avatar_url: string;
  };
  doctor_stats: Array<{
    average_rating: number;
    total_reviews: number;
    five_star_count: number;
  }>;
}

const specialtyLabels: Record<string, string> = {
  general_practice: "General Practice",
  pediatrics: "Pediatrics",
  cardiology: "Cardiology",
  dermatology: "Dermatology",
  neurology: "Neurology",
  orthopedics: "Orthopedics",
  psychiatry: "Psychiatry",
  gynecology: "Gynecology",
  ophthalmology: "Ophthalmology",
  ent: "ENT",
};

const Doctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("rating");

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    filterAndSortDoctors();
  }, [doctors, searchQuery, selectedSpecialty, sortBy]);

  const fetchDoctors = async () => {
    try {
      const { data, error } = await supabase
        .from("doctors")
        .select(`
          *,
          profiles!inner(full_name, avatar_url),
          doctor_stats(average_rating, total_reviews, five_star_count)
        `)
        .eq("is_verified", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setDoctors(data || []);
    } catch (error: any) {
      toast.error("Error loading doctors");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortDoctors = () => {
    let filtered = [...doctors];

    // Filter by specialty
    if (selectedSpecialty !== "all") {
      filtered = filtered.filter((d) => d.specialty === selectedSpecialty);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (d) =>
          d.profiles.full_name.toLowerCase().includes(query) ||
          specialtyLabels[d.specialty].toLowerCase().includes(query) ||
          d.hospital_affiliation?.toLowerCase().includes(query)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      const statsA = a.doctor_stats?.[0];
      const statsB = b.doctor_stats?.[0];

      switch (sortBy) {
        case "rating":
          return (statsB?.average_rating || 0) - (statsA?.average_rating || 0);
        case "reviews":
          return (statsB?.total_reviews || 0) - (statsA?.total_reviews || 0);
        case "experience":
          return b.years_experience - a.years_experience;
        case "fee-low":
          return (a.consultation_fee || 999999) - (b.consultation_fee || 999999);
        case "fee-high":
          return (b.consultation_fee || 0) - (a.consultation_fee || 0);
        default:
          return 0;
      }
    });

    setFilteredDoctors(filtered);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? "fill-accent text-accent" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading doctors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button asChild variant="ghost" size="icon">
                <Link to="/">
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Browse Doctors</h1>
                <p className="text-sm text-muted-foreground">
                  Find the best healthcare professionals
                </p>
              </div>
            </div>
            <Button asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters Section */}
        <Card className="p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">Filter & Search</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name, specialty, or hospital..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
              <SelectTrigger>
                <SelectValue placeholder="All Specialties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                {Object.entries(specialtyLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rating</SelectItem>
                <SelectItem value="reviews">Most Reviews</SelectItem>
                <SelectItem value="experience">Most Experience</SelectItem>
                <SelectItem value="fee-low">Lowest Fee</SelectItem>
                <SelectItem value="fee-high">Highest Fee</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {(searchQuery || selectedSpecialty !== "all") && (
            <div className="mt-4 flex items-center gap-2">
              <Badge variant="secondary">
                {filteredDoctors.length} result{filteredDoctors.length !== 1 ? "s" : ""}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSpecialty("all");
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </Card>

        {/* Doctors Grid */}
        {filteredDoctors.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">
              No doctors found matching your criteria
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery("");
                setSelectedSpecialty("all");
              }}
            >
              Clear filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => {
              const stats = doctor.doctor_stats?.[0];
              const avgRating = stats?.average_rating || 0;
              const totalReviews = stats?.total_reviews || 0;
              const fiveStars = stats?.five_star_count || 0;

              return (
                <Card key={doctor.id} className="p-6 hover:shadow-glow transition-all">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                      {doctor.profiles.full_name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg mb-1 truncate">
                        {doctor.profiles.full_name}
                      </h3>
                      <Badge variant="secondary" className="mb-2">
                        {specialtyLabels[doctor.specialty]}
                      </Badge>
                      <div className="flex items-center gap-2">
                        {renderStars(Math.round(avgRating))}
                        <span className="text-sm font-bold">{avgRating.toFixed(1)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {totalReviews} reviews ({fiveStars} ⭐⭐⭐⭐⭐)
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Award className="w-4 h-4" />
                      <span>{doctor.years_experience} years experience</span>
                    </div>
                    {doctor.hospital_affiliation && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate">{doctor.hospital_affiliation}</span>
                      </div>
                    )}
                    {doctor.consultation_fee && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-semibold text-foreground">
                          ${doctor.consultation_fee}
                        </span>
                      </div>
                    )}
                  </div>

                  {doctor.bio && (
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {doctor.bio}
                    </p>
                  )}

                  <Button asChild className="w-full">
                    <Link to="/auth">Sign in to Review</Link>
                  </Button>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Doctors;