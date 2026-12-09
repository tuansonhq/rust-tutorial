// @expect compile_fail E0382
fn main() {
    let a = String::from("Rust");
    let b = String::from("Book");

    let total = total_len(a, b);

    println!("{a} + {b} = {total} byte");
}

fn total_len(x: String, y: String) -> usize {
    x.len() + y.len()
}
