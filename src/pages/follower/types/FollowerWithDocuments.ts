
export interface FollowerWithDocuments {
  id: string;
  username: string;
  email: string;
  serialNumber: number;
  createdAt?: Date;
  documents: {
    id: string;
    path: string;
    certificateName: string;
    createdAt?: Date;
  }[];
}
