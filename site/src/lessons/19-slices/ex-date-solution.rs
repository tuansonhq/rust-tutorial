// @expect ok
fn main() {
    let date = String::from("2026-12-09");
    let year = &date[0..4];
    let month = &date[5..7];
    let day = &date[8..];
    println!("Năm {year}, tháng {month}, ngày {day}");
}
