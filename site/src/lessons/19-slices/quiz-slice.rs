// @expect ok
fn main() {
    let s = String::from("rustacean");
    let a = &s[..4];
    let b = &s[4..];
    println!("{b}-{a} {}", b.len());
}
