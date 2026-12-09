// @expect compile_fail E0317
fn larger(a: i32, b: i32) -> i32 {
    if a > b { a }
}

fn main() {
    let max = larger(3, 8);
    println!("Số lớn hơn: {max}");
}
