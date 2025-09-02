"use client";

import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import { Upload } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { MdSchool } from "react-icons/md";

const schoolSchema = z.object({
  name: z.string().min(2, "School name must be at least 2 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  city: z.string().min(2, "City must be at least 2 characters"),
  state: z.string().min(2, "State must be at least 2 characters"),
  contact: z
    .string()
    .min(10, "Contact must be at least 10 digits")
    .regex(/^\d+$/, "Contact must be a valid number"),
  email_id: z.email("Please enter a valid email address"),
  image: z.any().optional(),
});

type SchoolFormData = z.infer<typeof schoolSchema>;

const Page = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SchoolFormData>({
    resolver: zodResolver(schoolSchema),
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setSelectedImage(null);
    }
  };

  const onSubmit = async (data: SchoolFormData) => {
    try {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("contact", data.contact);
      formData.append("email_id", data.email_id);

      if (file) {
        formData.append("image", file);
      }

      const res = await fetch("/api/schools", {
        method: "POST",
        body: formData,
      });

      let responseMessage = "School added successfully ✅";

      try {
        const responseData = await res.json();
        if (!res.ok) throw new Error(responseData.error || "Failed to add school");
        if (responseData.message) responseMessage = responseData.message;
      } catch {
        if (!res.ok) throw new Error("Failed to add school");
      }

      toast.success(responseMessage);

      reset();
      setSelectedImage(null);
      setFile(null);
    } catch (error: unknown) {
      console.error("Error adding school:", error);
      toast.error(`${error}, Something went wrong`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-teal-100 rounded-full">
                <MdSchool className="h-12 w-12 text-teal-500" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Add New School
            </h1>
            <p className="text-muted-foreground text-shadow-xs">
              Fill in the details to register a new school
            </p>
          </div>

          <Card className="shadow-elegant border-0 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl">School Information</CardTitle>
              <CardDescription>
                Please provide accurate information about the school
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      School Name <span className="text-red-700">*</span>
                    </Label>
                    <Input
                      {...register("name")}
                      id="name"
                      placeholder="Enter school name"
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email_id">
                      Email Address <span className="text-red-700">*</span>
                    </Label>
                    <Input
                      {...register("email_id")}
                      id="email_id"
                      type="email"
                      placeholder="school@example.com"
                    />
                    {errors.email_id && (
                      <p className="text-destructive text-sm">
                        {errors.email_id.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <Label htmlFor="address">
                    Address <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    {...register("address")}
                    id="address"
                    placeholder="Enter complete address"
                  />
                  {errors.address && (
                    <p className="text-destructive text-sm">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                {/* City + State */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="city">
                      City <span className="text-red-700">*</span>
                    </Label>
                    <Input {...register("city")} id="city" placeholder="City" />
                    {errors.city && (
                      <p className="text-destructive text-sm">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">
                      State <span className="text-red-700">*</span>
                    </Label>
                    <Input
                      {...register("state")}
                      id="state"
                      placeholder="State"
                    />
                    {errors.state && (
                      <p className="text-destructive text-sm">
                        {errors.state.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Contact */}
                <div className="space-y-2">
                  <Label htmlFor="contact">
                    Contact Number <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    {...register("contact")}
                    id="contact"
                    placeholder="Enter contact number"
                  />
                  {errors.contact && (
                    <p className="text-destructive text-sm">
                      {errors.contact.message}
                    </p>
                  )}
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <Label htmlFor="image">School Image</Label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center">
                    <input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <label htmlFor="image" className="cursor-pointer">
                      {selectedImage ? (
                        <Image
                          src={selectedImage}
                          alt="Preview"
                          className="mx-auto h-32 w-32 object-cover rounded-lg"
                          width={128}
                          height={128}
                        />
                      ) : (
                        <div className="flex flex-col items-center">
                          <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Click to upload school image
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                <Button
                  disabled={isSubmitting}
                  size="lg"
                  className="w-full bg-[#4cae4c] hover:bg-[#4cae4c] rounded-none rounded-b-2xl"
                >
                  {isSubmitting ? "Adding School..." : "Add School"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Page;
