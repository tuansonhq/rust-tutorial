// @expect ok
fn larger(a: i32, b: i32) -> i32 {
    if a > b { a } else { b }
}

fn main() {
    let max = larger(3, 8);
    println!("Số lớn hơn: {max}");
}
