import { gql } from "@apollo/client";

export const GET_CERTIFICATES = gql`
  query GetCertificates($filters: CertificateFilterInput) {
    certificates(filters: $filters) {
      classification
      accessibility
      language
    }
  }
`;