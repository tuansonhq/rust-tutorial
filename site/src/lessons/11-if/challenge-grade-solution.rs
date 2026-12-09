// @expect ok
fn main() {
    let score = 95;

    if score >= 90 {
        println!("Giỏi");
    } else if score >= 50 {
        println!("Đạt");
    } else {
        println!("Chưa đạt");
    }
}
