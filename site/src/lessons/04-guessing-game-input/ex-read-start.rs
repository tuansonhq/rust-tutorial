// @expect compile_fail
use std::io;

fn main() {
    println!("Đoán số!");

    println!("Hãy nhập số bạn đoán.");

    let guess = String::new();

    io::stdin()
        .read_line(&guess)
        .expect("Không đọc được dòng nhập");

    println!("Bạn đoán: {guess}");
}
