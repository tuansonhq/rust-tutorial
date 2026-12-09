// @expect ok
fn main() {
    let name = "Lan";
    greet(name);
}

fn greet(name: &str) {
    println!("Chào {name}!");
}
