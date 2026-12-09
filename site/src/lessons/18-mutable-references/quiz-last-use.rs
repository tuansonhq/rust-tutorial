// @expect ok
fn main() {
    let mut n = String::from("ab");

    let r = &n;
    let len = r.len();

    let m = &mut n;
    m.push_str("c");

    println!("{len} {n}");
}
