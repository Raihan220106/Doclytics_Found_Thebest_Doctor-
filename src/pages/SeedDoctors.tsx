import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const SeedDoctors = () => {
  const [loading, setLoading] = useState(false);

  const seedDoctors = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('seed-doctors');
      
      if (error) throw error;
      
      toast.success(`Successfully created ${data.created} doctors!`);
    } catch (error: any) {
      toast.error("Error seeding doctors: " + error.message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Seed Database</CardTitle>
          <CardDescription>
            Add 50 sample doctors to the database across all specialties
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={seedDoctors} 
            disabled={loading}
            className="w-full"
          >
            {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {loading ? "Creating Doctors..." : "Seed 50 Doctors"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SeedDoctors;