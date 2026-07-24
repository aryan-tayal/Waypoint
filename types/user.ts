export interface UserDTO {
  id: string;
  name: string;
  bio: string;
  email: string;
  image: string;
  password: string | null;
  isPublic: boolean;
  followers: string[];
  following: string[];
  createdAt: string;
  lastActive: string;
  isActive: boolean;
}
