// @expect panics
fn main() {
    let mut level: u8 = 253;

    loop {
        level += 1;
        println!("Lên cấp {level}");
    }
}
