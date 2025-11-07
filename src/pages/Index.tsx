import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  Star,
  TrendingUp,
  Users,
  Shield,
  BarChart3,
  Heart,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-glow to-secondary py-20 px-4 flex-grow">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Shield className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">
                Data-Driven Healthcare Excellence
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Innovative Healthcare Solutions to Help You Find Qualified Doctors
              Across Indonesia.
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Our AI-powered recommendation system analyzes thousands of patient
              reviews to connect you with top-rated healthcare professionals in
              your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90 shadow-lg"
              >
                <Link to="/auth">Get Started</Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6 text-center">
              <Users className="w-8 h-8 text-white mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">500+</div>
              <div className="text-white/80">Verified Doctors</div>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6 text-center">
              <Star className="w-8 h-8 text-white mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">10,000+</div>
              <div className="text-white/80">Patient Reviews</div>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6 text-center">
              <TrendingUp className="w-8 h-8 text-white mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">98%</div>
              <div className="text-white/80">Satisfaction Rate</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We leverage advanced analytics to ensure you make informed
              healthcare decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-glow rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Advanced Analytics
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our sophisticated algorithm analyzes patient ratings, review
                sentiment, and specialty performance to provide accurate
                recommendations.
              </p>
            </Card>

            <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Verified Profiles
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                All doctors are verified with credentials, license numbers, and
                hospital affiliations to ensure authenticity and trust.
              </p>
            </Card>

            <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Patient-Centered
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Read authentic patient experiences and make informed decisions
                based on real feedback from people like you.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Find Your Perfect Doctor?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of patients who trust our platform for their
            healthcare decisions
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-primary hover:bg-white/90 shadow-lg"
          >
            <Link to="/auth">Create Free Account</Link>
          </Button>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-background border-t border-border py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-foreground">MediConnect</h3>
            <p className="text-muted-foreground text-sm">
              Empowering better healthcare decisions through data and trust.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          <div className="text-sm text-muted-foreground text-center md:text-right">
            © {new Date().getFullYear()} MediConnect. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
