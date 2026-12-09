// @expect ok
fn main() {
    let mut s = String::from("Xin chào");

    s.push_str(", Rust!");

    println!("{s}");
}
