// @expect ok
fn main() {
    let a: [i32; 5] = [1, 2, 3, 4, 5];
    let b = [3; 5];

    println!("a = {a:?}");
    println!("b = {b:?}");
}
