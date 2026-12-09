// @expect ok
fn main() {
    let s = String::from("borrow");
    let part = &s[1..4];
    println!("{part} {}", part.len());
}
