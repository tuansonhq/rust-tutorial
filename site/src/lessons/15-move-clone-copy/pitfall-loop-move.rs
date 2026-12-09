// @expect compile_fail E0382
fn main() {
    let s = String::from("hello");

    for _ in 0..2 {
        let t = s;
        println!("{t}");
    }
}
