// @expect compile_fail
fn main() {
    let x: u8 = 255;
    let y = x + 1;
    println!("{y}");
}
