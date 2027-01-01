fn main() {
    println!("=== Ownership, Borrowing & Lifetimes ===\n");

    // 1. Ownership and moves
    let s1 = String::from("hello");
    let s2 = s1; // ownership moves; s1 is no longer valid
    // println!("{}", s1); // would not compile: use of moved value
    println!("Moved string: {}", s2);

    // Copy types are copied, not moved
    let x = 42;
    let y = x;
    println!("Copied integer: x = {}, y = {}", x, y);

    // Explicit clone when you need two independent owners
    let original = String::from("clone me");
    let cloned = original.clone();
    println!("Original: {}, Cloned: {}", original, cloned);

    // 2. Borrowing – shared references
    let text = String::from("Rust ownership is powerful");
    let length = calculate_length(&text);
    println!("Length of '{}' is {}", text, length); // text still usable

    // Multiple shared borrows are fine
    let r1 = &text;
    let r2 = &text;
    println!("Two shared borrows: {} and {}", r1, r2);

    // 3. Mutable borrow (exclusive)
    let mut mutable = String::from("hello");
    change(&mut mutable);
    println!("After mutable borrow: {}", mutable);

    // 4. Lifetimes – relating the validity of references
    let string1 = String::from("long string is long");
    {
        let string2 = String::from("xyz");
        let result = longest(&string1, &string2);
        println!("Longest is '{}'", result);
        // result cannot be used after string2 goes out of scope
    }

    // Struct holding a reference needs a lifetime parameter
    let excerpt = ImportantExcerpt {
        part: &string1,
    };
    println!("Excerpt part: {}", excerpt.part);
}

fn calculate_length(s: &str) -> usize {
    s.len()
} // s goes out of scope, but the borrowed value is not dropped

fn change(some_string: &mut String) {
    some_string.push_str(", world");
}

fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

struct ImportantExcerpt<'a> {
    part: &'a str,
}
