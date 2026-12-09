// @expect compile_fail E0384
fn main() {
    let x = 5;
    println!("Giá trị của x là: {x}");
    x = 6;
    println!("Giá trị của x là: {x}");
}
