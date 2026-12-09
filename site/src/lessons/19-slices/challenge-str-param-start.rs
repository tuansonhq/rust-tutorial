// @expect compile_fail E0308
fn first_word(s: &String) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }

    &s[..]
}

fn main() {
    let greeting = "chào buổi sáng";
    println!("{}", first_word(greeting));
}
