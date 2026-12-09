// @expect compile_fail E0308
fn main() {
    let grade: char = "A";
    let plus = '+';
    println!("Điểm: {grade}{plus}");
}
