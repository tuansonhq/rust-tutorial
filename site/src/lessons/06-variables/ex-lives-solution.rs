// @expect ok
fn main() {
    let mut lives = 3;
    println!("Còn {lives} mạng");

    lives = lives - 1;
    println!("Còn {lives} mạng");

    lives = lives - 1;
    println!("Còn {lives} mạng");
}
