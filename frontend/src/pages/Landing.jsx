// import React from "react";
// import { Link } from "react-router-dom";
// import { ICONS } from "../constants";

// const Landing = () => {
//   return (
//     <div className="flex flex-col">
//       {/* Hero Section */}
//       <div className="relative bg-slate-900 overflow-hidden min-h-[600px] flex items-center">
//         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-30"></div>
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
//           <div className="md:w-2/3">
//             <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
//               Turn Empty Miles into{" "}
//               <span className="text-blue-500">Extra Profit</span>
//             </h1>
//             <p className="text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
//               Connect directly with customers needing transport within 50km. Stop
//               returning with an empty truck and maximize your daily earnings.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4">
//               <Link
//                 to="/register"
//                 className="inline-flex justify-center items-center px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/50"
//               >
//                 I'm a Driver
//                 <ICONS.Truck className="ml-2 h-5 w-5" />
//               </Link>
//               <Link
//                 to="/register"
//                 className="inline-flex justify-center items-center px-8 py-4 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 transition-all"
//               >
//                 I Need Transport
//                 <ICONS.Package className="ml-2 h-5 w-5" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Stats Section */}
//       <div className="bg-blue-600 py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
//           <div className="p-4">
//             <div className="text-4xl font-bold mb-2">500+</div>
//             <div className="text-blue-100 font-medium">Active Drivers</div>
//           </div>
//           <div className="p-4 border-t md:border-t-0 md:border-l border-blue-500">
//             <div className="text-4xl font-bold mb-2">1,200+</div>
//             <div className="text-blue-100 font-medium">Weekly Loads</div>
//           </div>
//           <div className="p-4 border-t md:border-t-0 md:border-l border-blue-500">
//             <div className="text-4xl font-bold mb-2">50km</div>
//             <div className="text-blue-100 font-medium">Optimized Radius</div>
//           </div>
//         </div>
//       </div>

//       {/* Features Section */}
//       <div className="py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-2">
//               How It Works
//             </h2>
//             <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
//               Seamless Logistics for Everyone
//             </h3>
//           </div>

//           <div className="grid md:grid-cols-3 gap-12">
//             <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-shadow group">
//               <div className="bg-white p-3 rounded-xl inline-block shadow-sm mb-6 group-hover:bg-blue-50 transition-colors">
//                 <ICONS.MapPin className="h-8 w-8 text-blue-600" />
//               </div>
//               <h4 className="text-xl font-bold text-slate-900 mb-3">
//                 Local Matching
//               </h4>
//               <p className="text-slate-600 leading-relaxed">
//                 Our algorithm finds loads within a 50km radius of your current
//                 drop-off location, minimizing fuel waste.
//               </p>
//             </div>

//             <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-shadow group">
//               <div className="bg-white p-3 rounded-xl inline-block shadow-sm mb-6 group-hover:bg-green-50 transition-colors">
//                 <ICONS.DollarSign className="h-8 w-8 text-green-600" />
//               </div>
//               <h4 className="text-xl font-bold text-slate-900 mb-3">
//                 Fair Pricing
//               </h4>
//               <p className="text-slate-600 leading-relaxed">
//                 Transparent pricing based on distance and weight. Drivers get
//                 paid instantly upon delivery confirmation.
//               </p>
//             </div>

//             <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-shadow group">
//               <div className="bg-white p-3 rounded-xl inline-block shadow-sm mb-6 group-hover:bg-amber-50 transition-colors">
//                 <ICONS.ShieldCheck className="h-8 w-8 text-amber-500" />
//               </div>
//               <h4 className="text-xl font-bold text-slate-900 mb-3">
//                 Verified Users
//               </h4>
//               <p className="text-slate-600 leading-relaxed">
//                 All drivers and customers are verified. Real-time tracking keeps
//                 goods safe and builds trust.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* CTA Section */}
//       <div className="bg-slate-100 py-20">
//         <div className="max-w-5xl mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold text-slate-900 mb-6">
//             Ready to get started?
//           </h2>
//           <p className="text-lg text-slate-600 mb-8 leading-relaxed">
//             Join thousands of drivers and businesses optimizing their daily
//             routes today.
//           </p>
//           <div className="flex justify-center gap-4">
//             <Link
//               to="/register"
//               className="px-10 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 flex items-center gap-2"
//             >
//               Create Free Account
//               <ICONS.ArrowRight className="w-5 h-5" />
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Landing;
