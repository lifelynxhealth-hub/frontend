import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, MessageSquare, Calendar, FileText, Activity, Bell, User, LogOut, Plus } from "lucide-react";
import { Link } from "react-router-dom";

import React from "react";

const PatientDashboard = () => {
  const recentSymptoms = [
    { id: 1, symptom: "Headache", date: "2 days ago", severity: "Moderate" },
    { id: 2, symptom: "Fatigue", date: "5 days ago", severity: "Mild" },
    { id: 3, symptom: "Cough", date: "1 week ago", severity: "Mild" },
  ];

  const upcomingAppointments = [
    { id: 1, doctor: "Dr. Sarah Johnson", specialty: "General Physician", date: "Jan 28, 2024", time: "10:00 AM" },
    { id: 2, doctor: "Dr. Michael Chen", specialty: "Cardiologist", date: "Feb 5, 2024", time: "2:30 PM" },
  ];

  const healthMetrics = [
    { label: "Blood Pressure", value: "120/80", status: "Normal", color: "success" },
    { label: "Heart Rate", value: "72 bpm", status: "Normal", color: "success" },
    { label: "BMI", value: "23.5", status: "Healthy", color: "success" },
    { label: "Temperature", value: "98.6°F", status: "Normal", color: "success" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <div className="border-b border-cyan-50 shadow-xs backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Patient Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, John</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
              <Link to="/login">
                <Button variant="ghost" size="icon">
                  <LogOut className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Link to="/chat" className="block">
            <Card className="p-6 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-up  border-cyan-50 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">AI Chat</h3>
                  <p className="text-sm text-muted-foreground">Get instant health insights</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link to="/book-appointment" className="block">
            <Card className="p-6 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-up  border-cyan-50 shadow-lg" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-secondary flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">Book Appointment</h3>
                  <p className="text-sm text-muted-foreground">Find doctors near you</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link to="/health-records" className="block">
            <Card className="p-6 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-up  border-cyan-50 shadow-lg" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <FileText className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">Health Records</h3>
                  <p className="text-sm text-muted-foreground">Update your medical info</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Health Metrics */}
            <Card className="p-6 animate-fade-up  border-cyan-50 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Health Metrics
                </h2>
                <Button size="sm" variant="outline" className=" border-cyan-50 shadow-xs">
                  <Plus className="w-4 h-4 mr-2 " />
                  Add Reading
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {healthMetrics.map((metric, index) => (
                  <Card key={index} className="p-4 border-2  border-cyan-50 shadow-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{metric.label}</span>
                      <span className={`text-xs px-2 py-1 rounded-full bg-${metric.color}/10 text-${metric.color}`}>
                        {metric.status}
                      </span>
                    </div>
                    <p className="text-2xl font-bold">{metric.value}</p>
                  </Card>
                ))}
              </div>
            </Card>

            {/* Recent Symptoms */}
            <Card className="p-6 animate-fade-up border-cyan-50 shadow-lg" style={{ animationDelay: "0.1s" }}>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Recent Symptom Tracking
              </h2>
              <div className="space-y-3">
                {recentSymptoms.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border-cyan-50 shadow-xs transition-colors">
                    <div>
                      <p className="font-medium">{item.symptom}</p>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm px-3 py-1 rounded-full ${
                        item.severity === "Moderate" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                      }`}>
                        {item.severity}
                      </span>
                      <Button size="sm" variant="ghost">View</Button>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/symptom-history">
                <Button variant="outline" className="w-full mt-4 border-cyan-50 shadow-lg">
                  View Full History
                </Button>
              </Link>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Appointments */}
            <Card className="p-6 animate-fade-up border-cyan-50 shadow-lg" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Appointments
              </h2>
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="p-4 rounded-lg border-cyan-50 shadow-lg">
                    <p className="font-semibold">{appointment.doctor}</p>
                    <p className="text-sm text-muted-foreground mb-2">{appointment.specialty}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{appointment.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{appointment.time}</p>
                  </div>
                ))}
              </div>
              <Link to="/book-appointment">
                <Button className="w-full mt-4 bg-gradient-primary hover:opacity-90">
                  <Plus className="w-4 h-4 mr-2" />
                  Book New Appointment
                </Button>
              </Link>
            </Card>

            {/* AI Insights */}
            <Card className="p-6 bg-gradient-primary text-primary-foreground animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <h3 className="font-semibold mb-2">💡 AI Health Tip</h3>
              <p className="text-sm opacity-90">
                Based on your recent activity, consider increasing your water intake and getting 7-8 hours of sleep.
              </p>
              <Link to="/chat">
                <Button variant="secondary" size="sm" className="mt-4">
                  Get More Insights
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    
    </div>
  );
};

export default PatientDashboard;
