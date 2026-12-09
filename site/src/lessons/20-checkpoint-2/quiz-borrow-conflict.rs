// @expect compile_fail E0502
fn main() {
    let mut v = String::from("a");
    let r = &v;
    v.push_str("b");
    println!("{r}");
}
