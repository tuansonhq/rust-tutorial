// @expect ok
use std::io;

fn main() {
    println!("Đoán số!");

    println!("Hãy nhập số bạn đoán.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Không đọc được dòng nhập");

    println!("Bạn đoán: {guess}");
}
