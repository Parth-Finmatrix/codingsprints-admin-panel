export interface BreadCrumbListTypes {
  label: string;
  href?: string;
}

export type registerType = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "admin";
  IsAgree: boolean;
};

export type LoginType = {
  email: string;
  password: string;
};

export type LoginResult = { success: true } | { success: false; error: string };

export type forgotPasswordType = { email: string };

export type resetPasswordType = { password: string; verificationCode: string };

export type verifyEmailType = { code: string };

export type verifyMFAType = { code: string; secretKey: string };

export type mfaLoginType = { code: string; email: string };

export type SessionType = {
  _id: string;
  userId: string;
  userAgent: string;
  createdAt: string;
  expiresAt: string;
  isCurrent: boolean;
};

export type SessionResponseType = {
  message: string;
  sessions: SessionType[];
};

export type mfaType = {
  message: string;
  secret: string;
  qrImageUrl: string;
};

export type UserType = {
  name: string;
  email: string;
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  userPreferences: {
    enable2FA: boolean;
  };
};

export type AuthContextType = {
  user?: UserType;
  error: any;
  isLoading: boolean;
  isFetching: boolean;
  refetch: () => void;
};
