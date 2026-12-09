// @expect ok
fn main() {
    let input = "năm mươi";

    let number: u32 = match input.trim().parse() {
        Ok(num) => num,
        Err(_) => 0,
    };

    println!("Số: {number}");
}
