export enum LoadWalletStatus {
  PENDING = "PENDING",
  APPROVE = "APPROVE",
  REJECT = "REJECT",
}

export enum TransactionStatus {
  CREDIT = "CREDIT",
  DEBIT = "DEBIT",
}

export interface TopupWalletDtoTypes {
  _id: string;

  bankName: string;
  amount: number;
  paymentMode: string;
  referenceNo: string;

  paymentDate: string; // ISO Date string
  createdAt: string; // ISO Date string

  remark: string;
  paymentStatus: LoadWalletStatus;

  walletId: string;
  walletBalance: number;

  businessName: string;
  contactPersonName: string;
  contactPersonEmail: string;
}

export interface TopupWalletFilterTypes {
  businessId: string;
  referenceNo: string;
  paymentStatus: LoadWalletStatus | string;
  fromDate: string; //
  toDate: string; //
  page: number;
  limit: number;
}

export interface TopupWalletByBusinessFilterTypes {
  businessId: string;
  referenceNo: string;
  paymentStatus: LoadWalletStatus | string;
  fromDate: string;
  toDate: string;
  page: number;
  limit: number;
}

export interface WalletHistoryDtoTypes {
  _id: string;
  bankName: string;
  amount: number;
  paymentMode: string;
  referenceNo: string;
  paymentDate: string; // ISO Date string
  createdAt: string; // ISO Date string
  remark: string;
  transactionType: TransactionStatus;
  walletId: string;
  walletBalance: number;
  businessName: string;
  contactPersonName: string;
  contactPersonEmail: string;
}

export interface WalletHistoryFilterTypes {
  businessId: string;
  referenceNo: string;
  transactionType: TransactionStatus | string;
  fromDate: string;
  toDate: string;
  page: number;
  limit: number;
}
