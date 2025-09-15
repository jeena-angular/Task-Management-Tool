import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  created_by: string;
  due_date?: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {

  private tasksKey = 'app_tasks';
  tasks: Task[] = [
    { id: 1, title: 'Fix Bugs', description: 'Fix critical bugs', status: 'Pending', created_by: 'admin', due_date: '2025-03-20' }
  ];

  constructor() {
    const saved = localStorage.getItem(this.tasksKey);
    if (saved) {
      this.tasks = JSON.parse(saved);
    } else {
      this.save(); 
  }
  }
  private save() {
    localStorage.setItem(this.tasksKey, JSON.stringify(this.tasks));
  }

  getTasksForUser(username: string): Task[] {
    return this.tasks.filter(t => t.created_by === username);
  }

  addTask(task: Omit<Task, 'id' | 'created_by'>, createdBy: string): Task {
    const id = this.tasks.length ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
    const newTask: Task = { id, ...task, created_by: createdBy, due_date:task.due_date};
    this.tasks.push(newTask);
    this.save();
    return newTask;
  }

  updateTask(task: Task, username: string): boolean {
    const i = this.tasks.findIndex(t => t.id === task.id);
    if (i === -1 || this.tasks[i].created_by !== username) return false;
    this.tasks[i] = { ...task };
    this.save();
    return true;
  }

  deleteTask(id: number, username: string): boolean {
    const i = this.tasks.findIndex(t => t.id === id);
    if (i === -1 || this.tasks[i].created_by !== username) return false;
    this.tasks.splice(i, 1);
    this.save();
    return true;
  }
}
