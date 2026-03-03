export interface bankTypes {
  _id: string;
  bankName: string;
  bankCode: string;
  shortName: string;
  createdAt: string;
  source: string;
  status: string;
  updatedAt: string;
}

export interface GeocodeTypes {
  latitude: number;
  longitude: number;
}

export interface BusinessCompanyTypes {
  _id: string;
  businessName: string;
  contactPersonName: string;
  email: string;
  contactNo: string;
  GSTno: string;
  PANno: string;
  bankName: string;
  branchName: string;
  accountNo: string;
  IFSCno: string;
  address: string;
  createdAt: string; // Or Date if you parse it
  userStatus: boolean;
}

export interface BusinessCompanyRowTypes {
  businessName: string;
  contactPersonName: string;
  email: string;
  contactNo: string;
  userStatus: boolean;
  createdAt: string;
}

export interface BusinessFilterTypes {
  status?: boolean | string | undefined;
  searchBy?: string | undefined;
  fromDate?: string | undefined;
  toDate?: string | undefined;
}

export interface BusinessurlQueryTypes {
  searchBy?: string;
  status?: boolean | string;
  fromDate?: string;
  toDate?: string;
  page?: number;
  limit?: number;
}
