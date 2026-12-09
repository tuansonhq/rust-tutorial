// @expect ok
fn main() {
    let mut s = String::from("hello");

    s.push_str(", world!"); // push_str() nối thêm một literal vào String

    println!("{s}");
}
