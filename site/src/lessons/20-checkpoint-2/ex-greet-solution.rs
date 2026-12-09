// @expect ok
fn greet(name: &str) {
    println!("Chào {name}!");
}

fn main() {
    let name = String::from("Ferris");
    greet(&name);
    greet(&name);
}
