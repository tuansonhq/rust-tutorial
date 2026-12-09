// @expect ok
// @stdin
use std::cmp::Ordering;
use std::io;

use rand::prelude::*;

fn main() {
    println!("Đoán số!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("Số bí mật là: {secret_number}");

    loop {
        println!("Hãy nhập số bạn đoán.");

        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("Không đọc được dòng nhập");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        println!("Bạn đoán: {guess}");

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Nhỏ quá!"),
            Ordering::Greater => println!("Lớn quá!"),
            Ordering::Equal => {
                println!("Bạn thắng!");
                break;
            }
        }
    }
}
