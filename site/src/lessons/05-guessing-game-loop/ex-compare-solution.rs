// @expect ok
use std::cmp::Ordering;

fn main() {
    let guess = "50";
    let secret_number: u32 = 73;

    let guess: u32 = guess.trim().parse().expect("Hãy gõ một số!");

    match guess.cmp(&secret_number) {
        Ordering::Less => println!("Nhỏ quá!"),
        Ordering::Greater => println!("Lớn quá!"),
        Ordering::Equal => println!("Bạn thắng!"),
    }
}
