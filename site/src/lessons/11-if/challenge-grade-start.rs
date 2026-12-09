// @expect ok
fn main() {
    let score = 95;

    if score >= 50 {
        println!("Đạt");
    } else if score >= 90 {
        println!("Giỏi");
    } else {
        println!("Chưa đạt");
    }
}
