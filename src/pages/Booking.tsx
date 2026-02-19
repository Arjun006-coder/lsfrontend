import { useState } from "react";
import { ArrowLeft, Clock, CreditCard, Wallet, DollarSign, CheckCircle2, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { mockProviders } from "@/data/mockProviders";
import { cn } from "@/lib/utils";

const timeSlots = [
  { time: "8:00 AM", available: true },
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "12:00 PM", available: false },
  { time: "1:00 PM", available: true },
  { time: "2:00 PM", available: true },
  { time: "3:00 PM", available: true },
  { time: "4:00 PM", available: false },
];

const dates = ["Today", "Feb 20", "Feb 21", "Feb 22", "Feb 23", "Feb 24"];

const paymentMethods = [
  { id: "card", label: "Credit Card", icon: CreditCard, detail: "•••• 4242" },
  { id: "wallet", label: "Digital Wallet", icon: Wallet, detail: "Apple Pay" },
  { id: "cash", label: "Cash", icon: DollarSign, detail: "Pay in person" },
];

export default function BookingPage() {
  const navigate = useNavigate();
  const provider = mockProviders[0];
  const [selectedDate, setSelectedDate] = useState("Today");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [booked, setBooked] = useState(false);
  const [notes, setNotes] = useState("");

  const serviceFee = 45;
  const platformFee = 4.50;
  const total = serviceFee + platformFee;

  if (booked) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ background: "var(--gradient-success)" }}>
          <CheckCircle2 size={48} className="text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
        <p className="text-muted-foreground text-sm mb-1">{provider.name} is confirmed for</p>
        <p className="text-primary font-semibold text-base mb-6">{selectedDate} at {selectedSlot}</p>
        <div className="card-base w-full p-4 mb-6 text-left">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Booking ID</span>
            <span className="font-semibold text-foreground">#LS-20394</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Service</span>
            <span className="font-semibold text-foreground">Emergency Pipe Repair</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Paid</span>
            <span className="font-bold text-accent">${total.toFixed(2)}</span>
          </div>
        </div>
        <button onClick={() => navigate("/")} className="btn-primary w-full text-base py-4">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-safe">
      {/* Header */}
      <div className="gradient-hero-bg px-5 pt-12 pb-6">
        <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-5">
          <ArrowLeft size={18} className="text-primary-foreground" />
        </button>
        <h1 className="text-primary-foreground text-xl font-bold">Book Appointment</h1>
        <p className="text-primary-foreground/70 text-sm mt-1">{provider.name} · {provider.category}</p>
      </div>

      <div className="px-4 -mt-3 space-y-4 animate-slide-up">
        {/* Date selection */}
        <div className="card-base p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3">Select Date</h3>
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
            {dates.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDate(d)}
                className={cn(
                  "flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium border transition-all",
                  selectedDate === d
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground"
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Time slots */}
        <div className="card-base p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Clock size={16} className="text-primary" />
            Available Slots
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map(({ time, available }) => (
              <button
                key={time}
                disabled={!available}
                onClick={() => setSelectedSlot(time)}
                className={cn(
                  "py-2.5 rounded-xl text-sm font-medium border transition-all",
                  !available
                    ? "border-border bg-muted text-muted-foreground line-through opacity-50 cursor-not-allowed"
                    : selectedSlot === time
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary/40"
                )}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="card-base p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3">Notes for Provider</h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Describe the issue or any special instructions..."
            rows={3}
            className="w-full text-sm text-foreground placeholder:text-muted-foreground bg-muted rounded-xl px-4 py-3 outline-none resize-none border border-transparent focus:border-primary/40 transition-colors"
          />
        </div>

        {/* Payment */}
        <div className="card-base p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3">Payment Method</h3>
          <div className="space-y-2">
            {paymentMethods.map(({ id, label, icon: Icon, detail }) => (
              <button
                key={id}
                onClick={() => setSelectedPayment(id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl border transition-all",
                  selectedPayment === id
                    ? "border-primary bg-primary-light"
                    : "border-border bg-background"
                )}
              >
                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center", selectedPayment === id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 text-left">
                  <p className={cn("text-sm font-medium", selectedPayment === id ? "text-primary" : "text-foreground")}>{label}</p>
                  <p className="text-xs text-muted-foreground">{detail}</p>
                </div>
                <div className={cn("w-4 h-4 rounded-full border-2 transition-all", selectedPayment === id ? "border-primary bg-primary" : "border-border")} />
              </button>
            ))}
          </div>
        </div>

        {/* Price summary */}
        <div className="card-base p-4 gradient-card-bg">
          <h3 className="text-sm font-semibold text-foreground mb-3">Price Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Service fee (1 hr)</span>
              <span className="text-foreground font-medium">${serviceFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Platform fee</span>
              <span className="text-foreground font-medium">${platformFee.toFixed(2)}</span>
            </div>
            <div className="border-t border-border/60 pt-2 flex justify-between">
              <span className="text-sm font-bold text-foreground">Total</span>
              <span className="text-base font-bold text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="h-4" />
      </div>

      {/* Confirm button */}
      <div className="fixed bottom-20 left-4 right-4 z-40">
        <button
          onClick={() => selectedSlot && setBooked(true)}
          disabled={!selectedSlot}
          className={cn(
            "btn-primary w-full text-base py-4",
            !selectedSlot && "opacity-40 cursor-not-allowed"
          )}
        >
          {selectedSlot ? `Confirm Booking · $${total.toFixed(2)}` : "Select a Time Slot"}
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
