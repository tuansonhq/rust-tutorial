// @expect ok
fn main() {
    let tup = (500, 6.4, 1);
    let (x, y, z) = tup;
    println!("{}", tup.1 + y);
    println!("{}", x + z);
}
