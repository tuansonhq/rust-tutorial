// @expect compile_fail E0308
use std::io;

fn main() {
    let mut guess = String::new();

    io::stdin()
        .read_line(&guess)
        .expect("Không đọc được dòng nhập");

    println!("Bạn đoán: {guess}");
}
