// @expect compile_fail E0382
fn greet(name: String) {
    println!("Chào {name}!");
}

fn main() {
    let name = String::from("Ferris");
    greet(name);
    greet(name);
}
