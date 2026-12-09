// @expect compile_fail E0609
fn main() {
    let tup = (500, 6.4, 1);
    println!("{}", tup.3);
}
