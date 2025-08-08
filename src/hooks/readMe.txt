┌──────────────────┐    ┌──────────────────┐
│   React Query    │    │     Zustand      │
│  (Server State)  │    │  (Client State)  │
│                  │    │                  │
│ - Auth API       │    │ - Token          │
│ - Payments API   │    │ - Cart           │
│ - User Data      │    │ - UI State       │
└────────┬─────────┘    └────────┬─────────┘
         │                       │
         │  ┌────────────────────┘
         ▼  ▼
┌───────────────────┐
│       Axios       │
│ (Nest.js Backend) │
└───────────────────┘