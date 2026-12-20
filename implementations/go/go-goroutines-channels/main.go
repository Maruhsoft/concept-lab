package main

import (
	"fmt"
	"math/rand"
	"sync"
	"time"
)

// Task is a simple unit of work.
type Task struct {
	ID   int
	Work int
}

// Result carries either a successful outcome or an error.
type Result struct {
	TaskID int
	Value  int
	Err    error
}

func main() {
	rand.Seed(time.Now().UnixNano())

	tasks := []Task{
		{ID: 1, Work: 10},
		{ID: 2, Work: 20},
		{ID: 3, Work: 15},
		{ID: 4, Work: 5},
		{ID: 5, Work: 30},
		{ID: 6, Work: 12},
	}

	const numWorkers = 3

	jobs := make(chan Task, len(tasks))
	results := make(chan Result, len(tasks))
	var wg sync.WaitGroup

	// Start workers
	for w := 1; w <= numWorkers; w++ {
		wg.Add(1)
		go worker(w, jobs, results, &wg)
	}

	// Send jobs
	for _, task := range tasks {
		jobs <- task
	}
	close(jobs)

	// Wait for workers to finish, then close results
	go func() {
		wg.Wait()
		close(results)
	}()

	// Collect results
	var successes, failures int
	for res := range results {
		if res.Err != nil {
			fmt.Printf("Task %d failed: %v\n", res.TaskID, res.Err)
			failures++
		} else {
			fmt.Printf("Task %d completed with value %d\n", res.TaskID, res.Value)
			successes++
		}
	}

	fmt.Printf("\nSummary: %d succeeded, %d failed\n", successes, failures)
}

func worker(id int, jobs <-chan Task, results chan<- Result, wg *sync.WaitGroup) {
	defer wg.Done()
	for task := range jobs {
		fmt.Printf("Worker %d processing task %d\n", id, task.ID)

		// Simulate variable work duration
		time.Sleep(time.Duration(rand.Intn(200)+50) * time.Millisecond)

		// Occasionally fail
		if rand.Float32() < 0.2 {
			results <- Result{TaskID: task.ID, Err: fmt.Errorf("simulated failure on task %d", task.ID)}
			continue
		}

		// Successful computation
		value := task.Work * 2
		results <- Result{TaskID: task.ID, Value: value}
	}
}
