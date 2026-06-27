export interface ChartSlice {
  name: string;
  value: number;
}

export interface DashboardUser {
  firstName: string;
  lastName: string;
  username: string;
}

export interface DashboardResponse {
  success: boolean;
  chartDonut: ChartSlice[];
  chartBar: ChartSlice[];
  tableUsers: DashboardUser[];
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface StoredUser extends LoginCredentials {
  _id?: string;
  _rev?: string;
}
