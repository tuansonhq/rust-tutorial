// @expect compile_fail E0596
fn main() {
    let s = String::from("Xin chào");

    s.push_str(", Rust!");

    println!("{s}");
}
