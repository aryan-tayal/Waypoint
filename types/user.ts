export interface UserDTO {
  id: string;
  name: string;
  email: string;
  image: string;
  password: string | null;
  isPublic: boolean;
  followers: string[];
  following: string[];
}
