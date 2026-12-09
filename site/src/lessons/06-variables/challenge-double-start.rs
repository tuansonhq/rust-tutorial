// @expect compile_fail E0384
fn main() {
    let x = 5;
    x = x * 2;
    println!("x = {x}");
}
