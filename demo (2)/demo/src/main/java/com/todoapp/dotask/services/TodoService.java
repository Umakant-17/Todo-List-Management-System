package com.todoapp.dotask.services;




import com.todoapp.dotask.model.Todo;
import com.todoapp.dotask.repo.Todorepo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {

    @Autowired
    private Todorepo todoRepository;

    // Get All Todos
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    // Get Todo By ID
    public Todo getTodoById(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));
    }

    // Add Todo
    public Todo addTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    // Update Todo
    public Todo updateTodo(Long id, Todo todo) {

        Todo existingTodo = getTodoById(id);

        existingTodo.setTitle(todo.getTitle());
        existingTodo.setDescription(todo.getDescription());

        return todoRepository.save(existingTodo);
    }

    // Delete Todo
    public void deleteTodo(Long id) {

        Todo existingTodo = getTodoById(id);

        todoRepository.delete(existingTodo);
    }
}
