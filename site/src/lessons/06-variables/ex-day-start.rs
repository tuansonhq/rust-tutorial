// @expect compile_fail E0425
// Khai báo hằng số SECONDS_PER_DAY ở đây

fn main() {
    println!("Một ngày có {SECONDS_PER_DAY} giây");
    println!("Một tuần có {} giây", SECONDS_PER_DAY * 7);
}
