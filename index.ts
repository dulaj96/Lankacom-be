import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';   // ✅ import cors

const app = express();
const port = 5000;

app.use(express.json());

// ✅ enable CORS for all routes
app.use(cors());

app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

interface Task {
  id: number;
  title: string;
  description: string;
}

let tasks: Task[] = [];
let currentId = 1;

app.post('/tasks', (req: Request, res: Response) => {
  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description required' });
  }
  const task: Task = { id: currentId++, title, description };
  tasks.push(task);
  res.status(201).json(task);
});

app.get('/tasks', (req: Request, res: Response) => {
  res.json(tasks);
});

app.get('/tasks/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

app.delete('/tasks/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ message: 'Task not found' });
  const deleted = tasks.splice(index, 1);
  res.json(deleted[0]);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
