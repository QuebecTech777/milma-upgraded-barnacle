export type TicketStatus = "Open" | "In Progress" | "Resolved";
export type TicketPriority = "High" | "Medium" | "Low";
export type TicketType = "Product Complaint" | "Service Issue" | "General Suggestion";

export interface Ticket {
  id: number;
  ticketId: string;
  name: string;
  contact: string;
  subject: string;
  description: string;
  type: TicketType | string;
  date: string;
  status: TicketStatus;
  priority: TicketPriority;
}

export const feedbackTickets: Ticket[] = [
  { 
    id: 1, 
    ticketId: "TKT-2026-8A3", 
    name: "John Doe",
    contact: "john@example.com",
    subject: "Spoiled Milk Batch",
    description: "I purchased 3 packets of standardized milk from the local vendor, and they were all spoiled before the expiry date.",
    type: "Product Complaint", 
    date: "Mar 16, 2026", 
    status: "Open", 
    priority: "High" 
  },
  { 
    id: 2, 
    ticketId: "TKT-2026-8A4", 
    name: "Alice Smith",
    contact: "+91 9876543210",
    subject: "Delivery Delay at Kiosk",
    description: "The morning delivery vehicle arrived 3 hours late to our society kiosk.",
    type: "Service Issue", 
    date: "Mar 15, 2026", 
    status: "In Progress", 
    priority: "Medium" 
  },
  { 
    id: 3, 
    ticketId: "TKT-2026-8A5", 
    name: "Rahul Verma",
    contact: "rahul.v@gmail.com",
    subject: "Introduce more Ice Cream flavors",
    description: "It would be great if Milma could launch sugar-free ice cream variants.",
    type: "General Suggestion", 
    date: "Mar 14, 2026", 
    status: "Resolved", 
    priority: "Low" 
  },
];
