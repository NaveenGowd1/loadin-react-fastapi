// import React, { useEffect, useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { getMyLoads } from "../services/loadApi";
// import { ICONS } from "../constants";

// const Dashboard = () => {
//   const [user, setUser] = useState(null);
//   const [loads, setLoads] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const locationIntervalRef = useRef(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const auth = mockApi.getAuth();
//     if (!auth.isAuthenticated) {
//       navigate("/login");
//       return;
//     }

//     setUser(auth.user);
//     loadDashboardData(auth.user.role, auth.user.id);

//     locationIntervalRef.current = setInterval(() => {
//       if (auth.user.role === "DRIVER") {
//         simulateLiveLocation(auth.user.id);
//       }
//       loadDashboardData(auth.user.role, auth.user.id);
//     }, 5000);

//     return () => {
//       if (locationIntervalRef.current) clearInterval(locationIntervalRef.current);
//     };
//   }, [navigate]);

//   const simulateLiveLocation = (driverId) => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (pos) => {
//           const activeLoads = JSON.parse(
//             localStorage.getItem("loadin_loads") || "[]"
//           );

//           activeLoads.forEach((l) => {
//             if (
//               l.driverId === driverId &&
//               (l.status === "ACCEPTED" || l.status === "IN_TRANSIT")
//             ) {
//               mockApi.updateLoadLocation(
//                 l.id,
//                 pos.coords.latitude,
//                 pos.coords.longitude
//               );
//             }
//           });
//         },
//         null,
//         { enableHighAccuracy: true }
//       );
//     }
//   };

//   const loadDashboardData = async (role, userId) => {
//     try {
//       const data = await mockApi.getLoads(role, userId);
//       setLoads(data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[60vh]">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8">
//       <div className="flex flex-col md:flex-row justify-between mb-8 gap-4">
//         <div className="flex items-center gap-4">
//           <div className="w-16 h-16 rounded-2xl border-2 border-blue-100 bg-slate-100 flex items-center justify-center relative overflow-hidden">
//             {user?.profileImageUrl ? (
//               <img
//                 src={user.profileImageUrl}
//                 alt=""
//                 className="w-full h-full object-cover"
//               />
//             ) : (
//               <ICONS.User className="w-8 h-8 text-slate-400" />
//             )}
//             <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white"></div>
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold">
//               {user?.name}'s Dashboard
//             </h1>
//             <p className="text-sm text-slate-500">
//               {user?.role === "DRIVER"
//                 ? "Tracking shared with customers"
//                 : "Monitoring live logistics flow"}
//             </p>
//           </div>
//         </div>

//         <div className="flex gap-3">
//           <button
//             onClick={() => navigate("/profile")}
//             className="bg-white border px-6 py-3 rounded-xl font-bold flex items-center gap-2"
//           >
//             <ICONS.User className="w-5 h-5" /> Profile
//           </button>

//           {user?.role === "DRIVER" ? (
//             <button
//               onClick={() => navigate("/find-loads")}
//               className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
//             >
//               <ICONS.Navigation className="w-5 h-5" /> Find Loads
//             </button>
//           ) : (
//             <button
//               onClick={() => navigate("/create-request")}
//               className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
//             >
//               <ICONS.Package className="w-5 h-5" /> Post Load
//             </button>
//           )}
//         </div>
//       </div>

//       <div className="grid lg:grid-cols-3 gap-8">
//         <div className="lg:col-span-2 space-y-8">
//           <h2 className="text-xl font-bold flex items-center gap-2">
//             <ICONS.MapPin className="text-blue-600" /> Active Tracking
//           </h2>

//           {loads.filter(
//             (l) => l.status === "ACCEPTED" || l.status === "IN_TRANSIT"
//           ).length > 0 ? (
//             loads
//               .filter(
//                 (l) => l.status === "ACCEPTED" || l.status === "IN_TRANSIT"
//               )
//               .map((load) => (
//                 <RealTrackingMap
//                   key={load.id}
//                   load={load}
//                   userRole={user.role}
//                   onRefresh={() =>
//                     loadDashboardData(user.role, user.id)
//                   }
//                 />
//               ))
//           ) : (
//             <div className="bg-white p-16 rounded-3xl border border-dashed text-center">
//               <p className="text-slate-400">No active loads found.</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// const RealTrackingMap = ({ load, userRole, onRefresh }) => {
//   const mapContainer = useRef(null);
//   const mapInstance = useRef(null);
//   const markers = useRef({ pickup: null, drop: null, driver: null });

//   useEffect(() => {
//     if (mapContainer.current && !mapInstance.current) {
//       const L = window.L;

//       mapInstance.current = L.map(mapContainer.current).setView(
//         [load.pickupCoords.lat, load.pickupCoords.lng],
//         12
//       );

//       L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(
//         mapInstance.current
//       );

//       markers.current.pickup = L.marker([
//         load.pickupCoords.lat,
//         load.pickupCoords.lng,
//       ]).addTo(mapInstance.current);

//       markers.current.drop = L.marker([
//         load.dropCoords.lat,
//         load.dropCoords.lng,
//       ]).addTo(mapInstance.current);

//       markers.current.driver = L.marker([
//         load.currentLocation?.lat || load.pickupCoords.lat,
//         load.currentLocation?.lng || load.pickupCoords.lng,
//       ]).addTo(mapInstance.current);
//     }

//     if (mapInstance.current && load.currentLocation) {
//       markers.current.driver.setLatLng([
//         load.currentLocation.lat,
//         load.currentLocation.lng,
//       ]);
//     }
//   }, [load]);

//   return <div className="h-72 bg-slate-200 rounded-2xl" ref={mapContainer}></div>;
// };

// export default Dashboard;
// function Dashboard() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-100">
//       <h1 className="text-4xl font-bold text-blue-600">
//         Tailwind CSS Working 🚀
//       </h1>
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../utils/auth";
import { getMyLoads } from "../services/loadApi";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loads, setLoads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loggedUser = getUser();

    if (!loggedUser) {
      navigate("/");
      return;
    }

    setUser(loggedUser);
    fetchLoads();
  }, [navigate]);

  const fetchLoads = async () => {
    try {
      const res = await getMyLoads();
      setLoads(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Welcome, {user.name} ({user.role})
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <h2 className="text-xl font-semibold mb-4">My Loads</h2>

      {loads.length === 0 ? (
        <p>No loads found.</p>
      ) : (
        <ul className="space-y-3">
          {loads.map((load) => (
            <li key={load._id} className="p-4 border rounded">
              <p><strong>From:</strong> {load.pickupLocation}</p>
              <p><strong>To:</strong> {load.dropLocation}</p>
              <p><strong>Status:</strong> {load.status}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
