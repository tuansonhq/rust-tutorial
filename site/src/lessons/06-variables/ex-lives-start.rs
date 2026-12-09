// @expect compile_fail E0384
fn main() {
    let lives = 3;
    println!("Còn {lives} mạng");

    lives = lives - 1;
    println!("Còn {lives} mạng");

    lives = lives - 1;
    println!("Còn {lives} mạng");
}
