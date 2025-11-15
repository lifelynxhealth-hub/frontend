import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Users, Calendar, TrendingUp, Clock, 
     AlertCircle, FileText } from "lucide-react";
import { Link } from "react-router-dom";

import React from "react";

const HospitalDashboard = () => {
  const todayAppointments = [
    { id: 1, patient: "John Doe", time: "09:00 AM", type: "Consultation", status: "Completed" },
    { id: 2, patient: "Jane Smith", time: "10:30 AM", type: "Follow-up", status: "In Progress" },
    { id: 3, patient: "Bob Johnson", time: "11:45 AM", type: "Check-up", status: "Scheduled" },
    { id: 4, patient: "Alice Brown", time: "02:00 PM", type: "Consultation", status: "Scheduled" },
    { id: 5, patient: "Charlie Wilson", time: "03:30 PM", type: "Follow-up", status: "Scheduled" },
  ];

  const recentPatients = [
    { id: 1, name: "John Doe", lastVisit: "Today", condition: "Hypertension", aiReport: "Available" },
    { id: 2, name: "Jane Smith", lastVisit: "Yesterday", condition: "Diabetes", aiReport: "Available" },
    { id: 3, name: "Bob Johnson", lastVisit: "3 days ago", condition: "Asthma", aiReport: "Pending" },
  ];

  const stats = [
    { label: "Today's Patients", value: "24", icon: Users, color: "primary" },
    { label: "Pending Appointments", value: "8", icon: Clock, color: "secondary" },
    { label: "AI Reports Ready", value: "12", icon: FileText, color: "success" },
    { label: "Critical Alerts", value: "2", icon: AlertCircle, color: "destructive" },
  ];

  return (
    <div className="min-h-screen  from-background via-muted/20 to-background">
      {/* Header */}
      <div className="border-b  border-cyan-50 shadow-lg backdrop-blur-lg ">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Hospital Dashboard</h1>
                <p className="text-sm text-muted-foreground">City General Hospital</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule
              </Button>
              <Link to="/">
                <Button>View Portal</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 animate-fade-up border border-cyan-50 shadow-lg "
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-2">
                <stat.icon className={`w-5 h-5 text-${stat.color}`} />
                <TrendingUp className="w-4 h-4 text-success" />
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Appointments */}
            <Card className="p-6 animate-fade-up border border-cyan-50 shadow-xl  rounded-b-xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Today's Appointments
                </h2>
                <Button size="sm" variant="outline" className="border border-cyan-50 shadow-xs rounded-xl p-6">View All</Button>
              </div>
              <div className="space-y-3">
                {todayAppointments.map((appointment) => (
                  <div 
                    key={appointment.id} 
                    className="flex items-center justify-between  rounded-lg p-6 animate-fade-up border border-gray-200  rounded-b-xl hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium">{appointment.patient}</p>
                        <p className="text-sm text-muted-foreground">{appointment.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{appointment.time}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          appointment.status === "Completed" 
                            ? "bg-success/10 text-success" 
                            : appointment.status === "In Progress"
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {appointment.status}
                        </span>
                      </div>
                      <Button size="sm" variant="ghost">View</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Patients with AI Reports */}
            <Card className="p-6 animate-fade-up border border-cyan-50 shadow-lg" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Recent Patients & AI Reports
                </h2>
                <Button size="sm" variant="outline">View All</Button>
              </div>
              <div className="space-y-3">
                {recentPatients.map((patient) => (
                  <div 
                    key={patient.id} 
                    className="flex items-center justify-between p-4 rounded-lg border border-cyan-50 shadow-lg transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-secondary flex items-center justify-center text-secondary-foreground font-semibold">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium">{patient.name}</p>
                        <p className="text-sm text-muted-foreground">{patient.condition}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm font-medium">{patient.lastVisit}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          patient.aiReport === "Available" 
                            ? "bg-success/10 text-success" 
                            : "bg-amber-100 text-amber-700"
                        }`}>
                          {patient.aiReport}
                        </span>
                      </div>
                      <Link to="/medicalreport">
                        <Button size="sm" variant="default">View Report</Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="p-6 animate-fade-up border-cyan-50 shadow-lg" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2 ">
                <Button className="w-full justify-start bg-gradient-primary hover:opacity-90 border-cyan-50 shadow-xs">
                  <Users className="w-4 h-4 mr-2" />
                  Add New Patient
                </Button>
                <Button variant="outline" className="w-full justify-start hover:opacity-90 hover:bg-gradient-primary border-cyan-50 shadow-xs">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Appointment
                </Button>
                <Button variant="outline" className="w-full justify-start border-cyan-50 shadow-xs">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="outline" className="w-full justify-start border-cyan-50 shadow-xs">
                  <Brain className="w-4 h-4 mr-2" />
                  AI Analysis
                </Button>
              </div>
            </Card>

            {/* Critical Alerts */}
            <Card className="p-6 border-destructive/50 bg-destructive/5 animate-fade-up border-red-400 bg-red-100 shadow-xs" style={{ animationDelay: "0.3s" }}>
              <h3 className="font-semibold mb-3 flex items-center gap-2 text-destructive">
                <AlertCircle className="w-5 h-5" />
                Critical Alerts
              </h3>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-background border border-destructive/20">
                  <p className="text-sm font-medium">High Blood Pressure Alert</p>
                  <p className="text-xs text-muted-foreground mt-1">Patient: John Doe - Requires immediate attention</p>
                </div>
                <div className="p-3 rounded-lg bg-background border border-destructive/20">
                  <p className="text-sm font-medium">Medication Allergy Flag</p>
                  <p className="text-xs text-muted-foreground mt-1">Patient: Jane Smith - Check before prescribing</p>
                </div>
              </div>
              <Button variant="destructive" size="sm" className="w-full mt-4">
                View All Alerts
              </Button>
            </Card>

            {/* System Stats */}
            <Card className="p-6 bg-gradient-primary text-primary-foreground animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <h3 className="font-semibold mb-3">System Performance</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="opacity-90">AI Reports Generated</span>
                  <span className="font-semibold">156 today</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-90">Average Wait Time</span>
                  <span className="font-semibold">12 mins</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-90">Patient Satisfaction</span>
                  <span className="font-semibold">4.8/5.0</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default HospitalDashboard;
