// @expect ok
fn main() {
    let guess: u32 = "42".parse().expect("Không phải số!");
    println!("guess = {guess}");
}
