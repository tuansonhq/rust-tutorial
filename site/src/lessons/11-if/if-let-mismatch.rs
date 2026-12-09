// @expect compile_fail E0308
fn main() {
    let condition = true;

    let number = if condition { 5 } else { "sáu" };

    println!("Giá trị của number là: {number}");
}
