// @expect compile_fail E0277
fn main() {
    let s = String::from("hello world");
    let hello = s[0..5];
    println!("{hello}");
}
