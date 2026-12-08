// @expect ok
use std::io;

fn main() {
    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Không đọc được dòng nhập");
    println!("Lần 1: {guess}");

    io::stdin()
        .read_line(&mut guess)
        .expect("Không đọc được dòng nhập");
    println!("Lần 2: {guess}");
}
