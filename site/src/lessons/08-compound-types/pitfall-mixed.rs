// @expect compile_fail E0308
fn main() {
    let a = [1, 2.5, 3];
    println!("{a:?}");
}
