// @expect ok
fn main() {
    let date = String::from("2026-12-09");
    let year = &date[0..3];
    let month = &date[5..6];
    let day = &date[8..];
    println!("Năm {year}, tháng {month}, ngày {day}");
}
