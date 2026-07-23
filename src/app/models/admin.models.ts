export interface CourseRequest {
  name: string;
  duration: string;
  fee: number | null;
  trainer: string;
  description: string;
  status: string;
}

export interface CourseResponse extends CourseRequest {
  id: number;
}

export interface TrainerRequest {
  trainerName: string;
  email: string;
  expertise: string;
  assignedCourse: string;
  status: string;
}

export interface TrainerResponse extends TrainerRequest {
  id: number;
}
