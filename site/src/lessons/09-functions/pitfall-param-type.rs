// @expect compile_fail
fn main() {
    greet("Lan");
}

fn greet(name) {
    println!("Chào {name}!");
}
