// @expect ok
const SECONDS_PER_DAY: u32 = 24 * 60 * 60;

fn main() {
    println!("Một ngày có {SECONDS_PER_DAY} giây");
    println!("Một tuần có {} giây", SECONDS_PER_DAY * 7);
}
