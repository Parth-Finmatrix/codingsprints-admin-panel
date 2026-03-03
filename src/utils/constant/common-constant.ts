export enum Role {
  ADMIN = "ADMIN",
  USER = "USER",
}

export const SKELETON = {
  ROWS: 10,
  COLUMNS: 10,
};

export const ERROR = {
  TOKEN_TAMPERED: "TOKEN_TAMPERED",
  NO_ACCESS_TOKEN: "NO_ACCESS_TOKEN",
  ACCESS_TOKEN_EXPIRED: "ACCESS_TOKEN_EXPIRED",
  INVALID_ACCESS_TOKEN: "INVALID_ACCESS_TOKEN",
  REFRESH_TOKEN_EXPIRED: "REFRESH_TOKEN_EXPIRED",
  INVALID_REFRESH_TOKEN: "INVALID_REFRESH_TOKEN",
  REFRESH_TOKEN_MISSING: "REFRESH_TOKEN_MISSING",
  ACCESS_TOKEN_MISSING: "ACCESS_TOKEN_MISSING",
  NOT_FOUND: "NOT_FOUND",
  UN_AUTHENTICATION_ERROR: "UN_AUTHENTICATION_ERROR",
  PERMISSION_ERROR: "PERMISSION_ERROR",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
};

export const bankNamesList = [
  {
    bankCode: "SBIN",
    bankName: "State Bank of India",
    shortName: "SBI",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "PUNB",
    bankName: "Punjab National Bank",
    shortName: "PNB",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "BARB",
    bankName: "Bank of Baroda",
    shortName: "BOB",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "CNRB",
    bankName: "Canara Bank",
    shortName: "Canara",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "CBIN",
    bankName: "Central Bank of India",
    shortName: "Central Bank",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "BOI",
    bankName: "Bank of India",
    shortName: "BOI",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "MAHB",
    bankName: "Bank of Maharashtra",
    shortName: "Maha Bank",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "UBIN",
    bankName: "Union Bank of India",
    shortName: "Union Bank",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "UCBA",
    bankName: "UCO Bank",
    shortName: "UCO",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "INDB",
    bankName: "Indian Bank",
    shortName: "Indian Bank",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "IOBA",
    bankName: "Indian Overseas Bank",
    shortName: "IOB",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "PSIB",
    bankName: "Punjab & Sind Bank",
    shortName: "PSB",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "HDFC",
    bankName: "HDFC Bank Limited",
    shortName: "HDFC",
    source: "RBI",
    active: true,
  },
  {
    bankCode: "ICIC",
    bankName: "ICICI Bank Limited",
    shortName: "ICIC",
    source: "RBI",
    active: true,
  },
];
