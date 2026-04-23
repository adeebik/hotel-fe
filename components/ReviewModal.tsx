"use client";

import { useState } from "react";
import { Star, X, Camera } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { api } from "@/lib/api";

interface ReviewModalProps {
  booking: any;
  onClose: () => void;
  onSuccess: () => void;
}

export function ReviewModal({ booking, onClose, onSuccess }: ReviewModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    rating: 5,
    title: "",
    comment: "",
    cleanliness: 5,
    service: 5,
    location: 5,
    value: 5,
    anonymous: false
  });

  const ratingLabels: { [key: number]: string } = {
    1: "Poor",
    2: "Fair",
    3: "Good",
    4: "Very Good",
    5: "Excellent"
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.createReview({
        bookingId: booking.id,
        rating: formData.rating,
        title: formData.title,
        comment: formData.comment,
        cleanliness: formData.cleanliness,
        service: formData.service,
        location: formData.location,
        value: formData.value
      });
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  const StarRating = ({ value, onChange, label }: { value: number, onChange: (v: number) => void, label?: string }) => (
    <div className="flex flex-col items-center gap-1">
      {label && <span className="label-sm text-on-surface-variant uppercase tracking-widest mb-1">{label}</span>}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="transition-all hover:scale-110 active:scale-95"
          >
            <Star
              className={`h-5 w-5 ${
                star <= value ? "fill-primary text-primary" : "text-outline-variant"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <Card className="w-full max-w-[600px] bg-surface-container-low border-outline-variant shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-outline-variant flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-on-surface">Share Your Experience</h2>
            <p className="text-on-surface-variant text-sm font-medium mt-1">Reviewing {booking.hotelName}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surface-container rounded-full transition-colors">
            <X className="h-5 w-5 text-on-surface-variant" />
          </button>
        </div>

        <CardContent className="p-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && <div className="p-4 text-sm text-error bg-error-container/20 border border-error/20 rounded-xl animate-shake font-medium">{error}</div>}

            <div className="text-center space-y-4">
              <span className="label-sm text-on-surface-variant uppercase tracking-widest">Overall Rating</span>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: star })}
                    className="transition-all hover:scale-125 active:scale-90"
                  >
                    <Star
                      className={`h-10 w-10 ${
                        star <= formData.rating ? "fill-primary text-primary" : "text-outline-variant"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="text-primary font-bold">{ratingLabels[formData.rating]} — {formData.rating}.0 / 5.0</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Review Title</label>
                <Input 
                  placeholder="Summarize your stay in a few words" 
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Detailed Comments</label>
                <textarea 
                  className="w-full bg-surface-container border border-outline-variant rounded-lg p-4 text-sm text-on-surface focus:bg-surface-container-high focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-on-surface-variant/50 min-h-[120px]"
                  placeholder="Tell us about the service, amenities, and your overall room comfort..."
                  value={formData.comment}
                  onChange={e => setFormData({ ...formData, comment: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-12 gap-y-8 pb-8 border-b border-outline-variant">
              <StarRating label="Cleanliness" value={formData.cleanliness} onChange={v => setFormData({ ...formData, cleanliness: v })} />
              <StarRating label="Service" value={formData.service} onChange={v => setFormData({ ...formData, service: v })} />
              <StarRating label="Location" value={formData.location} onChange={v => setFormData({ ...formData, location: v })} />
              <StarRating label="Value" value={formData.value} onChange={v => setFormData({ ...formData, value: v })} />
            </div>

            <div className="p-8 border-2 border-dashed border-outline-variant rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-surface-container transition-colors cursor-pointer group">
              <div className="p-3 bg-surface-container rounded-full group-hover:bg-primary/10 transition-colors">
                <Camera className="h-6 w-6 text-on-surface-variant group-hover:text-primary transition-colors" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-on-surface">Add photos of your stay</p>
                <p className="text-xs text-on-surface-variant">Drag and drop or click to browse</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded border-outline-variant bg-surface-container text-primary focus:ring-primary/20"
                  checked={formData.anonymous}
                  onChange={e => setFormData({ ...formData, anonymous: e.target.checked })}
                />
                <span className="text-sm font-medium text-on-surface-variant group-hover:text-on-surface transition-colors">Post review anonymously</span>
              </label>

              <div className="flex gap-4">
                <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                <Button type="submit" disabled={loading} className="px-8 bg-primary text-on-primary hover:bg-primary-fixed shadow-lg shadow-primary/20">
                  {loading ? "Submitting..." : "Submit Review"}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
