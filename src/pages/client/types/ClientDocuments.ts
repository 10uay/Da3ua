
export interface ClientDocuments {
  id: string;
  username: string;
  email: string;
  serialNumber: number;
  documents: {
    id: string;
    path: string;
    certificateName: string;
    userName: string;
    createdAt?: Date;
  }[];
}
