package mth.controller;

import mth.models.Tasks;
import mth.repository.TasksRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "*")
public class TasksController {

    @Autowired
    private TasksRepository tasksRepository;

    @GetMapping
    public List<Tasks> getAllTasks() {
        return tasksRepository.findAll();
    }

    @PostMapping
    public Tasks createTask(@RequestBody Tasks task) {
        return tasksRepository.save(task);
    }

    @PutMapping("/{id}")
    public Tasks updateTask(@PathVariable Long id, @RequestBody Tasks taskDetails) {
        Tasks task = tasksRepository.findById(id).orElseThrow();
        task.setTask(taskDetails.getTask());
        task.setDesc(taskDetails.getDesc());
        return tasksRepository.save(task);
    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id) {
        tasksRepository.deleteById(id);
    }
}
