import { Star, MapPin, Shield, Calendar, TrendingUp, Phone, Mail } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Vendor, VendorStatus } from '@/lib/c2c/vendorsData';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface VendorCardProps {
  vendor: Vendor;
  onViewProfile?: (vendorId: string) => void;
  onRequestQuote?: (vendorId: string) => void;
  onContact?: (vendorId: string) => void;
}

export const VendorCard = ({ vendor, onViewProfile, onRequestQuote, onContact }: VendorCardProps) => {
  const getStatusColor = (status: VendorStatus) => {
    switch (status) {
      case VendorStatus.APPROVED:
        return 'bg-green-100 text-green-800 border-green-300';
      case VendorStatus.PENDING_REVIEW:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case VendorStatus.PROBATIONARY:
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case VendorStatus.SUSPENDED:
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm font-semibold text-[#0A2240]">
          {rating.toFixed(1)}/5.0
        </span>
      </div>
    );
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card className="p-6 bg-white shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] border-l-4 border-l-[#FF6B1A]">
      <div className="flex items-start gap-4 mb-4">
        <Avatar className="h-16 w-16 bg-[#0A2240] text-white text-xl font-bold">
          <AvatarFallback className="bg-[#0A2240] text-white">
            {getInitials(vendor.companyName)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-[#0A2240] mb-1">{vendor.companyName}</h3>
          {renderStars(vendor.overallRating)}
          <p className="text-sm text-gray-600 mt-1">({vendor.projectsCompleted} projects)</p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Shield className="h-4 w-4 text-[#FF6B1A]" />
          <span className="font-semibold text-[#0A2240]">Primary Trade:</span>
          <span className="text-gray-700">{vendor.tradePrimary}</span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-[#FF6B1A]" />
          <span className="text-gray-700">
            {vendor.city}, {vendor.state} • {vendor.serviceRadius} mile radius
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <Badge className={getStatusColor(vendor.status)}>{vendor.status}</Badge>
          {vendor.certifications.map((cert, idx) => (
            <Badge key={idx} className="bg-blue-100 text-blue-800 border-blue-300">
              {cert.type}
            </Badge>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4 space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">License:</span>
          <span className="font-semibold text-[#0A2240]">{vendor.license.number}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Insurance:</span>
          <span className="font-semibold text-green-600">
            Valid until {new Date(vendor.insurance.general.expirationDate).toLocaleDateString()}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Bonding:</span>
          <span className="font-semibold text-[#0A2240]">
            ${(vendor.bondingCapacity / 1000000).toFixed(1)}M capacity
          </span>
        </div>
        {vendor.lastUsedDate && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Last Used:</span>
            <span className="font-semibold text-[#0A2240]">
              {new Date(vendor.lastUsedDate).toLocaleDateString()}
            </span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Response Time:</span>
          <span className="font-semibold text-[#0A2240]">{vendor.avgResponseTime}</span>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <p className="text-xs text-gray-500 mb-3">
          <strong>Specialties:</strong> {vendor.specialties.join(', ')}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={() => onViewProfile?.(vendor.id)}
            className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white text-sm"
          >
            View Profile
          </Button>
          <Button
            onClick={() => onRequestQuote?.(vendor.id)}
            variant="outline"
            className="border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white text-sm"
          >
            Request Quote
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <Button
            onClick={() => onContact?.(vendor.id)}
            variant="ghost"
            className="text-[#0A2240] hover:bg-[#0A2240]/10 text-sm"
          >
            <Phone className="h-3 w-3 mr-1" />
            Contact
          </Button>
          <Button
            variant="ghost"
            className="text-[#0A2240] hover:bg-[#0A2240]/10 text-sm"
          >
            <TrendingUp className="h-3 w-3 mr-1" />
            Performance
          </Button>
        </div>
      </div>
    </Card>
  );
};
