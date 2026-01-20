import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Package, ShieldCheck, MapPin, DollarSign } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col">

      {/* Hero Section */}
      <div className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
              Turn Empty Miles into <span className="text-brand-500">Extra Profit</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl">
              Connect directly with customers needing transport within 50km. Stop returning with an empty truck and maximize your daily earnings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/register?role=DRIVER"
                className="inline-flex justify-center items-center px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-brand-700 transition-all shadow-lg shadow-brand-900/50"
              >
                I'm a Driver
                <Truck className="ml-2 h-5 w-5" />
              </Link>

              <Link
                to="/register?role=CUSTOMER"
                className="inline-flex justify-center items-center px-8 py-4 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 transition-all"
              >
                I Need Transport
                <Package className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-brand-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
          <div className="p-4">
            <div className="text-4xl font-bold mb-2">500+</div>
            <div className="text-brand-100 font-medium">Active Drivers</div>
          </div>
          <div className="p-4 border-t md:border-t-0 md:border-l border-brand-500">
            <div className="text-4xl font-bold mb-2">1,200+</div>
            <div className="text-brand-100 font-medium">Weekly Loads</div>
          </div>
          <div className="p-4 border-t md:border-t-0 md:border-l border-brand-500">
            <div className="text-4xl font-bold mb-2">50km</div>
            <div className="text-brand-100 font-medium">Optimized Radius</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-brand-600 font-bold tracking-wide uppercase text-sm mb-2">
              How It Works
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
              Seamless Logistics for Everyone
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-slate-50 p-8 rounded-2xl border hover:shadow-xl transition-shadow">
              <MapPin className="h-8 w-8 text-brand-600 mb-6" />
              <h4 className="text-xl font-bold mb-3">Local Matching</h4>
              <p className="text-slate-600">
                Finds loads within a 50km radius to reduce fuel waste.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border hover:shadow-xl transition-shadow">
              <DollarSign className="h-8 w-8 text-green-600 mb-6" />
              <h4 className="text-xl font-bold mb-3">Fair Pricing</h4>
              <p className="text-slate-600">
                Transparent pricing and instant payments.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border hover:shadow-xl transition-shadow">
              <ShieldCheck className="h-8 w-8 text-amber-500 mb-6" />
              <h4 className="text-xl font-bold mb-3">Verified Users</h4>
              <p className="text-slate-600">
                Trusted drivers and customers with tracking.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-slate-100 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
        <Link
          to="/register"
          className="px-8 py-3 bg-slate-900 text-white rounded-lg"
        >
          Create Free Account
        </Link>
      </div>

    </div>
  );
};

export default Home;
