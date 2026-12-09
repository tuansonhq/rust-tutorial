// @expect ok
fn main() {
    let t = (1, 'a', true);
    let (n, _, b) = t;
    println!("{} {n} {b}", t.1);
}
