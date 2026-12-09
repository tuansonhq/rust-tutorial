// @expect compile_fail E0502
fn main() {
    let mut s = String::from("hello");

    let r1 = &s; // không sao
    let r2 = &s; // không sao
    let r3 = &mut s; // RẮC RỐI LỚN

    println!("{r1}, {r2}, and {r3}");
}
