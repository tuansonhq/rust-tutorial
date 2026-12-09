// @expect ok
// @stdin
use std::io;

use rand::prelude::*;

fn main() {
    println!("Đoán số!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("Số bí mật là: {secret_number}");

    println!("Hãy nhập số bạn đoán.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Không đọc được dòng nhập");

    println!("Bạn đoán: {guess}");
}
