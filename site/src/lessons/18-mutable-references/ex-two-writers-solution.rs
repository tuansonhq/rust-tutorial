// @expect ok
fn main() {
    let mut score = String::from("10");

    let a = &mut score;
    a.push_str("0");
    let b = &mut score;
    b.push_str("0");

    println!("{score}");
}
