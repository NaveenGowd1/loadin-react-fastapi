// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { mockApi } from "../services/mockApi";
// import { ICONS } from "../constants";

// const Profile = () => {
//   const navigate = useNavigate();
//   const fileInputRef = useRef(null);

//   const [loading, setLoading] = useState(false);
//   const [locating, setLocating] = useState(false);
//   const [user, setUser] = useState(null);
//   const [formData, setFormData] = useState({});
//   const [imagePreview, setImagePreview] = useState(null);

//   useEffect(() => {
//     const auth = mockApi.getAuth();
//     if (!auth.isAuthenticated) {
//       navigate("/login");
//       return;
//     }
//     setUser(auth.user);
//     setFormData(auth.user || {});
//     setImagePreview(auth.user?.profileImageUrl || null);
//   }, [navigate]);

//   const detectLocation = () => {
//     setLocating(true);
//     if (!navigator.geolocation) {
//       alert("Geolocation is not supported by your browser");
//       setLocating(false);
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         setFormData((prev) => ({
//           ...prev,
//           location: {
//             lat: position.coords.latitude,
//             lng: position.coords.longitude,
//             address:
//               prev.location?.address || "Current Location Detected",
//           },
//         }));
//         setLocating(false);
//         alert(
//           `Location detected: ${position.coords.latitude.toFixed(
//             4
//           )}, ${position.coords.longitude.toFixed(4)}`
//         );
//       },
//       () => {
//         alert("Unable to retrieve your location.");
//         setLocating(false);
//       }
//     );
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setImagePreview(reader.result);
//       setFormData((prev) => ({
//         ...prev,
//         profileImageUrl: reader.result,
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!user) return;

//     setLoading(true);
//     try {
//       const updatedUser = await updateProfile(formData);

//       setUser(updatedUser);
//       alert("Profile updated successfully!");
//     } catch (err) {
//       alert(err.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!user) return null;

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-8">
//       <button
//         onClick={() => navigate(-1)}
//         className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold mb-6"
//       >
//         ← Go Back
//       </button>

//       <div className="bg-white rounded-3xl border shadow-xl overflow-hidden">
//         <div className="bg-slate-900 p-8 text-white flex justify-between">
//           <div>
//             <h1 className="text-3xl font-bold mb-2">My Profile</h1>
//             <p className="text-slate-400">
//               Manage your personal and business details
//             </p>
//           </div>

//           <div
//             onClick={() => fileInputRef.current?.click()}
//             className="relative cursor-pointer"
//           >
//             <div className="w-24 h-24 rounded-2xl border-4 border-slate-700 overflow-hidden bg-slate-800 flex items-center justify-center">
//               {imagePreview ? (
//                 <img
//                   src={imagePreview}
//                   alt="Profile"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <ICONS.User className="w-10 h-10 text-slate-500" />
//               )}
//             </div>

//             <input
//               type="file"
//               ref={fileInputRef}
//               className="hidden"
//               accept="image/*"
//               onChange={handleImageChange}
//             />
//           </div>
//         </div>

//         <form onSubmit={handleSubmit} className="p-8 space-y-8">
//           <div className="grid md:grid-cols-2 gap-6">
//             <input
//               className="px-4 py-3 rounded-xl border"
//               placeholder="Full Name"
//               value={formData.name || ""}
//               onChange={(e) =>
//                 setFormData({ ...formData, name: e.target.value })
//               }
//             />

//             <input
//               disabled
//               className="px-4 py-3 rounded-xl border bg-slate-100"
//               value={formData.email || ""}
//             />

//             <input
//               className="px-4 py-3 rounded-xl border"
//               placeholder="Phone"
//               value={formData.phone || ""}
//               onChange={(e) =>
//                 setFormData({ ...formData, phone: e.target.value })
//               }
//             />

//             <input
//               className="px-4 py-3 rounded-xl border"
//               placeholder="Address"
//               value={formData.location?.address || ""}
//               onChange={(e) =>
//                 setFormData({
//                   ...formData,
//                   location: {
//                     ...formData.location,
//                     address: e.target.value,
//                   },
//                 })
//               }
//             />
//           </div>

//           <div className="flex justify-between">
//             <button
//               type="button"
//               onClick={detectLocation}
//               disabled={locating}
//               className="text-blue-600 font-bold"
//             >
//               {locating ? "Locating..." : "Set GPS Location"}
//             </button>

//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold"
//             >
//               {loading ? "Updating..." : "Update Profile"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Profile;
