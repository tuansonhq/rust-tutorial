// @expect ok
fn main() {
    let a = 5;
    let b = a;
    let s = String::from("hi");
    let t = s.clone();

    println!("{a} {b} {s} {t}");
}
