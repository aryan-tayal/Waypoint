export interface TripDTO {
  id: string;
  title: string;
  isPublic: boolean;
  startDate: string;
  endDate: string | null;
  owner: string;
}
