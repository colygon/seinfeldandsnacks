import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertRsvpSchema, type InsertRsvp } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle } from "lucide-react";

export default function RsvpSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertRsvp>({
    resolver: zodResolver(insertRsvpSchema),
    defaultValues: {
      name: "",
      email: "",
      plusOneName: "",
      dietaryRequirements: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertRsvp) => {
      const response = await apiRequest("POST", "/api/rsvps", data);
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      queryClient.invalidateQueries({ queryKey: ["/api/rsvps"] });
      toast({
        title: "RSVP Submitted!",
        description: "Get ready for the best birthday bash in the history of birthdays!",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error submitting RSVP",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertRsvp) => {
    mutation.mutate(data);
  };

  if (isSubmitted) {
    return (
      <section id="rsvp" className="py-20 px-4 bg-white/10" data-testid="rsvp-section">
        <div className="container mx-auto max-w-2xl">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl text-center">
            <CheckCircle className="mx-auto mb-6 text-retro-green" size={64} />
            <h2 className="font-fredoka text-4xl text-seinfeld-blue mb-6" data-testid="rsvp-success-title">
              🎉 You're In!
            </h2>
            <p className="text-lg text-gray-700 mb-6" data-testid="rsvp-success-message">
              Your RSVP has been submitted successfully. See you at Apartment 5A for the most spectacular birthday bash!
            </p>
            <p className="text-sm text-gray-600">
              "It's gonna be great. Really great. The best party ever!"
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="py-20 px-4 bg-white/10" data-testid="rsvp-section">
      {/* Birthday party decorations background */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1464047736614-af63643285bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Colorful birthday party decorations with balloons and streamers" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto max-w-2xl relative z-10">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
          <h2 className="font-fredoka text-4xl text-center text-seinfeld-blue mb-6" data-testid="rsvp-title">
            📝 RSVP
          </h2>
          
          <div className="text-center text-gray-700 mb-6" data-testid="rsvp-deadline">
            <p className="mb-2">
              <strong>Limited capacity, please RSVP early!</strong>
            </p>
            <p className="text-seinfeld-red font-semibold">
              Deadline: Friday, August 9th at noon
            </p>
          </div>
          
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="rsvp-form">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                  Your Name *
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Jerry Seinfeld"
                  {...form.register("name")}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-seinfeld-blue focus:outline-none transition-colors"
                  data-testid="input-name"
                />
                {form.formState.errors.name && (
                  <p className="text-red-500 text-sm mt-1" data-testid="error-name">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                  Email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jerry@apartment5a.com"
                  {...form.register("email")}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-seinfeld-blue focus:outline-none transition-colors"
                  data-testid="input-email"
                />
                {form.formState.errors.email && (
                  <p className="text-red-500 text-sm mt-1" data-testid="error-email">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
            </div>
            
            <div>
              <Label htmlFor="plusOneName" className="block text-gray-700 font-semibold mb-2">
                Plus One Name (Optional)
              </Label>
              <Input
                id="plusOneName"
                type="text"
                placeholder="Elaine Benes"
                {...form.register("plusOneName")}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-seinfeld-blue focus:outline-none transition-colors"
                data-testid="input-plus-one"
              />
            </div>
            
            <div>
              <Label htmlFor="dietaryRequirements" className="block text-gray-700 font-semibold mb-2">
                Food Allergies/Preferences (Optional)
              </Label>
              <Textarea
                id="dietaryRequirements"
                placeholder="No soup for me!"
                rows={3}
                {...form.register("dietaryRequirements")}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-seinfeld-blue focus:outline-none transition-colors resize-none"
                data-testid="input-dietary"
              />
            </div>
            
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="w-full retro-button py-4 rounded-xl text-white text-lg font-bold shadow-lg"
              data-testid="button-submit-rsvp"
            >
              {mutation.isPending ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Submitting...
                </div>
              ) : (
                <>
                  <Send className="mr-2" size={20} />
                  Send RSVP
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
