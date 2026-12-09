// @expect ok
fn main() {
    let original = String::from("Rust");
    let backup = original.clone();

    println!("{original} / {backup}");
}
