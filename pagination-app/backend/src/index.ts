import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// ─── Types ───────────────────────────────────────────────────────────────────

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  joinDate: string;
  status: "active" | "inactive" | "pending";
}

interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// ─── Seed Data ────────────────────────────────────────────────────────────────

const DEPARTMENTS = ["Engineering", "Design", "Marketing", "Sales", "HR", "Finance", "DevOps", "Product"];
const ROLES = ["Junior", "Mid-level", "Senior", "Lead", "Manager", "Director"];
const STATUSES: User["status"][] = ["active", "inactive", "pending"];

const FIRST_NAMES = [
  "Aarav", "Priya", "Rohan", "Anjali", "Vikram", "Neha", "Arjun", "Kavya",
  "Rahul", "Pooja", "Siddharth", "Meera", "Aditya", "Sneha", "Karan", "Nisha",
  "Varun", "Divya", "Akash", "Riya", "Manish", "Sunita", "Rajesh", "Anita",
  "Vivek", "Swati", "Deepak", "Lalita", "Nikhil", "Preeti", "Gaurav", "Reshma",
  "Amit", "Shweta", "Harsh", "Bhavna", "Suresh", "Rekha", "Yash", "Chitra",
  "Pranav", "Madhuri", "Tarun", "Geeta", "Ajay", "Usha", "Manoj", "Seema", "Rohit", "Lata"
];
const LAST_NAMES = [
  "Sharma", "Patel", "Singh", "Kumar", "Verma", "Gupta", "Joshi", "Mehta",
  "Nair", "Reddy", "Agarwal", "Chopra", "Malhotra", "Iyer", "Bose", "Das",
  "Rao", "Pillai", "Shah", "Trivedi", "Mishra", "Kapoor", "Saxena", "Pandey",
  "Srivastava", "Chauhan", "Dubey", "Tiwari", "Yadav", "Jain"
];

function generateUsers(count: number): User[] {
  return Array.from({ length: count }, (_, i) => {
    const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
    const lastName = LAST_NAMES[i % LAST_NAMES.length];
    const name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i > 49 ? i : ""}@company.com`;
    const role = ROLES[i % ROLES.length];
    const department = DEPARTMENTS[i % DEPARTMENTS.length];
    const status = STATUSES[i % STATUSES.length];
    const year = 2018 + (i % 6);
    const month = String((i % 12) + 1).padStart(2, "0");
    const day = String((i % 28) + 1).padStart(2, "0");
    const joinDate = `${year}-${month}-${day}`;

    return { id: i + 1, name, email, role, department, joinDate, status };
  });
}

const ALL_USERS: User[] = generateUsers(200);

// ─── Routes ───────────────────────────────────────────────────────────────────

// GET /api/users?page=1&limit=10&search=&department=&status=&sortBy=id&sortOrder=asc
app.get("/api/users", (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 10));
  const search = ((req.query.search as string) || "").toLowerCase();
  const department = (req.query.department as string) || "";
  const status = (req.query.status as string) || "";
  const sortBy = (req.query.sortBy as keyof User) || "id";
  const sortOrder = (req.query.sortOrder as string) === "desc" ? "desc" : "asc";

  let filtered = [...ALL_USERS];

  // Filter
  if (search) {
    filtered = filtered.filter(
      (u) =>
        u.name.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search) ||
        u.department.toLowerCase().includes(search)
    );
  }
  if (department) filtered = filtered.filter((u) => u.department === department);
  if (status) filtered = filtered.filter((u) => u.status === status);

  // Sort
  filtered.sort((a, b) => {
    const aVal = a[sortBy] ?? "";
    const bVal = b[sortBy] ?? "";
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortOrder === "asc" ? cmp : -cmp;
  });

  // Paginate
  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  const response: PaginatedResponse<User> = {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };

setTimeout(() => {
  res.json(response);
}, 200);
});

// GET /api/departments
app.get("/api/departments", (_req: Request, res: Response) => {
  res.json(DEPARTMENTS);
});

// Health check
app.get("/health", (_req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
