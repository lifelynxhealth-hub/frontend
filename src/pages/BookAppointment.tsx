// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card } from "@/components/ui/card";
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// // import { Textarea } from "@/components/ui/textarea";
// // import { Calendar } from "@/components/ui/calendar";
// import { Calendar as CalendarIcon, Clock, MapPin, User, ArrowLeft } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "sonner";
// import React from "react";


// const BookAppointment = () => {
//   const navigate = useNavigate();
//   const [date, setDate] = useState<Date>();
//   const [formData, setFormData] = useState({
//     doctor: "",
//     specialty: "",
//     time: "",
//     reason: "",
//     location: "",
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!date) {
//       toast.error("Please select a date");
//       return;
//     }
//     toast.success("Appointment booked successfully!");
//     navigate("/patient-dashboard");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background p-4 md:p-8">
//       <div className="max-w-6xl mx-auto">
//         <div className="mb-8">
//           <Link to="/patient-dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4">
//             <ArrowLeft className="w-4 h-4" />
//             Back to Dashboard
//           </Link>
//           <h1 className="text-4xl font-bold mb-2">Book an Appointment</h1>
//           <p className="text-muted-foreground">Schedule a consultation with our healthcare professionals</p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           <div className="space-y-6">
//             {/* Nearby Doctors */}
//             <Card className="p-6">
//               <h2 className="text-2xl font-semibold mb-4">Recommended Doctors Near You</h2>
//               <div className="space-y-3">
//                 <div className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
//                   <div className="flex items-start justify-between">
//                     <div className="flex gap-3">
//                       <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
//                         SJ
//                       </div>
//                       <div>
//                         <p className="font-semibold">Dr. Sarah Johnson</p>
//                         <p className="text-sm text-muted-foreground">General Physician</p>
//                         <div className="flex items-center gap-2 mt-1">
//                           <MapPin className="w-3 h-3 text-muted-foreground" />
//                           <span className="text-xs text-muted-foreground">2.5 km away</span>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="text-right">
//                       <div className="text-sm font-medium">⭐ 4.8</div>
//                       <div className="text-xs text-muted-foreground">156 reviews</div>
//                     </div>
//                   </div>
//                   <div className="mt-3 flex gap-2">
//                     <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success">Available Today</span>
//                     <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Verified</span>
//                   </div>
//                 </div>

//                 <div className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
//                   <div className="flex items-start justify-between">
//                     <div className="flex gap-3">
//                       <div className="w-12 h-12 rounded-full bg-gradient-secondary flex items-center justify-center text-secondary-foreground font-semibold">
//                         MC
//                       </div>
//                       <div>
//                         <p className="font-semibold">Dr. Michael Chen</p>
//                         <p className="text-sm text-muted-foreground">Cardiologist</p>
//                         <div className="flex items-center gap-2 mt-1">
//                           <MapPin className="w-3 h-3 text-muted-foreground" />
//                           <span className="text-xs text-muted-foreground">3.8 km away</span>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="text-right">
//                       <div className="text-sm font-medium">⭐ 4.9</div>
//                       <div className="text-xs text-muted-foreground">203 reviews</div>
//                     </div>
//                   </div>
//                   <div className="mt-3 flex gap-2">
//                     <span className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-700">Next: Tomorrow</span>
//                     <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Verified</span>
//                   </div>
//                 </div>

//                 <div className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
//                   <div className="flex items-start justify-between">
//                     <div className="flex gap-3">
//                       <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center font-semibold">
//                         EW
//                       </div>
//                       <div>
//                         <p className="font-semibold">Dr. Emily Williams</p>
//                         <p className="text-sm text-muted-foreground">Dermatologist</p>
//                         <div className="flex items-center gap-2 mt-1">
//                           <MapPin className="w-3 h-3 text-muted-foreground" />
//                           <span className="text-xs text-muted-foreground">5.2 km away</span>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="text-right">
//                       <div className="text-sm font-medium">⭐ 4.7</div>
//                       <div className="text-xs text-muted-foreground">89 reviews</div>
//                     </div>
//                   </div>
//                   <div className="mt-3 flex gap-2">
//                     <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success">Available Today</span>
//                     <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Verified</span>
//                   </div>
//                 </div>
//               </div>
//             </Card>

//             {/* Appointment Form */}
//             <Card className="p-6">
//               <h2 className="text-2xl font-semibold mb-6">Appointment Details</h2>
//               <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="space-y-2">
//                 <Label htmlFor="specialty">Specialty</Label>
//                 <Select value={formData.specialty} onValueChange={(value) => setFormData({...formData, specialty: value})}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select specialty" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="cardiology">Cardiology</SelectItem>
//                     <SelectItem value="dermatology">Dermatology</SelectItem>
//                     <SelectItem value="neurology">Neurology</SelectItem>
//                     <SelectItem value="pediatrics">Pediatrics</SelectItem>
//                     <SelectItem value="orthopedics">Orthopedics</SelectItem>
//                     <SelectItem value="general">General Practice</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="doctor">Preferred Doctor</Label>
//                 <Select value={formData.doctor} onValueChange={(value) => setFormData({...formData, doctor: value})}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select doctor" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="dr-smith">Dr. Sarah Smith</SelectItem>
//                     <SelectItem value="dr-johnson">Dr. Michael Johnson</SelectItem>
//                     <SelectItem value="dr-williams">Dr. Emily Williams</SelectItem>
//                     <SelectItem value="dr-brown">Dr. James Brown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="location">Location</Label>
//                 <div className="relative">
//                   <MapPin className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
//                   <Select value={formData.location} onValueChange={(value) => setFormData({...formData, location: value})}>
//                     <SelectTrigger className="pl-10">
//                       <SelectValue placeholder="Select location" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="main">Main Hospital - Downtown</SelectItem>
//                       <SelectItem value="north">North Branch</SelectItem>
//                       <SelectItem value="south">South Branch</SelectItem>
//                       <SelectItem value="telehealth">Telehealth (Online)</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="time">Preferred Time</Label>
//                 <div className="relative">
//                   <Clock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
//                   <Select value={formData.time} onValueChange={(value) => setFormData({...formData, time: value})}>
//                     <SelectTrigger className="pl-10">
//                       <SelectValue placeholder="Select time" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="09:00">09:00 AM</SelectItem>
//                       <SelectItem value="10:00">10:00 AM</SelectItem>
//                       <SelectItem value="11:00">11:00 AM</SelectItem>
//                       <SelectItem value="14:00">02:00 PM</SelectItem>
//                       <SelectItem value="15:00">03:00 PM</SelectItem>
//                       <SelectItem value="16:00">04:00 PM</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="reason">Reason for Visit</Label>
//                 <Textarea
//                   id="reason"
//                   placeholder="Briefly describe your symptoms or reason for consultation..."
//                   value={formData.reason}
//                   onChange={(e) => setFormData({...formData, reason: e.target.value})}
//                   rows={4}
//                 />
//               </div>

//               <Button type="submit" className="w-full bg-gradient-primary">
//                 Confirm Appointment
//               </Button>
//               </form>
//             </Card>
//           </div>
//           <div className="space-y-6">
//             <Card className="p-6">
//               <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
//                 <CalendarIcon className="w-5 h-5" />
//                 Select Date
//               </h2>
//               <Calendar
//                 mode="single"
//                 selected={date}
//                 onSelect={setDate}
//                 disabled={(date) => date < new Date()}
//                 className="rounded-md border"
//               />
//             </Card>

//             <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10">
//               <h3 className="font-semibold mb-3">Quick Tips</h3>
//               <ul className="space-y-2 text-sm text-muted-foreground">
//                 <li>• Arrive 15 minutes early for check-in</li>
//                 <li>• Bring your ID and insurance card</li>
//                 <li>• List all current medications</li>
//                 <li>• Prepare questions for your doctor</li>
//                 <li>• You'll receive a confirmation email</li>
//               </ul>
//             </Card>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default BookAppointment;
