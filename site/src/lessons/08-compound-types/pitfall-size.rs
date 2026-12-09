// @expect compile_fail E0308
fn main() {
    let a: [i32; 3] = [1, 2, 3, 4];
    println!("{a:?}");
}
