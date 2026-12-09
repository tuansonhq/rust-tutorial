// @expect compile_fail E0599
fn main() {
    let mut s = "hello";

    s.push_str(", world!");

    println!("{s}");
}
