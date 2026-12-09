// @expect ok
fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }

    &s[..]
}

fn main() {
    let my_string = String::from("hello world");
    let my_string_literal = "good morning";

    // Slice của String, một phần hay cả chuỗi
    println!("{}", first_word(&my_string[6..]));
    // Reference tới String: như slice của cả chuỗi
    println!("{}", first_word(&my_string));
    // String literal vốn đã là slice
    println!("{}", first_word(my_string_literal));
}
