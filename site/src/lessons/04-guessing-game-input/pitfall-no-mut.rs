// @expect compile_fail E0596
use std::io;

fn main() {
    let guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Không đọc được dòng nhập");

    println!("Bạn đoán: {guess}");
}
