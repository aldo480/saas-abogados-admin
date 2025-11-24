export interface AppointmentModel {
  id: number;
  title: string;
  description?: string;
  date: Date;
  duration: number;
  status: AppointmentStatus;
  createdAt: Date;
  updatedAt: Date;
  clientId: string;
  lawyerId: string;
}
export enum AppointmentStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  NO_SHOW = "NO_SHOW",
}
