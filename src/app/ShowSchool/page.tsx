"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Phone, GraduationCap } from "lucide-react";
import Image from "next/image";

interface School {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  email_id: string;
  image: string;
}

const ShowSchools = () => {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSchools() {
      try {
        const res = await fetch("/api/schools");
        if (!res.ok) throw new Error("Failed to fetch schools");

        const data = await res.json();
        setSchools(data);
      } catch (error) {
        console.error("Error fetching schools:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSchools();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg text-muted-foreground">
        Loading schools...
      </div>
    );
  }

  if (schools.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <GraduationCap className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">No Schools Found</h2>
            <p className="text-muted-foreground">Add some schools to see them here.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">School Directory</h1>
          <p className="text-muted-foreground">Discover amazing educational institutions</p>
          <Badge variant="secondary" className="mt-2">
            {schools.length} Schools Available
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {schools.map((school) => (
            <Card
              key={school.id}
              className="group hover:shadow-elegant transition-all duration-300 transform hover:scale-[1.02] bg-card/80 backdrop-blur-sm border-0 overflow-hidden"
            >
              <div className="aspect-video overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
                <Image
                  src={school.image || "/placeholder.svg"}
                  alt={school.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  width={50}
                  height={50}
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg";
                  }}
                />
              </div>

              <CardContent className="p-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                      {school.name}
                    </h3>
                    <div className="flex items-start space-x-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">
                        {school.address}, {school.city}, {school.state}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{school.contact}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span className="line-clamp-1">{school.email_id}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Badge variant="outline" className="text-xs">
                      {school.city}, {school.state}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShowSchools;
