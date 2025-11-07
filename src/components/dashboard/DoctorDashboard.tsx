import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Star, TrendingUp, MessageSquare, Award } from "lucide-react";
import { toast } from "sonner";

interface DoctorStats {
  average_rating: number;
  total_reviews: number;
  five_star_count: number;
  four_star_count: number;
  three_star_count: number;
  two_star_count: number;
  one_star_count: number;
}

interface Review {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  profiles: {
    full_name: string;
  };
}

const DoctorDashboard = ({ userId }: { userId: string }) => {
  const [stats, setStats] = useState<DoctorStats | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctorData();
  }, [userId]);

  const fetchDoctorData = async () => {
    try {
      const { data: doctorData, error: doctorError } = await supabase
        .from("doctors")
        .select("id")
        .eq("user_id", userId)
        .single();

      if (doctorError) throw doctorError;

      const { data: statsData, error: statsError } = await supabase
        .from("doctor_stats")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (statsError && statsError.code !== "PGRST116") throw statsError;

      const { data: reviewsData, error: reviewsError } = await supabase
        .from("reviews")
        .select(`
          *,
          profiles!reviews_patient_id_fkey(full_name)
        `)
        .eq("doctor_id", doctorData.id)
        .order("created_at", { ascending: false });

      if (reviewsError) throw reviewsError;

      setStats(statsData);
      setReviews(reviewsData || []);
    } catch (error: any) {
      toast.error("Error loading doctor data");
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

  if (loading) {
    return <div>Loading your analytics...</div>;
  }

  const avgRating = stats?.average_rating || 0;
  const totalReviews = stats?.total_reviews || 0;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Your Performance Analytics</h2>
        <p className="text-muted-foreground">
          Track your patient feedback and ratings
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
              <div className="text-2xl font-bold">{avgRating.toFixed(1)}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total Reviews</div>
              <div className="text-2xl font-bold">{totalReviews}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">5-Star Reviews</div>
              <div className="text-2xl font-bold">{stats?.five_star_count || 0}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-glow to-primary rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Performance</div>
              <div className="text-2xl font-bold">
                {avgRating >= 4.5 ? "Excellent" : avgRating >= 4 ? "Good" : "Fair"}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-bold mb-6">Recent Patient Reviews</h3>
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No reviews yet
            </p>
          ) : (
            reviews.map((review) => (
              <div
                key={review.id}
                className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium">{review.profiles.full_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(review.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  {renderStars(review.rating)}
                </div>
                <p className="text-sm text-muted-foreground">{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};

export default DoctorDashboard;