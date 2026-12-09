// @expect panics
fn main() {
    let input = "  42\n";

    let number: u32 = input.parse().expect("Hãy gõ một số!");

    println!("Gấp đôi: {}", number * 2);
}
