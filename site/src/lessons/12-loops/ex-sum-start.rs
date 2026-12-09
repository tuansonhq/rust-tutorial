// @expect compile_fail E0384
fn main() {
    let total = 0;

    for number in 1..11 {
        total += number;
    }

    println!("Tổng từ 1 đến 10 là {total}");
}
