// @expect compile_fail E0308
fn main() {
    let x = plus_one(5);

    println!("Giá trị của x là: {x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1;
}
