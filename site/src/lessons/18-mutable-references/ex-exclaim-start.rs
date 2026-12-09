// @expect compile_fail E0596
fn main() {
    let greeting = String::from("Xin chào");
    add_exclaim(&greeting);
    println!("{greeting}");
}

fn add_exclaim(s: &String) {
    s.push_str("!");
}
