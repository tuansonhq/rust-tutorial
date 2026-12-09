// @expect ok
fn main() {
    let s1 = String::from("ownership");

    let (s1, len) = calculate_length(s1);

    println!("'{s1}' dài {len} byte");
}

fn calculate_length(s: String) -> (String, usize) {
    let length = s.len();
    (s, length)
}
