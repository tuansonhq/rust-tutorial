// @expect ok
fn main() {
    let tup = (500, 6.4, 1);

    let (x, y, z) = tup;

    println!("x = {x}, y = {y}, z = {z}");
}
