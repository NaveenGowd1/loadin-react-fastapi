// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { mockApi } from "../services/mockApi";
// import { ICONS } from "../constants";

// const CreateRequest = () => {
//   const navigate = useNavigate();
//   const mapRef = useRef(null);
//   const containerRef = useRef(null);

//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [selectionMode, setSelectionMode] = useState(null);

//   const [formData, setFormData] = useState({
//     pickupLocation: "",
//     dropLocation: "",
//     goodsType: "",
//     weight: "",
//     scheduledDate: "",
//     priceOffer: "",
//     pickupCoords: { lat: 34.0522, lng: -118.2437 },
//     dropCoords: { lat: 34.1478, lng: -118.1445 },
//   });

//   useEffect(() => {
//     const auth = mockApi.getAuth();
//     if (!auth.isAuthenticated || auth.user?.role !== "CUSTOMER") {
//       navigate("/dashboard");
//       return;
//     }
//     setUser(auth.user);

//     if (containerRef.current && !mapRef.current) {
//       const L = window.L;

//       mapRef.current = L.map(containerRef.current).setView(
//         [34.0522, -118.2437],
//         10
//       );

//       L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(
//         mapRef.current
//       );

//       mapRef.current.on("click", (e) => {
//         const { lat, lng } = e.latlng;

//         if (selectionMode === "PICKUP") {
//           setFormData((prev) => ({
//             ...prev,
//             pickupCoords: { lat, lng },
//             pickupLocation: `Point: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
//           }));
//           setSelectionMode(null);
//         }

//         if (selectionMode === "DROP") {
//           setFormData((prev) => ({
//             ...prev,
//             dropCoords: { lat, lng },
//             dropLocation: `Point: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
//           }));
//           setSelectionMode(null);
//         }
//       });
//     }
//   }, [navigate, selectionMode]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await mockApi.createLoad({
//         ...formData,
//         priceOffer: Number(formData.priceOffer),
//         customerId: user.id,
//         customerName: user.name,
//       });
//       alert("Load request posted successfully!");
//       navigate("/dashboard");
//     } catch (err) {
//       alert(err.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8">
//       <button
//         onClick={() => navigate(-1)}
//         className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold mb-6"
//       >
//         <ICONS.Navigation className="w-5 h-5 rotate-[270deg]" />
//         Go Back
//       </button>

//       <div className="grid lg:grid-cols-2 gap-8">
//         <div className="bg-white rounded-3xl border shadow-xl overflow-hidden">
//           <div className="bg-blue-600 p-8 text-white">
//             <h1 className="text-2xl font-bold mb-1">New Load Request</h1>
//             <p className="text-blue-100 text-sm">
//               Provide details for transport matching.
//             </p>
//           </div>

//           <form onSubmit={handleSubmit} className="p-8 space-y-6">
//             <div className="space-y-4">
//               <div>
//                 <label className="text-sm font-bold">Pickup Location</label>
//                 <div className="flex gap-2">
//                   <input
//                     readOnly
//                     required
//                     className="flex-1 px-4 py-3 rounded-xl border bg-slate-50"
//                     value={formData.pickupLocation}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setSelectionMode("PICKUP")}
//                     className={`px-4 rounded-xl font-bold text-xs ${
//                       selectionMode === "PICKUP"
//                         ? "bg-orange-500 text-white"
//                         : "bg-blue-50 text-blue-600"
//                     }`}
//                   >
//                     Set on Map
//                   </button>
//                 </div>
//               </div>

//               <div>
//                 <label className="text-sm font-bold">Drop-off Location</label>
//                 <div className="flex gap-2">
//                   <input
//                     readOnly
//                     required
//                     className="flex-1 px-4 py-3 rounded-xl border bg-slate-50"
//                     value={formData.dropLocation}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setSelectionMode("DROP")}
//                     className={`px-4 rounded-xl font-bold text-xs ${
//                       selectionMode === "DROP"
//                         ? "bg-orange-500 text-white"
//                         : "bg-blue-50 text-blue-600"
//                     }`}
//                   >
//                     Set on Map
//                   </button>
//                 </div>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <input
//                 placeholder="Weight (e.g. 2 Tons)"
//                 required
//                 className="px-4 py-3 rounded-xl border"
//                 value={formData.weight}
//                 onChange={(e) =>
//                   setFormData({ ...formData, weight: e.target.value })
//                 }
//               />
//               <input
//                 type="number"
//                 placeholder="Offer ($)"
//                 required
//                 className="px-4 py-3 rounded-xl border"
//                 value={formData.priceOffer}
//                 onChange={(e) =>
//                   setFormData({ ...formData, priceOffer: e.target.value })
//                 }
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold"
//             >
//               {loading ? "Posting..." : "Post Request"}
//             </button>
//           </form>
//         </div>

//         <div className="space-y-4">
//           <div className="bg-white p-4 rounded-3xl border shadow-xl h-[500px] relative">
//             {selectionMode && (
//               <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-orange-600 text-white px-6 py-2 rounded-full font-bold animate-pulse z-10">
//                 Click map to set {selectionMode.toLowerCase()} point
//               </div>
//             )}
//             <div ref={containerRef} className="w-full h-full" />
//           </div>

//           <div className="bg-slate-900 text-white p-6 rounded-3xl">
//             <h3 className="font-bold flex items-center gap-2 mb-2">
//               <ICONS.Bell className="w-5 h-5 text-blue-400" /> Tips
//             </h3>
//             <p className="text-sm text-slate-400">
//               Selecting precise coordinates helps drivers find your route easily.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreateRequest;
