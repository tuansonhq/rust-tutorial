// @expect ok
fn main() {
    let input = "  42\n";

    let number: u32 = input.trim().parse().expect("Hãy gõ một số!");

    println!("Gấp đôi: {}", number * 2);
}
