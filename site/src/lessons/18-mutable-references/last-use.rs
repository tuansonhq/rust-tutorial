// @expect ok
fn main() {
    let mut s = String::from("hello");

    let r1 = &s; // không sao
    let r2 = &s; // không sao
    println!("{r1} and {r2}");
    // Từ đây trở đi r1 và r2 không được dùng nữa

    let r3 = &mut s; // không sao
    println!("{r3}");
}
