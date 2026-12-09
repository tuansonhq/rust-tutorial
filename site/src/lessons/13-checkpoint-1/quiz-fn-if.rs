// @expect ok
fn double_positive(x: i32) -> i32 {
    if x > 0 { x * 2 } else { 0 }
}

fn main() {
    let total = double_positive(3) + double_positive(-1);
    println!("{total}");
}
