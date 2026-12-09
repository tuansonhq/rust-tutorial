// @expect compile_fail E0277
fn main() {
    let colors = ["đỏ", "xanh", "vàng"];
    let i: i32 = 2;
    println!("Màu thứ ba: {}", colors[i]);
}
