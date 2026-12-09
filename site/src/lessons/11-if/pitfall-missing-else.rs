// @expect compile_fail E0317
fn main() {
    let condition = false;

    let number = if condition { 5 };

    println!("Giá trị của number là: {number}");
}
