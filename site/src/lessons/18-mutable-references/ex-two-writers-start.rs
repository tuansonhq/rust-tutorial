// @expect compile_fail E0499
fn main() {
    let mut score = String::from("10");

    let a = &mut score;
    let b = &mut score;
    a.push_str("0");
    b.push_str("0");

    println!("{score}");
}
