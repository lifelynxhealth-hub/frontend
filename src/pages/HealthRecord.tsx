// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card } from "@/components/ui/card";
// // import { Textarea } from "@/components/ui/textarea";
// import { Brain, Calendar, Pill, AlertCircle, FileText } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "sonner";
// import React from "react";

// const HealthRecords = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     dateOfBirth: "",
//     bloodType: "",
//     height: "",
//     weight: "",
//     allergies: "",
//     medications: "",
//     conditions: "",
//     surgeries: "",
//     familyHistory: "",
//   });
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
    
//     // Simulate saving health records
//     setTimeout(() => {
//       toast.success("Health records saved successfully!");
//       navigate("/chat");
//       setLoading(false);
//     }, 1000);
//   };

//   const updateField = (field: string, value: string) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
//       {/* Header */}
//       <div className="border-b border-border bg-background/80 backdrop-blur-lg">
//         <div className="container mx-auto px-4 py-6">
//           <div className="flex items-center gap-3">
//             <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
//               <Brain className="w-6 h-6 text-primary-foreground" />
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold">Complete Your Health Records</h1>
//               <p className="text-muted-foreground">Help us personalize your health insights</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container mx-auto px-4 py-8 max-w-4xl">
//         <Card className="p-8 shadow-medium animate-fade-up">
//           <form onSubmit={handleSubmit} className="space-y-8">
//             {/* Basic Information */}
//             <div className="space-y-4">
//               <div className="flex items-center gap-2 mb-4">
//                 <Calendar className="w-5 h-5 text-primary" />
//                 <h2 className="text-xl font-semibold">Basic Information</h2>
//               </div>
//               <div className="grid md:grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="dob">Date of Birth</Label>
//                   <Input
//                     id="dob"
//                     type="date"
//                     value={formData.dateOfBirth}
//                     onChange={(e) => updateField("dateOfBirth", e.target.value)}
//                     required
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="bloodType">Blood Type</Label>
//                   <Input
//                     id="bloodType"
//                     placeholder="e.g., A+, O-, B+"
//                     value={formData.bloodType}
//                     onChange={(e) => updateField("bloodType", e.target.value)}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="height">Height (cm)</Label>
//                   <Input
//                     id="height"
//                     type="number"
//                     placeholder="175"
//                     value={formData.height}
//                     onChange={(e) => updateField("height", e.target.value)}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="weight">Weight (kg)</Label>
//                   <Input
//                     id="weight"
//                     type="number"
//                     placeholder="70"
//                     value={formData.weight}
//                     onChange={(e) => updateField("weight", e.target.value)}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Medical History */}
//             <div className="space-y-4">
//               <div className="flex items-center gap-2 mb-4">
//                 <AlertCircle className="w-5 h-5 text-primary" />
//                 <h2 className="text-xl font-semibold">Allergies & Medications</h2>
//               </div>
//               <div className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="allergies">Known Allergies</Label>
//                   <Textarea
//                     id="allergies"
//                     placeholder="List any known allergies (e.g., peanuts, penicillin, latex)"
//                     value={formData.allergies}
//                     onChange={(e) => updateField("allergies", e.target.value)}
//                     rows={3}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="medications">Current Medications</Label>
//                   <Textarea
//                     id="medications"
//                     placeholder="List all medications you're currently taking"
//                     value={formData.medications}
//                     onChange={(e) => updateField("medications", e.target.value)}
//                     rows={3}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Medical Conditions */}
//             <div className="space-y-4">
//               <div className="flex items-center gap-2 mb-4">
//                 <FileText className="w-5 h-5 text-primary" />
//                 <h2 className="text-xl font-semibold">Medical History</h2>
//               </div>
//               <div className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="conditions">Existing Conditions</Label>
//                   <Textarea
//                     id="conditions"
//                     placeholder="List any chronic conditions or diseases (e.g., diabetes, asthma)"
//                     value={formData.conditions}
//                     onChange={(e) => updateField("conditions", e.target.value)}
//                     rows={3}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="surgeries">Past Surgeries</Label>
//                   <Textarea
//                     id="surgeries"
//                     placeholder="List any surgeries or major medical procedures"
//                     value={formData.surgeries}
//                     onChange={(e) => updateField("surgeries", e.target.value)}
//                     rows={3}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="familyHistory">Family History</Label>
//                   <Textarea
//                     id="familyHistory"
//                     placeholder="Any relevant family medical history (e.g., heart disease, cancer)"
//                     value={formData.familyHistory}
//                     onChange={(e) => updateField("familyHistory", e.target.value)}
//                     rows={3}
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="flex gap-4 pt-4">
//               <Button 
//                 type="submit" 
//                 className="flex-1 bg-gradient-primary hover:opacity-90"
//                 disabled={loading}
//               >
//                 {loading ? "Saving..." : "Save & Continue"}
//               </Button>
//               <Button 
//                 type="button" 
//                 variant="outline"
//                 onClick={() => navigate("/chat")}
//               >
//                 Skip for Now
//               </Button>
//             </div>
//           </form>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default HealthRecords;
