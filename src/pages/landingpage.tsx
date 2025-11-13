import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Calendar, Shield, Activity, CheckCircle, ArrowRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
//  import heroImage from "@/assets/lifelynx-hero-img.html";
// import aiHealthImage from "@/assets/ai-health.jpg";

const Index = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Symptom Analyzer",
      description: "Advanced AI analyzes your symptoms and provides real-time health insights with high accuracy.",
    },
    {
      icon: Shield,
      title: "Secure Health Records",
      description: "Your medical data is encrypted and stored securely with end-to-end protection.",
    },
    {
      icon: Calendar,
      title: "Doctor Appointments",
      description: "Seamlessly book appointments with verified healthcare professionals near you.",
    },
    {
      icon: Activity,
      title: "Smart Follow-up",
      description: "Track symptoms over time and get automated health reports for your doctor visits.",
    },
  ];

  const steps = [
    { number: "01", title: "Register", description: "Create your account with basic health information" },
    { number: "02", title: "Health Records", description: "Complete your digital health records securely" },
    { number: "03", title: "AI Chat", description: "Describe symptoms and get AI-powered insights" },
    { number: "04", title: "Take Action", description: "Book appointments or follow AI recommendations" },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-[#ffff] ">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-gradient-primary bg-clip-text ">Lifelynx</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/hospitaldashboard">
              <Button variant="ghost">Hospital Portal</Button>
            </Link>
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-gradient-primary hover:opacity-90">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-dark opacity-5"></div>
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-up">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Your Smart{" "}
                <span className="text-gradient-primary bg-clip-text text-transparent">AI Health</span>{" "}
                Assistant
              </h1>
              <p className="text-xl text-muted-foreground">
                Get instant health insights, track symptoms with AI, and connect with verified doctors — all in one secure platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/register">
                  <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-8">
                    Start Free <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/chat">
                  <Button size="lg" variant="outline" className="text-lg px-8">
                    Try AI Chat
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span className="text-sm">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span className="text-sm">End-to-End Encrypted</span>
                </div>
              </div>
            </div>
            <div className="relative animate-scale-in">
              {/* <img 
                src={heroImage} 
                alt="Healthcare professionals using technology" 
                className="rounded-2xl shadow-strong w-full"
              /> */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-secondary rounded-full blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl font-bold mb-4">Powerful Features for Your Health</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to take control of your healthcare journey
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-secondary flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-scale-in">
              {/* <img 
                src={aiHealthImage} 
                alt="AI-powered health technology" 
                className="rounded-2xl shadow-medium w-full"
              /> */}
            </div>
            <div className="space-y-8">
              <div className="animate-fade-up">
                <h2 className="text-4xl font-bold mb-4">How AlgoHealth Works</h2>
                <p className="text-xl text-muted-foreground">
                  Simple steps to better healthcare
                </p>
              </div>
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <div 
                    key={index} 
                    className="flex gap-4 animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="shrink-0 w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-up">
            <h2 className="text-4xl lg:text-5xl font-bold">Ready to Take Control of Your Health?</h2>
            <p className="text-xl opacity-90">
              Join thousands of users who trust AlgoHealth for smarter, faster healthcare access
            </p>
            <Link to="/register">
              <Button size="lg" variant="secondary" className="text-lg px-12">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-primary" />
              <span className="font-bold">AlgoHealth</span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2024 AlgoHealth. Your AI-powered health companion.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
