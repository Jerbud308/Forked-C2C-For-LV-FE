import { AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Star, ExternalLink, Trophy, DollarSign } from "lucide-react";
import { NAICSCategory } from "@/lib/c2c/naicsData";

interface NAICSCardProps {
  naics: NAICSCategory;
  trackedVendors: Record<string, 'tracked' | 'priority'>;
  onTrackVendor: (vendorName: string, status: 'tracked' | 'priority' | 'none') => void;
}

export const NAICSCard = ({ naics, trackedVendors, onTrackVendor }: NAICSCardProps) => {
  const getVendorStatus = (vendorName: string): 'tracked' | 'priority' | 'none' => {
    return trackedVendors[vendorName] || 'none';
  };

  const toggleVendorStatus = (vendorName: string) => {
    const currentStatus = getVendorStatus(vendorName);
    let newStatus: 'tracked' | 'priority' | 'none';

    if (currentStatus === 'none') {
      newStatus = 'tracked';
    } else if (currentStatus === 'tracked') {
      newStatus = 'priority';
    } else {
      newStatus = 'none';
    }

    onTrackVendor(vendorName, newStatus);
  };

  const getStarIcon = (status: 'tracked' | 'priority' | 'none') => {
    if (status === 'priority') {
      return <Star className="h-4 w-4 fill-[#FF6B1A] text-[#FF6B1A]" />;
    } else if (status === 'tracked') {
      return <Star className="h-4 w-4 fill-[#4A90E2] text-[#4A90E2]" />;
    }
    return <Star className="h-4 w-4 text-gray-400" />;
  };

  return (
    <AccordionItem value={naics.code} className="border rounded-lg mb-4 px-4">
      <AccordionTrigger className="hover:no-underline">
        <div className="flex items-center gap-3 w-full">
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-lg" style={{ color: '#0A2240' }}>
                NAICS {naics.code}
              </span>
              {naics.isPriority && (
                <Badge style={{ backgroundColor: '#FF6B1A', color: 'white' }}>
                  High Priority
                </Badge>
              )}
            </div>
            <h3 className="font-semibold" style={{ color: '#0A2240' }}>
              {naics.title}
            </h3>
            <div className="text-sm text-muted-foreground mt-2 space-y-1">
              <p>
                <span className="font-medium">Industry Size:</span> {naics.overview.industrySize}
              </p>
              {naics.overview.averageAwardRange && (
                <p>
                  <span className="font-medium">Average Award:</span> {naics.overview.averageAwardRange}
                </p>
              )}
              {naics.overview.typicalContractSize && (
                <p>
                  <span className="font-medium">Typical Contract:</span> {naics.overview.typicalContractSize}
                </p>
              )}
              {naics.overview.topPerformers && (
                <p>
                  <span className="font-medium">Top Performers:</span> {naics.overview.topPerformers}
                </p>
              )}
            </div>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pt-4">
        <div className="space-y-6">
          {/* Summary */}
          <div className="p-4 rounded-lg bg-muted">
            <p className="text-sm leading-relaxed">{naics.summary}</p>
          </div>

          {/* Top Vendors by Awards */}
          {naics.topVendorsByAwards.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="h-5 w-5" style={{ color: '#4A90E2' }} />
                <h4 className="font-semibold text-lg" style={{ color: '#0A2240' }}>
                  Top Vendors by # of Awards
                </h4>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor</TableHead>
                    <TableHead className="text-right">Awards</TableHead>
                    <TableHead className="text-right">Total Value</TableHead>
                    <TableHead className="text-center">Track</TableHead>
                    <TableHead className="text-center">Link</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {naics.topVendorsByAwards.map((vendor, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{vendor.name}</TableCell>
                      <TableCell className="text-right">{vendor.awards}</TableCell>
                      <TableCell className="text-right">{vendor.totalValue}</TableCell>
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleVendorStatus(vendor.name)}
                        >
                          {getStarIcon(getVendorStatus(vendor.name))}
                        </Button>
                      </TableCell>
                      <TableCell className="text-center">
                        <a
                          href={`https://sam.gov/search?keywords=${encodeURIComponent(vendor.name)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </a>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Top Vendors by Value */}
          {naics.topVendorsByValue.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <DollarSign className="h-5 w-5" style={{ color: '#FF6B1A' }} />
                <h4 className="font-semibold text-lg" style={{ color: '#0A2240' }}>
                  Top Vendors by Total Award Value
                </h4>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor</TableHead>
                    <TableHead className="text-right">Awards</TableHead>
                    <TableHead className="text-right">Total Value</TableHead>
                    <TableHead className="text-center">Track</TableHead>
                    <TableHead className="text-center">Link</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {naics.topVendorsByValue.map((vendor, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{vendor.name}</TableCell>
                      <TableCell className="text-right">{vendor.awards}</TableCell>
                      <TableCell className="text-right">{vendor.totalValue}</TableCell>
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleVendorStatus(vendor.name)}
                        >
                          {getStarIcon(getVendorStatus(vendor.name))}
                        </Button>
                      </TableCell>
                      <TableCell className="text-center">
                        <a
                          href={`https://sam.gov/search?keywords=${encodeURIComponent(vendor.name)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </a>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Key Takeaways */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">💡</span>
              <h4 className="font-semibold text-lg" style={{ color: '#0A2240' }}>
                Key Takeaways
              </h4>
            </div>
            <ul className="space-y-2 pl-4">
              {naics.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="text-sm leading-relaxed list-disc">
                  {takeaway}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
