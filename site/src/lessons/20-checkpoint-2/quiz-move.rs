// @expect compile_fail E0382
fn main() {
    let s1 = String::from("hi");
    let s2 = s1;
    println!("{s1} {s2}");
}
