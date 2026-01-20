export type User = {
  id: string;
  name: string;
  phone: string;
  password?: string;
};

export type Worker = {
  id: string;
  name: string;
  shift: 'A' | 'B' | 'C';
  expertise: string;
  isAvailable: boolean;
};

export type ComplaintStatus = 'Pending' | 'In-Progress' | 'Resolved';

export type Complaint = {
  id: string;
  userId: string;
  userName: string;
  description: string;
  category: string;
  imageUrl?: string;
  location: {
    lat: number;
    lng: number;
  };
  status: ComplaintStatus;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  workerName?: string;
  logs: {
    timestamp: string;
    status: ComplaintStatus;
    notes: string;
  }[];
};
