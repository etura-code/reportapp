export type StaffUser = {
  id: number;
  name: string;
  role: string;
  email: string;
};

export const users: StaffUser[] = [
  {
    id: 1,
    name: "Sold Out",
    role: "Administrator",
    email: "soldout2@gmail.com",
  },
  {
    id: 2,
    name: "John Doe",
    role: "Head of Relations",
    email: "john@example.com",
  },
];