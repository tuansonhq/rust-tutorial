// @expect panics
fn main() {
    let s = String::from("chào");
    let part = &s[0..3];
    println!("{part}");
}
