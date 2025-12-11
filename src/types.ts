
export enum ContactStatus {
  Lead = 'Lead',
  Active = 'Active',
  Completed = 'Completed',
  OnHold = 'On Hold',
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  status: ContactStatus;
  tasks: Task[];
}
