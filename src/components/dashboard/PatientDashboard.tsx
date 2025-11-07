import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Award, DollarSign, Search, TrendingUp, Filter } from "lucide-react";
import { toast } from "sonner";
import ReviewDialog from "./ReviewDialog";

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
  }>;
}

interface TopDoctorBySpecialty {
  specialty: string;
  doctors: Doctor[];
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

const PatientDashboard = ({ userId }: { userId: string }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [topDoctorsBySpecialty, setTopDoctorsBySpecialty] = useState<TopDoctorBySpecialty[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all");

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    filterDoctors();
  }, [doctors, searchQuery, selectedSpecialty]);

  const fetchDoctors = async () => {
    try {
      const { data, error } = await supabase
        .from("doctors")
        .select(`
          *,
          profiles!inner(full_name, avatar_url),
          doctor_stats(average_rating, total_reviews)
        `)
        .eq("is_verified", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setDoctors(data || []);
      
      // Group top doctors by specialty
      const grouped = groupTopDoctorsBySpecialty(data || []);
      setTopDoctorsBySpecialty(grouped);
    } catch (error: any) {
      toast.error("Error loading doctors");
      console.error(error);
    } finally {
      setLoading(false);
    }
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

  const groupTopDoctorsBySpecialty = (doctorsList: Doctor[]): TopDoctorBySpecialty[] => {
    const grouped: Record<string, Doctor[]> = {};
    
    doctorsList.forEach((doctor) => {
      if (!grouped[doctor.specialty]) {
        grouped[doctor.specialty] = [];
      }
      grouped[doctor.specialty].push(doctor);
    });

    return Object.keys(grouped).map((specialty) => {
      const doctorsInSpecialty = grouped[specialty].sort((a, b) => {
        const ratingA = a.doctor_stats?.[0]?.average_rating || 0;
        const ratingB = b.doctor_stats?.[0]?.average_rating || 0;
        return ratingB - ratingA;
      });

      return {
        specialty,
        doctors: doctorsInSpecialty.slice(0, 3),
      };
    });
  };

  const filterDoctors = () => {
    let filtered = [...doctors];

    if (selectedSpecialty !== "all") {
      filtered = filtered.filter((d) => d.specialty === selectedSpecialty);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (d) =>
          d.profiles.full_name.toLowerCase().includes(query) ||
          specialtyLabels[d.specialty].toLowerCase().includes(query) ||
          d.hospital_affiliation?.toLowerCase().includes(query)
      );
    }

    filtered.sort((a, b) => {
      const ratingA = a.doctor_stats?.[0]?.average_rating || 0;
      const ratingB = b.doctor_stats?.[0]?.average_rating || 0;
      return ratingB - ratingA;
    });

    setFilteredDoctors(filtered);
  };

  if (loading) {
    return <div>Loading doctors...</div>;
  }

  return (
    <div>
      {/* Header Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Find Your Doctor</h2>
        <p className="text-muted-foreground">
          Browse verified doctors and read patient reviews
        </p>
      </div>

      {/* Top Recommendations by Specialty */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h3 className="text-2xl font-bold">Top Rated by Specialty</h3>
        </div>
        
        <div className="space-y-8">
          {topDoctorsBySpecialty.map((group) => (
            <Card key={group.specialty} className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary" className="text-base px-3 py-1">
                  {specialtyLabels[group.specialty]}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Top {group.doctors.length} Doctors
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {group.doctors.map((doctor, index) => {
                  const stats = doctor.doctor_stats?.[0];
                  const avgRating = stats?.average_rating || 0;
                  const totalReviews = stats?.total_reviews || 0;

                  return (
                    <Card
                      key={doctor.id}
                      className="p-4 hover:shadow-glow transition-all relative overflow-hidden"
                    >
                      {index === 0 && (
                        <div className="absolute top-0 right-0">
                          <div className="bg-gradient-to-br from-accent to-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                            #1 Rated
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center text-white font-bold">
                          {doctor.profiles.full_name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold mb-1">
                            {doctor.profiles.full_name}
                          </h4>
                          <div className="flex items-center gap-2">
                            {renderStars(Math.round(avgRating))}
                            <span className="text-xs text-muted-foreground">
                              {avgRating.toFixed(1)} ({totalReviews})
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1 text-xs text-muted-foreground mb-3">
                        <div className="flex items-center gap-2">
                          <Award className="w-3 h-3" />
                          <span>{doctor.years_experience} years</span>
                        </div>
                        {doctor.consultation_fee && (
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-3 h-3" />
                            <span>${doctor.consultation_fee}</span>
                          </div>
                        )}
                      </div>

                      <Button
                        onClick={() => setSelectedDoctor(doctor.id)}
                        size="sm"
                        className="w-full"
                      >
                        Leave Review
                      </Button>
                    </Card>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-6 h-6 text-primary" />
          <h3 className="text-2xl font-bold">All Doctors</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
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
              <SelectValue placeholder="Filter by specialty" />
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
        
        {(searchQuery || selectedSpecialty !== "all") && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              Found {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? "s" : ""}
            </span>
            {(searchQuery || selectedSpecialty !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSpecialty("all");
                }}
              >
                Clear filters
              </Button>
            )}
          </div>
        )}
      </div>

      {/* All Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => {
          const stats = doctor.doctor_stats?.[0];
          const avgRating = stats?.average_rating || 0;
          const totalReviews = stats?.total_reviews || 0;

          return (
            <Card key={doctor.id} className="p-6 hover:shadow-glow transition-all">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {doctor.profiles.full_name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">
                    {doctor.profiles.full_name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {specialtyLabels[doctor.specialty]}
                  </p>
                  <div className="flex items-center gap-2">
                    {renderStars(Math.round(avgRating))}
                    <span className="text-sm text-muted-foreground">
                      ({totalReviews} reviews)
                    </span>
                  </div>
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
                    <span>{doctor.hospital_affiliation}</span>
                  </div>
                )}
                {doctor.consultation_fee && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="w-4 h-4" />
                    <span>${doctor.consultation_fee}</span>
                  </div>
                )}
              </div>

              {doctor.bio && (
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {doctor.bio}
                </p>
              )}

              <Button
                onClick={() => setSelectedDoctor(doctor.id)}
                className="w-full"
                variant="outline"
              >
                Leave Review
              </Button>
            </Card>
          );
        })}
      </div>

      <ReviewDialog
        open={!!selectedDoctor}
        onOpenChange={(open) => !open && setSelectedDoctor(null)}
        doctorId={selectedDoctor || ""}
        patientId={userId}
        onSuccess={fetchDoctors}
      />
    </div>
  );
};

export default PatientDashboard;