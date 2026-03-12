'use client';

import { performanceReviews, employees } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Star } from 'lucide-react';

export default function PerformancePage() {
  const getEmployeeName = (empId) => {
    return employees.find((e) => e.id === empId)?.name || 'Unknown';
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-green-400';
    if (rating >= 4) return 'text-blue-400';
    if (rating >= 3) return 'text-yellow-400';
    return 'text-red-400';
  };

  const averageRating = (
    performanceReviews.reduce((sum, r) => sum + r.rating, 0) / performanceReviews.length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Performance Reviews</h1>
          <p className="text-muted-foreground mt-1">Track employee performance and reviews</p>
        </div>
        <Button className="gap-2">
          <Plus size={18} />
          New Review
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className={`text-2xl font-bold ${getRatingColor(parseFloat(averageRating))}`}>
                {averageRating}
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.round(parseFloat(averageRating)) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{performanceReviews.length}</div>
            <p className="text-xs text-muted-foreground mt-1">This period</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-400">
              {employees.length - performanceReviews.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Need completion</p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Reviews Table */}
      <Card className="bg-card border-border overflow-hidden">
        <CardHeader>
          <CardTitle>Performance Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-6 py-3 text-sm font-semibold text-foreground">Employee</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold text-foreground">Rating</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold text-foreground">Reviewer</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold text-foreground">Comments</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold text-foreground">Review Date</th>
                </tr>
              </thead>
              <tbody>
                {performanceReviews.map((review) => (
                  <tr key={review.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-foreground">
                        {getEmployeeName(review.employeeId)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-semibold ${getRatingColor(review.rating)}`}>
                          {review.rating}
                        </span>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={
                                i < Math.round(review.rating)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-600'
                              }
                            />
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">{review.reviewer}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground max-w-xs truncate">
                        {review.comments}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">
                        {new Date(review.reviewDate).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
