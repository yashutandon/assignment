
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Plus, Grid, Building, Users, MapPin } from "lucide-react";

import Link from "next/link";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-primary to-secondary rounded-full shadow-elegant">
              <GraduationCap className="h-12 w-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold  mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            SchoolHub
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your comprehensive platform for managing and discovering educational institutions. 
            Add schools, browse our directory, and connect with quality education providers.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary-hover hover:shadow-elegant transition-all duration-300 transform hover:scale-105">
              <Link href="/add-school">
                <Plus className="mr-2 h-5 w-5" />
                Add School
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="hover:bg-primary/10 transition-all duration-300 transform hover:scale-105">
              <Link href="/schools">
                <Grid className="mr-2 h-5 w-5" />
                Browse Schools
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Why Choose SchoolHub?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-elegant transition-all duration-300 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-0">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Building className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <CardTitle>Easy Registration</CardTitle>
                <CardDescription>
                  Simple and intuitive form to register new schools with comprehensive validation
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center hover:shadow-elegant transition-all duration-300 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-0">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-secondary/10 rounded-full">
                    <Users className="h-8 w-8 text-secondary" />
                  </div>
                </div>
                <CardTitle>School Directory</CardTitle>
                <CardDescription>
                  Browse through our comprehensive directory of schools with detailed information
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center hover:shadow-elegant transition-all duration-300 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-0">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-accent/10 rounded-full">
                    <MapPin className="h-8 w-8 text-accent" />
                  </div>
                </div>
                <CardTitle>Location Based</CardTitle>
                <CardDescription>
                  Find schools in your area with detailed address and contact information
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join our platform today and help build a comprehensive database of educational institutions.
          </p>
          <Button asChild size="lg" className="bg-gradient-to-r from-secondary to-secondary-hover hover:shadow-elegant transition-all duration-300 transform hover:scale-105">
            <Link href="/add-school">
              Start Adding Schools
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
