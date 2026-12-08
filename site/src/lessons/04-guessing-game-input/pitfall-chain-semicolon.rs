// @expect compile_fail
use std::io;

fn main() {
    let mut guess = String::new();

    io::stdin();
        .read_line(&mut guess);
        .expect("Không đọc được dòng nhập");

    println!("Bạn đoán: {guess}");
}
