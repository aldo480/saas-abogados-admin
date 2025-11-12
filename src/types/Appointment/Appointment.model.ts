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
  PENDING = "pending",
  CONFIRMED = "confirmed",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
  NO_SHOW = "no_show",
}
