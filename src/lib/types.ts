export type Role = "SUPER_ADMIN" | "UNIT_ADMIN" | "DEPT_USER" | "CITIZEN";

export interface User {
  id: string;
  name: string;
  role: Role;
  unitId?: string; // e.g., 'UNIT_1' for Unit Admins
}

export type ApplicationStatus = "PENDING" | "VERIFIED" | "APPROVED" | "REJECTED" | "SHORTLISTED" | "SELECTED";

export interface BaseApplication {
  id: string;
  applicantId: string;
  applicantName: string;
  phone: string;
  email: string;
  address: string;
  district: string;
  submittedAt: string;
  status: ApplicationStatus;
  tokenNumber: string; // Automatic token/ticket generation
  remarks?: string;
  documents?: string[]; // Array of uploaded file URLs
}

export interface AgencyApplication extends BaseApplication {
  type: "AGENCY";
  nearbyOutletDetails: string;
  paymentStatus: "PENDING" | "PAID";
}

export interface InternshipApplication extends BaseApplication {
  type: "INTERNSHIP";
  collegeName: string;
  courseAndSemester: string;
  durationString: string; 
  preferredUnit: string;
  preferredDepartment?: string;
  startDate: string;
  endDate: string;
}

export interface JobApplication extends BaseApplication {
  type: "JOB";
  jobId: string;
  educationalQualification: string;
  experienceDetails: string;
  preferredPost: string;
  preferredUnit?: string;
}

export interface VisitRequest extends BaseApplication {
  type: "VISIT";
  contactPersonName: string;
  purpose: string;
  preferredDairy: string;
  visitDateTime: string;
  visitorCount: number;
  category: "SCHOOL" | "COLLEGE" | "OFFICIALS" | "PUBLIC";
}

export type AnyApplication = AgencyApplication | InternshipApplication | JobApplication | VisitRequest;
