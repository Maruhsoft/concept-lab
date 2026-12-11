// Educational example of Go interfaces (implicit satisfaction).
//
// Demonstrates:
// - Defining a small interface
// - Concrete types satisfying it by method set alone
// - Using the interface for polymorphism
package main

import (
	"fmt"
	"math"
)

// Shape is a small, focused interface.
// Any type with these methods satisfies Shape automatically.
type Shape interface {
	Area() float64
	Perimeter() float64
}

// Circle is a concrete type. It has no knowledge of the Shape interface.
type Circle struct {
	Radius float64
}

func (c Circle) Area() float64 {
	return math.Pi * c.Radius * c.Radius
}

func (c Circle) Perimeter() float64 {
	return 2 * math.Pi * c.Radius
}

// Rectangle is another concrete type that also satisfies Shape.
type Rectangle struct {
	Width, Height float64
}

func (r Rectangle) Area() float64 {
	return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
	return 2 * (r.Width + r.Height)
}

// Describe works with any Shape. This is the power of implicit interfaces.
func Describe(s Shape) {
	fmt.Printf("Area: %.2f, Perimeter: %.2f\n", s.Area(), s.Perimeter())
}

func main() {
	c := Circle{Radius: 5}
	r := Rectangle{Width: 4, Height: 6}

	fmt.Println("Circle:")
	Describe(c)

	fmt.Println("Rectangle:")
	Describe(r)

	// You can also put them in a slice of the interface type
	shapes := []Shape{c, r}
	fmt.Println("\nAll shapes:")
	for i, s := range shapes {
		fmt.Printf("%d: ", i)
		Describe(s)
	}
}
