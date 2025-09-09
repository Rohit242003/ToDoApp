import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: 'to-do.html',
  styleUrls: ['./to-do.css']
})
export class TodoComponent {
  newTodo = '';
  todos: Todo[] = [];
  lastAddedTime = 0; // Store the timestamp of the last added todo
  timeConstraint = 5000; // 5000 milliseconds = 5 seconds

  addTodo() {
    const currentTime = Date.now();
    if (currentTime - this.lastAddedTime < this.timeConstraint) {
      alert('Please wait 5 seconds before adding another todo.');
      return;
    }

    if (this.newTodo.trim()) {
      this.todos.push({
        id: currentTime,
        title: this.newTodo.trim(),
        completed: false
      });
      this.newTodo = '';
      this.lastAddedTime = currentTime;
    }
  }

  toggleTodo(todo: Todo) {
    todo.completed = !todo.completed;
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
}
