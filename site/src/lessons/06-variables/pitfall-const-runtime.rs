// @expect compile_fail E0435
fn main() {
    let hours = 3;
    const SECONDS: u32 = hours * 60 * 60;
    println!("{hours} giờ có {SECONDS} giây");
}
