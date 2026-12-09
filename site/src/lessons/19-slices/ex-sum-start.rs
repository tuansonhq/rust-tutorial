// @expect compile_fail E0308
fn main() {
    let a = [1, 2, 3, 4, 5];
    let total = sum(a[1..4]);
    println!("Tổng = {total}");
}

fn sum(values: &[i32]) -> i32 {
    let mut total = 0;
    for v in values {
        total += v;
    }
    total
}
