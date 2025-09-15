import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService, Task } from '../services/task.service';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-tasks',
  imports: [CommonModule,FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks implements OnInit{
user: { id: number; username: string } | null = null;
  tasks: Task[] = [];


  editing = false;
  model: Partial<Task> = { title: '', description: '', status: 'Pending', due_date: '' };

  constructor(
    private auth: AuthService,
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit() {
    this.user = this.auth.getCurrentUser();
    if (!this.user) {
      this.router.navigateByUrl('/login');
      return;
    }
    this.loadTasks();
  }

  loadTasks() {
    if (!this.user) return;
    this.tasks = this.taskService.getTasksForUser(this.user.username);
  }

  startCreate() {
    this.editing = false;
    this.model = { title: '', description: '', status: 'Pending', due_date: '' };
  }

  startEdit(t: Task) {
    this.editing = true;
    this.model = { ...t };
  }

  save() {
    if (!this.user || !this.model.title) return;
    if (this.editing) {
      const updated = this.model as Task;
      const ok = this.taskService.updateTask(updated, this.user.username);
      if (!ok) alert('Cannot edit: you are not the owner');
    } else {
      const newTask = {
        title: this.model.title!,
        description: this.model.description || '',
        status: (this.model.status as Task['status']) || 'Pending',
        due_date: this.model.due_date || undefined
      };
      this.taskService.addTask(newTask, this.user.username);
    
    }
    this.startCreate();
    this.loadTasks();
  }

  deleteTask(id: number) {
    if (!this.user) return;
    if (confirm('Do you want to delete this task?')) {
      const ok = this.taskService.deleteTask(id, this.user.username);
      if (!ok) alert('Cannot delete: you are not the owner');
      this.loadTasks();
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
