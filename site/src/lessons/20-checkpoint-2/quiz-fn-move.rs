// @expect compile_fail E0382
fn take(s: String) -> usize {
    s.len()
}

fn main() {
    let s = String::from("rust");
    let n = take(s);
    println!("{n} {s}");
}
