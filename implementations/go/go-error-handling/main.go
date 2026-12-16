package main

import (
	"errors"
	"fmt"
)

// Sentinel error
var ErrNotFound = errors.New("item not found")

// Custom error type
type ValidationError struct {
	Field string
	Msg   string
}

func (e *ValidationError) Error() string {
	return fmt.Sprintf("validation failed on %s: %s", e.Field, e.Msg)
}

func divide(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("division by zero")
	}
	return a / b, nil
}

func findUser(id int) (string, error) {
	if id <= 0 {
		return "", fmt.Errorf("invalid id %d: %w", id, ErrNotFound)
	}
	if id == 42 {
		return "", &ValidationError{Field: "id", Msg: "reserved value"}
	}
	return fmt.Sprintf("user-%d", id), nil
}

func process(id int) error {
	name, err := findUser(id)
	if err != nil {
		return fmt.Errorf("cannot process user: %w", err)
	}

	result, err := divide(100, id)
	if err != nil {
		return fmt.Errorf("calculation failed for %s: %w", name, err)
	}

	fmt.Printf("Processed %s → result %d\n", name, result)
	return nil
}

func main() {
	ids := []int{10, 0, 42, -1}

	for _, id := range ids {
		fmt.Printf("\n--- id = %d ---\n", id)
		err := process(id)
		if err == nil {
			continue
		}

		fmt.Println("Error:", err)

		// Check for sentinel
		if errors.Is(err, ErrNotFound) {
			fmt.Println("  → matched sentinel ErrNotFound")
		}

		// Check for custom type
		var ve *ValidationError
		if errors.As(err, &ve) {
			fmt.Printf("  → matched ValidationError on field %q: %s\n", ve.Field, ve.Msg)
		}
	}
}
