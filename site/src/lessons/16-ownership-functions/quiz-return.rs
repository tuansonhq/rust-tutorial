// @expect ok
fn with_len(s: String) -> (String, usize) {
    let n = s.len();
    (s, n)
}

fn main() {
    let a = String::from("Rust");
    let (b, n) = with_len(a);
    println!("{b} {n}");
}
