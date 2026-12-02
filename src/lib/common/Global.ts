export enum UserRole {
  ADMIN = "admin",
  CUSTOMER = "customer",
  SELLER = "seller",
}

export enum GeneralStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

export type AddressType = {
  type: string;
  province: string;
  district: string;
  localDevCom: string;
  ward: number;
  tole: string;
  houseNo: string;
  address: string;
  lat: number;
  long: number;
};

export type ImageType = {
  mimetype: string;
  location: string;
  filename: string;
  size: number;
  url: string;
};

export type FilterType = Record<
  string,
  | string
  | RegExp
  | Array<Record<string, string | RegExp>>
  | Record<string, string>
>;
