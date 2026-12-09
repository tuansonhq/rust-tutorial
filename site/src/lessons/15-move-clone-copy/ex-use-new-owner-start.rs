// @expect compile_fail E0382
fn main() {
    let s1 = String::from("ownership");
    let s2 = s1;

    println!("Đang học {s1}");
}
