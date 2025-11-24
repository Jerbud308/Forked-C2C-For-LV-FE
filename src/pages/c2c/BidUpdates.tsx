import { useState } from 'react';
import { DashboardLayout } from '@/components/c2c/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  AlertTriangle, 
  FileText, 
  Calendar, 
  CheckCircle2, 
  Info,
  ChevronRight,
  Target,
  Shield,
  Clock,
  ArrowLeft,
  FileCheck,
  Eye
} from 'lucide-react';
import { bidUpdates, BidUpdate } from '@/lib/c2c/bidUpdatesData';
import { useNavigate } from 'react-router-dom';

const BidUpdates = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getPriorityColor = (priority: BidUpdate['priority']) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-300 dark:bg-red-950 dark:text-red-300';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-300 dark:bg-orange-950 dark:text-orange-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-950 dark:text-yellow-300';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950 dark:text-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getCategoryIcon = (category: BidUpdate['category']) => {
    switch (category) {
      case 'requirement':
        return <Shield className="h-5 w-5" />;
      case 'deadline':
        return <Clock className="h-5 w-5" />;
      case 'clarification':
        return <Info className="h-5 w-5" />;
      case 'document':
        return <FileText className="h-5 w-5" />;
      case 'strategy':
        return <Target className="h-5 w-5" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getCategoryColor = (category: BidUpdate['category']) => {
    switch (category) {
      case 'requirement':
        return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950/50';
      case 'deadline':
        return 'text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-950/50';
      case 'clarification':
        return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/50';
      case 'document':
        return 'text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-950/50';
      case 'strategy':
        return 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-950/50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const filteredUpdates = selectedCategory === 'all' 
    ? bidUpdates 
    : bidUpdates.filter(update => update.category === selectedCategory);

  const criticalCount = bidUpdates.filter(u => u.priority === 'critical').length;
  const highCount = bidUpdates.filter(u => u.priority === 'high').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/c2c/bid')}
              className="mb-2 -ml-2"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Bid Package
            </Button>
            <h1 className="text-3xl font-bold">FWC Bid Updates & Insights</h1>
            <p className="text-muted-foreground mt-2">
              Critical updates from Harry Edelman - Government Contracting Consultant
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Last Updated</div>
            <div className="text-lg font-semibold">Nov 12, 2025</div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-red-200 bg-red-50/50 dark:border-red-900 dark:bg-red-950/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
                Critical Updates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600 dark:text-red-400">
                {criticalCount}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Requires immediate attention
              </p>
            </CardContent>
          </Card>

          <Card className="border-orange-200 bg-orange-50/50 dark:border-orange-900 dark:bg-orange-950/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Info className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                High Priority
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                {highCount}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Action needed soon
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50/50 dark:border-green-900 dark:bg-green-950/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                Total Updates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {bidUpdates.length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                From consultant review
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Category Filters */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="strategy">Strategy</TabsTrigger>
            <TabsTrigger value="requirement">Requirements</TabsTrigger>
            <TabsTrigger value="deadline">Deadlines</TabsTrigger>
            <TabsTrigger value="clarification">Clarifications</TabsTrigger>
            <TabsTrigger value="document">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="space-y-4 mt-6">
            {filteredUpdates.map((update) => (
              <Card key={update.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-lg ${getCategoryColor(update.category)}`}>
                          {getCategoryIcon(update.category)}
                        </div>
                        <Badge className={getPriorityColor(update.priority)} variant="outline">
                          {update.priority.toUpperCase()}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {update.date}
                        </div>
                      </div>
                      <CardTitle className="text-xl">{update.title}</CardTitle>
                      <CardDescription className="mt-2 text-sm">
                        Source: {update.source}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Summary */}
                  <div>
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                      <Info className="h-4 w-4" />
                      Summary
                    </h4>
                    <p className="text-sm text-muted-foreground">{update.summary}</p>
                  </div>

                  {/* Details */}
                  <div>
                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Details
                    </h4>
                    <ul className="space-y-2">
                      {update.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <ChevronRight className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommendations */}
                  {update.recommendations && update.recommendations.length > 0 && (
                    <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-4 border border-green-200 dark:border-green-900">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2 text-green-800 dark:text-green-300">
                        <CheckCircle2 className="h-4 w-4" />
                        Recommended Actions
                      </h4>
                      <ul className="space-y-2">
                        {update.recommendations.map((rec, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-green-900 dark:text-green-200">
                            <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Certificate Preview */}
                  {update.certificateImage && (
                    <div className="bg-orange-50 dark:bg-orange-950/20 rounded-lg p-4 border-2 border-orange-300 dark:border-orange-800">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2 text-orange-800 dark:text-orange-300">
                        <FileCheck className="h-5 w-5" />
                        Current License Certificate - EXPIRING NOV 30
                      </h4>
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                          <img 
                            src={update.certificateImage} 
                            alt="Certificate Preview" 
                            className="w-32 h-auto rounded border-2 border-orange-400 dark:border-orange-600"
                          />
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="lg" className="gap-2">
                              <Eye className="h-5 w-5" />
                              View Full Certificate
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl">
                            <DialogHeader>
                              <DialogTitle>Asbestos License Certificate - Expires November 30, 2025</DialogTitle>
                              <DialogDescription>
                                Current certification requiring immediate renewal
                              </DialogDescription>
                            </DialogHeader>
                            <div className="mt-4">
                              <img 
                                src={update.certificateImage} 
                                alt="Full Certificate" 
                                className="w-full h-auto rounded-lg border"
                              />
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  )}

                  {/* Affected Sections */}
                  {update.affectedSections && update.affectedSections.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Affected Bid Sections
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {update.affectedSections.map((section, idx) => (
                          <Badge key={idx} variant="secondary">
                            {section}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Related Documents */}
                  {update.relatedDocuments && update.relatedDocuments.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Related Documents
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {update.relatedDocuments.map((doc, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {doc}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default BidUpdates;
