// @expect compile_fail E0382
fn main() {
    let original = String::from("Rust");
    let backup = original;

    println!("{original} / {backup}");
}
