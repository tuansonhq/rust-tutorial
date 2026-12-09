// @expect panics
fn main() {
    let input = "năm mươi";

    let number: u32 = input.trim().parse().expect("Hãy gõ một số!");

    println!("Số: {number}");
}
