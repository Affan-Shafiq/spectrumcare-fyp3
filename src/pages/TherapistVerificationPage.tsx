import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye, 
  FileText, 
  MapPin, 
  Phone, 
  Mail,
  Award,
  Calendar,
  Star,
  User
} from "lucide-react";
import { mockTherapists, TherapistProfile } from "@/data/mockData";

export const TherapistVerificationPage = () => {
  const [therapists, setTherapists] = useState(mockTherapists);
  const [selectedTherapist, setSelectedTherapist] = useState<TherapistProfile | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-spectrum-success text-white';
      case 'pending':
        return 'bg-spectrum-accent-primary text-white';
      case 'under-review':
        return 'bg-spectrum-info text-white';
      case 'rejected':
        return 'bg-red-500 text-white';
      default:
        return 'bg-spectrum-text-secondary text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const updateTherapistStatus = (id: string, newStatus: 'approved' | 'rejected' | 'under-review') => {
    setTherapists(therapists.map(therapist => 
      therapist.id === id ? { ...therapist, status: newStatus } : therapist
    ));
  };

  const pendingCount = therapists.filter(t => t.status === 'pending').length;
  const approvedCount = therapists.filter(t => t.status === 'approved').length;
  const underReviewCount = therapists.filter(t => t.status === 'under-review').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-spectrum-text-primary">Therapist Verification</h1>
          <p className="text-spectrum-text-secondary mt-1">Review and approve therapist applications</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-spectrum-text-secondary">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-spectrum-accent-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-text-primary">{pendingCount}</div>
            <p className="text-xs text-spectrum-text-secondary">Awaiting review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-spectrum-text-secondary">Under Review</CardTitle>
            <Eye className="h-4 w-4 text-spectrum-info" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-text-primary">{underReviewCount}</div>
            <p className="text-xs text-spectrum-text-secondary">Being evaluated</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-spectrum-text-secondary">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-spectrum-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-text-primary">{approvedCount}</div>
            <p className="text-xs text-spectrum-text-secondary">Active therapists</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-spectrum-text-secondary">Total Applications</CardTitle>
            <User className="h-4 w-4 text-spectrum-text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-spectrum-text-primary">{therapists.length}</div>
            <p className="text-xs text-spectrum-text-secondary">All time</p>
          </CardContent>
        </Card>
      </div>

      {/* Therapist Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Therapist Applications
          </CardTitle>
          <CardDescription>
            Review and manage therapist verification requests
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden sm:table-cell">Specialization</TableHead>
                  <TableHead className="hidden md:table-cell">Experience</TableHead>
                  <TableHead className="hidden lg:table-cell">Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {therapists.map((therapist) => (
                  <TableRow key={therapist.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-spectrum-text-primary">{therapist.name}</div>
                        <div className="text-sm text-spectrum-text-secondary">{therapist.email}</div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="text-sm">
                        {therapist.specialization.slice(0, 2).join(', ')}
                        {therapist.specialization.length > 2 && '...'}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="text-sm">{therapist.experience} years</div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="text-sm flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {therapist.location}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(therapist.status)}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(therapist.status)}
                          {therapist.status}
                        </span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedTherapist(therapist)}
                              className="text-spectrum-text-primary border-spectrum-text-primary/20 hover:bg-spectrum-background"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <User className="w-5 h-5" />
                                Therapist Profile
                              </DialogTitle>
                              <DialogDescription>
                                Review therapist details and verification documents
                              </DialogDescription>
                            </DialogHeader>
                            {selectedTherapist && (
                              <div className="grid gap-6 py-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-3">
                                    <h4 className="font-semibold text-spectrum-text-primary">Personal Information</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex items-center gap-2">
                                        <User className="w-4 h-4 text-spectrum-text-secondary" />
                                        <span>{selectedTherapist.name}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-spectrum-text-secondary" />
                                        <span>{selectedTherapist.email}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-spectrum-text-secondary" />
                                        <span>{selectedTherapist.phone}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-spectrum-text-secondary" />
                                        <span>{selectedTherapist.location}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-spectrum-text-secondary" />
                                        <span>Applied: {new Date(selectedTherapist.applicationDate).toLocaleDateString()}</span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="space-y-3">
                                    <h4 className="font-semibold text-spectrum-text-primary">Professional Details</h4>
                                    <div className="space-y-2 text-sm">
                                      <div>
                                        <span className="font-medium text-spectrum-text-secondary">Experience:</span>
                                        <span className="ml-2">{selectedTherapist.experience} years</span>
                                      </div>
                                      {selectedTherapist.rating && (
                                        <div className="flex items-center gap-2">
                                          <Star className="w-4 h-4 text-spectrum-text-secondary" />
                                          <span>{selectedTherapist.rating}/5.0</span>
                                          <span className="text-spectrum-text-secondary">({selectedTherapist.sessionsCompleted} sessions)</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold text-spectrum-text-primary mb-2">Specializations</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {selectedTherapist.specialization.map((spec, index) => (
                                      <Badge key={index} variant="outline" className="bg-spectrum-background text-spectrum-text-primary border-spectrum-text-primary/20">
                                        {spec}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold text-spectrum-text-primary mb-2">Qualifications</h4>
                                  <div className="space-y-1">
                                    {selectedTherapist.qualifications.map((qual, index) => (
                                      <div key={index} className="flex items-center gap-2 text-sm">
                                        <Award className="w-4 h-4 text-spectrum-text-secondary" />
                                        <span>{qual}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold text-spectrum-text-primary mb-2">Documents</h4>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm">
                                      <FileText className="w-4 h-4 text-spectrum-text-secondary" />
                                      <span>License: {selectedTherapist.documents.license}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                      <FileText className="w-4 h-4 text-spectrum-text-secondary" />
                                      <span>Certificate: {selectedTherapist.documents.certificate}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                      <FileText className="w-4 h-4 text-spectrum-text-secondary" />
                                      <span>Resume: {selectedTherapist.documents.resume}</span>
                                    </div>
                                  </div>
                                </div>

                                {selectedTherapist.status === 'pending' || selectedTherapist.status === 'under-review' ? (
                                  <div className="flex gap-2 pt-4">
                                    <Button
                                      onClick={() => updateTherapistStatus(selectedTherapist.id, 'approved')}
                                      className="bg-spectrum-success hover:bg-spectrum-success/90 text-white flex-1"
                                    >
                                      <CheckCircle className="w-4 h-4 mr-2" />
                                      Approve
                                    </Button>
                                    <Button
                                      onClick={() => updateTherapistStatus(selectedTherapist.id, 'under-review')}
                                      variant="outline"
                                      className="text-spectrum-info border-spectrum-info/20 hover:bg-spectrum-info/10 flex-1"
                                    >
                                      <Clock className="w-4 h-4 mr-2" />
                                      Review Later
                                    </Button>
                                    <Button
                                      onClick={() => updateTherapistStatus(selectedTherapist.id, 'rejected')}
                                      variant="outline"
                                      className="text-red-600 border-red-200 hover:bg-red-50 flex-1"
                                    >
                                      <XCircle className="w-4 h-4 mr-2" />
                                      Reject
                                    </Button>
                                  </div>
                                ) : null}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        
                        {therapist.status === 'pending' && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateTherapistStatus(therapist.id, 'approved')}
                              className="text-spectrum-success border-spectrum-success/20 hover:bg-spectrum-success/10"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateTherapistStatus(therapist.id, 'rejected')}
                              className="text-red-600 border-red-200 hover:bg-red-50"
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};