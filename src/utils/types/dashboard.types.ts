// User DTO
export interface UserDtoTypes {
  _id: string; // MongoDB _id of the user document
  userId: string; // User's unique ID
  businessId: string; // Associated business ID
  businessName: string; // Name of the business
  contactPersonName: string; // Contact person name
  contactNo: string; // Contact number
  email: string; // User email
  walletId: string; // Associated wallet ID
  walletBalance: number; // Wallet balance
}

// Admin DTO
export interface AdminDtoTypes {
  _id: string;
  userId: string; // User's unique ID
  adminId: string; // Associated admin ID
  contactPersonName: string; // User's personName
  businessName: string; // Admin companyName
  contactNo: string; // User's contact number
  email: string; // Admin email
  walletId: string; // Wallet ID
  walletBalance: number; // Wallet balance
}
