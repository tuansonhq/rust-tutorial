// @expect compile_fail E0384
fn main() {
    let score = 0;
    println!("Điểm: {score}");

    score = 10;
    println!("Điểm: {score}");
}
