// @expect ok
fn main() {
    let result = double(21);
    println!("Kết quả: {result}");
}

fn double(x: i32) -> i32 {
    x * 2
}
