// @expect compile_fail E0308
fn main() {
    let result = double(21);
    println!("Kết quả: {result}");
}

fn double(x: i32) {
    x * 2
}
