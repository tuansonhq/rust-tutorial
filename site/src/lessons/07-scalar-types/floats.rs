// @expect ok
fn main() {
    let x = 2.5; // f64
    let y: f32 = 3.25; // f32

    let a = 1.0 / 3.0; // f64
    let b: f32 = 1.0 / 3.0;

    println!("x = {x}, y = {y}");
    println!("f64: {a}");
    println!("f32: {b}");
}
