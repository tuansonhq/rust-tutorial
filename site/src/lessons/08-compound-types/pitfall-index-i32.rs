// @expect compile_fail E0277
fn main() {
    let a = [10, 20, 30];
    let i: i32 = 1;
    println!("{}", a[i]);
}
