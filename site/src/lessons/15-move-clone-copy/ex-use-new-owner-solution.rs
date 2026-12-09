// @expect ok
fn main() {
    let s1 = String::from("ownership");
    let s2 = s1;

    println!("Đang học {s2}");
}
