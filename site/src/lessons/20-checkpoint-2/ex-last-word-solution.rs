// @expect ok
fn last_word(s: &str) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate().rev() {
        if item == b' ' {
            return &s[i + 1..];
        }
    }

    &s[..]
}

fn main() {
    println!("[{}]", last_word("hello world"));
    println!("[{}]", last_word("rust"));
}
