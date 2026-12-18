package com.todoapp.dotask.repo;




import com.todoapp.dotask.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface Todorepo extends JpaRepository<Todo, Long> {

}

