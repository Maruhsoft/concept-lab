use std::collections::HashMap;

#[derive(Debug, Clone)]
struct User {
    id: u32,
    name: String,
    age: u32,
}

#[derive(Debug)]
enum AppError {
    UserNotFound(u32),
    InvalidAge(u32),
    Message(String),
}

impl std::fmt::Display for AppError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            AppError::UserNotFound(id) => write!(f, "user {} not found", id),
            AppError::InvalidAge(age) => write!(f, "age {} is not valid", age),
            AppError::Message(msg) => write!(f, "{}", msg),
        }
    }
}

impl std::error::Error for AppError {}

fn find_user(users: &HashMap<u32, User>, id: u32) -> Option<&User> {
    users.get(&id)
}

fn validate_age(age: u32) -> Result<(), AppError> {
    if age == 0 || age > 120 {
        Err(AppError::InvalidAge(age))
    } else {
        Ok(())
    }
}

fn describe_user(users: &HashMap<u32, User>, id: u32) -> Result<String, AppError> {
    let user = find_user(users, id).ok_or(AppError::UserNotFound(id))?;
    validate_age(user.age)?;
    Ok(format!("{} is {} years old", user.name, user.age))
}

fn main() {
    let mut users = HashMap::new();
    users.insert(
        1,
        User {
            id: 1,
            name: "Ada".to_string(),
            age: 36,
        },
    );
    users.insert(
        2,
        User {
            id: 2,
            name: "Grace".to_string(),
            age: 0, // deliberately invalid
        },
    );

    for id in [1, 2, 3] {
        match describe_user(&users, id) {
            Ok(description) => println!("Success: {}", description),
            Err(err) => println!("Error: {}", err),
        }
    }

    // Combinator style for a simple transformation
    let ages: Vec<Option<u32>> = vec![Some(25), None, Some(40)];
    let doubled: Vec<Option<u32>> = ages.iter().map(|a| a.map(|v| v * 2)).collect();
    println!("Doubled ages: {:?}", doubled);
}
