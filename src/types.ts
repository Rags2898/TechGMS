export interface TrustFactor {
  id: string;
  title: string;
  description: string;
}

export interface OperationBlock {
  id: string;
  title: string;
  description: string;
  badge: string;
  details: string[];
}

export interface ContactDetails {
  companyName: string;
  address: string;
  suite: string;
  cityStateZip: string;
  mainPhone: string;
  officePhone: string;
  email: string;
  walmartSellerId?: string;
}

