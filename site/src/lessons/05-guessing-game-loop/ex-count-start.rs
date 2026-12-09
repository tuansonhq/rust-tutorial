// @expect ok
use std::cmp::Ordering;

fn main() {
    let mut count: u32 = 0;

    loop {
        count = count + 1;
        println!("Lần {count}");

        match count.cmp(&3) {
            Ordering::Less => break,
            Ordering::Equal => break,
            Ordering::Greater => break,
        }
    }
}
