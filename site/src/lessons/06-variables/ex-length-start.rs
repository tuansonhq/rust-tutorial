// @expect compile_fail E0308
fn main() {
    let mut word = "Rust";
    word = word.len();
    println!("Độ dài: {word}");
}
