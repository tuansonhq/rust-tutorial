// @expect ok
use std::cmp::Ordering;

fn main() {
    let guess: u32 = 50;
    let secret_number: u32 = 38;

    match guess.cmp(&secret_number) {
        Ordering::Less => println!("Nhỏ quá!"),
        Ordering::Greater => println!("Lớn quá!"),
        Ordering::Equal => println!("Bạn thắng!"),
    }
}
