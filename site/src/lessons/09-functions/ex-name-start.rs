// @expect compile_fail E0425
fn main() {
    let name = "Lan";
    greet();
}

fn greet() {
    println!("Chào {name}!");
}
