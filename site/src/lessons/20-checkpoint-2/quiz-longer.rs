// @expect ok
fn longer(a: String, b: String) -> String {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let x = String::from("rust");
    let y = String::from("ferris");
    let z = longer(x, y);
    println!("{z}");
}
