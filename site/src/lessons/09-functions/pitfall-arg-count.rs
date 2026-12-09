// @expect compile_fail E0061
fn main() {
    let x = plus_one(5, 6);
    println!("{x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1
}
