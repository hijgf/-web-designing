import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, User, ShieldCheck, Wallet, Smartphone, Gift } from "lucide-react";
import { motion } from "framer-motion";

export default function UniRideHome() {
  const [rideType, setRideType] = useState("shared");
  const [paymentMethod, setPaymentMethod] = useState("upi");

  // Demo loyalty progress (replace with API later)
  const ridesCompleted = 3; // out of 5
  const progressPercent = (ridesCompleted / 5) * 100;

  const quickRoutes = [
    "To Library",
    "To Hostel B",
    "To Metro",
    "To Market",
  ];

  const fare = rideType === "shared" ? 20 : 35;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white shadow-sm">
        <div>
          <h1 className="text-lg font-semibold">Hi Sachin 👋</h1>
          <div className="flex items-center gap-1 text-xs text-green-600">
            <ShieldCheck className="w-3 h-3" /> Verified Student
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
          <User className="w-5 h-5" />
        </div>
      </div>

      {/* Booking Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 flex-1"
      >
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-4 space-y-4">
            {/* Loyalty Offer Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 text-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs opacity-90">Student Reward</p>
                  <p className="font-semibold text-sm">
                    Complete 5 rides → Get 1 FREE 🎉
                  </p>
                </div>
                <Gift className="w-5 h-5" />
              </div>

              {/* Progress Bar */}
              <div className="mt-3">
                <div className="w-full bg-white/30 rounded-full h-2">
                  <div
                    className="bg-white h-2 rounded-full transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="text-xs mt-1 opacity-90">
                  {ridesCompleted}/5 rides completed
                </p>
              </div>
            </div>

            {/* Current Location */}
            <div className="flex items-center gap-2 border rounded-xl p-3 bg-slate-50">
              <MapPin className="w-4 h-4 text-green-600" />
              <input
                className="bg-transparent outline-none w-full text-sm"
                placeholder="Current Location"
                defaultValue="Hostel Gate"
              />
            </div>

            {/* Destination */}
            <div className="flex items-center gap-2 border rounded-xl p-3 bg-slate-50">
              <MapPin className="w-4 h-4 text-blue-600" />
              <input
                className="bg-transparent outline-none w-full text-sm"
                placeholder="Where to?"
              />
            </div>

            {/* Quick Actions */}
            <div className="overflow-x-auto flex gap-2 pb-1">
              {quickRoutes.map((route) => (
                <button
                  key={route}
                  className="whitespace-nowrap px-4 py-2 rounded-full bg-green-50 text-green-700 text-xs font-medium border"
                >
                  {route}
                </button>
              ))}
            </div>

            {/* Ride Toggle */}
            <div className="flex bg-slate-100 rounded-xl p-1">
              <button
                onClick={() => setRideType("private")}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                  rideType === "private"
                    ? "bg-white shadow"
                    : "text-slate-500"
                }`}
              >
                Private
              </button>
              <button
                onClick={() => setRideType("shared")}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                  rideType === "shared"
                    ? "bg-white shadow text-green-700"
                    : "text-slate-500"
                }`}
              >
                Shared (Save ₹)
              </button>
            </div>

            {/* Fare Card */}
            <div className="rounded-2xl bg-green-50 p-4 text-center border">
              <p className="text-xs text-slate-500">Flat Fare</p>
              <p className="text-3xl font-bold text-green-700">₹{fare}</p>
              <p className="text-xs text-slate-500">No surge pricing</p>
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <p className="text-sm font-medium">Payment Method</p>

              <div className="grid grid-cols-2 gap-2">
                {/* UPI Option */}
                <button
                  onClick={() => setPaymentMethod("upi")}
                  className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition ${
                    paymentMethod === "upi"
                      ? "border-green-600 bg-green-50 text-green-700"
                      : "bg-white"
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  UPI
                </button>

                {/* Wallet Option */}
                <button
                  onClick={() => setPaymentMethod("wallet")}
                  className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition ${
                    paymentMethod === "wallet"
                      ? "border-green-600 bg-green-50 text-green-700"
                      : "bg-white"
                  }`}
                >
                  <Wallet className="w-4 h-4" />
                  UniRide Wallet
                </button>
              </div>

              {/* UPI Apps Row */}
              {paymentMethod === "upi" && (
                <div className="flex gap-2 overflow-x-auto pt-1">
                  {["GPay", "PhonePe", "Paytm"].map((app) => (
                    <div
                      key={app}
                      className="px-3 py-2 rounded-lg bg-slate-100 text-xs font-medium whitespace-nowrap"
                    >
                      {app}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* CTA */}
      <div className="p-4 bg-white border-t">
        <Button className="w-full rounded-2xl text-lg py-6 bg-green-600 hover:bg-green-700">
          🚀 Book & Pay ₹{fare}
        </Button>
      </div>
    </div>
  );
}
