// import React, { useState, useEffect } from "react";
// import { mockApi } from "../services/mockApi";
// import { ICONS } from "../constants";
// import { useNavigate } from "react-router-dom";

// const FindLoads = () => {
//   const [loads, setLoads] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState("");
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const auth = mockApi.getAuth();
//     if (!auth.isAuthenticated || auth.user?.role !== "DRIVER") {
//       navigate("/dashboard");
//       return;
//     }
//     setUser(auth.user);
//     loadLoads();
//   }, []);

//   const loadLoads = async () => {
//     try {
//       const data = await mockApi.getNearbyLoads(34, -118); // mocked center
//       setLoads(data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAccept = async (loadId) => {
//     try {
//       setLoading(true);
//       await mockApi.acceptLoad(loadId, user.id);
//       alert(
//         "Load accepted successfully! You can now see customer details in your dashboard."
//       );
//       loadLoads();
//     } catch (err) {
//       alert(err.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filteredLoads = loads.filter(
//     (l) =>
//       l.pickupLocation.toLowerCase().includes(filter.toLowerCase()) ||
//       l.dropLocation.toLowerCase().includes(filter.toLowerCase())
//   );

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8">
//       {/* Back button */}
//       <button
//         onClick={() => navigate(-1)}
//         className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold mb-6"
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           className="w-5 h-5"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth="2"
//             d="M10 19l-7-7m0 0l7-7m-7 7h18"
//           />
//         </svg>
//         Go Back
//       </button>

//       <div className="flex flex-col md:flex-row justify-between mb-8 gap-4">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-900">
//             Available Loads Nearby
//           </h1>
//           <p className="text-slate-500">
//             Pick loads that match your return route and capacity.
//           </p>
//         </div>

//         <div className="relative w-full md:w-96">
//           <input
//             type="text"
//             placeholder="Search by location..."
//             className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300"
//             value={filter}
//             onChange={(e) => setFilter(e.target.value)}
//           />
//           <ICONS.MapPin className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
//         </div>
//       </div>

//       {loading ? (
//         <div className="flex justify-center p-20">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredLoads.map((load) => (
//             <div
//               key={load.id}
//               className="bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col"
//             >
//               <div className="bg-slate-50 p-6 border-b">
//                 <div className="flex justify-between mb-4">
//                   <div className="flex gap-2">
//                     <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">
//                       {load.goodsType}
//                     </span>
//                     <span className="bg-slate-200 text-slate-700 px-2 py-1 rounded text-xs font-bold">
//                       {load.weight}
//                     </span>
//                   </div>
//                   <span className="text-xl font-bold">
//                     ${load.priceOffer}
//                   </span>
//                 </div>

//                 <p className="font-bold">{load.pickupLocation}</p>
//                 <p className="text-sm text-slate-500">to</p>
//                 <p className="font-bold">{load.dropLocation}</p>
//               </div>

//               <div className="p-6 flex-grow">
//                 <p className="text-sm font-bold">{load.scheduledDate}</p>
//                 <p className="text-sm">{load.customerName}</p>

//                 <button
//                   onClick={() => handleAccept(load.id)}
//                   className="w-full mt-4 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700"
//                 >
//                   Accept Load
//                 </button>
//               </div>
//             </div>
//           ))}

//           {filteredLoads.length === 0 && (
//             <div className="col-span-full py-20 text-center border-dashed border-2 rounded-2xl">
//               <p className="text-slate-500">
//                 No available loads found matching your search.
//               </p>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default FindLoads;
