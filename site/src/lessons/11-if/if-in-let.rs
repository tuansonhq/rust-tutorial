// @expect ok
fn main() {
    let condition = true;
    let number = if condition { 5 } else { 6 };

    println!("Giá trị của number là: {number}");
}
