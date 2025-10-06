import { User } from '../types';

export const filterUsersByName = (users: User[], searchTerm: string): User[] => {
  if (!searchTerm.trim()) {
    return users;
  }

  const lowercaseSearchTerm = searchTerm.toLowerCase();
  
  return users.filter(user =>
    user.name.toLowerCase().includes(lowercaseSearchTerm)
  );
};
