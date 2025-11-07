import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Users, Star, TrendingUp, Award } from "lucide-react";
import { toast } from "sonner";

interface TopDoctor {
  id: string;
  specialty: string;
  average_rating: number;
  total_reviews: number;
  profiles: {
    full_name: string;
  };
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

const AdminDashboard = () => {
  const [topDoctors, setTopDoctors] = useState<TopDoctor[]>([]);
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [avgPlatformRating, setAvgPlatformRating] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { count: doctorCount } = await supabase
        .from("doctors")
        .select("*", { count: "exact", head: true });

      const { count: reviewCount } = await supabase
        .from("reviews")
        .select("*", { count: "exact", head: true });

      const { data: statsData } = await supabase.from("doctor_stats").select("*");

      const avgRating =
        statsData && statsData.length > 0
          ? statsData.reduce((sum, d) => sum + (d.average_rating || 0), 0) /
            statsData.length
          : 0;

      const { data: topDoctorsData, error } = await supabase
        .from("doctors")
        .select(`
          id,
          specialty,
          profiles!inner(full_name),
          doctor_stats!inner(average_rating, total_reviews)
        `)
        .eq("is_verified", true)
        .order("doctor_stats(average_rating)", { ascending: false })
        .limit(10);

      if (error) throw error;

      const formatted = (topDoctorsData || []).map((d: any) => ({
        id: d.id,
        specialty: d.specialty,
        average_rating: d.doctor_stats?.[0]?.average_rating || 0,
        total_reviews: d.doctor_stats?.[0]?.total_reviews || 0,
        profiles: d.profiles,
      }));

      setTotalDoctors(doctorCount || 0);
      setTotalReviews(reviewCount || 0);
      setAvgPlatformRating(avgRating);
      setTopDoctors(formatted);
    } catch (error: any) {
      toast.error("Error loading analytics");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading analytics...</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Platform Analytics</h2>
        <p className="text-muted-foreground">
          Overview of all doctors and patient feedback
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-glow rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total Doctors</div>
              <div className="text-2xl font-bold">{totalDoctors}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total Reviews</div>
              <div className="text-2xl font-bold">{totalReviews}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
              <div className="text-2xl font-bold">
                {avgPlatformRating.toFixed(1)}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-glow to-secondary rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Top Rated</div>
              <div className="text-2xl font-bold">
                {topDoctors[0]?.average_rating.toFixed(1) || "N/A"}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-bold mb-6">Top Rated Doctors</h3>
        <div className="space-y-4">
          {topDoctors.map((doctor, index) => (
            <div
              key={doctor.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium">{doctor.profiles.full_name}</p>
                  <p className="text-sm text-muted-foreground">
                    {specialtyLabels[doctor.specialty]}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="font-bold">{doctor.average_rating.toFixed(1)}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {doctor.total_reviews} reviews
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;